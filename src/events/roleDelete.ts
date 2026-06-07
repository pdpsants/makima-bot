import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"roleDelete"> = {
  name: "roleDelete",
  async execute(_client, role) {
    await sendGuildLog(role.guild, {
      title: "Cargo deletado",
      description: `Nome: ${role.name}\nID: ${role.id}`,
      color: 0xed4245
    });
  }
};
