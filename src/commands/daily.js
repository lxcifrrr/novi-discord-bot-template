const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed, errorEmbed } = require('../lib/embeds');
const { formatCoins } = require('../lib/format');

const DAILY_AMOUNT = 250;
const DAY_MS = 24 * 60 * 60 * 1000;

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('daily')
    .setDescription('Claim your daily coins'),
  async execute(interaction, { store }) {
    const lastClaim = store.get(`daily:${interaction.user.id}`, 0);
    const remaining = lastClaim + DAY_MS - Date.now();
    if (remaining > 0) {
      const hours = Math.ceil(remaining / (60 * 60 * 1000));
      await interaction.reply({
        embeds: [errorEmbed(interaction, `Come back in about **${hours}h** for your next daily.`)],
        ephemeral: true,
      });
      return;
    }
    store.set(`daily:${interaction.user.id}`, Date.now());
    const balance = store.add(`coins:${interaction.user.id}`, DAILY_AMOUNT);
    await interaction.reply({
      embeds: [
        baseEmbed(interaction)
          .setTitle('Daily claimed')
          .setDescription(`You received **${formatCoins(DAILY_AMOUNT)}**.\nBalance: **${formatCoins(balance)}**`),
      ],
    });
  },
};
