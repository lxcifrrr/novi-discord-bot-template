const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../lib/embeds');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('View information about a member')
    .addUserOption((option) =>
      option.setName('user').setDescription('The member to view').setRequired(false)),
  async execute(interaction) {
    const user = interaction.options.getUser('user') || interaction.user;
    const member = interaction.guild?.members.cache.get(user.id);
    const embed = baseEmbed(interaction)
      .setTitle(user.username)
      .setThumbnail(user.displayAvatarURL())
      .addFields(
        { name: 'User ID', value: user.id, inline: true },
        { name: 'Account created', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`, inline: true },
      );
    if (member?.joinedTimestamp) {
      embed.addFields({
        name: 'Joined server',
        value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`,
        inline: true,
      });
    }
    await interaction.reply({ embeds: [embed] });
  },
};
