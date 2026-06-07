"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const config_1 = require("../systems/config");
exports.command = {
    name: "prefixo",
    aliases: ["prefix"],
    description: "Altera o prefixo do servidor.",
    usage: "mk!prefixo <novo>",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageGuild],
    async execute(message, args) {
        if (!message.guild)
            return;
        const current = (0, config_1.getGuildConfig)(message.guild.id).prefix;
        const next = args[0];
        if (!next) {
            await message.reply(`Prefixo atual: \`${current}\``);
            return;
        }
        if (next.length > 5) {
            await message.reply("Use um prefixo com no maximo 5 caracteres.");
            return;
        }
        (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.prefix = next; });
        await message.reply(`Prefixo atualizado para \`${next}\`.`);
    }
};
