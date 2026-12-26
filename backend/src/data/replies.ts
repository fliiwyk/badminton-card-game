// Each card face must satisfy both the received shot and the landing zone.
export const replies = {
  short_serv: ["drive", "block", "lob", "attack"],
  long_serv: ["clear", "drop", "slice", "smash"],
  drop: ["netDrop", "spin", "lift", "rush", "drive"],
  netDrop: ["netDrop", "spin", "lift", "rush", "drive"],
  // A spinning shuttle stays too close to the net for a flat drive.
  spin: ["netDrop", "spin", "lift", "rush"],
  lift: ["clear", "drop", "slice", "smash"],
  lob: ["clear", "drop", "slice", "smash"],
  drive: ["drive", "block", "lob", "attack", "defense", "drop"],
  block: ["netDrop", "spin", "lift", "rush"],
  clear: ["clear", "slice", "smash", "drop"],
  slice: ["netDrop", "spin", "lift", "drive"],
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
