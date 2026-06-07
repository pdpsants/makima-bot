import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"roleCreate"> = {
  name: "roleCreate",
  async execute(_client, role) {
    await sendGuildLog(role.guild, {
      title: "Cargo criado",
      description: `${role} (${role.name})\nID: ${role.id}`,
      color: 0x57f287
    });
  }
};
