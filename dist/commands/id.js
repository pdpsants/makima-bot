"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
exports.command = {
    name: "id",
    aliases: ["ids"],
    description: "Mostra IDs de usuario, cargo, canal ou servidor.",
    usage: "mk!id [@usuario/#canal/@cargo/server]",
    async execute(message, args) {
        if (args[0]?.toLowerCase() === "server" || args[0]?.toLowerCase() === "servidor") {
            await message.reply(message.guild ? `ID do servidor: \`${message.guild.id}\`` : "Esse comando precisa ser usado em servidor.");
            return;
        }
        const user = message.mentions.users.first();
        const channel = message.mentions.channels.first();
        const role = message.mentions.roles.first();
        const rawId = args[0]?.replace(/[<#@!&>]/g, "");
        if (user) {
            await message.reply(`ID de ${user}: \`${user.id}\``);
            return;
        }
        if (channel) {
            await message.reply(`ID de ${channel}: \`${channel.id}\``);
            return;
        }
        if (role) {
            await message.reply(`ID do cargo ${role}: \`${role.id}\``);
            return;
        }
        if (rawId) {
            await message.reply(`ID limpo: \`${rawId}\``);
            return;
        }
        await message.reply(`Seu ID: \`${message.author.id}\``);
    }
};
