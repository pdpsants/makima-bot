"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const config_1 = require("../systems/config");
const menu_1 = require("../systems/menu");
exports.command = {
    name: "menu",
    aliases: ["painelbot", "dashboard"],
    description: "Envia o menu interativo principal.",
    usage: "mk!menu",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageGuild],
    async execute(message) {
        if (!message.guild || !("send" in message.channel))
            return;
        await message.channel.send((0, menu_1.buildMainMenu)((0, config_1.getGuildConfig)(message.guild.id).prefix));
    }
};
