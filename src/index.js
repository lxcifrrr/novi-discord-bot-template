const fs = require('node:fs');
const path = require('node:path');
const { Client, Collection, Events, GatewayIntentBits } = require('discord.js');
const config = require('./config');
const { Store } = require('./lib/store');
const { errorEmbed } = require('./lib/embeds');

if (!config.token) {
  console.error('Missing DISCORD_TOKEN. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const commands = new Collection();
const cooldowns = new Collection();
const store = new Store(path.join(__dirname, '..', 'data', 'db.json'));

const commandsPath = path.join(__dirname, 'commands');
for (const file of fs.readdirSync(commandsPath).filter((name) => name.endsWith('.js'))) {
  const command = require(path.join(commandsPath, file));
  if (command.data && command.execute) commands.set(command.data.name, command);
}

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag} · ${commands.size} commands`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  const command = commands.get(interaction.commandName);
  if (!command) return;

  const now = Date.now();
  const key = `${command.data.name}:${interaction.user.id}`;
  const cooldownMs = (command.cooldown || 0) * 1000;
  if (cooldownMs && cooldowns.has(key) && now < cooldowns.get(key) + cooldownMs) {
    const seconds = Math.ceil((cooldowns.get(key) + cooldownMs - now) / 1000);
    await interaction.reply({
      embeds: [errorEmbed(interaction, `Slow down — try again in **${seconds}s**.`)],
      ephemeral: true,
    });
    return;
  }
  cooldowns.set(key, now);

  try {
    await command.execute(interaction, { commands, store });
  } catch (error) {
    console.error(error);
    const reply = {
      embeds: [errorEmbed(interaction, 'Something went wrong running that command.')],
      ephemeral: true,
    };
    if (interaction.replied || interaction.deferred) await interaction.followUp(reply);
    else await interaction.reply(reply);
  }
});

client.login(config.token);
