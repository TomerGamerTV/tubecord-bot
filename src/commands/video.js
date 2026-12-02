const { SlashCommandBuilder } = require('discord.js');
const { getRandomVideo } = require('../videos');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('video')
    .setDescription('Play a random video from the TubeCord database')
    .setNSFW(true), // the database is unmoderated user submissions

  async execute(interaction) {
    await interaction.deferReply(); // refreshing and checking links can take a few seconds
    const url = await getRandomVideo(interaction.client.token);
    await interaction.editReply(url ?? "Couldn't find a working video right now, try again.");
  },
};
