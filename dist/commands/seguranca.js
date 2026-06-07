"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const config_1 = require("../systems/config");
function toggle(value) {
    if (["on", "ativar", "ligar"].includes(value?.toLowerCase() ?? ""))
        return true;
    if (["off", "desativar", "desligar"].includes(value?.toLowerCase() ?? ""))
        return false;
    return null;
}
exports.command = {
    name: "seguranca",
    aliases: ["security"],
    description: "Configura anti-flood e anti-raid.",
    usage: "mk!seguranca status | antiflood on | antiraid on",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageGuild],
    async execute(message, args) {
        if (!message.guild)
            return;
        const sub = args[0]?.toLowerCase() ?? "status";
        if (sub === "status") {
            const config = (0, config_1.getGuildConfig)(message.guild.id).security;
            await message.reply({ embeds: [new discord_js_1.EmbedBuilder().setColor("#7b2cff").setTitle("Seguranca").addFields({ name: "Anti-flood", value: config.antiFlood.enabled ? "Ativo" : "Off", inline: true }, { name: "Anti-raid", value: config.antiRaid.enabled ? "Ativo" : "Off", inline: true })] });
            return;
        }
        const enabled = toggle(args[1]);
        if (enabled === null) {
            await message.reply("Use `mk!seguranca antiflood on|off` ou `mk!seguranca antiraid on|off`.");
            return;
        }
        (0, config_1.updateGuildConfig)(message.guild.id, (draft) => {
            if (sub === "antiflood")
                draft.security.antiFlood.enabled = enabled;
            if (sub === "antiraid")
                draft.security.antiRaid.enabled = enabled;
        });
        await message.reply(`${sub} ${enabled ? "ativado" : "desativado"}.`);
    }
};
