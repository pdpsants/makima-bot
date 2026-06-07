"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.event = void 0;
const logs_1 = require("../systems/logs");
exports.event = {
    name: "channelDelete",
    async execute(_client, channel) {
        if (!("guild" in channel))
            return;
        await (0, logs_1.sendGuildLog)(channel.guild, {
            title: "Canal deletado",
            description: `Nome: ${channel.name}\nID: ${channel.id}`,
            color: 0xed4245
        });
    }
};
