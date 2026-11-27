const ari = require('ari-client');

const ARI_URL = process.env.ARI_URL || 'http://asterisk:8088';
const ARI_USER = process.env.ARI_USER || 'xalio';
const ARI_PASS = process.env.ARI_PASS || 'xaliosenchu';
const ARI_APP = process.env.ARI_APP || 'xalio';

function log(msg, ...args) {
  console.log(`[${new Date().toISOString()}] [STASIS:${ARI_APP}] ${msg}`, ...args);
}

async function connect() {
  log(`Menghubungkan ke ARI: ${ARI_URL} (app: ${ARI_APP})...`);

  try {
    const client = await ari.connect(ARI_URL, ARI_USER, ARI_PASS);
    log('Terhubung ke Asterisk ARI.');

    client.on('StasisStart', async (event, incoming) => {
      // Abaikan channel keluar (outgoing) yang kita buat sendiri saat bridge
      if (event.args && event.args[0] === 'dialed') {
        return;
      }

      const targetExten = (event.args && event.args[0]) || incoming.dialplan?.exten;
      const caller = incoming.caller?.number || 'unknown';
      log(`StasisStart: channel=${incoming.id} caller=${caller} target=${targetExten}`);

      if (!targetExten) {
        log(`Target extension kosong, menutup channel ${incoming.id}`);
        await incoming.hangup().catch(() => {});
        return;
      }

      let bridge = null;
      let outgoing = null;
      let cleanedUp = false;

      const cleanup = async (reason) => {
        if (cleanedUp) return;
        cleanedUp = true;
        log(`Cleanup (${reason}): incoming=${incoming.id} outgoing=${outgoing?.id || '-'}`);
        if (bridge) await bridge.destroy().catch(() => {});
        if (outgoing) await outgoing.hangup().catch(() => {});
        await incoming.hangup().catch(() => {});
      };

      incoming.once('StasisEnd', () => cleanup('incoming StasisEnd'));

      try {
        await incoming.answer();
        bridge = client.Bridge();
        await bridge.create({ type: 'mixing' });
        await bridge.addChannel({ channel: incoming.id });

        outgoing = client.Channel();
        outgoing.once('StasisStart', async () => {
          log(`Callee menjawab: ${targetExten} (${outgoing.id}), masuk ke bridge ${bridge.id}`);
          await bridge.addChannel({ channel: outgoing.id }).catch((err) => {
            log(`Gagal addChannel outgoing: ${err.message}`);
            cleanup('bridge error');
          });
        });

        outgoing.once('StasisEnd', () => cleanup('outgoing StasisEnd'));
        outgoing.once('ChannelDestroyed', () => cleanup('outgoing ChannelDestroyed'));

        log(`Memanggil PJSIP/${targetExten}...`);
        await outgoing.originate({
          endpoint: `PJSIP/${targetExten}`,
          app: ARI_APP,
          appArgs: 'dialed',
          callerId: caller,
          timeout: 30,
        });
      } catch (err) {
        log(`Error memproses panggilan ke ${targetExten}: ${err.message}`);
        await cleanup('originate error');
      }
    });

    client.on('StasisEnd', (event, channel) => {
      log(`StasisEnd: channel=${channel.id}`);
    });

    client.on('WebSocketReconnecting', () => {
      log('WebSocket terputus, mencoba reconnect...');
    });

    client.start(ARI_APP);
  } catch (err) {
    log(`Gagal konek ke ARI: ${err.message}. Coba lagi dalam 3 detik...`);
    setTimeout(connect, 3000);
  }
}

connect();
