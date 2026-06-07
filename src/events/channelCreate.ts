import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"channelCreate"> = {
  name: "channelCreate",
  async execute(_client, channel) {
    await sendGuildLog(channel.guild, {
      title: "Canal criado",
      description: `Canal: ${channel}\nNome: ${channel.name}\nID: ${channel.id}`,
      color: 0x57f287
    });
  }
};
