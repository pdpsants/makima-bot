import { EmbedBuilder, GuildMember } from "discord.js";
import { getGuildConfig } from "./config";

function render(template: string, member: GuildMember) {
  return template
    .replaceAll("{user}", `${member}`)
    .replaceAll("{username}", member.user.username)
    .replaceAll("{server}", member.guild.name)
    .replaceAll("{members}", `${member.guild.memberCount}`);
}

export async function sendWelcome(member: GuildMember) {
  const config = getGuildConfig(member.guild.id);
  if (config.welcome.autoRoleId) await member.roles.add(config.welcome.autoRoleId).catch(() => undefined);
  if (!config.welcome.enabled || !config.welcome.channelId) return;
  const channel = await member.guild.channels.fetch(config.welcome.channelId).catch(() => null);
  if (!channel || !channel.isTextBased()) return;
  await channel.send({
    content: `${member}`,
    embeds: [new EmbedBuilder().setColor(0x2cff8f).setTitle("Bem-vindo(a)").setDescription(render(config.welcome.message, member)).setThumbnail(member.user.displayAvatarURL()).setTimestamp()]
  }).catch(() => undefined);
}
