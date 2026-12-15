// Each card face must satisfy both the received shot and the landing zone.
export const replies = {
  short_serv: ["drive", "block", "lift", "attack"],
  long_serv: ["clear", "drop", "slice", "smash"],
  drop: ["drop", "lift", "rush", "drive"],
  lift: ["clear", "drop", "slice", "smash"],
  drive: ["drive", "block", "lift", "attack", "defense", "drop"],
  block: ["drop", "lift", "rush"],
  clear: ["clear", "slice", "smash", "drop"],
  slice: ["drop", "lift", "drive"],
  smash: ["defense", "block", "lift"],
  rush: ["block", "lift", "defense", "drive"],
  attack: ["block", "lift", "defense", "drive"],
  defense: ["clear", "drop", "slice", "smash"],
} as const;

export type Shot = keyof typeof replies;
export function isReply(shot: string, response: string) {
  const allowed: readonly string[] | undefined = replies[shot as Shot];
  return allowed?.includes(response) ?? false;
}
