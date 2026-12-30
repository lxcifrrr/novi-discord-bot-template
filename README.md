# Novi — Discord Bot Template

A clean, compact Discord bot starter template in a violet aesthetic, built with [discord.js](https://discord.js.org/) v14.

This is a public starter template inspired by Novi. It is **not** the private Novi bot, and it contains no tokens, server data, or private code — just a tidy foundation you can build your own bot on.

## Features

- Slash commands with a simple command loader
- Clean violet embeds with a consistent footer
- Built-in `/help` menu generated from your commands
- `/ping`, `/userinfo`, `/serverinfo`, and `/avatar`
- A tiny coin economy: `/balance`, `/daily`, and `/coinflip`
- Crash-safe JSON storage (writes are atomic, so a restart mid-save won't corrupt your data)
- Per-command cooldowns and friendly error handling
- `/roll` and `/remind` utility commands
- Tests included (Node's built-in test runner)

## Quick start

You need [Node.js 18 or newer](https://nodejs.org/).

1. Create an application in the [Discord Developer Portal](https://discord.com/developers/applications), add a bot to it, and copy the bot token.
2. Clone this repository and install dependencies:

   ```bash
   git clone https://github.com/lxcifrrr/novi-discord-bot-template.git
   cd novi-discord-bot-template
   npm install
   ```

3. Copy `.env.example` to `.env` and fill in your token and application (client) ID:

   ```bash
   cp .env.example .env
   ```

4. Register the slash commands, then start the bot:

   ```bash
   npm run deploy
   npm start
   ```

5. Invite the bot to your server from the Developer Portal's OAuth2 URL Generator, using the `bot` and `applications.commands` scopes.

> **Never commit your `.env` file or bot token.** Anyone with your token controls your bot. If a token ever leaks, reset it immediately in the Developer Portal.

## Commands

| Command | Description |
| --- | --- |
| `/help` | Browse every command |
| `/ping` | Check the bot's latency |
| `/userinfo` | View information about a member |
| `/serverinfo` | View information about this server |
| `/balance` | Check your coin balance |
| `/daily` | Claim your daily coins |
| `/coinflip` | Flip a coin |
| `/avatar` | View a member's avatar |
| `/roll` | Roll a dice |
| `/remind` | Set a reminder for yourself |

## Project structure

```text
src/
  index.js            Bot entry point and interaction handler
  deploy-commands.js  Registers slash commands with Discord
  config.js           Environment and theme settings
  commands/           One file per command
  lib/
    embeds.js         Shared violet embed builder
    format.js         Small formatting helpers
    store.js          Atomic JSON key-value store
test/                 Node's built-in test runner
```

## Adding a command

Create a file in `src/commands/`:

```js
const { SlashCommandBuilder } = require('discord.js');
const { baseEmbed } = require('../lib/embeds');

module.exports = {
  cooldown: 3,
  data: new SlashCommandBuilder()
    .setName('hello')
    .setDescription('Say hello'),
  async execute(interaction) {
    await interaction.reply({
      embeds: [baseEmbed(interaction).setDescription(`Hello, ${interaction.user}!`)],
    });
  },
};
```

Then run `npm run deploy` again so Discord knows about the new command.

## Roadmap ideas

- Levels and XP
- Welcome messages
- Moderation tools
- Music and now-playing cards
- A web dashboard

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) — free to use, modify, and share.
