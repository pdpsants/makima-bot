import { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, GuildMember } from "discord.js";
import { getGuildConfig } from "./config";
import { sendGuildLog } from "./logs";

export function buildVerificationPanel() {
  const embed = new EmbedBuilder().setColor(0x7b2cff).setTitle("Verificacao").setDescription("Clique no botao abaixo para liberar seu acesso ao servidor.");
  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder().setCustomId("verification:grant").setLabel("Verificar").setStyle(ButtonStyle.Primary)
  );
  return { embeds: [embed], components: [row] };
}

export async function grantVerificationRole(member: GuildMember) {
  const config = getGuildConfig(member.guild.id);
  if (!config.verification.enabled || !config.verification.roleId) return "A verificacao ainda nao foi configurada.";
  if (member.roles.cache.has(config.verification.roleId)) return "Voce ja esta verificado.";
  await member.roles.add(config.verification.roleId);
  await sendGuildLog(member.guild, { title: "Membro verificado", description: `${member.user.tag} recebeu o cargo de verificacao.`, color: 0x2cff8f });
  return "Verificacao concluida. Acesso liberado.";
}
