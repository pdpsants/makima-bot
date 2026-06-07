"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const config_1 = require("../systems/config");
const logs_1 = require("../systems/logs");
exports.command = {
    name: "logs",
    aliases: ["log"],
    description: "Configura o canal de logs.",
    usage: "mk!logs #canal | mk!logs off",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageGuild],
    async execute(message, args) {
        if (!message.guild)
            return;
        if (["off", "desligar"].includes(args[0]?.toLowerCase())) {
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.logs.enabled = false; });
            await message.reply("Logs desativados.");
            return;
        }
        const channel = message.mentions.channels.first() ?? (args[0] ? await message.guild.channels.fetch(args[0]).catch(() => null) : null);
        if (!channel || channel.type !== discord_js_1.ChannelType.GuildText) {
            await message.reply("Marque um canal de texto. Ex: `mk!logs #logs`");
            return;
        }
        (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.logs.enabled = true; draft.logs.channelId = channel.id; });
        await message.reply(`Logs ativados em ${channel}.`);
        await (0, logs_1.sendGuildLog)(message.guild, { title: "Logs configurados", description: `${message.author.tag} configurou os logs.`, color: 0x2cff8f });
    }
};
