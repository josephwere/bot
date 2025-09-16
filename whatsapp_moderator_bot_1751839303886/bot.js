
const { default: makeWASocket, useSingleFileAuthState } = require("@adiwajshing/baileys");
const fs = require("fs");

async function startBot() {
  const { state, saveState } = useSingleFileAuthState('./auth_info.json');
  const sock = makeWASocket({ auth: state });

  sock.ev.on('creds.update', saveState);

  sock.ev.on('connection.update', (update) => {
    const { connection } = update;
    if (connection === 'open') {
      console.log('✅ Bot is connected to WhatsApp!');
    } else if (connection === 'close') {
      console.log('❌ Disconnected. Reconnecting...');
      startBot();
    }
  });

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const msg = messages[0];
    if (!msg.message) return;

    const text = msg.message.conversation || "";
    const sender = msg.key.remoteJid;
    console.log(`📩 Message from ${sender}: ${text}`);
  });
}

startBot();
