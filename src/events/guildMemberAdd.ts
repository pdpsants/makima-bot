import { BotEvent } from "../structs/types/events";
import { updateCounters } from "../systems/counters";
import { sendGuildLog } from "../systems/logs";
import { handleAntiRaid } from "../systems/security";
import { sendWelcome } from "../systems/welcome";

export const event: BotEvent<"guildMemberAdd"> = {
  name: "guildMemberAdd",
  async execute(_client, member) {
    await handleAntiRaid(member);
    await updateCounters(member.guild);
    await sendWelcome(member);
    await sendGuildLog(member.guild, { title: "Membro entrou", description: `${member.user.tag} entrou no servidor.`, color: 0x2cff8f });
  }
};
