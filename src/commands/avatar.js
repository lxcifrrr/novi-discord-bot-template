const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../lib/embeds');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('avatar')
    .setDescription("View a member's avatar")
    .addUserOption((option) =>
      option.setName('user').setDescription('The member to view').setRequired(false)),
  async execute(interaction) {
    const user = interaction.options.getUser('user') || interaction.user;
    const url = user.displayAvatarURL({ size: 1024 });
    await interaction.reply({
      embeds: [
        baseEmbed(interaction)
          .setTitle(`${user.username}'s avatar`)
          .setImage(url)
          .setDescription(`[Open full size](${url})`),
      ],
    });
  },
};
