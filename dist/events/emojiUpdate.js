"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "emojiUpdate",
    async execute(_client, oldEmoji, newEmoji) {
        if (oldEmoji.name === newEmoji.name)
            return;
        await (0, logs_1.sendGuildLog)(newEmoji.guild, {
            title: "Emoji atualizado",
            description: `${newEmoji}\nNome: ${oldEmoji.name ?? "sem nome"} -> ${newEmoji.name ?? "sem nome"}`,
            color: 0xffcc00
        });
    }
};
