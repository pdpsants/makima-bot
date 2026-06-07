import { EmbedBuilder } from "discord.js";
import { Command } from "../structs/types/commands";

function timeTag(timestamp: number) {
  return `<t:${Math.floor(timestamp / 1000)}:F>`;
}

export const command: Command = {
  name: "userinfo",
  aliases: ["ui", "usuario"],
  description: "Mostra informacoes completas de um membro.",
  usage: "mk!userinfo [@usuario/id]",
  guildOnly: true,
  async execute(message, args) {
    if (!message.guild) return;
    const rawId = args[0]?.replace(/[<@!>]/g, "");
    const member = message.mentions.members?.first()
      ?? (rawId ? await message.guild.members.fetch(rawId).catch(() => null) : null)
      ?? message.member;

    if (!member) {
      await message.reply("Nao encontrei esse membro.");
      return;
    }

    const roles = member.roles.cache
      .filter((role) => role.id !== message.guild?.id)
      .sort((a, b) => b.position - a.position)
      .map((role) => role.toString())
      .slice(0, 12);

    const embed = new EmbedBuilder()
      .setColor(member.displayColor || 0x7b2cff)
      .setAuthor({ name: member.user.tag, iconURL: member.user.displayAvatarURL() })
      .setThumbnail(member.user.displayAvatarURL({ size: 512 }))
      .addFields(
        { name: "ID", value: member.id, inline: true },
        { name: "Bot", value: member.user.bot ? "Sim" : "Nao", inline: true },
        { name: "Entrou", value: member.joinedTimestamp ? timeTag(member.joinedTimestamp) : "Desconhecido", inline: false },
        { name: "Conta criada", value: timeTag(member.user.createdTimestamp), inline: false },
        { name: `Cargos (${member.roles.cache.size - 1})`, value: roles.length ? roles.join(", ") : "Nenhum", inline: false }
      );
    await message.reply({ embeds: [embed] });
  }
};
