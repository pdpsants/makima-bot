"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const config_1 = require("../systems/config");
function normalizeHandle(value) {
    return value
        .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
        .replace(/^@/, "")
        .replace(/\?.*$/, "")
        .replace(/\/$/, "")
        .trim();
}
exports.command = {
    name: "instagram",
    aliases: ["insta", "ig"],
    description: "Salva perfil do Instagram ou cria embed de post.",
    usage: "mk!instagram set @perfil | mk!instagram @membro | mk!instagram post <link>",
    guildOnly: true,
    async execute(message, args) {
        if (!message.guild)
            return;
        const sub = args[0]?.toLowerCase();
        if (sub === "set") {
            const handle = normalizeHandle(args[1] ?? "");
            if (!handle) {
                await message.reply("Use `mk!instagram set @seuuser`.");
                return;
            }
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => {
                draft.instagram.profiles[message.author.id] = handle;
            });
            await message.reply(`Instagram salvo: https://instagram.com/${handle}`);
            return;
        }
        if (sub === "post") {
            const link = args[1];
            if (!link || !/^https?:\/\/(www\.)?instagram\.com\//i.test(link)) {
                await message.reply("Envie um link valido do Instagram.");
                return;
            }
            if (!("send" in message.channel)) {
                await message.reply("Nao consigo enviar neste canal.");
                return;
            }
            await message.channel.send(`Post do Instagram enviado por ${message.author}: ${link}`);
            await message.delete().catch(() => undefined);
            return;
        }
        const target = message.mentions.users.first() ?? message.author;
        const handle = (0, config_1.getGuildConfig)(message.guild.id).instagram.profiles[target.id];
        await message.reply(handle ? `${target}: https://instagram.com/${handle}` : `${target} ainda nao salvou Instagram.`);
    }
};
