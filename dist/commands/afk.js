"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = void 0;
const config_1 = require("../systems/config");
exports.command = {
    name: "afk",
    aliases: ["ausente"],
    description: "Marca voce como AFK e avisa quem te mencionar.",
    usage: "mk!afk [motivo]",
    guildOnly: true,
    async execute(message, args) {
        if (!message.guild)
            return;
        const reason = (args.join(" ") || "Ausente").slice(0, 180);
        (0, config_1.updateGuildConfig)(message.guild.id, (draft) => {
            draft.afk.users[message.author.id] = { reason, since: Date.now() };
        });
        await message.reply(`AFK ativado: ${reason}`);
    }
};
