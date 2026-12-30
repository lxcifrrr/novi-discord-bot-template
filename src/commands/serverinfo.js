const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed, errorEmbed } = require('../lib/embeds');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('View information about this server'),
  async execute(interaction) {
    if (!interaction.guild) {
      await interaction.reply({
        embeds: [errorEmbed(interaction, 'Use this command inside a server.')],
        ephemeral: true,
      });
      return;
    }
    const guild = interaction.guild;
    await interaction.reply({
      embeds: [
        baseEmbed(interaction)
          .setTitle(guild.name)
          .setThumbnail(guild.iconURL())
          .addFields(
            { name: 'Members', value: String(guild.memberCount), inline: true },
            { name: 'Channels', value: String(guild.channels.cache.size), inline: true },
            { name: 'Roles', value: String(guild.roles.cache.size), inline: true },
            { name: 'Created', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:R>`, inline: true },
          ),
      ],
    });
  },
};
