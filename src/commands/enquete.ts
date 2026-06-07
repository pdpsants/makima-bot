import { EmbedBuilder, PermissionFlagsBits, Message } from "discord.js";
import { Command } from "../structs/types/commands";

type SendableChannel = { send(payload: { embeds: EmbedBuilder[] }): Promise<Message> };

export const command: Command = {
  name: "enquete",
  aliases: ["poll", "votacao"],
  description: "Cria uma enquete rapida com reacoes.",
  usage: "mk!enquete pergunta",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageMessages],
  async execute(message, args) {
    const question = args.join(" ").trim();
    if (!question) {
      await message.reply("Use `mk!enquete sua pergunta aqui`.");
      return;
    }
    if (!message.channel.isTextBased() || !("send" in message.channel)) {
      await message.reply("Nao consigo criar enquete nesse canal.");
      return;
    }

    const embed = new EmbedBuilder()
      .setColor("#7b2cff")
      .setTitle("Enquete")
      .setDescription(question.slice(0, 3500))
      .setFooter({ text: `Criada por ${message.author.tag}` })
      .setTimestamp();
    const poll = await (message.channel as SendableChannel).send({ embeds: [embed] });
    await poll.react("\uD83D\uDC4D");
    await poll.react("\uD83D\uDC4E");
    await message.reply("Enquete criada.");
  }
};
