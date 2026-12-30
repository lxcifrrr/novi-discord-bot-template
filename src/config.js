require('dotenv').config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID || null,
  botName: process.env.BOT_NAME || 'Novi',
  themeColor: 0x8b5cf6, // Novi violet
};
