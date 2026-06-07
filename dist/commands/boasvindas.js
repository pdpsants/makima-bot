"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const config_1 = require("../systems/config");
exports.command = {
    name: "boasvindas",
    aliases: ["welcome", "bv"],
    description: "Configura boas-vindas e cargo automatico.",
    usage: "mk!boasvindas canal #canal | mensagem <texto> | cargo @role | on | off",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageGuild],
    async execute(message, args) {
        if (!message.guild)
            return;
        const sub = args[0]?.toLowerCase() ?? "status";
        if (["on", "off"].includes(sub)) {
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.welcome.enabled = sub === "on"; });
            await message.reply(`Boas-vindas ${sub === "on" ? "ativadas" : "desativadas"}.`);
            return;
        }
        if (sub === "canal") {
            const channel = message.mentions.channels.first();
            if (!channel || channel.type !== discord_js_1.ChannelType.GuildText) {
                await message.reply("Marque um canal de texto.");
                return;
            }
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.welcome.enabled = true; draft.welcome.channelId = channel.id; });
            await message.reply(`Canal definido: ${channel}.`);
            return;
        }
        if (sub === "mensagem") {
            const text = args.slice(1).join(" ").trim();
            if (!text) {
                await message.reply("Use `{user}`, `{server}` e `{members}` na mensagem.");
                return;
            }
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.welcome.message = text; });
            await message.reply("Mensagem atualizada.");
            return;
        }
        if (sub === "cargo") {
            const role = message.mentions.roles.first();
            if (!role) {
                await message.reply("Marque um cargo.");
                return;
            }
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.welcome.autoRoleId = role.id; });
            await message.reply(`Cargo automatico definido: ${role}.`);
            return;
        }
        await message.reply("Use `mk!boasvindas canal #canal`, `mensagem`, `cargo`, `on` ou `off`.");
    }
};
