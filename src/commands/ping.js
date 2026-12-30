const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../lib/embeds');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check the bot latency'),
  async execute(interaction) {
    const sent = await interaction.reply({ content: 'Pinging…', fetchReply: true });
    const roundTrip = sent.createdTimestamp - interaction.createdTimestamp;
    await interaction.editReply({
      content: null,
      embeds: [
        baseEmbed(interaction)
          .setTitle('Pong')
          .setDescription(`Round trip: **${roundTrip}ms**\nGateway: **${interaction.client.ws.ping}ms**`),
      ],
    });
  },
};
