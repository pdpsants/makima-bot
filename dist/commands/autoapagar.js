"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const config_1 = require("../systems/config");
exports.command = {
    name: "autoapagar",
    aliases: ["apagarcmd", "deletecmd"],
    description: "Liga/desliga apagar mensagem do comando apos aplicar.",
    usage: "mk!autoapagar on|off",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageGuild],
    async execute(message, args) {
        if (!message.guild)
            return;
        const value = args[0]?.toLowerCase();
        if (!["on", "off"].includes(value ?? "")) {
            await message.reply(`Autoapagar esta ${(0, config_1.getGuildConfig)(message.guild.id).commands.deleteAfterUse ? "ativo" : "off"}.`);
            return;
        }
        (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.commands.deleteAfterUse = value === "on"; });
        await message.reply(`Autoapagar ${value === "on" ? "ativado" : "desativado"}.`);
    }
};
