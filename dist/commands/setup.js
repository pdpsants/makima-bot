"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const serverBuilder_1 = require("../systems/serverBuilder");
const config_1 = require("../systems/config");
const menu_1 = require("../systems/menu");
exports.command = {
    name: "setup",
    aliases: ["painel", "config"],
    description: "Painel profissional de configuracao do bot.",
    usage: "mk!setup status | mk!setup rapido",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageGuild, discord_js_1.PermissionFlagsBits.ManageChannels, discord_js_1.PermissionFlagsBits.ManageRoles],
    async execute(message, args) {
        if (!message.guild)
            return;
        const sub = args[0]?.toLowerCase() ?? "status";
        if (["rapido", "quick", "premium"].includes(sub)) {
            const result = await (0, serverBuilder_1.generateProfessionalServer)(message.guild, true);
            await message.reply(`Setup concluido: ${Object.keys(result.roles).length} cargos, ${Object.keys(result.categories).length} categorias e ${Object.keys(result.textChannels).length} canais.`);
            return;
        }
        (0, config_1.getGuildConfig)(message.guild.id);
        await message.reply({ embeds: [(0, menu_1.buildStatusPage)(message.guild.id)] });
    }
};
