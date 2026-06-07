"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "channelCreate",
    async execute(_client, channel) {
        await (0, logs_1.sendGuildLog)(channel.guild, {
            title: "Canal criado",
            description: `Canal: ${channel}\nNome: ${channel.name}\nID: ${channel.id}`,
            color: 0x57f287
        });
    }
};
