import { PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { sendGuildLog } from "../systems/logs";

export const command: Command = {
  name: "lock",
  aliases: ["trancar"],
  description: "Tranca o canal para membros comuns.",
  usage: "mk!lock [#canal] [motivo]",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageChannels],
  async execute(message, args) {
    if (!message.guild) return;
    const channel = message.mentions.channels.first() ?? message.channel;
    if (!("permissionOverwrites" in channel)) {
      await message.reply("Esse canal nao pode ser trancado.");
      return;
    }

    const reasonStart = message.mentions.channels.first() ? 1 : 0;
    const reason = args.slice(reasonStart).join(" ") || `Trancado por ${message.author.tag}`;
    await channel.permissionOverwrites.edit(message.guild.roles.everyone, { SendMessages: false }, { reason });
    await message.reply(`${channel} foi trancado.`);
    await sendGuildLog(message.guild, { title: "Canal trancado", description: `${message.author.tag} trancou ${channel}.\nMotivo: ${reason}`, color: 0xff9900 });
  }
};
