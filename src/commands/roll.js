const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../lib/embeds');

module.exports = {
  cooldown: 2,
  data: new SlashCommandBuilder()
    .setName('roll')
    .setDescription('Roll a dice')
    .addIntegerOption((option) =>
      option
        .setName('sides')
        .setDescription('How many sides the dice has')
        .setMinValue(2)
        .setMaxValue(1000)
        .setRequired(false)),
  async execute(interaction) {
    const sides = interaction.options.getInteger('sides') || 6;
    const result = Math.floor(Math.random() * sides) + 1;
    await interaction.reply({
      embeds: [
        baseEmbed(interaction)
          .setTitle('Dice roll')
          .setDescription(`You rolled **${result}** on a ${sides}-sided dice.`),
      ],
    });
  },
};
