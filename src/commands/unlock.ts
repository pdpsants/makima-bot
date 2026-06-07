import { PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { sendGuildLog } from "../systems/logs";

export const command: Command = {
  name: "unlock",
  aliases: ["destrancar"],
  description: "Remove o bloqueio de envio do canal.",
  usage: "mk!unlock [#canal]",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageChannels],
  async execute(message) {
    if (!message.guild) return;
    const channel = message.mentions.channels.first() ?? message.channel;
    if (!("permissionOverwrites" in channel)) {
      await message.reply("Esse canal nao pode ser destrancado.");
      return;
    }

    await channel.permissionOverwrites.edit(message.guild.roles.everyone, { SendMessages: null }, { reason: `Destrancado por ${message.author.tag}` });
    await message.reply(`${channel} foi destrancado.`);
    await sendGuildLog(message.guild, { title: "Canal destrancado", description: `${message.author.tag} destrancou ${channel}.`, color: 0x57f287 });
  }
};
