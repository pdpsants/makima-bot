"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const discord_js_1 = require("discord.js");
const config_1 = require("../systems/config");
const verification_1 = require("../systems/verification");
exports.command = {
    name: "verificacao",
    aliases: ["verify", "verificar"],
    description: "Configura verificacao por botao.",
    usage: "mk!verificacao cargo @role | painel #canal | on | off",
    guildOnly: true,
    permissions: [discord_js_1.PermissionFlagsBits.ManageGuild],
    async execute(message, args) {
        if (!message.guild)
            return;
        const sub = args[0]?.toLowerCase() ?? "status";
        if (["on", "off"].includes(sub)) {
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.verification.enabled = sub === "on"; });
            await message.reply(`Verificacao ${sub === "on" ? "ativada" : "desativada"}.`);
            return;
        }
        if (sub === "cargo") {
            const role = message.mentions.roles.first();
            if (!role) {
                await message.reply("Marque o cargo de verificado.");
                return;
            }
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.verification.enabled = true; draft.verification.roleId = role.id; });
            await message.reply(`Cargo definido: ${role}.`);
            return;
        }
        if (sub === "painel") {
            const channel = message.mentions.channels.first() ?? message.channel;
            if (channel.type !== discord_js_1.ChannelType.GuildText)
                return;
            (0, config_1.updateGuildConfig)(message.guild.id, (draft) => { draft.verification.enabled = true; draft.verification.channelId = channel.id; });
            await channel.send((0, verification_1.buildVerificationPanel)());
            await message.reply(`Painel enviado em ${channel}.`);
            return;
        }
        await message.reply("Use `mk!verificacao cargo @role` ou `mk!verificacao painel #canal`.");
    }
};
