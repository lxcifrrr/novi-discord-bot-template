const { EmbedBuilder } = require('discord.js');
const config = require('../config');

function baseEmbed(interaction) {
  return new EmbedBuilder()
    .setColor(config.themeColor)
    .setFooter({ text: `${config.botName} · Your All-In-One Server Companion` })
    .setTimestamp();
}

function errorEmbed(interaction, message) {
  return baseEmbed(interaction).setColor(0xed4245).setDescription(message);
}

module.exports = { baseEmbed, errorEmbed };
