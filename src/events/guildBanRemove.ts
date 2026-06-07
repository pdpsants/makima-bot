import { BotEvent } from "../structs/types/events";
import { sendGuildLog } from "../systems/logs";

export const event: BotEvent<"guildBanRemove"> = {
  name: "guildBanRemove",
  async execute(_client, ban) {
    await sendGuildLog(ban.guild, {
      title: "Usuario desbanido",
      description: `${ban.user.tag} (${ban.user.id}) foi removido da lista de banimentos.`,
      color: 0x57f287
    });
  }
};
