// Registers slash commands with Discord. Run after adding or changing a command: npm run deploy-commands
require('dotenv').config();
const { REST, Routes } = require('discord.js');
const commands = require('./commands');

const { DISCORD_TOKEN, CLIENT_ID, DEV_GUILD_ID } = process.env;
if (!DISCORD_TOKEN || !CLIENT_ID) {
  console.error('Set DISCORD_TOKEN and CLIENT_ID in .env first (see .env.example).');
  process.exit(1);
}

const route = DEV_GUILD_ID
  ? Routes.applicationGuildCommands(CLIENT_ID, DEV_GUILD_ID)
  : Routes.applicationCommands(CLIENT_ID);

new REST().setToken(DISCORD_TOKEN)
  .put(route, { body: commands.map(c => c.data.toJSON()) })
  .then(data => console.log(`Registered ${data.length} command(s) ${DEV_GUILD_ID ? `in guild ${DEV_GUILD_ID}` : 'globally'}.`))
  .catch(err => { console.error(err); process.exit(1); });
