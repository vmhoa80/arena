// =============================================================
//  mods/enemies.js · RIVALS & WAVES        🔒 starts LOCKED
//
//  A rival is a computer player. It thinks in STATES:
//  patrol → chase → attack. You choose its numbers.
//
//  look   = "vanguard", "irregular" or "breacher"
//  health = how many hit points it has        → 50 to 300
//  speed  = 1 is normal speed                  → 0.5 to 2
//  damage = how much one of its hits takes
//           from you (you have 100)            → 2 to 25
//  size   = 1 is normal size                   → 0.8 to 1.25
//  tint   = its colour, like "#ff5533"
//  sightRange  = PATROL → CHASE: it chases you when you are
//                closer than this many metres          → 10 to 60
//  attackRange = CHASE → ATTACK: it tags at you when you are
//                closer than this. Smaller than sightRange → 5 to 40
//  You can have 1 to 4 rival types. Press T in the game to see
//  each rival's state and its two ranges.
// =============================================================

export const rivals = [
  {
    id: "rookie",
    look: "vanguard",
    health: 60,
    speed: 0.8,
    damage: 4,
    size: 1,
    tint: "#ff5533",
    sightRange: 30,
    attackRange: 12,
  },
  {
    id: "sneaker",
    look: "irregular",
    health: 100,
    speed: 1.4,
    damage: 7,
    size: 0.9,
    tint: "#33ccff",
    sightRange: 45,
    attackRange: 10,
  },
  {
    id: "tank",
    look: "breacher",
    health: 250,
    speed: 0.6,
    damage: 15,
    size: 1.25,
    tint: "#aa33ff",
    sightRange: 25,
    attackRange: 8,
  },
];

export const waves = [
  { rival: "rookie",  count: 2, delay: 3 },
  { rival: "rookie",  count: 4, delay: 8 },
  { rival: "sneaker", count: 3, delay: 10 },
  { rival: "tank",    count: 2, delay: 12 },
  { rival: "sneaker", count: 8, delay: 15 },
];

export const reason = "The game starts with a few slow weak rookies so I can learn the controls, then adds fast sneakers and slow heavy tanks, so each wave feels different and the last wave is the biggest challenge.";

export function think(rival, player, api) {
}
