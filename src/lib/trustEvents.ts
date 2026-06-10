export interface TrustEvent {
  hash: string;
  type: string;
  actor: string;
  timestamp: string;
}

function h(n: number): string {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 16).toString(16)).join("");
}

export function makeTrustEvent(): TrustEvent {
  const types = [
    "message.sent",
    "message.sent",
    "identity.verified",
    "agent.action",
    "document.signed",
    "agent.escalation",
    "thread.joined",
    "message.sent",
  ];
  return {
    hash: `0x${h(8)}...`,
    type: types[Math.floor(Math.random() * types.length)],
    actor: `did:veri0x:0x${h(6)}...`,
    timestamp: new Date().toISOString().replace(/\.\d+Z$/, "Z"),
  };
}

export const SEED_EVENTS: TrustEvent[] = Array.from({ length: 5 }, makeTrustEvent);
