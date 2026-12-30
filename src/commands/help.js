const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../lib/embeds');
const { capitalise } = require('../lib/format');
const config = require('../config');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Browse every command'),
  async execute(interaction, { commands }) {
    const lines = [...commands.values()]
      .sort((a, b) => a.data.name.localeCompare(b.data.name))
      .map((command) => `**/${command.data.name}**\n${capitalise(command.data.description)}`);

    await interaction.reply({
      embeds: [
        baseEmbed(interaction)
          .setTitle(`${config.botName} Help`)
          .setDescription(`Your All-In-One Server Companion.\n\n${lines.join('\n\n')}`),
      ],
    });
  },
};
