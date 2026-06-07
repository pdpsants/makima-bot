"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "threadCreate",
    async execute(_client, thread) {
        await (0, logs_1.sendGuildLog)(thread.guild, {
            title: "Topico criado",
            description: `Topico: ${thread}\nNome: ${thread.name}\nID: ${thread.id}`,
            color: 0x57f287
        });
    }
};
