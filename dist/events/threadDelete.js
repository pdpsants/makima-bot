"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "threadDelete",
    async execute(_client, thread) {
        await (0, logs_1.sendGuildLog)(thread.guild, {
            title: "Topico deletado",
            description: `Nome: ${thread.name}\nID: ${thread.id}`,
            color: 0xed4245
        });
    }
};
