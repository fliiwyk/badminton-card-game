// Each card face must satisfy both the received shot and the landing zone.
export const replies = {
  short_serv: ["drive", "block", "lob", "attack"],
  long_serv: ["clear", "drop", "slice", "smash"],
  drop: ["netDrop", "lift", "rush", "drive"],
  netDrop: ["netDrop", "lift", "rush"],
  lift: ["clear", "drop", "slice", "smash"],
  lob: ["clear", "drop", "slice", "smash"],
  drive: ["drive", "block", "lob", "attack", "defense", "drop"],
  block: ["netDrop", "lift", "rush"],
  clear: ["clear", "slice", "smash", "drop"],
  slice: ["netDrop", "lift", "drive"],
  smash: ["defense", "block", "lob", "lift"],
  rush: ["block", "lob", "lift", "defense", "drive"],
  attack: ["block", "lob", "lift", "defense", "drive"],
  defense: ["clear", "drop", "slice", "smash"],
} as const;

export type Shot = keyof typeof replies;
export function isReply(shot: string, response: string) {
  const allowed: readonly string[] | undefined = replies[shot as Shot];
  return allowed?.includes(response) ?? false;
}
