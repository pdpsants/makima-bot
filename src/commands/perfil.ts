import { EmbedBuilder } from "discord.js";
import { Command } from "../structs/types/commands";
import { getGuildConfig } from "../systems/config";

export const command: Command = {
  name: "perfil",
  aliases: ["profile"],
  description: "Mostra perfil do membro.",
  usage: "mk!perfil [@membro]",
  guildOnly: true,
  async execute(message) {
    if (!message.guild) return;
    const member = message.mentions.members?.first() ?? message.member;
    if (!member) return;
    const instagram = getGuildConfig(message.guild.id).instagram.profiles[member.id];
    await message.reply({ embeds: [new EmbedBuilder().setColor("#7b2cff").setTitle(`Perfil de ${member.user.username}`).setThumbnail(member.user.displayAvatarURL()).addFields(
      { name: "Conta criada", value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:D>`, inline: true },
      { name: "Entrou", value: member.joinedTimestamp ? `<t:${Math.floor(member.joinedTimestamp / 1000)}:D>` : "Nao encontrado", inline: true },
      { name: "Instagram", value: instagram ? `https://instagram.com/${instagram}` : "Nao salvo" }
    )] });
  }
};
