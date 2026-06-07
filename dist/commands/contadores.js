"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const counters_1 = require("../systems/counters");
const config_1 = require("../systems/config");
exports.command = {
    name: "contadores",
    aliases: ["contador", "count"],
    description: "Cria contadores de membros e pessoas em call.",
    usage: "mk!contadores setup | status | update | off",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageChannels],
    async execute(message, args) {
        if (!message.guild)
            return;
        const sub = args[0]?.toLowerCase() ?? "status";
        if (sub === "setup") {
            const members = await message.guild.channels.create({ name: `Membros: ${message.guild.memberCount}`, type: discord_js_1.ChannelType.GuildVoice, permissionOverwrites: (0, counters_1.counterPermissionOverwrites)(message.guild) });
            const voice = await message.guild.channels.create({ name: `Em call: ${(0, counters_1.countVoiceMembers)(message.guild)}`, type: discord_js_1.ChannelType.GuildVoice, permissionOverwrites: (0, counters_1.counterPermissionOverwrites)(message.guild) });
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.counters.serverChannelId = members.id; draft.counters.voiceChannelId = voice.id; });
            await message.reply(`Contadores criados: ${members} e ${voice}.`);
            return;
        }
        if (sub === "update") {
            await (0, counters_1.updateCounters)(message.guild);
            await message.reply("Contadores atualizados.");
            return;
        }
        if (sub === "off") {
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.counters = {}; });
            await message.reply("Contadores desativados.");
            return;
        }
        const config = (0, config_1.getGuildConfig)(message.guild.id);
        await message.reply(`Membros: ${config.counters.serverChannelId ? `<#${config.counters.serverChannelId}>` : "off"} | Call: ${config.counters.voiceChannelId ? `<#${config.counters.voiceChannelId}>` : "off"}`);
    }
};
