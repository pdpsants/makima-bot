import { ChannelType, Guild, PermissionFlagsBits } from "discord.js";
import { getGuildConfig } from "./config";

export function countVoiceMembers(guild: Guild) {
  return guild.channels.cache.reduce((total, channel) => {
    if (channel.type !== ChannelType.GuildVoice && channel.type !== ChannelType.GuildStageVoice) return total;
    return total + channel.members.size;
  }, 0);
}

async function renameCounter(guild: Guild, channelId: string | undefined, name: string) {
  if (!channelId) return;
  const channel = await guild.channels.fetch(channelId).catch(() => null);
  if (!channel || channel.type !== ChannelType.GuildVoice || channel.name === name) return;
  await channel.setName(name).catch(() => undefined);
}

export async function updateCounters(guild: Guild) {
  const config = getGuildConfig(guild.id);
  await renameCounter(guild, config.counters.serverChannelId, `Membros: ${guild.memberCount}`);
  await renameCounter(guild, config.counters.voiceChannelId, `Em call: ${countVoiceMembers(guild)}`);
}

export function counterPermissionOverwrites(guild: Guild) {
  return [{ id: guild.roles.everyone.id, deny: [PermissionFlagsBits.Connect] }];
}
