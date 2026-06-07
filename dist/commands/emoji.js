"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
exports.command = {
    name: "emoji",
    aliases: ["emojis", "emote"],
    description: "Adiciona, lista e remove emojis personalizados.",
    usage: "mk!emoji add nome <url|anexo> | list | remove nome",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageGuildExpressions],
    async execute(message, args) {
        if (!message.guild)
            return;
        const sub = args[0]?.toLowerCase() ?? "list";
        if (sub === "list") {
            await message.reply(message.guild.emojis.cache.size ? message.guild.emojis.cache.map((emoji) => `${emoji} \`${emoji.name}\``).slice(0, 40).join("\n") : "Nenhum emoji personalizado.");
            return;
        }
        if (sub === "add") {
            const name = args[1];
            const source = args.find((item) => /^https?:\/\//i.test(item)) ?? message.attachments.first()?.url;
            if (!name || !source) {
                await message.reply("Use `mk!emoji add nome <url>` ou anexe imagem.");
                return;
            }
            const emoji = await message.guild.emojis.create({ attachment: source, name, reason: `Criado por ${message.author.tag}` }).catch(() => null);
            await message.reply(emoji ? `Emoji criado: ${emoji}` : "Nao consegui criar o emoji.");
            return;
        }
        if (["remove", "delete"].includes(sub)) {
            const query = args[1];
            const emoji = message.guild.emojis.cache.get(query ?? "") ?? message.guild.emojis.cache.find((item) => item.name === query);
            if (!emoji) {
                await message.reply("Emoji nao encontrado.");
                return;
            }
            await emoji.delete(`Removido por ${message.author.tag}`);
            await message.reply("Emoji removido.");
        }
    }
};
