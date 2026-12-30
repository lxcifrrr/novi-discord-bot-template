const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../lib/embeds');
const { formatCoins } = require('../lib/format');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('balance')
    .setDescription('Check your coin balance'),
  async execute(interaction, { store }) {
    const balance = store.get(`coins:${interaction.user.id}`, 0);
    await interaction.reply({
      embeds: [
        baseEmbed(interaction)
          .setTitle('Balance')
          .setDescription(`You have **${formatCoins(balance)}**.`),
      ],
    });
  },
};
