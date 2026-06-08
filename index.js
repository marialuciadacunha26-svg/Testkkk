require("dotenv").config();

const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("💀 Anarchy Legacy ONLINE");
});

app.listen(process.env.PORT || 3000);

const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// 💾 economia simples em memória (versão inicial)
let data = {};

function getUser(id) {
  if (!data[id]) {
    data[id] = { coins: 0 };
  }
  return data[id];
}

client.once("ready", () => {
  console.log(`💀 Online como ${client.user.tag}`);
});

// 💣 comandos básicos
client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  const args = message.content.split(" ");
  const cmd = args.shift().toLowerCase();

  const user = getUser(message.author.id);

  if (cmd === "!ping") {
    message.reply("🏓 Pong!");
  }

  if (cmd === "!money") {
    message.reply(`💰 coins: ${user.coins}`);
  }

  if (cmd === "!daily") {
    user.coins += 200;
    message.reply("💰 você ganhou 200 coins!");
  }

  if (cmd === "!chaos") {
    const events = [
      "💥 explosão de coins!",
      "⚔️ guerra iniciada!",
      "👑 novo rei do servidor!",
      "💀 caos absoluto!"
    ];

    const event = events[Math.floor(Math.random() * events.length)];
    message.channel.send("🔥 " + event);
  }
});

client.login(process.env.TOKEN);