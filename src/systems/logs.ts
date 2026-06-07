import { APIEmbedField, EmbedBuilder, Guild } from "discord.js";
import { getGuildConfig } from "./config";

export function limitText(text: string, max = 900) {
  return text.length <= max ? text : `${text.slice(0, max - 3)}...`;
}

export async function sendGuildLog(
  guild: Guild | null,
  payload: { title: string; description: string; color?: number; fields?: APIEmbedField[] }
) {
  if (!guild) return;
  const config = getGuildConfig(guild.id);
  if (!config.logs.enabled || !config.logs.channelId) return;

  const channel = await guild.channels.fetch(config.logs.channelId).catch(() => null);
  if (!channel || !channel.isTextBased()) return;

  const embed = new EmbedBuilder()
    .setColor(payload.color ?? 0x7b2cff)
    .setTitle(payload.title)
    .setDescription(limitText(payload.description, 3800))
    .setTimestamp();

  if (payload.fields?.length) embed.addFields(payload.fields.slice(0, 25));
  await channel.send({ embeds: [embed] }).catch(() => undefined);
}
