<h1 align="center">TubeCord Bot</h1>
<p align="center"><small>Russian Roulette But With Discord Videos, now inside your server</small></p>

The Discord bot behind the "Invite our bot!" button on [tomergamertv.com/tubecord](https://tomergamertv.com/tubecord). It pulls random videos from the same [database](https://github.com/TomerGamerTV/database) as the [website](https://github.com/TomerGamerTV/discord-video-player).

> 🚧 Early days: only `/video` exists so far.

## Commands

| Command | What it does |
| --- | --- |
| `/video` | Posts a random video from the database (age-restricted channels only) |

## Setup

Requires Node.js 18+.

1. Create an application at the [Discord Developer Portal](https://discord.com/developers/applications), add a bot, and copy its token and the application ID.
2. Install and configure:
   ```bash
   git clone https://github.com/TomerGamerTV/tubecord-bot.git
   cd tubecord-bot
   npm install
   cp .env.example .env   # then fill in DISCORD_TOKEN and CLIENT_ID (raw token, no "Bot " prefix)
   ```
3. Register the slash commands, then start the bot:
   ```bash
   npm run deploy-commands
   npm start
   ```
   Set `DEV_GUILD_ID` in `.env` while developing so command changes show up in your test server instantly.

4. Invite it to a server with this URL (replace `CLIENT_ID`):
   ```
   https://discord.com/oauth2/authorize?client_id=CLIENT_ID&scope=bot+applications.commands&permissions=2048
   ```
   This is also the link the website's "Invite our bot!" button should point to once the bot is live.

## Adding a command

1. Create `src/commands/<name>.js` exporting `data` (a `SlashCommandBuilder`) and `execute(interaction)`. Use `src/commands/video.js` as the template.
2. Add it to the list in `src/commands/index.js`.
3. Run `npm run deploy-commands`.

Run `npm test` to check every command is wired up correctly.

## Authors

- [TomerGamerTV](https://tomergamertv.com)
- [spinfal](https://out.spin.rip/github)

## License

[MPL-2.0](LICENSE), same as the website.
