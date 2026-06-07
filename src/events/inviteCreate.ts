import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"inviteCreate"> = {
  name: "inviteCreate",
  async execute(client, invite) {
    const guild = invite.guild?.id ? client.guilds.cache.get(invite.guild.id) ?? await client.guilds.fetch(invite.guild.id).catch(() => null) : null;
    await sendGuildLog(guild, {
      title: "Convite criado",
      description: `Codigo: ${invite.code}\nCanal: ${invite.channel ?? "desconhecido"}\nUsos maximos: ${invite.maxUses || "ilimitado"}`,
      color: 0x57f287
    });
  }
};
