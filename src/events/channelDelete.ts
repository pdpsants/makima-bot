import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"channelDelete"> = {
  name: "channelDelete",
  async execute(_client, channel) {
    if (!("guild" in channel)) return;
    await sendGuildLog(channel.guild, {
      title: "Canal deletado",
      description: `Nome: ${channel.name}\nID: ${channel.id}`,
      color: 0xed4245
    });
  }
};
