import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"inviteDelete"> = {
  name: "inviteDelete",
  async execute(client, invite) {
    const guild = invite.guild?.id ? client.guilds.cache.get(invite.guild.id) ?? await client.guilds.fetch(invite.guild.id).catch(() => null) : null;
    await sendGuildLog(guild, {
      title: "Convite deletado",
      description: `Codigo: ${invite.code}\nCanal: ${invite.channel ?? "desconhecido"}`,
      color: 0xed4245
    });
  }
};
