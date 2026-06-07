"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "emojiDelete",
    async execute(_client, emoji) {
        await (0, logs_1.sendGuildLog)(emoji.guild, {
            title: "Emoji deletado",
            description: `Nome: ${emoji.name ?? "sem nome"}\nID: ${emoji.id}`,
            color: 0xed4245
        });
    }
};
