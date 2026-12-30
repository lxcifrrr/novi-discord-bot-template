const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../lib/embeds');

// Simple in-memory reminders: perfect for a starter template, but they are
// cleared if the bot restarts. Swap the timer for the JSON store in
// src/lib/store.js if you need reminders that survive restarts.
module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('remind')
    .setDescription('Set a reminder for yourself')
    .addIntegerOption((option) =>
      option
        .setName('minutes')
        .setDescription('Minutes from now (1-1440)')
        .setMinValue(1)
        .setMaxValue(1440)
        .setRequired(true))
    .addStringOption((option) =>
      option.setName('text').setDescription('What to remind you about').setRequired(true)),
  async execute(interaction) {
    const minutes = interaction.options.getInteger('minutes');
    const text = interaction.options.getString('text');
    const channel = interaction.channel;
    const user = interaction.user;

    setTimeout(() => {
      channel?.send({
        content: `${user}`,
        embeds: [baseEmbed(interaction).setTitle('Reminder').setDescription(text)],
      }).catch(() => {});
    }, minutes * 60 * 1000);

    await interaction.reply({
      embeds: [
        baseEmbed(interaction)
          .setTitle('Reminder set')
          .setDescription(`I'll remind you in **${minutes} minute${minutes === 1 ? '' : 's'}**: ${text}`),
      ],
      ephemeral: true,
    });
  },
};
