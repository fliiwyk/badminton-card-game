class Card {
  // Indique si la carte est jouable ou non
  constructor(id, type, isPlayable = false) {
    this.isPlayable = false;
    this.id = id;
    this.type = type;
    this.isPlayable = isPlayable;
  }
  getId() {
    return this.id;
  }
  getType() {
    return this.type;
  }
  setId(id) {
    this.id = id;
  }
  setType(type) {
    this.type = type;
  }
  toJSON() {
    return {
      id: this.id,
      type: this.type,
      isPlayable: this.isPlayable,
      class: "Card"
    };
  }
}
const replies = {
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
  defense: ["clear", "drop", "slice", "smash"]
};
function isReply(shot, response) {
  const allowed = replies[shot];
  return (allowed == null ? void 0 : allowed.includes(response)) ?? false;
}
class TechnicalShot extends Card {
  constructor(id, type, isPlayable, first_position, second_position, first_target, second_target, first_shot, second_shot) {
    super(id, type, isPlayable);
    this.first_position = first_position;
    this.second_position = second_position;
    this.first_target = first_target;
    this.second_target = second_target;
    this.first_shot = first_shot;
    this.second_shot = second_shot;
  }
  canPlayOnTechnical(card) {
    const shot = card.current_shot ?? "";
    return this.first_position === card.target && isReply(shot, this.first_shot) || this.second_position === card.target && isReply(shot, this.second_shot);
  }
  getfirstPosition() {
    return this.first_position;
  }
  getsecondPosition() {
    return this.second_position;
  }
  getfirstTarget() {
    return this.first_target;
  }
  getsecondTarget() {
    return this.second_target;
  }
  getfirstShot() {
    return this.first_shot;
  }
  getsecondShot() {
    return this.second_shot;
  }
  getCurrentShot() {
    return this.current_shot ?? "";
  }
  setCurrentShot(current_shot) {
    this.current_shot = current_shot;
  }
  setfirstPosition(first_position) {
    this.first_position = first_position;
  }
  setsecondPosition(second_position) {
    this.second_position = second_position;
  }
  setfirstTarget(first_target) {
    this.first_target = first_target;
  }
  setsecondTarget(second_target) {
    this.second_target = second_target;
  }
  setfirstShot(first_shot) {
    this.first_shot = first_shot;
  }
  setsecondShot(second_shot) {
    this.second_shot = second_shot;
  }
  setWinningShot(current_shot) {
    this.current_shot = current_shot;
  }
  toJSON() {
    return {
      id: this.id,
      type: this.type,
      isPlayable: this.isPlayable,
      class: "TechnicalShot",
      first_position: this.first_position,
      second_position: this.second_position,
      first_target: this.first_target,
      second_target: this.second_target,
      first_shot: this.first_shot,
      second_shot: this.second_shot,
      current_shot: this.current_shot,
      target: this.target
    };
  }
}
class SpecialCard extends Card {
  constructor(id, type, isPlayable, description) {
    super(id, type, isPlayable);
    this.description = description;
  }
  isCardPlayable(card) {
    if (card instanceof SpecialCard) {
      return this.description === "calledOut" && (card.description === "winPoint" || card.description === "winningSmash");
    } else if (card instanceof TechnicalShot) {
      if (this.getDescription() === "serveOut") {
        return card.getType() === "serve";
      } else if (this.getDescription() === "winningSmash") {
        return card.current_shot === "clear" || card.current_shot === "lob" || card.current_shot === "lift" || card.current_shot === "defense" || card.current_shot === "long_serv";
      } else if (this.getDescription() === "joker") {
        return card.getType() === "technical" || card.getType() === "serve";
      } else if (this.getDescription() === "challenge") {
        return card.getType() === "technical";
      } else if (this.getDescription() === "winPoint") {
        return false;
      }
    }
    return false;
  }
  getDescription() {
    return this.description;
  }
  setDescription(description) {
    this.description = description;
  }
  effectActivated() {
    console.log("Effect activated");
  }
  toJSON() {
    return {
      id: this.id,
      type: this.type,
      isPlayable: this.isPlayable,
      description: this.description,
      class: "SpecialCard"
    };
  }
}
const allCards = [
  //serves
  new TechnicalShot(1, "serve", false, "midLeft", "midRight", "midLeft", "midRight", "short_serv", "short_serv"),
  new TechnicalShot(2, "serve", false, "midLeft", "midRight", "longLeft", "longRight", "long_serv", "long_serv"),
  new TechnicalShot(3, "serve", false, "midLeft", "midRight", "midLeft", "longRight", "short_serv", "long_serv"),
  new TechnicalShot(4, "serve", false, "midLeft", "midRight", "longLeft", "midRight", "long_serv", "short_serv"),
  new TechnicalShot(5, "technical", false, "longLeft", "longRight", "shortLeft", "shortRight", "slice", "slice"),
  new TechnicalShot(6, "technical", false, "longLeft", "longRight", "longLeft", "shortLeft", "clear", "drop"),
  new TechnicalShot(7, "technical", false, "shortLeft", "midRight", "shortRight", "midLeft", "spin", "attack"),
  new TechnicalShot(8, "technical", false, "shortRight", "midRight", "shortRight", "midLeft", "netDrop", "drop"),
  new TechnicalShot(9, "technical", false, "longLeft", "longRight", "longLeft", "longRight", "clear", "clear"),
  new TechnicalShot(10, "technical", false, "shortLeft", "shortRight", "longLeft", "longRight", "lift", "lift"),
  new TechnicalShot(11, "technical", false, "midLeft", "midRight", "midRight", "longLeft", "smash", "smash"),
  new TechnicalShot(12, "technical", false, "longLeft", "midRight", "midLeft", "longRight", "smash", "smash"),
  new TechnicalShot(13, "technical", false, "shortLeft", "longRight", "shortLeft", "longRight", "netDrop", "clear"),
  new TechnicalShot(14, "technical", false, "midLeft", "midRight", "shortLeft", "midRight", "block", "drive"),
  new TechnicalShot(15, "technical", false, "longLeft", "longRight", "midLeft", "longRight", "defense", "defense"),
  new TechnicalShot(16, "technical", false, "midLeft", "longRight", "longLeft", "shortLeft", "lob", "drop"),
  new TechnicalShot(17, "technical", false, "shortLeft", "midRight", "midRight", "midLeft", "rush", "attack"),
  new TechnicalShot(18, "technical", false, "midLeft", "midRight", "longRight", "longLeft", "lob", "defense"),
  new TechnicalShot(19, "technical", false, "shortLeft", "shortRight", "shortLeft", "midRight", "netDrop", "drive"),
  new TechnicalShot(20, "technical", false, "longLeft", "longRight", "shortLeft", "midRight", "drop", "drive"),
  new TechnicalShot(21, "technical", false, "longLeft", "midRight", "midLeft", "shortRight", "slice", "block"),
  new TechnicalShot(22, "technical", false, "midLeft", "shortRight", "midRight", "shortLeft", "attack", "netDrop"),
  new TechnicalShot(23, "technical", false, "midLeft", "shortRight", "shortLeft", "midLeft", "block", "drive"),
  new TechnicalShot(24, "technical", false, "longLeft", "longRight", "longRight", "shortLeft", "clear", "drop"),
  new TechnicalShot(25, "technical", false, "longLeft", "shortRight", "midRight", "shortRight", "drop", "spin"),
  new TechnicalShot(26, "technical", false, "longLeft", "midRight", "midLeft", "shortRight", "slice", "block"),
  new TechnicalShot(27, "technical", false, "shortLeft", "longRight", "midRight", "midLeft", "drive", "drop"),
  new TechnicalShot(28, "technical", false, "longLeft", "longRight", "longRight", "midLeft", "defense", "defense"),
  new TechnicalShot(29, "technical", false, "longLeft", "longRight", "shortRight", "longLeft", "drop", "clear"),
  new TechnicalShot(30, "technical", false, "midLeft", "midRight", "shortRight", "shortLeft", "drop", "drop"),
  new TechnicalShot(31, "technical", false, "midLeft", "shortRight", "midLeft", "longLeft", "drive", "lift"),
  new TechnicalShot(32, "technical", false, "shortLeft", "shortRight", "midLeft", "shortLeft", "rush", "spin"),
  new TechnicalShot(33, "technical", false, "shortLeft", "shortRight", "longRight", "midLeft", "lift", "drive"),
  new TechnicalShot(34, "technical", false, "midLeft", "midRight", "longLeft", "longRight", "lob", "lob"),
  new TechnicalShot(35, "technical", false, "shortLeft", "shortRight", "midLeft", "longRight", "rush", "lift"),
  new TechnicalShot(36, "technical", false, "midLeft", "midRight", "midLeft", "shortLeft", "defense", "block"),
  new TechnicalShot(37, "technical", false, "longRight", "shortRight", "midRight", "longLeft", "slice", "rush"),
  new TechnicalShot(38, "technical", false, "longLeft", "midRight", "shortRight", "midRight", "drop", "smash"),
  new TechnicalShot(39, "technical", false, "longLeft", "shortRight", "shortRight", "longRight", "drop", "lift"),
  new TechnicalShot(40, "technical", false, "longLeft", "shortRight", "longRight", "midRight", "clear", "drive"),
  new TechnicalShot(41, "technical", false, "shortLeft", "shortRight", "longRight", "longLeft", "rush", "lift"),
  new TechnicalShot(42, "technical", false, "midLeft", "midRight", "midRight", "shortLeft", "defense", "block"),
  new TechnicalShot(43, "technical", false, "shortLeft", "longLeft", "shortLeft", "midLeft", "spin", "slice"),
  new TechnicalShot(44, "technical", false, "longRight", "midRight", "longRight", "midLeft", "clear", "drive"),
  new TechnicalShot(45, "technical", false, "shortLeft", "midLeft", "shortRight", "shortLeft", "netDrop", "block"),
  // special cards
  new SpecialCard(46, "special", false, "winPoint"),
  new SpecialCard(47, "special", false, "winPoint"),
  new SpecialCard(48, "special", false, "challenge"),
  new SpecialCard(49, "special", false, "calledOut"),
  new SpecialCard(50, "special", false, "calledOut"),
  new SpecialCard(51, "special", false, "joker"),
  new SpecialCard(52, "special", false, "serveOut"),
  new SpecialCard(53, "special", false, "winningSmash")
];
const label = {
  short_serv: "Service court",
  long_serv: "Service long",
  drop: "Amorti",
  netDrop: "Contre-amorti",
  spin: "Spin",
  clear: "Dégagé",
  lob: "Lob",
  lift: "Lift",
  block: "Bloc",
  smash: "Smash",
  defense: "Défense",
  drive: "Mi-court",
  rush: "Rush",
  slice: "Slice",
  attack: "Attaque",
  serveOut: "Faute de service",
  winningSmash: "Smash gagnant",
  winPoint: "Point gagnant",
  calledOut: "Challenge OUT",
  challenge: "Challenge",
  joker: "Joker"
};
function shotName(move, _from, winPoint) {
  const name = label[move];
  if (winPoint === void 0) return name;
  return name + (move === "defense" || move === "attack" ? " gagnante" : " gagnant");
}
function unseenCards(turn, ids) {
  const seen = /* @__PURE__ */ new Set([...turn.hand, ...turn.pile]);
  let remaining = turn.stock;
  for (let i = turn.history.length - 1; i >= 0; i--) {
    const entry = turn.history[i];
    if (entry.move !== "point" && entry.move !== "let") continue;
    if (entry.set !== turn.set || !entry.played || entry.played.length > remaining) break;
    for (const id of entry.played) seen.add(id);
    remaining -= entry.played.length;
  }
  return { unseen: new Set(ids.filter((id) => !seen.has(id))), unknownStock: remaining };
}
function blocked(total, hits, sample) {
  if (!hits) return 1;
  if (sample > total - hits) return 0;
  let chance = 1;
  for (let i = 0; i < sample; i++) chance *= 1 - hits / (total - i);
  return chance;
}
function createOpponent(cards2, legal2) {
  const deck = Object.values(cards2).filter(([f]) => f.move !== "short_serv" && f.move !== "long_serv");
  const ids = deck.map(([f]) => f.id);
  const faces = deck.flat();
  const replies2 = new Map(faces.map((top) => [top, faces.filter((f) => legal2(top, f))]));
  const outs = faces.filter((f) => f.move === "calledOut");
  function easiest(turn) {
    const regular = turn.moves.filter((f) => f.from);
    const returns = regular.map(
      (face) => new Set(replies2.get(face).map((f) => f.id).filter((id) => !turn.hand.includes(id))).size
    );
    const most = Math.max(...returns);
    return regular.filter((_, i) => returns[i] === most);
  }
  function expert(turn) {
    const { unseen, unknownStock } = unseenCards(turn, ids);
    const hand = new Set(turn.hand);
    const outCount = outs.filter((f) => unseen.has(f.id)).length;
    const winner = blocked(unseen.size, outCount, turn.opposingCount);
    const reserve = turn.decisive ? 0 : 0.1;
    const combo = outCount ? winner - reserve : 1;
    let best = -Infinity;
    let choice = { face: turn.moves[0] };
    for (const face of turn.moves) {
      if (face.move === "winningSmash") {
        if (winner > best) {
          best = winner;
          choice = { face };
        }
        continue;
      }
      if (face.move === "challenge") {
        const value2 = 0.5 - reserve;
        if (value2 > best) {
          best = value2;
          choice = { face };
        }
        continue;
      }
      const returns = replies2.get(face).filter((f) => unseen.has(f.id));
      const hits = new Set(returns.map((f) => f.id)).size;
      const noReturn = blocked(unseen.size, hits, turn.opposingCount + Math.min(3, unknownStock));
      const covered = returns.filter(
        (f) => replies2.get(f).some((r) => r.id !== face.id && r.move !== "challenge" && hand.has(r.id))
      );
      const followUp = covered.length / Math.max(1, returns.length);
      const value = noReturn + (1 - noReturn) * (0.18 + 0.48 * followUp) - (face.move === "joker" ? reserve : 0);
      if (value > best) {
        best = value;
        choice = { face };
      }
      if (face.from && turn.bonus !== void 0 && combo > best) {
        best = combo;
        choice = { face, bonus: turn.bonus };
      }
    }
    return choice;
  }
  return (turn, difficulty, random) => {
    const pick = (list) => list[Math.floor(random() * list.length)];
    if (difficulty === "beginner") {
      const easy = random() < 0.5 ? easiest(turn) : [];
      const face = pick(easy.length ? easy : turn.moves);
      return { face, bonus: face.from && random() < 0.1 ? turn.bonus : void 0 };
    }
    const certain = turn.moves.find((f) => f.move === "calledOut" || f.move === "serveOut");
    if (certain) return { face: certain };
    if (difficulty === "expert") return expert(turn);
    const smash = turn.moves.find((f) => f.move === "winningSmash");
    if (smash) return { face: smash };
    const regular = turn.moves.filter((f) => f.from);
    if (regular.length) return { face: pick(regular), bonus: turn.bonus };
    return { face: turn.moves.find((f) => f.move !== "challenge") ?? turn.moves[0] };
  };
}
const formats = [5, 8, 15];
const caps = { 5: 10, 8: 15, 15: 21 };
const setCap = (goal) => caps[goal] ?? 21;
const letsPerSet = 1;
const cards = {};
for (const c of allCards) {
  const id = c.id;
  if ("first_shot" in c) {
    cards[id] = [
      { id, move: c.first_shot, from: c.first_position, to: c.first_target },
      { id, move: c.second_shot, from: c.second_position, to: c.second_target }
    ];
  } else {
    cards[id] = [{ id, move: c.description }];
  }
}
function shuffle(input) {
  const copy = [...input];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
const other = (side) => side === 0 ? 1 : 0;
const isService = (face) => face.move === "short_serv" || face.move === "long_serv";
const canChallenge = (face) => face.winPoint !== void 0 || face.move === "winningSmash";
function legal(top, face) {
  var _a;
  if (isService(face) || face.move === "winPoint") return false;
  if (canChallenge(top)) return face.move === "calledOut";
  if (top.move === "joker") return !!((_a = face.from) == null ? void 0 : _a.startsWith("mid"));
  if (!top.to) return false;
  switch (face.move) {
    case "serveOut":
      return isService(top);
    case "calledOut":
      return false;
    case "challenge":
      return !isService(top);
    case "joker":
      return true;
    case "winningSmash":
      return ["clear", "lob", "lift", "defense", "long_serv"].includes(top.move);
    default:
      return face.from === top.to && isReply(top.move, face.move);
  }
}
function options(g, id) {
  return cards[id].filter((f) => legal(g.top, f));
}
function plays(g) {
  return g.hands[g.turn].flatMap((id) => options(g, id));
}
function startRally(g) {
  const service = g.services.shift();
  g.services.push(service);
  g.top = cards[service][g.scores[g.server] % 2 === 0 ? 1 : 0];
  g.turn = other(g.server);
  g.draws = 0;
  g.phase = "rally";
  g.pointReason = "";
  g.history.push({ player: g.server, move: g.top.move, from: g.top.from, zone: g.top.to });
  checkBlocked(g);
}
function newGame(goal = 15, intro = false, server = 1) {
  const opening = intro ? [9, 15, 12, 16, 5, 46, 51] : [];
  const ids = allCards.filter((c) => c.type !== "serve").map((c) => c.id);
  const deck = shuffle(ids.filter((id) => !opening.includes(id)));
  const hands = [intro ? opening : deck.splice(0, 7), deck.splice(0, 7)];
  const g = {
    hands,
    deck,
    services: intro ? [2, ...shuffle([1, 3, 4])] : shuffle([1, 2, 3, 4]),
    pile: [],
    scores: [0, 0],
    sets: [],
    goal,
    turn: 0,
    top: cards[2][1],
    draws: 0,
    lets: [letsPerSet, letsPerSet],
    server,
    phase: "rally",
    pointReason: "",
    history: []
  };
  startRally(g);
  return g;
}
function drawsLeft(g) {
  return Math.max(0, Math.min(3 - g.draws, g.deck.length));
}
function setWins(sets) {
  const wins = [0, 0];
  for (const [a, b] of sets) wins[a > b ? 0 : 1]++;
  return wins;
}
function hasWon(score, opponent, goal) {
  return score >= goal && (score - opponent >= 2 || score >= setCap(goal));
}
function point(g, winner, reason) {
  g.scores[winner]++;
  g.server = winner;
  g.pointReason = reason;
  g.history.push({
    player: winner,
    move: "point",
    score: g.scores.join(" – "),
    set: g.sets.length + 1,
    played: g.pile
  });
  g.phase = "point";
  if (hasWon(g.scores[winner], g.scores[other(winner)], g.goal)) {
    g.sets = [...g.sets, g.scores];
    g.phase = setWins(g.sets)[winner] === 2 ? "over" : "set";
  }
}
function replayRally(g, reason) {
  g.lets[g.turn]--;
  g.pointReason = reason + " · Let";
  g.history.push({
    player: g.turn,
    move: "let",
    score: g.scores.join(" – "),
    set: g.sets.length + 1,
    played: g.pile
  });
  g.phase = "let";
}
function checkBlocked(g) {
  if (plays(g).length) return;
  if (canChallenge(g.top)) {
    point(g, other(g.turn), shotName(g.top.move, g.top.from, g.top.winPoint) + " · Aucun Challenge OUT");
  } else if (drawsLeft(g) === 0) {
    const reason = g.draws === 3 ? "Trois pioches sans réponse" : "Pioche épuisée";
    if (g.lets[g.turn] > 0) replayRally(g, reason);
    else point(g, other(g.turn), reason);
  }
}
function refill(hand, deck) {
  while (hand.length < 7 && deck.length) hand.push(deck.shift());
}
function step(game, action, random = Math.random) {
  var _a, _b;
  if (action.type === "next" && game.phase === "set") {
    const next = newGame(game.goal, false, game.server);
    return { ...next, sets: game.sets, history: [...game.history, ...next.history] };
  }
  const g = {
    ...game,
    scores: [...game.scores],
    hands: [[...game.hands[0]], [...game.hands[1]]],
    deck: [...game.deck],
    services: [...game.services],
    pile: [...game.pile],
    history: [...game.history],
    // A match started before this rule gets its Lets when it resumes.
    lets: [...game.lets ?? [letsPerSet, letsPerSet]]
  };
  if (action.type === "next") {
    if (g.phase !== "point" && g.phase !== "let") return game;
    g.deck.push(...shuffle(g.pile));
    g.pile = [];
    for (const hand2 of g.hands) refill(hand2, g.deck);
    startRally(g);
    return g;
  }
  if (g.phase !== "rally") return game;
  const p = g.turn, hand = g.hands[p];
  if (action.type === "draw") {
    if (plays(g).length || !drawsLeft(g)) return game;
    hand.push(g.deck.shift());
    g.draws++;
    g.history.push({ player: p, move: "draw" });
    checkBlocked(g);
  } else if (action.type === "play") {
    const i = hand.indexOf(action.card);
    const face = (_a = cards[action.card]) == null ? void 0 : _a[action.face];
    if (i === -1 || !face || !legal(g.top, face)) return game;
    const bonus = action.winPoint;
    if (bonus !== void 0 && (!hand.includes(bonus) || ((_b = cards[bonus]) == null ? void 0 : _b[0].move) !== "winPoint" || !face.from))
      return game;
    hand.splice(i, 1);
    g.pile.push(face.id);
    if (bonus !== void 0) {
      hand.splice(hand.indexOf(bonus), 1);
      g.pile.push(bonus);
    }
    const call = face.move !== "challenge" ? void 0 : random() < 0.5 ? "out" : "in";
    g.top = face.move === "winningSmash" ? { ...face, smashFrom: game.top.to } : call ? { ...face, call } : bonus === void 0 ? face : { ...face, winPoint: bonus };
    g.history.push({
      player: p,
      move: face.move,
      from: face.from,
      zone: face.to,
      winPoint: bonus,
      ...call && { call }
    });
    refill(hand, g.deck);
    g.turn = other(p);
    g.draws = 0;
    switch (face.move) {
      case "serveOut":
        point(g, p, "Faute de service");
        break;
      case "calledOut":
        point(
          g,
          p,
          "Challenge OUT sur " + shotName(game.top.move, game.top.from, game.top.winPoint).toLowerCase()
        );
        break;
      case "challenge":
        point(
          g,
          call === "out" ? p : other(p),
          "Challenge sur " + shotName(game.top.move).toLowerCase() + " · " + call.toUpperCase()
        );
        break;
      default:
        checkBlocked(g);
    }
  }
  return g;
}
createOpponent(cards, legal);
const minute = 6e4;
const lifetime = 30 * minute;
const grace = 25e3;
const left = -1;
const tossing = 3;
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const codePattern = /^[A-HJ-NP-Z2-9]{12}$/;
const pickCode = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => alphabet[n % 32]).join("");
const json = (body, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
function fail(status, message) {
  throw json({ error: message }, status);
}
function nameOf(value) {
  const name = typeof value === "string" ? value.normalize("NFC").trim().replace(/ +/g, " ") : "";
  if (!/^[\p{L}\p{N}][\p{L}\p{N} ._’-]{0,11}$/u.test(name) || /^(vous|ordinateur)$/i.test(name))
    fail(400, "Choisissez un pseudo de 1 à 12 lettres ou chiffres.");
  return name;
}
async function hash(token) {
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) fail(403, "Place non reconnue.");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function command(value) {
  if ((value == null ? void 0 : value.type) === "next" || (value == null ? void 0 : value.type) === "draw") return { type: value.type };
  if ((value == null ? void 0 : value.type) !== "play" || !Number.isInteger(value.card) || ![0, 1].includes(value.face) || value.winPoint !== void 0 && !Number.isInteger(value.winPoint))
    fail(400, "Coup inconnu.");
  return { type: "play", card: value.card, face: value.face, winPoint: value.winPoint };
}
function snapshot(game, revision, action) {
  const { top, goal, turn, server, hands, scores, sets, phase, pointReason, draws, lets } = game;
  return {
    revision,
    action,
    top,
    goal,
    turn,
    server,
    hands,
    scores,
    sets,
    phase,
    pointReason,
    draws,
    lets,
    stock: game.deck.length,
    entries: game.history.length
  };
}
function view(row, seat, since) {
  const { code, host, guest, goal, status, revision, hidden, ready } = row;
  const room = {
    code,
    host,
    guest,
    goal,
    status,
    private: Boolean(hidden),
    seat,
    revision,
    accepted: ready === seat + 1
  };
  if (status === "open") return room;
  room.chat = JSON.parse(row.messages);
  if (status === "done") {
    room.rematch = ready === left ? "closed" : ready === 0 ? "available" : ready === seat + 1 ? "waiting" : "invited";
    room.accepted = false;
  }
  if (revision === 0 || ready === tossing)
    return { ...room, pending: true, picker: JSON.parse(row.data).picker };
  if (revision === since) return room;
  const { game, frames, choice, face, picker } = JSON.parse(row.data);
  const frame = frames.find((f) => f.revision === since + 1) ?? frames.at(-1);
  const sides = (pair) => seat ? [pair[1], pair[0]] : pair;
  const history = game.history.slice(0, frame.entries).map((entry) => {
    if (!seat) return entry;
    const copy = { ...entry, player: 1 - entry.player };
    if (entry.score) copy.score = entry.score.split(" – ").reverse().join(" – ");
    return copy;
  });
  return {
    ...room,
    choice,
    picker,
    face,
    revision: frame.revision,
    action: frame.action,
    game: {
      hands: [frame.hands[seat], Array(frame.hands[1 - seat].length).fill(null)],
      deck: Array(frame.stock).fill(null),
      scores: sides(frame.scores),
      sets: frame.sets.map(sides),
      server: frame.server ^ seat,
      turn: frame.turn ^ seat,
      goal,
      history,
      top: frame.top,
      phase: frame.phase,
      pointReason: frame.pointReason,
      draws: frame.draws,
      lets: frame.lets && sides(frame.lets)
    }
  };
}
async function handle(db, input, now) {
  var _a;
  const { op, code, since } = input;
  if (["create", "join"].includes(op) && input.protocol !== 3)
    fail(409, "Actualisez la page pour jouer avec les dernières cartes.");
  const query = (sql, ...args) => db.prepare(sql).bind(...args);
  if (op === "list") {
    const { results } = await query(
      `SELECT host, guest, goal, status, CASE WHEN status = 'open' THEN code END AS code
       FROM matches WHERE hidden = 0 AND
       ((status = 'open' AND updated > ?) OR (status = 'live' AND updated > ? AND min(host_seen, guest_seen) > ?))
       ORDER BY status DESC, updated DESC LIMIT 50`,
      now - minute,
      now - lifetime,
      now - grace
    ).all();
    return { matches: results };
  }
  const key = await hash(input.token);
  if (op === "create") {
    const host = nameOf(input.name);
    if (!formats.includes(input.goal) || typeof input.private !== "boolean")
      fail(400, "Choisissez un format et une visibilité.");
    await db.batch([
      query("DELETE FROM matches WHERE updated <= ?", now - lifetime),
      query(
        `INSERT INTO matches(code, host, host_key, hidden, goal, updated, status, revision, ready, data)
        VALUES(?,?,?,?,?,?,'open',0,0,?) ON CONFLICT(host_key) DO NOTHING`,
        pickCode(),
        host,
        key,
        Number(input.private),
        input.goal,
        now,
        "{}"
      )
    ]);
    return view(await query("SELECT * FROM matches WHERE host_key=?", key).first(), 0);
  }
  if (typeof code !== "string" || !codePattern.test(code)) fail(400, "Vérifiez les 12 caractères du code.");
  if (!["join", "watch", "move", "leave", "choose", "chat", "rematch"].includes(op))
    fail(400, "Demande inconnue.");
  for (let attempt = 0; attempt < 3; attempt++) {
    const row = await query(
      `SELECT code,host,guest,host_key,guest_key,hidden,goal,updated,status,revision,ready,host_seen,guest_seen,messages,
      CASE WHEN revision > 0 AND ready!=3 AND revision = ? THEN NULL ELSE data END AS data FROM matches WHERE code=? AND updated>?`,
      op === "watch" && Number.isInteger(since) ? since : -1,
      code,
      now - lifetime
    ).first();
    if (!row) fail(410, "Match fermé par votre adversaire ou expiré.");
    const seat = row.host_key === key ? 0 : row.guest_key === key ? 1 : -1;
    if (op === "join") {
      if (seat >= 0) return view(row, seat);
      if (row.status !== "open") fail(409, "Ce match est déjà complet.");
      if (now - row.updated > minute) fail(410, "La personne qui a créé le match est déconnectée.");
      const guest = nameOf(input.name);
      const picker = crypto.getRandomValues(new Uint8Array(1))[0] & 1;
      const data2 = JSON.stringify({ picker });
      const result2 = await query(
        `UPDATE matches SET guest=?,guest_key=?,status='live',updated=?,host_seen=?,guest_seen=?,data=?
        WHERE code=? AND status='open'`,
        guest,
        key,
        now,
        now,
        now,
        data2,
        code
      ).run();
      if (!result2.meta.changes) continue;
      return view({ ...row, guest, status: "live", data: data2 }, 1);
    }
    if (seat < 0) fail(403, "Cette place n’est plus disponible.");
    if (op === "leave") {
      if (row.status === "done") {
        await query(
          "UPDATE matches SET ready=? WHERE code=? AND status='done' AND revision=?",
          left,
          code,
          row.revision
        ).run();
      } else await query("DELETE FROM matches WHERE code=? AND status!='done'", code).run();
      return { closed: true };
    }
    const playing = row.status === "live";
    const mine = seat === 0 ? "host_seen" : "guest_seen";
    const other2 = seat === 0 ? "guest_seen" : "host_seen";
    if (row.status === "done" && row.ready !== left) {
      if (now - row[other2] > grace) {
        const closed = await query(
          "UPDATE matches SET ready=? WHERE code=? AND status='done' AND revision=? AND min(host_seen,guest_seen)<?",
          left,
          code,
          row.revision,
          now - grace
        ).run();
        if (!closed.meta.changes) continue;
        row.ready = left;
      } else if (now - row[mine] >= 3500) {
        await query(`UPDATE matches SET ${mine}=? WHERE code=? AND ${mine}<?`, now, code, now).run();
      }
    }
    if (op === "rematch") {
      if (playing && since < row.revision) return view(row, seat);
      if (row.status !== "done" || since !== row.revision) fail(409, "Le match n’est pas terminé.");
      if (row.ready === left || row.ready === seat + 1) return view(row, seat, since);
      if (row.ready === 0) {
        const proposed = await query(
          "UPDATE matches SET ready=?,updated=? WHERE code=? AND status='done' AND revision=? AND ready=0",
          seat + 1,
          now,
          code,
          since
        ).run();
        if (!proposed.meta.changes) continue;
        return view({ ...row, ready: seat + 1 }, seat, since);
      }
      const data2 = JSON.stringify({ picker: crypto.getRandomValues(new Uint8Array(1))[0] & 1 });
      const reset = await query(
        "UPDATE matches SET status='live', revision=revision+1,ready=?,updated=?,host_seen=?,guest_seen=?,data=?,messages='[]' WHERE code=? AND status='done' AND revision=? AND ready=?",
        tossing,
        now,
        now,
        now,
        data2,
        code,
        since,
        row.ready
      ).run();
      if (!reset.meta.changes) continue;
      return view({ ...row, status: "live", revision: since + 1, ready: tossing, data: data2, messages: "[]" }, seat);
    }
    if (playing) {
      if (Math.min(row.host_seen, row.guest_seen) <= now - grace) {
        const closed = await query(
          "DELETE FROM matches WHERE code=? AND status='live' AND min(host_seen,guest_seen)<=?",
          code,
          now - grace
        ).run();
        if (!closed.meta.changes) continue;
        fail(410, "Match terminé après 25 secondes de déconnexion.");
      }
      if (now - row[mine] >= 3500) {
        await query(`UPDATE matches SET ${mine}=? WHERE code=? AND ${mine}<?`, now, code, now).run();
      }
    }
    if (op === "watch") {
      if (row.status === "open" && now - row.updated > 2e4)
        await query("UPDATE matches SET updated=? WHERE code=? AND updated=?", now, code, row.updated).run();
      const answer = view(row, seat, input.presenceOnly ? row.revision : since);
      if (playing && now - row[other2] > 1e4) answer.away = Math.ceil((grace - now + row[other2]) / 1e3);
      return answer;
    }
    if (row.status === "done" && op === "move" && Number.isInteger(since) && since < row.revision)
      return view(row, seat, since);
    if (!playing) fail(409, "La partie n’est pas en cours.");
    if (op === "choose") {
      const { picker } = JSON.parse(row.data);
      if (seat !== picker) fail(403, "Votre adversaire choisit sa couleur.");
      const choice = input.choice;
      if (![0, 1].includes(choice)) fail(400, "Choisissez une couleur.");
      if (row.revision > 0 && row.ready !== tossing) return view(row, seat);
      if (row.ready === tossing && since !== row.revision) fail(409, "Le tirage a changé.");
      const face = crypto.getRandomValues(new Uint8Array(1))[0] & 1;
      const game2 = newGame(row.goal, false, choice === face ? picker : 1 - picker);
      const initial = row.revision + 1;
      const data2 = JSON.stringify({ picker, choice, face, game: game2, frames: [snapshot(game2, initial, null)] });
      const result2 = await query(
        "UPDATE matches SET updated=?, revision=revision+1,ready=0, data=? WHERE code=? AND status='live' AND revision=?",
        now,
        data2,
        code,
        row.revision
      ).run();
      if (!result2.meta.changes) continue;
      return view({ ...row, revision: initial, ready: 0, data: data2 }, seat);
    }
    if (!row.revision || row.ready === tossing) fail(409, "Attendez le tirage au sort.");
    if (op === "chat") {
      const text = typeof input.text === "string" ? input.text.replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu, " ").trim() : "";
      if (!text || text.length > 160) fail(400, "Saisissez un message de 1 à 160 caractères.");
      const messages = JSON.parse(row.messages);
      const last = messages.findLast((m) => m.seat === seat);
      if (last && now - last.at < 900) fail(429, "Attendez une seconde avant de renvoyer un message.");
      const id = (((_a = messages.at(-1)) == null ? void 0 : _a.id) ?? 0) + 1;
      const chat = [...messages.slice(-23), { id, seat, text, at: now }];
      const result2 = await query(
        "UPDATE matches SET messages=? WHERE code=? AND status='live' AND messages=?",
        JSON.stringify(chat),
        code,
        row.messages
      ).run();
      if (!result2.meta.changes) continue;
      return { chat };
    }
    if (!Number.isInteger(since) || since < 1 || since > row.revision) fail(409, "Actualisez la partie.");
    if (row.revision !== since) return view(row, seat, since);
    const data = JSON.parse(row.data);
    const { game } = data;
    const action = command(input.action);
    if (action.type === "next") {
      if (!["let", "point", "set"].includes(game.phase)) fail(409, "L’échange est encore en cours.");
      if (row.ready === seat + 1) return view(row, seat, since);
      if (!row.ready) {
        const result2 = await query(
          `UPDATE matches SET ready=?,updated=? WHERE code=? AND revision=? AND ready=0`,
          seat + 1,
          now,
          code,
          since
        ).run();
        if (!result2.meta.changes) continue;
        return view({ ...row, ready: seat + 1 }, seat, since);
      }
    } else if (seat !== game.turn) fail(409, "C’est au tour de votre adversaire.");
    const next = step(game, action);
    if (next === game) fail(409, "Ce coup n’est pas autorisé.");
    const revision = since + 1;
    data.game = next;
    data.frames = [...data.frames.slice(-4), snapshot(next, revision, action)];
    const status = next.phase === "over" ? "done" : "live";
    const payload = JSON.stringify(data);
    const result = await query(
      `UPDATE matches SET revision=?,updated=?,ready=0,status=?,data=?,
       messages=CASE WHEN ?='done' THEN '[]' ELSE messages END
      WHERE code=? AND revision=? AND ready=?`,
      revision,
      now,
      status,
      payload,
      status,
      code,
      since,
      row.ready
    ).run();
    if (result.meta.changes)
      return view(
        {
          ...row,
          revision,
          ready: 0,
          status,
          data: payload,
          messages: status === "done" ? "[]" : row.messages
        },
        seat,
        since
      );
  }
  fail(409, "Le match vient de changer. Réessayez.");
}
async function roomApi(request, db) {
  var _a;
  try {
    if (request.method !== "POST") fail(405, "Utilisez le menu Jouer en ligne.");
    if (request.headers.get("sec-fetch-site") === "cross-site" || ((_a = request.headers.get("content-type")) == null ? void 0 : _a.split(";")[0]) !== "application/json")
      fail(403, "Accès refusé.");
    if (Number(request.headers.get("content-length")) > 2048) fail(413, "Demande trop longue.");
    const input = await request.json().catch(() => null);
    if (!input || typeof input !== "object") fail(400, "Demande invalide.");
    return json(await handle(db, input, Date.now()));
  } catch (error) {
    if (error instanceof Response) return error;
    console.error("Échec de synchronisation", error.message);
    return json({ error: "Le salon est momentanément indisponible." }, 503);
  }
}
const worker = {
  fetch(request, env) {
    var _a;
    const { pathname } = new URL(request.url);
    if (pathname === "/api/duel") return roomApi(request, env.DB);
    if (pathname === "/atelier-version.json" && env.ATELIER_SOURCE)
      return Response.json({ source: env.ATELIER_SOURCE, server: "current" }, {
        headers: { "Cache-Control": "no-store" }
      });
    if (pathname === "/" || pathname === "/index.html")
      return new Response(`<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#160f24" />
    <meta name="robots" content="noindex, nofollow" />
    <title>BadmintonCard · Atelier</title>
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='-96%20-96%20192%20192'%3e%3crect%20x='-96'%20y='-96'%20width='192'%20height='192'%20fill='%2329184c'%20rx='40'/%3e%3cg%20transform='rotate(42)'%3e%3cpath%20d='M-62-49L-45-49L-24%2019H-33Q-39%2019-42%2014L-72-31Q-80-43-68-47ZM62-49L45-49L24%2019H33Q39%2019%2042%2014L72-31Q80-43%2068-47Z'%20fill='%23ba90ff'/%3e%3cpath%20d='M-43-63L-24-69L-12%2018H-20L-50-50Q-54-60-43-63ZM43-63L24-69L12%2018H20L50-50Q54-60%2043-63ZM-10-78Q-20-78-19-66L-7%2018H7L19-66Q20-78%2010-78ZM-31%2044H31Q30%2074%200%2074Q-29%2074-31%2044Z'%20fill='white'/%3e%3cpath%20d='M-32%2025H32V37H-32Z'%20fill='%23a87cff'/%3e%3c/g%3e%3c/svg%3e" />
    <script type="module" crossorigin src="./assets/index-D6Fp0tyz.js"><\/script>
    <link rel="modulepreload" crossorigin href="./assets/three-BhQXMwNY.js">
    <link rel="stylesheet" crossorigin href="./assets/index-BrS9KXpP.css">
    <link rel="manifest" href="./app.webmanifest">
    <link rel="apple-touch-icon" href="./assets/icon-apple-180-0a256491f5.png">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="BadmintonCard">
    <meta name="apple-mobile-web-app-status-bar-style" content="black">
    <script>if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}))<\/script>
  </head>
  <body>
    <div id="root"></div>
    <div id="home">
      <header class="topbar">
        <nav aria-label="Découvrir le jeu">
          <button id="collection" class="glass"><i data-icon="cards"></i>Collection</button>
          <button id="help" class="glass">
            <i data-icon="book"></i>Règles<span class="wide">&nbsp;du jeu</span>
          </button>
        </nav>
        <div class="atelierLabel" data-atelier><strong>Atelier</strong>Version de test</div>
        <nav aria-label="Préférences">
          <button id="music" class="glass" aria-label="Couper le son"><i data-icon="volume"></i></button>
          <button id="prefs" class="glass" aria-label="Réglages">
            <i data-icon="gear"></i><span class="wide">&nbsp;Réglages</span>
          </button>
        </nav>
      </header>
      <div class="lobby">
        <div class="modePanel">
          <h1><svg viewBox="0 0 882 338" fill-rule="evenodd" role="img" aria-label="BadmintonCard"></svg></h1>
          <nav class="modes" aria-label="Modes de jeu">
            <button id="resumeGame" class="action" hidden>
              <i data-icon="resume"></i><span>Reprendre<small></small></span><i data-icon="next"></i>
            </button>
            <button id="solo" class="action primary">
              <i data-icon="play"></i><span>Jouer en solo<small>Carrière ou match libre</small></span
              ><i data-icon="next"></i>
            </button>
            <button id="online" class="action" hidden>
              <i data-icon="online"></i><span>Jouer en ligne<small>Salons de test uniquement</small></span>
              <i data-icon="next"></i>
            </button>
            <button id="duo" class="action">
              <i data-icon="duo"></i><span>Duel local<small>À deux sur le même écran</small></span
              ><i data-icon="next"></i>
            </button>
            <button id="training" class="action">
              <i data-icon="target"></i><span>Entraînement<small>Trois défis pour apprendre</small></span
              ><i data-icon="next"></i>
            </button>
          </nav>
        </div>
        <div class="scene" aria-hidden="true">
          <div class="fan">
            <div class="boxArt ace">
              <svg viewBox="0 0 360 520"><use href="#face-12" /></svg>
            </div>
            <div class="boxArt serve">
              <svg viewBox="0 0 360 520"><use href="#face-2" /></svg>
            </div>
            <div class="boxArt club">
              <svg viewBox="-104 -150 208 300"><use href="#backClub" /></svg>
            </div>
          </div>
        </div>
      </div>
      <button id="openWorkshop" class="glass" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4M13 21h8" />
        </svg>
        Modifier ma copie
      </button>
      <button id="letter" class="glass" hidden><i data-icon="envelope"></i><span></span></button>
    </div>
  </body>
</html>
`, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-cache",
          ...env.ATELIER_SOURCE && { "X-Atelier-Source": env.ATELIER_SOURCE }
        }
      });
    return ((_a = env.ASSETS) == null ? void 0 : _a.fetch(request)) ?? new Response("Introuvable", { status: 404 });
  }
};
export {
  worker as default
};
