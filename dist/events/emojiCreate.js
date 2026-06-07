"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "emojiCreate",
    async execute(_client, emoji) {
        await (0, logs_1.sendGuildLog)(emoji.guild, {
            title: "Emoji criado",
            description: `${emoji} ${emoji.name ?? "sem nome"}\nID: ${emoji.id}`,
            color: 0x57f287
        });
    }
};
