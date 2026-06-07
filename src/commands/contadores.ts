import { ChannelType, PermissionFlagsBits } from "discord.js";
import { Command } from "../structs/types/commands";
import { counterPermissionOverwrites, countVoiceMembers, updateCounters } from "../systems/counters";
import { getGuildConfig, updateGuildConfig } from "../systems/config";

export const command: Command = {
  name: "contadores",
  aliases: ["contador", "count"],
  description: "Cria contadores de membros e pessoas em call.",
  usage: "mk!contadores setup | status | update | off",
  guildOnly: true,
  permissions: [PermissionFlagsBits.ManageChannels],
  async execute(message, args) {
    if (!message.guild) return;
    const sub = args[0]?.toLowerCase() ?? "status";
    if (sub === "setup") {
      const members = await message.guild.channels.create({ name: `Membros: ${message.guild.memberCount}`, type: ChannelType.GuildVoice, permissionOverwrites: counterPermissionOverwrites(message.guild) });
      const voice = await message.guild.channels.create({ name: `Em call: ${countVoiceMembers(message.guild)}`, type: ChannelType.GuildVoice, permissionOverwrites: counterPermissionOverwrites(message.guild) });
      updateGuildConfig(message.guild.id, (draft) => { draft.counters.serverChannelId = members.id; draft.counters.voiceChannelId = voice.id; });
      await message.reply(`Contadores criados: ${members} e ${voice}.`);
      return;
    }
    if (sub === "update") { await updateCounters(message.guild); await message.reply("Contadores atualizados."); return; }
    if (sub === "off") { updateGuildConfig(message.guild.id, (draft) => { draft.counters = {}; }); await message.reply("Contadores desativados."); return; }
    const config = getGuildConfig(message.guild.id);
    await message.reply(`Membros: ${config.counters.serverChannelId ? `<#${config.counters.serverChannelId}>` : "off"} | Call: ${config.counters.voiceChannelId ? `<#${config.counters.voiceChannelId}>` : "off"}`);
  }
};
