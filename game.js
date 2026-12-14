const KEY = "lootgrind-v3";
const OLD_KEY = "lootgrind-v2";
const RARITIES = [
  { name:"Common",    cls:"",       chance:0.70,  stats:1, mult:1  },
  { name:"Rare",      cls:"rare",   chance:0.25,  stats:2, mult:2  },
  { name:"Epic",      cls:"epic",   chance:0.045, stats:3, mult:4  },
  { name:"Legendary", cls:"legend", chance:0.005, stats:4, mult:10 }
];
const STAT_NAMES = ["Fortune","Mining Speed","Luck","Strength"];
const RESPAWN_MS = 4000;
const GRID_SIZE = 25;
const ORDER = ["mining","farming","foraging","fishing"];
const NUCLEUS_MATS = ["Amber","Sapphire","Jade","Ruby"];
const MAT_PER_CRYSTAL = 10;

// hardness: seconds to break at speed 1. tier: tool level needed. minLv: skill level needed to appear.
const SKILLS = {
  mining: { name:"Mining", verb:"Mine", toolName:"Pickaxe", tiles: {
    stone:  { hardness:2,  tier:1, minLv:1, coin:3,  xp:2,  color:"#8a909c", weight:0.60 },
    coal:   { hardness:3,  tier:1, minLv:1, coin:8,  xp:4,  color:"#5a5f6b", weight:0.25 },
    iron:   { hardness:5,  tier:2, minLv:3, coin:20, xp:8,  color:"#c08a5c", weight:0.12 },
    gold:   { hardness:8,  tier:4, minLv:6, coin:50, xp:15, color:"#f2c14e", weight:0.03 }
  }},
  farming: { name:"Farming", verb:"Harvest", toolName:"Hoe", tiles: {
    wheat:   { hardness:1,   tier:1, minLv:1, coin:4,  xp:2,  color:"#e6d27a", weight:0.55 },
    carrot:  { hardness:1.5, tier:1, minLv:2, coin:7,  xp:4,  color:"#e8843c", weight:0.25 },
    potato:  { hardness:2,   tier:2, minLv:4, coin:10, xp:6,  color:"#a67c52", weight:0.13 },
    pumpkin: { hardness:3,   tier:3, minLv:7, coin:25, xp:12, color:"#f08a24", weight:0.07 }
  }},
  foraging: { name:"Foraging", verb:"Chop", toolName:"Axe", tiles: {
    twig:     { hardness:1,   tier:1, minLv:1, coin:3,  xp:2, color:"#9b7653", weight:0.50 },
    mushroom: { hardness:1.5, tier:1, minLv:2, coin:12, xp:5, color:"#d9534f", weight:0.20 },
    oak:      { hardness:2.5, tier:2, minLv:3, coin:10, xp:5, color:"#6b4f2a", weight:0.20 },
    birch:    { hardness:4,   tier:3, minLv:5, coin:18, xp:9, color:"#e8e4d8", weight:0.10 }
  }},
  fishing: { name:"Fishing", verb:"Reel", toolName:"Rod", tiles: {
    minnow:   { hardness:1, tier:1, minLv:1, coin:3,  xp:2,  color:"#5fb3c9", weight:0.50 },
    trout:    { hardness:2, tier:2, minLv:3, coin:10, xp:5,  color:"#4a9fb8", weight:0.25 },
    salmon:   { hardness:3, tier:3, minLv:5, coin:20, xp:9,  color:"#e0786b", weight:0.15 },
    goldcarp: { hardness:5, tier:4, minLv:8, coin:60, xp:18, color:"#f2c14e", weight:0.04 }
  }}
};

// Mining islands. Each has its own blocks. Islands unlock at Mining level.
const ISLANDS = {
  mountain: { name:"Mountain", unlock:1, gemBonus:1, tiles: {
    stone:  { hardness:2,  tier:1, minLv:1, coin:3,  xp:2,  color:"#8a909c", weight:0.60 },
    coal:   { hardness:3,  tier:1, minLv:1, coin:8,  xp:4,  color:"#5a5f6b", weight:0.25 },
    iron:   { hardness:5,  tier:2, minLv:1, coin:20, xp:8,  color:"#c08a5c", weight:0.12 },
    gold:   { hardness:8,  tier:4, minLv:1, coin:50, xp:15, color:"#f2c14e", weight:0.03 }
  }},
  gemstone: { name:"Gemstone Island", unlock:5, gemBonus:3, tiles: {
    quartz:   { hardness:3, tier:2, minLv:1, coin:15, xp:6,  color:"#d9d4ff", weight:0.50 },
    amethyst: { hardness:5, tier:3, minLv:1, coin:35, xp:10, color:"#9d6bd6", weight:0.35 },
    jasper:   { hardness:7, tier:4, minLv:1, coin:70, xp:16, color:"#c0583c", weight:0.15 }
  }}
};

// Limits read by sanitize() at startup. Keep them above loadState().
const TALISMAN_CAP = 100;
const ACC_MAX_SLOTS = 9;
const TALISMAN_MAX_LEVEL = 5;
const BANK_MAX_LEVEL = 10;
const BANK_RATE = 0.002;      // 0.2% per hour
const BANK_CAP_STEP = 50000;
// Minions make one material each, per hour, at their level. Level 1 to 5.
const MINIONS = {
  stone: { name:"Stone Minion", item:"stone", hire:2000,   perHour:60 },
  coal:  { name:"Coal Minion",  item:"coal",  hire:6000,  perHour:45 },
  iron:  { name:"Iron Minion",  item:"iron",  hire:20000, perHour:30 },
  gold:  { name:"Gold Minion",  item:"gold",  hire:80000, perHour:20 }
};
const MINION_MAX_LEVEL = 5;
// Bazaar base prices per unit. Each item's price moves with your trades and drifts back over time.
const BAZAAR_BASE = {
  stone:3, coal:8, iron:20, gold:50, quartz:15, amethyst:35, jasper:70, gemstone:200,
  "Golem Essence":40, "Spider Essence":60, "Wraith Essence":90, "Drake Essence":130,
  enchanted_stone:500, enchanted_coal:1200, enchanted_iron:3000, enchanted_gold:7500,
  enchanted_quartz:2500, enchanted_amethyst:5500, enchanted_jasper:11000, enchanted_gemstone:30000
};
const BAZAAR_RECOVER = 0.95; // per hour, how much of a price move remains after an hour
// Slayers: beat a tier to unlock the next. Tier t needs Strength SLAYER_REQ[t] times the slayer's difficulty.
const SLAYER_REQ = [0, 5, 15, 30, 60, 100];
const SLAYERS = {
  golem:  { name:"Golem",  essence:"Golem Essence",  difficulty:1.0 },
  spider: { name:"Spider", essence:"Spider Essence", difficulty:0.9 },
  wraith: { name:"Wraith", essence:"Wraith Essence", difficulty:1.1 },
  drake:  { name:"Drake",  essence:"Drake Essence",  difficulty:1.25 }
};
const SLAYER_MAX_TIER = 5;
// Skill zones: each skill has a level-15 zone with better rewards and a tougher twist.
const ZONES = {
  fishing: {
    shallows: { name:"Shallows",    unlock:1,  coin:1, window:0,    grow:1,   desc:"Standard lake" },
    deep:     { name:"Deep Lake",   unlock:15, coin:2, window:-150, grow:1,   desc:"x2 fish coins, tighter reel window" }
  },
  farming: {
    field:    { name:"Open Field",  unlock:1,  coin:1, window:0,    grow:1,   desc:"Standard field" },
    orchard:  { name:"Deep Orchard",unlock:15, coin:2, window:0,    grow:1.2, desc:"x2 crop coins, crops grow 20% slower" }
  }
};
const DUNGEON_STAR_MAX = 5;      // each run at the top floor after the first clear adds a star (max 5), +20% dungeon coins and XP each
// Quests. Each one tracks a lifetime stat, or checks the game state directly. Rewards are claimed once.
// Bestiary: each entry counts kills or runs. Each milestone reached gives a permanent +1 Strength.
const BESTIARY_MILESTONES = [5, 25, 100];
const BESTIARY_ENTRIES = {
  golem:  { name:"Golem",          count:() => (state.slayer.golem  || {}).kills || 0 },
  spider: { name:"Spider",         count:() => (state.slayer.spider || {}).kills || 0 },
  wraith: { name:"Wraith",         count:() => (state.slayer.wraith || {}).kills || 0 },
  drake:  { name:"Drake",          count:() => (state.slayer.drake  || {}).kills || 0 },
  dungeon:{ name:"Dungeon floors", count:() => state.dungeon.runs || 0 }
};
const QUESTS = [
  { id:"mine1",  text:"Mine 100 blocks",                 stat:"blocks", goal:100,   reward:{ coins:1000 } },
  { id:"mine2",  text:"Mine 1,000 blocks",               stat:"blocks", goal:1000,  reward:{ coins:10000 } },
  { id:"mine3",  text:"Mine 10,000 blocks",              stat:"blocks", goal:10000, reward:{ coins:150000, enchanted_gold:5 } },
  { id:"fish1",  text:"Catch 25 fish",                   stat:"fish",   goal:25,    reward:{ coins:5000 } },
  { id:"fish2",  text:"Catch 250 fish",                  stat:"fish",   goal:250,   reward:{ coins:50000, enchanted_iron:3 } },
  { id:"slay1",  text:"Win 3 slayer fights",             stat:"slayerWins", goal:3,  reward:{ coins:10000 } },
  { id:"slay2",  text:"Win 25 slayer fights",            stat:"slayerWins", goal:25, reward:{ coins:100000, "Drake Essence":10 } },
  { id:"craft1", text:"Craft an enchanted material",     stat:"enchanted", goal:1,   reward:{ coins:20000 } },
  { id:"minion", text:"Hire a minion",                   check:() => Object.values(state.minions).some(m => m.level >= 1), reward:{ coins:5000 } },
  { id:"talis",  text:"Get a talisman",                  check:() => state.talismans.length > 0, reward:{ coins:3000 } },
  { id:"lv10",   text:"Reach mining level 10",           check:() => state.skills.mining.level >= 10, reward:{ coins:5000 } },
  { id:"mine4",  text:"Mine 50,000 blocks",              stat:"blocks", goal:50000, reward:{ coins:400000, enchanted_coal:10 } },
  { id:"fish3",  text:"Catch 1,000 fish",                stat:"fish",   goal:1000,  reward:{ coins:200000, enchanted_gold:4 } },
  { id:"slay3",  text:"Win 100 slayer fights",           stat:"slayerWins", goal:100, reward:{ coins:500000, "Golem Essence":20 } },
  { id:"lv25",   text:"Reach mining level 25",           check:() => state.skills.mining.level >= 25, reward:{ coins:50000 } },
  { id:"pets3",  text:"Own 3 pets",                      check:() => state.pets.length >= 3, reward:{ coins:25000 } }
];

// Pet data. Declared early because loadState() reads it at startup.
// Held items: bought with coins, held by one pet at a time. Kept in the startup limits block.
const PET_ITEMS = {
  collar:  { name:"Golden Collar", cost:20000, desc:"+25% pet XP",    xpChance:0.25, boost:1, eggBoost:1 },
  booster: { name:"Pet Booster",   cost:60000, desc:"+25% pet bonus", xpChance:0,    boost:1.25, eggBoost:1 },
  egg:     { name:"Egg Warmer",    cost:15000, desc:"+50% pet egg chance", xpChance:0, boost:1, eggBoost:1.5 }
};
const PET_SPECIES = {
  mole:    { name:"Mole",    stat:"speed",       base:0.05, desc:"mining speed", skill:"mining" },
  dragon_mines:   { name:"Dragon of the Mines",  stat:"speed", base:0.08, desc:"mining speed",   skill:"mining",    dragon:true },
  dragon_farm:    { name:"Dragon of the Farm",   stat:"speed", base:0.08, desc:"farming speed",  skill:"farming",   dragon:true },
  dragon_forest:  { name:"Dragon of the Forest", stat:"speed", base:0.08, desc:"foraging speed", skill:"foraging",  dragon:true },
  dragon_lake:    { name:"Dragon of the Lake",   stat:"speed", base:0.08, desc:"fishing speed",  skill:"fishing",   dragon:true },
  dragon_slaying: { name:"Dragon of Slaying",    stat:"dungeonCoin", base:0.08, desc:"dungeon coins", dragon:true },
  chicken: { name:"Chicken", stat:"coin",        base:0.05, desc:"coins" },
  bee:     { name:"Bee",     stat:"xp",          base:0.05, desc:"XP gain" },
  wolf:    { name:"Wolf",    stat:"dungeonCoin", base:0.05, desc:"dungeon coins" }
};
const PET_RARITY = [
  { id:"Common",    w:60, m:1,   cls:"" },
  { id:"Rare",      w:25, m:1.5, cls:"rare" },
  { id:"Epic",      w:12, m:2,   cls:"epic" },
  { id:"Legendary", w:3,  m:3,   cls:"legend" }
];
const PET_MAX_LEVEL = 20;
const PET_CAP = 50;
const PET_EGG_CHANCE = 0.002;
const DRAGON_OF = { mining:"dragon_mines", farming:"dragon_farm", foraging:"dragon_forest", fishing:"dragon_lake" };
const DRAGON_LEVEL = 20;     // skill level needed before its dragon can drop
const DRAGON_CHANCE = 0.0005; // per block broken in that skill
const DRAGON_SLAY_FLOOR = 5;  // dungeon floor needed for the Dragon of Slaying
const DRAGON_SLAY_CHANCE = 0.02; // per dungeon floor cleared at or past that floor
// Mining uses the current island's blocks. Other skills use their own.
function tilesOf(skill){
  return skill === "mining" ? ISLANDS[state.island].tiles : SKILLS[skill].tiles;
}

// Heart of the Mountain: a permanent upgrade tree. Unlocks carry over through prestige.
const HEART = [
  { id:"core",  name:"Heart Core",     prereq:[],       cost:{},                              effect:{} },
  { id:"speed1", name:"Swift Strikes I",  prereq:["core"],   cost:{ stone:50, coal:20 },        effect:{ speed:0.10 } },
  { id:"speed2", name:"Swift Strikes II", prereq:["speed1"], cost:{ iron:30 },                   effect:{ speed:0.15 } },
  { id:"speed3", name:"Swift Strikes III",prereq:["speed2"], cost:{ gold:15, coins:2000 },       effect:{ speed:0.20 } },
  { id:"coin1",  name:"Vein Greed I",     prereq:["core"],   cost:{ coal:50 },                  effect:{ coin:0.10 } },
  { id:"coin2",  name:"Vein Greed II",    prereq:["coin1"],  cost:{ iron:40, coins:1000 },      effect:{ coin:0.15 } },
  { id:"gem1",   name:"Gem Sense I",      prereq:["core"],   cost:{ Gemstone:20 },              effect:{ gem:0.20 } },
  { id:"gem2",   name:"Gem Sense II",     prereq:["gem1"],   cost:{ Gemstone:60, iron:40 },     effect:{ gem:0.30 } },
  { id:"gem3",   name:"Gem Sense III",    prereq:["gem2"],   cost:{ "Flawed Gemstone":10, Ruby:2 }, effect:{ gem:0.40 } }
];

function heartBonus(key){
  let total = 0;
  for (const n of HEART){
    if (state.heart[n.id] && n.effect[key]) total += n.effect[key];
  }
  return total;
}

function num(v, d){ return (typeof v === "number" && isFinite(v) && v >= 0) ? v : d; }

function freshState(){
  const skills = {};
  for (const k of ORDER) skills[k] = { level:1, xp:0, tool:1 };
  return { coins:0, prestige:0, active:"mining", skills, gear:[], equipped:{ Head:null, Body:null, Hand:null, Charm:null }, dungeon:{ floor:1, runs:0, handles:0, stars:0 }, mats:{}, crystals:{}, materials:{}, collections:{}, claimed:{}, pets:[], petEquipped:null, petItems:{ collar:0, booster:0, egg:0 }, talismans:[], accEquipped:[], accSlots:3, bank:{ balance:0, capLevel:1, at:0 }, minions:{}, bazaar:{ mult:{}, at:0 }, slayer:{}, stats:{ blocks:0, fish:0, slayerWins:0, enchanted:0 }, quests:{}, island:"mountain", zones:{ fishing:"shallows", farming:"field" }, heart:{ core:true }, forge:null, lastSeen:0, daily:{ day:-1, streak:0 } };
}

function cleanSkill(s){
  return {
    level: Math.max(1, Math.floor(num(s.level, 1))),
    xp: Math.max(0, Math.floor(num(s.xp, 0))),
    tool: Math.max(1, Math.floor(num(s.tool, 1)))
  };
}

function sanitize(s){
  const f = freshState();
  if (!s || typeof s !== "object") return f;
  f.coins = Math.floor(num(s.coins, 0));
  f.prestige = Math.floor(num(s.prestige, 0));
  f.lastSeen = num(s.lastSeen, 0);
  if (Array.isArray(s.gear)) f.gear = s.gear.filter(g => g && g.stats && g.name).slice(0, 60);
  if (s.skills && typeof s.skills === "object"){
    for (const k of ORDER){
      if (s.skills[k]) f.skills[k] = cleanSkill(s.skills[k]);
    }
  }
  if (ORDER.includes(s.active)) f.active = s.active;
  if (typeof s.island === "string" && s.island in ISLANDS) f.island = s.island;
  if (s.daily && typeof s.daily === "object"){
    f.daily = {
      day: (typeof s.daily.day === "number" && isFinite(s.daily.day)) ? Math.floor(s.daily.day) : -1,
      streak: Math.floor(num(s.daily.streak, 0))
    };
  }
  if (s.zones && typeof s.zones === "object"){
    for (const sk of ["fishing","farming"]) if (typeof s.zones[sk] === "string" && s.zones[sk] in ZONES[sk]) f.zones[sk] = s.zones[sk];
  }
  if (s.heart && typeof s.heart === "object"){
    for (const n of HEART) if (s.heart[n.id]) f.heart[n.id] = true;
  }
  f.heart.core = true;
  if (s.collections && typeof s.collections === "object"){
    for (const [k, v] of Object.entries(s.collections)) if (typeof v === "number" && v > 0) f.collections[k] = Math.floor(v);
  }
  if (s.stats && typeof s.stats === "object"){
    for (const k of Object.keys(f.stats)) f.stats[k] = Math.max(0, Math.floor(num(s.stats[k], 0)));
  }
  if (s.quests && typeof s.quests === "object"){
    for (const q of QUESTS) if (s.quests[q.id] === true) f.quests[q.id] = true;
  }
  if (s.bazaar && typeof s.bazaar === "object" && s.bazaar.mult && typeof s.bazaar.mult === "object"){
    for (const [k, v] of Object.entries(s.bazaar.mult)){
      if (k in BAZAAR_BASE && typeof v === "number") f.bazaar.mult[k] = Math.min(2.5, Math.max(0.4, v));
    }
    f.bazaar.at = num(s.bazaar.at, 0);
  }
  if (s.slayer && typeof s.slayer === "object"){
    for (const id of Object.keys(SLAYERS)){
      const sl = s.slayer[id];
      if (sl && typeof sl === "object"){
        f.slayer[id] = { tier: Math.min(SLAYER_MAX_TIER, Math.max(0, Math.floor(num(sl.tier, 0)))), kills: Math.max(0, Math.floor(num(sl.kills, 0))) };
      }
    }
  }
  if (s.minions && typeof s.minions === "object"){
    for (const id of Object.keys(MINIONS)){
      const m = s.minions[id];
      if (m && typeof m === "object"){
        f.minions[id] = {
          level: Math.min(MINION_MAX_LEVEL, Math.max(0, Math.floor(num(m.level, 0)))),
          at: num(m.at, 0),
          frac: Math.max(0, num(m.frac, 0))
        };
      }
    }
  }
  if (s.bank && typeof s.bank === "object"){
    f.bank = {
      balance: Math.max(0, Math.floor(num(s.bank.balance, 0))),
      capLevel: Math.min(BANK_MAX_LEVEL, Math.max(1, Math.floor(num(s.bank.capLevel, 1)))),
      at: num(s.bank.at, 0)
    };
  }
  if (Array.isArray(s.pets)){
    f.pets = s.pets.filter(p => p && PET_SPECIES[p.sp] && PET_RARITY.some(r => r.id === p.rarity))
      .slice(0, PET_CAP)
      .map(p => ({ id: String(p.id), sp: p.sp, rarity: p.rarity, level: Math.min(PET_MAX_LEVEL, Math.max(1, Math.floor(num(p.level, 1)))), xp: Math.max(0, Math.floor(num(p.xp, 0))), item: (typeof p.item === "string" && p.item in PET_ITEMS) ? p.item : null }));
  }
  if (s.petItems && typeof s.petItems === "object"){
    for (const k in PET_ITEMS) f.petItems[k] = Math.max(0, Math.floor(num(s.petItems[k], 0)));
  }
  if (typeof s.petEquipped === "string" && f.pets.some(p => p.id === s.petEquipped)) f.petEquipped = s.petEquipped;
  if (Array.isArray(s.talismans)){
    f.talismans = s.talismans.filter(t => t && typeof t.id === "string" && t.stats && typeof t.stats === "object")
      .slice(0, TALISMAN_CAP)
      .map(t => ({ id: t.id, name: String(t.name || "Talisman"), cls: String(t.cls || ""), rarity: String(t.rarity || "Common"),
        level: Math.min(TALISMAN_MAX_LEVEL, Math.max(1, Math.floor(num(t.level, 1)))),
        stats: Object.fromEntries(Object.entries(t.stats).filter(([k,v]) => STAT_NAMES.includes(k) && typeof v === "number" && v > 0)) }));
  }
  if (Array.isArray(s.accEquipped)){
    const ids = new Set(f.talismans.map(t => t.id));
    f.accEquipped = [...new Set(s.accEquipped.filter(id => typeof id === "string" && ids.has(id)))];
  }
  f.accSlots = Math.min(ACC_MAX_SLOTS, Math.max(3, Math.floor(num(s.accSlots, 3))));
  f.accEquipped = f.accEquipped.slice(0, f.accSlots);
  if (s.claimed && typeof s.claimed === "object"){
    for (const [k, v] of Object.entries(s.claimed)) if (v === true) f.claimed[k] = true;
  }
  if (s.forge && typeof s.forge === "object" && s.forge.sid && typeof s.forge.endAt === "number"){
    f.forge = { sid: String(s.forge.sid), endAt: s.forge.endAt };
  }
  if (s.equipped && typeof s.equipped === "object"){
    for (const sl of ["Head","Body","Hand","Charm"]){
      f.equipped[sl] = typeof s.equipped[sl] === "string" ? s.equipped[sl] : null;
    }
  }
  if (s.materials && typeof s.materials === "object"){
    for (const k of Object.keys(s.materials)) f.materials[k] = Math.floor(num(s.materials[k], 0));
  }
  for (const m of NUCLEUS_MATS){
    if (s.mats) f.mats[m] = Math.floor(num(s.mats[m], 0));
    if (s.crystals) f.crystals[m] = Math.floor(num(s.crystals[m], 0));
  }
  if (s.dungeon && typeof s.dungeon === "object"){
    f.dungeon = {
      floor: Math.min(10, Math.max(1, Math.floor(num(s.dungeon.floor, 1)))),
      runs: Math.floor(num(s.dungeon.runs, 0)),
      handles: Math.floor(num(s.dungeon.handles, 0)),
      stars: Math.min(DUNGEON_STAR_MAX, Math.floor(num(s.dungeon.stars, 0)))
    };
  }
  return f;
}

// v2 saves had one mining level, xp, and pickaxe. Map them onto the mining skill.
function migrateV2(old){
  return {
    coins: old.coins, prestige: old.prestige, gear: old.gear, active: "mining",
    skills: { mining: { level: old.level, xp: old.xp, tool: old.pickLevel } }
  };
}

function loadState(){
  try {
    const raw3 = localStorage.getItem(KEY);
    if (raw3) return sanitize(JSON.parse(raw3));
    const raw2 = localStorage.getItem(OLD_KEY);
    if (raw2) return sanitize(migrateV2(JSON.parse(raw2)));
  } catch(e){}
  return freshState();
}

let state = loadState();
let grids = {};
let log = [];
let held = null;     // { skill, i } while a block is being held
let rafId = 0;
let lastT = 0;
let dungeonCooling = false;
let nucleus = null;            // not saved
let nucleusCooldownUntil = 0;  // not saved
let prestigeArmed = false;
const NUCLEUS_MS = 60000;
const NUCLEUS_COOLDOWN_MS = 120000;
const DUNGEON_COOLDOWN_MS = 8000;
const OFFLINE_CAP_MS = 8 * 60 * 60 * 1000;
const OFFLINE_BREAKS_PER_MIN = 4;

// Gear slots. New gear gets an id and a random slot. The first piece for an empty slot is equipped automatically.
const SLOTS = ["Head","Body","Hand","Charm"];
let uidCounter = Date.now();
function normalizeGear(){
  for (const g of state.gear){
    if (!g.id){
      g.id = "g" + (uidCounter++).toString(36) + Math.random().toString(36).slice(2,6);
      g.slot = SLOTS[Math.floor(Math.random() * SLOTS.length)];
      if (!state.equipped[g.slot]) state.equipped[g.slot] = g.id;
    }
  }
  // Keep the gear list under 60, removing the oldest spare pieces first. Equipped pieces are never removed.
  const equippedIds = new Set(Object.values(state.equipped).filter(Boolean));
  while (state.gear.length > 60){
    let idx = -1;
    for (let i = state.gear.length - 1; i >= 0; i--){
      if (!equippedIds.has(state.gear[i].id)){ idx = i; break; }
    }
    if (idx < 0) break;
    state.gear.splice(idx, 1);
  }
}

function statLine(g){
  const rf = reforgeOf(g);
  const extra = (rf ? " · " + rf.name + " (+" + (REFORGE_BONUS[g.cls] ?? 1) + " " + rf.stat + ")" : "") +
    (g.enchant ? " · Enchant " + g.enchant : "");
  return Object.entries(g.stats).map(([k,v]) => "+" + v + " " + k).join(", ") + extra;
}

function save(){
  if (devMode) return;
  normalizeGear();
  state.lastSeen = Date.now();
  bankAccrue();
  minionAccrue();
  bazaarAccrue();
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e){}
}

// Timed events rotate every 2 hours by clock time. No RNG, so they work the same offline.
const EVENT_LENGTH_MS = 2 * 60 * 60 * 1000;
const EVENTS = [
  { name:"Mining Rush",   desc:"+25% mining speed", speed:1.25, coin:1,    slayer:1 },
  { name:"Coin Fever",    desc:"+25% coins",        speed:1,    coin:1.25, slayer:1 },
  { name:"Slayer Season", desc:"+30% slayer coins", speed:1,    coin:1,    slayer:1.3 }
];
function currentEvent(now = Date.now()){
  const idx = Math.floor(now / EVENT_LENGTH_MS) % EVENTS.length;
  const endsAt = (Math.floor(now / EVENT_LENGTH_MS) + 1) * EVENT_LENGTH_MS;
  return { ev: EVENTS[idx], endsAt };
}
function eventMult(key){ return currentEvent().ev[key]; }

function xpNeeded(lv){ return 50 * lv * lv; }
function toolCost(lv){ return Math.floor(1500 * Math.pow(lv, 2.3)); }
function coinMult(){
  return (1 + (totals()["Fortune"] || 0) * 0.03) * (1 + state.prestige * 0.1) * (1 + heartBonus("coin")) * (1 + collBonus()) * (1 + petBonus("coin")) * eventMult("coin");
}
// Speed: each tool level adds 60% to base speed. Mining Speed gear adds 10% per point.
function speedOf(skill){
  return (1 + (state.skills[skill].tool - 1) * 0.6) * (1 + (totals()["Mining Speed"] || 0) * 0.1) * (1 + heartBonus("speed")) * (1 + petBonus("speed", skill)) * eventMult("speed");
}
function canMine(skill, type){
  return state.skills[skill].tool >= tilesOf(skill)[type].tier;
}
function breakSeconds(skill, type){
  return tilesOf(skill)[type].hardness / (speedOf(skill) * (1 + tileSpeedBonus(type)));
}

function addLog(msg){
  log.unshift(msg);
  if (log.length > 30) log.pop();
  document.getElementById("log").innerHTML = log.map(m => "<div>"+m+"</div>").join("");
}

let audioCtx = null;
function beep(freq){
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.frequency.value = freq; g.gain.value = 0.05;
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.12);
  } catch(e){}
}

function flashCard(){
  const c = document.getElementById("statusCard");
  c.classList.add("flash");
  setTimeout(() => c.classList.remove("flash"), 400);
}

function floatText(text){
  const el = document.createElement("div");
  el.className = "float";
  el.textContent = text;
  document.getElementById("statusCard").appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function rollRarity(luck){
  // Luck shifts weight from Common toward better rarities. Capped so Common stays most likely.
  const shift = Math.min(0.2, luck * 0.01);
  const weights = RARITIES.map((r,i) => i === 0 ? r.chance - shift : r.chance + shift / 3);
  let r = Math.random(), acc = 0;
  for (let i=0; i<RARITIES.length; i++){
    acc += weights[i];
    if (r < acc) return RARITIES[i];
  }
  return RARITIES[0];
}

function rollGear(luck){
  const rar = rollRarity(luck || 0);
  const stats = {};
  const pool = [...STAT_NAMES];
  for (let i=0; i<rar.stats; i++){
    const idx = Math.floor(Math.random() * pool.length);
    const name = pool.splice(idx,1)[0];
    stats[name] = Math.max(1, Math.floor((Math.random()*5 + 1) * rar.mult / 2));
  }
  return { rarity: rar.name, cls: rar.cls, stats, name: rar.name + " Pendant" };
}

function dropGear(){
  const g = rollGear(totals()["Luck"] || 0);
  state.gear.unshift(g);
  if (state.gear.length > 60) state.gear.pop();
  addLog("Found " + g.name + " (" + g.rarity + ")!");
  beep(1040);
}

function gainXp(skill, amount){
  amount = amount * (1 + petBonus("xp"));
  const sk = state.skills[skill];
  sk.xp += amount;
  while (sk.xp >= xpNeeded(sk.level)){
    sk.xp -= xpNeeded(sk.level);
    sk.level++;
    addLog(SKILLS[skill].name + " level up! Now level " + sk.level);
    beep(880);
  }
}

// Only equipped gear counts toward stats.
function totals(){
  const t = {};
  for (const g of state.gear){
    if (state.equipped[g.slot] !== g.id) continue;
    const mult = (1 + 0.1 * (g.stars || 0)) * (1 + 0.05 * (g.enchant || 0));
    for (const [k,v] of Object.entries(g.stats)){
      t[k] = (t[k]||0) + Math.round(v * mult);
    }
    const rf = reforgeOf(g);
    if (rf) t[rf.stat] = (t[rf.stat]||0) + (REFORGE_BONUS[g.cls] ?? 1);
  }
  if (devMode && devLuck) t.Luck = (t.Luck || 0) + 100;
  t.Strength = (t.Strength || 0) + bestiaryBonus();
  for (const id of state.accEquipped){
    const tl = state.talismans.find(x => x.id === id);
    if (!tl) continue;
    for (const [k,v] of Object.entries(tl.stats)) t[k] = (t[k]||0) + Math.round(v * talismanMult(tl));
  }
  return t;
}

// ---- Tiles and grids ----

function pickTile(skill){
  const lv = state.skills[skill].level;
  const opts = Object.entries(tilesOf(skill)).filter(([k,t]) => lv >= t.minLv);
  const total = opts.reduce((s,[k,t]) => s + t.weight, 0);
  let r = Math.random() * total;
  for (const [k,t] of opts){
    r -= t.weight;
    if (r <= 0) return k;
  }
  return opts[0][0];
}

function makeCell(skill){
  return { type: pickTile(skill), progress: 0, respawnAt: 0 };
}

function resetGrids(){
  grids = {};
  for (const k of ORDER){
    grids[k] = Array.from({length: GRID_SIZE}, () => makeCell(k));
  }
  held = null;
}

// Finishing a block: pay out, count Nucleus progress, roll drops.
// Gold glint: after a break, a random other block may glow for a few seconds.
// Pressing a glowing block grabs it, and the next break you finish pays double coins. Live play only, never saved.
const GLINT_CHANCE = 0.12, GLINT_MS = 2500;
let glintReady = false;
function maybeGlint(skill, from){
  if (Math.random() >= GLINT_CHANCE) return;
  const now = Date.now();
  const open = grids[skill].map((c, j) => j).filter(j => j !== from && !grids[skill][j].respawnAt && canMine(skill, grids[skill][j].type));
  if (!open.length) return;
  const j = open[Math.floor(Math.random() * open.length)];
  grids[skill][j].glint = now + GLINT_MS;
}

function breakCell(skill, i){
  const c = grids[skill][i];
  const t = tilesOf(skill)[c.type];
  c.respawnAt = Date.now() + RESPAWN_MS;
  c.progress = 0;

  const coinGain = Math.floor(t.coin * coinMult() * (glintReady ? 2 : 1));
  if (glintReady){ glintReady = false; addLog("Glint bonus: double coins!"); }
  maybeGlint(skill, i);
  state.coins += coinGain;
  state.materials[c.type] = (state.materials[c.type] || 0) + 1;
  countCollection(c.type);
  state.stats.blocks++;
  addPetXp(1);
  rollPetDrops(skill);
  if (Math.random() < TALISMAN_CHANCE) grantTalisman();
  // Gemstones only come from mining on Gemstone Island. Harder blocks drop them more often (about 1% per point of hardness).
  if (skill === "mining" && state.island === "gemstone" && Math.random() < 0.01 * t.hardness * ISLANDS[state.island].gemBonus * (1 + heartBonus("gem")) * (1 + ctxBonus("gemChance"))){
    state.materials["Gemstone"] = (state.materials["Gemstone"] || 0) + 1;
    countCollection("gemstone");
    addLog("Found a Gemstone!");
    beep(1200);
  }
  gainXp(skill, t.xp);
  addLog(SKILLS[skill].verb + "ed " + c.type + " for " + coinGain + " coins.");
  floatText("+" + coinGain);
  flashCard();
  beep(520);
  if (navigator.vibrate) navigator.vibrate(12);

  if (nucleus && nucleus.active){
    nucleus.count++;
    const m = NUCLEUS_MATS[Math.floor(Math.random() * NUCLEUS_MATS.length)];
    nucleus.mats[m] = (nucleus.mats[m] || 0) + 1;
  }

  const lv = state.skills[skill].level;
  const dropChance = 0.05 + lv * 0.002 + (totals()["Luck"] || 0) * 0.002;
  if (Math.random() < dropChance) dropGear();

  save();
  render();
}

// Hold to mine: progress only moves while the pointer is held on one block.
function startHold(skill, i){
  const c = grids[skill][i];
  if (!c || c.respawnAt) return;
  if (!canMine(skill, c.type)){
    const need = tilesOf(skill)[c.type].tier;
    addLog("Needs " + SKILLS[skill].toolName + " tier " + need + " for " + c.type + ".");
    return;
  }
  if (c.glint && c.glint > Date.now()){
    c.glint = 0;
    glintReady = true;
    floatText("Glint!");
    beep(1000);
  }
  held = { skill, i };
  lastT = performance.now();
  if (!rafId) rafId = requestAnimationFrame(holdFrame);
}

function stopHold(){
  held = null;
}

function holdFrame(now){
  rafId = 0;
  if (!held) return;
  const { skill, i } = held;
  const c = grids[skill][i];
  if (!c || c.respawnAt){ held = null; return; }
  const dt = (now - lastT) / 1000;
  lastT = now;
  c.progress += dt / breakSeconds(skill, c.type);
  if (c.progress >= 1){
    held = null;
    breakCell(skill, i);
    return;
  }
  updateBar(skill, i);
  rafId = requestAnimationFrame(holdFrame);
}

function respawnTick(){
  const now = Date.now();
  checkForge();
  updateForgeInfo();
  let changed = false;
  for (const skill of ORDER){
    const cells = grids[skill];
    for (let i=0; i<cells.length; i++){
      if (cells[i].respawnAt && now >= cells[i].respawnAt){
        cells[i] = makeCell(skill);
        changed = true;
      }
    }
  }
  if (state.active === "farming" && farmPlots) farmTick();
  if (changed) renderGrid();

  if (nucleus && nucleus.active){
    if (now >= nucleus.end){
      finishNucleus();
    } else {
      document.getElementById("nucleusInfo").textContent =
        "Time left: " + Math.ceil((nucleus.end - now) / 1000) + "s. Breaks so far: " + nucleus.count + ".";
    }
  }
  document.getElementById("nucleusBtn").disabled = (nucleus && nucleus.active) || now < nucleusCooldownUntil;
  document.getElementById("dungeonBtn").disabled = dungeonCooling;
}

function updateBar(skill, i){
  const el = document.querySelector("#grid .blk[data-i='" + i + "'] .fill");
  if (el) el.style.width = (grids[skill][i].progress * 100).toFixed(1) + "%";
}

// ---- Fishing: cast, wait for a bite, then reel before the window closes. Rod tier and level widen the window. ----
let fishState = { phase:"idle", timers:[] };  // transient, never saved
function fishWindow(){
  return Math.max(350, 1000 - 30 * state.skills.fishing.level) + 100 * (state.skills.fishing.tool - 1) + ZONES.fishing[state.zones.fishing].window;
}
function fishClear(){
  for (const t of fishState.timers) clearTimeout(t);
  fishState.timers = [];
  fishState.phase = "idle";
}
function fishCast(){
  if (fishState.phase !== "idle") return;
  fishState.phase = "waiting";
  const lv = state.skills.fishing.level;
  const wait = Math.max(1000, 3500 - 100 * lv) * (0.6 + Math.random() * 0.8);
  fishState.timers.push(setTimeout(fishBite, wait));
  renderGrid();
}
function fishBite(){
  if (fishState.phase !== "waiting") return;
  fishState.phase = "bite";
  fishState.timers.push(setTimeout(fishMiss, fishWindow()));
  beep(700);
  renderGrid();
}
function fishMiss(){
  if (fishState.phase !== "bite") return;
  fishClear();
  addLog("The fish got away.");
  renderGrid();
}
function fishReel(){
  if (fishState.phase === "waiting"){
    fishClear();
    addLog("Too early! The fish spooked.");
    renderGrid();
    return;
  }
  if (fishState.phase !== "bite") return;
  fishClear();
  const k = pickTile("fishing");
  const t = tilesOf("fishing")[k];
  const coinGain = Math.floor(t.coin * coinMult() * ZONES.fishing[state.zones.fishing].coin);
  state.coins += coinGain;
  state.materials[k] = (state.materials[k] || 0) + 1;
  countCollection(k);
  state.stats.fish++;
  gainXp("fishing", t.xp);
  addPetXp(1);
  rollPetDrops("fishing");
  if (Math.random() < TALISMAN_CHANCE) grantTalisman();
  addLog("Caught a " + k + " for " + coinGain + " coins.");
  save();
  render();
}
function renderFishing(){
  const el = document.getElementById("grid");
  if (fishState.phase === "bite"){
    el.innerHTML = "<div class='sub ok' style='margin-top:12px'><strong>Bite! Reel now!</strong></div>" +
      "<button data-fish='reel' style='font-size:1.1rem;padding:20px'>Reel!</button>";
  } else if (fishState.phase === "waiting"){
    el.innerHTML = "<div class='sub' style='margin-top:12px'>Waiting for a bite. Reel early and the fish spooks.</div>" +
      "<button class='ghost' data-fish='reel'>Reel</button>";
  } else {
    el.innerHTML = "<div class='sub' style='margin-top:12px'>Cast, wait for the bite, then tap Reel before it gets away.</div>" +
      "<button data-fish='cast'>Cast line</button>";
  }
}

// ---- Farming: six plots grow on a timer. Harvest a plot while it's ripe. Too early delays it, too late and it rots. ----
const FARM_PLOTS = 6;
let farmPlots = null;  // transient, never saved
function farmGrow(){ return Math.round(Math.max(1500, 4500 - 100 * state.skills.farming.level) * ZONES.farming[state.zones.farming].grow); }
function farmWindow(){ return Math.max(900, 1800 - 20 * state.skills.farming.level) + 150 * (state.skills.farming.tool - 1); }
function farmPlant(p, now){ p.phase = "grow"; p.ripeAt = now + farmGrow(); p.endAt = p.ripeAt + farmWindow(); }
function farmInit(){
  const now = Date.now();
  farmPlots = [];
  for (let i = 0; i < FARM_PLOTS; i++){ const p = {}; farmPlant(p, now); farmPlots.push(p); }
}
function farmTick(){
  const now = Date.now();
  farmPlots.forEach((p, i) => {
    if (p.phase === "grow" && now >= p.ripeAt) p.phase = "ripe";
    if (p.phase === "ripe" && now >= p.endAt){ p.phase = "rotten"; p.rottenAt = now; }
    if (p.phase === "rotten" && now >= p.rottenAt + 1000) farmPlant(p, now);
    const el = document.getElementById("farm" + i);
    if (!el) return;
    if (p.phase === "grow"){
      const total = p.ripeAt - (p.ripeAt - farmGrow());
      const pct = Math.max(0, Math.min(100, 100 - (p.ripeAt - now) / farmGrow() * 100));
      el.style.background = "#3a4a2f"; el.firstChild.style.width = pct.toFixed(0) + "%";
      el.lastChild.textContent = "Growing";
    } else if (p.phase === "ripe"){
      el.style.background = "#34c759"; el.firstChild.style.width = "0%";
      el.lastChild.textContent = "HARVEST!";
    } else {
      el.style.background = "#5a3a2a"; el.firstChild.style.width = "0%";
      el.lastChild.textContent = "Rotten";
    }
  });
}
function farmHarvest(i){
  if (!farmPlots) return;
  const p = farmPlots[i];
  const now = Date.now();
  if (p.phase === "grow"){
    p.ripeAt += 1500; p.endAt += 1500;
    addLog("Too early! The plot is delayed.");
    return;
  }
  if (p.phase === "rotten"){ farmPlant(p, now); return; }
  if (p.phase !== "ripe") return;
  const k = pickTile("farming");
  const t = tilesOf("farming")[k];
  const coinGain = Math.floor(t.coin * coinMult() * ZONES.farming[state.zones.farming].coin);
  state.coins += coinGain;
  state.materials[k] = (state.materials[k] || 0) + 1;
  countCollection(k);
  gainXp("farming", t.xp);
  addPetXp(1);
  rollPetDrops("farming");
  if (Math.random() < TALISMAN_CHANCE) grantTalisman();
  addLog("Harvested " + k + " for " + coinGain + " coins.");
  farmPlant(p, now);
  save();
  render();
}
function renderFarming(){
  if (!farmPlots) farmInit();
  const el = document.getElementById("grid");
  el.innerHTML = "<div class='sub' style='margin-top:12px'>Tap a plot when it says HARVEST. Early taps delay it, and late ones rot.</div>" +
    "<div style='display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px'>" +
    farmPlots.map((p, i) => "<div id='farm" + i + "' data-farm='" + i + "' style='position:relative;overflow:hidden;border-radius:14px;padding:18px 6px;text-align:center;font-weight:700;background:#3a4a2f;user-select:none;cursor:pointer'>" +
      "<div style='position:absolute;left:0;bottom:0;height:6px;width:0;background:rgba(255,255,255,.5)'></div><span>Growing</span></div>").join("") +
    "</div>";
  farmTick();
}

// ---- Foraging: chop a tree by tapping while the marker is in the centre zone. Three good chops harvest it. ----
const FORAGE_CHOPS = 3;
let forage = null;         // transient, never saved
let forageRunning = false;
function forageInit(){ forage = { hits: 0, pos: 0, dir: 1, last: 0 }; }
function forageZone(){ return 10 + 2 * (state.skills.foraging.tool - 1); }   // half-width of the zone, in %
function forageLoop(t){
  if (!forage || state.active !== "foraging"){ forageRunning = false; return; }
  const dt = forage.last ? Math.min(0.1, (t - forage.last) / 1000) : 0;
  forage.last = t;
  const speed = 60 + 6 * state.skills.foraging.level;
  forage.pos += forage.dir * speed * dt;
  if (forage.pos >= 100){ forage.pos = 100; forage.dir = -1; }
  if (forage.pos <= 0){ forage.pos = 0; forage.dir = 1; }
  const m = document.getElementById("forageMarker");
  if (m) m.style.left = forage.pos + "%";
  requestAnimationFrame(forageLoop);
}
function forageChop(){
  if (!forage) return;
  if (Math.abs(forage.pos - 50) > forageZone()){ addLog("Missed the chop."); return; }
  forage.hits++;
  if (forage.hits < FORAGE_CHOPS){ renderForaging(); return; }
  forage.hits = 0;
  const k = pickTile("foraging");
  const t = tilesOf("foraging")[k];
  const coinGain = Math.floor(t.coin * coinMult());
  state.coins += coinGain;
  state.materials[k] = (state.materials[k] || 0) + 1;
  countCollection(k);
  gainXp("foraging", t.xp);
  addPetXp(1);
  rollPetDrops("foraging");
  if (Math.random() < TALISMAN_CHANCE) grantTalisman();
  addLog("Chopped a tree: " + k + " for " + coinGain + " coins.");
  save();
  render();
}
function renderForaging(){
  if (!forage) forageInit();
  const el = document.getElementById("grid");
  const half = forageZone();
  el.innerHTML = "<div class='sub' style='margin-top:12px'>Tap Chop while the marker is in the green zone. " + FORAGE_CHOPS + " good chops fell the tree. Hits: " + forage.hits + "/" + FORAGE_CHOPS + ".</div>" +
    "<div data-forage-bar='1' style='position:relative;height:40px;background:var(--card2);border-radius:10px;margin-top:10px;overflow:hidden'>" +
    "<div style='position:absolute;left:" + (50 - half) + "%;width:" + (2 * half) + "%;top:0;bottom:0;background:rgba(52,199,89,.3)'></div>" +
    "<div id='forageMarker' style='position:absolute;top:0;bottom:0;width:4px;background:var(--gold);left:" + forage.pos + "%'></div></div>" +
    "<button data-forage='chop' style='margin-top:10px'>Chop</button>";
  if (!forageRunning){ forageRunning = true; requestAnimationFrame(forageLoop); }
}

function renderGrid(){
  const skill = state.active;
  if (skill === "fishing"){ renderFishing(); return; }
  if (skill === "farming"){ renderFarming(); return; }
  if (skill === "foraging"){ renderForaging(); return; }
  const cells = grids[skill];
  document.getElementById("grid").innerHTML = cells.map((c,i) => {
    if (c.respawnAt){
      return "<div class='blk empty'></div>";
    }
    const t = tilesOf(skill)[c.type];
    const locked = !canMine(skill, c.type);
    const glint = c.glint && c.glint > Date.now();
    return "<div class='blk" + (locked ? " locked" : "") + (glint ? " glint" : "") + "' data-i='" + i + "' style='background:" + t.color + "'>" +
      "<div class='fill' style='width:" + (c.progress * 100).toFixed(1) + "%'></div>" +
      "<span>" + c.type + "</span><small>T" + t.tier + "</small></div>";
  }).join("");
}

// ---- Hex: upgrade any gear piece. Each upgrade lists its exact cost. ----
let hexItemId = null;
const STAR_MAX = 5, ENGRAVE_MAX = 3, ENCHANT_MAX = 5;
// Reforges add a flat bonus to one stat. The bonus depends on the item's rarity.
const REFORGES = [
  { name:"Sharp",  stat:"Strength" },
  { name:"Lucky",  stat:"Luck" },
  { name:"Heavy",  stat:"Fortune" },
  { name:"Swift",  stat:"Mining Speed" },
  { name:"Keen",   stat:"Strength" },
  { name:"Wise",   stat:"Fortune" }
];
const REFORGE_BONUS = { "": 1, rare: 2, epic: 3, legend: 5 };
const REFORGE_COST  = { "": 150, rare: 400, epic: 1000, legend: 3000 };
function reforgeOf(g){ return REFORGES.find(r => r.name === g.reforge) || null; }

function hexHave(name){
  if (name === "coins") return state.coins;
  if (NUCLEUS_MATS.includes(name)) return state.crystals[name] || 0;
  return state.materials[name] || 0;
}

function hexSpend(name, n){
  if (name === "coins") state.coins -= n;
  else if (NUCLEUS_MATS.includes(name)) state.crystals[name] -= n;
  else state.materials[name] -= n;
}

function hexUpgrades(g){
  const s = g.stars || 0, e = g.engr || 0;
  const en = g.enchant || 0;
  const rf = reforgeOf(g);
  return [
    { title: "Reforge",
      effect: (rf ? "Currently " + rf.name + ": +" + (REFORGE_BONUS[g.cls] ?? 1) + " " + rf.stat + ". " : "No reforge. ") + "Rerolls to a random reforge.",
      disabled: false,
      cost: { coins: REFORGE_COST[g.cls] ?? 150 },
      apply(){
        const options = REFORGES.filter(r => r.name !== g.reforge);
        g.reforge = options[Math.floor(Math.random() * options.length)].name;
        addLog("Reforged " + g.name + " to " + g.reforge + ".");
      } },
    { title: "Enchant to level " + (en + 1) + " of " + ENCHANT_MAX,
      effect: "+5% to all of this item's stats",
      disabled: en >= ENCHANT_MAX,
      cost: { coins: 2500 * (en + 1), enchanted_gold: en + 1 },
      apply(){ g.enchant = en + 1; } },
    { title: "Reinforce to star " + (s + 1) + " of " + STAR_MAX,
      effect: "+10% of this item's stats",
      disabled: s >= STAR_MAX,
      cost: { coins: 1500 * (s + 1), iron: 5 * (s + 1), coal: 10 * (s + 1) },
      apply(){ g.stars = s + 1; } },
    { title: "Engrave " + (e + 1) + " of " + ENGRAVE_MAX,
      effect: "+2 to this item's top stat",
      disabled: e >= ENGRAVE_MAX,
      cost: { Amber: 1, Sapphire: 1, Jade: 1, Ruby: 1 },
      apply(){
        let top = null;
        for (const [k, v] of Object.entries(g.stats)){
          if (top === null || v > g.stats[top]) top = k;
        }
        if (!top) top = "Fortune";
        g.stats[top] = (g.stats[top] || 0) + 2;
        g.engr = e + 1;
      } }
  ];
}

function hexBuy(index){
  const g = state.gear.find(x => x.id === hexItemId);
  if (!g) return;
  const up = hexUpgrades(g)[index];
  if (!up || up.disabled) return;
  for (const [name, n] of Object.entries(up.cost)){
    if (hexHave(name) < n){
      addLog("Not enough " + name + " for that upgrade.");
      return;
    }
  }
  for (const [name, n] of Object.entries(up.cost)) hexSpend(name, n);
  up.apply();
  addLog("Hex: " + g.name + " upgraded (" + up.title + ").");
  save();
  render();
}

function renderHex(){
  const el = document.getElementById("hex");
  const g = state.gear.find(x => x.id === hexItemId);
  if (!g){
    el.innerHTML = "<div class='sub'>Pick an item with Hex from your gear.</div>";
    return;
  }
  const ups = hexUpgrades(g);
  el.innerHTML =
    "<div><strong class='" + g.cls + "'>" + g.name + "</strong> <span class='label'>" + g.slot + "</span></div>" +
    "<div class='sub'>Stars " + (g.stars || 0) + "/" + STAR_MAX + " · Engravings " + (g.engr || 0) + "/" + ENGRAVE_MAX + " · Enchant " + (g.enchant || 0) + "/" + ENCHANT_MAX + "</div>" +
    ups.map((u, i) => {
      const costs = Object.entries(u.cost).map(([name, n]) => {
        const have = hexHave(name);
        const label = name === "coins" ? n.toLocaleString() + " coins" : n + " " + name.replace(/_/g, " ");
        return "<span class='" + (have >= n ? "ok" : "no") + "'>" + label + " (" + have.toLocaleString() + ")</span>";
      }).join(" · ");
      const can = Object.entries(u.cost).every(([name, n]) => hexHave(name) >= n);
      return "<div class='upgrade'><div><strong>" + u.title + "</strong></div>" +
        "<div class='sub'>" + u.effect + "</div>" +
        "<div class='costs'>" + (u.disabled ? "<span class='ok'>Maxed</span>" : costs) + "</div>" +
        "<button data-upgrade='" + i + "'" + ((u.disabled || !can) ? " disabled" : "") + ">Upgrade</button></div>";
    }).join("");
}

// ---- Crafting: refine materials down a chain. 100 Gemstone -> 10 Flawed Gemstone, and so on. ----
const RECIPES = [
  { id:"ench_stone", from:"stone", fromN:160, to:"enchanted_stone", toN:1 },
  { id:"ench_coal", from:"coal", fromN:160, to:"enchanted_coal", toN:1 },
  { id:"ench_iron", from:"iron", fromN:160, to:"enchanted_iron", toN:1 },
  { id:"ench_gold", from:"gold", fromN:160, to:"enchanted_gold", toN:1 },
  { id:"ench_quartz", from:"quartz", fromN:160, to:"enchanted_quartz", toN:1 },
  { id:"ench_amethyst", from:"amethyst", fromN:160, to:"enchanted_amethyst", toN:1 },
  { id:"ench_jasper", from:"jasper", fromN:160, to:"enchanted_jasper", toN:1 },
  { id:"ench_gemstone", from:"Gemstone", fromN:160, to:"enchanted_gemstone", toN:1 },
  { id:"flawed",   from:"Gemstone",         fromN:100, to:"Flawed Gemstone",   toN:10 },
  { id:"flawless", from:"Flawed Gemstone",  fromN:100, to:"Flawless Gemstone", toN:10 },
  { id:"perfect",  from:"Flawless Gemstone", fromN:100, to:"Perfect Gemstone", toN:10 }
];

function craftRecipe(r, times){
  const have = state.materials[r.from] || 0;
  const n = Math.min(times, Math.floor(have / r.fromN));
  if (n <= 0){
    addLog("Need " + r.fromN + " " + r.from + " to craft " + r.toN + " " + r.to + ".");
    return;
  }
  state.materials[r.from] -= n * r.fromN;
  state.materials[r.to] = (state.materials[r.to] || 0) + n * r.toN;
  if (r.to.startsWith("enchanted_")) state.stats.enchanted += n * r.toN;
  addLog("Crafted " + (n * r.toN) + " " + r.to + ".");
  save();
  render();
}

function renderCrafting(){
  const recipes = RECIPES.map(r => {
    const have = state.materials[r.from] || 0;
    const can = have >= r.fromN;
    return "<div class='upgrade'><div><strong>" + r.fromN + " " + r.from + " → " + r.toN + " " + r.to + "</strong></div>" +
      "<div class='costs'><span class='" + (can ? "ok" : "no") + "'>" + have.toLocaleString() + " / " + r.fromN + " " + r.from + "</span></div>" +
      "<div class='row-btns'>" +
      "<button data-craft='" + r.id + "' data-times='1'" + (can ? "" : " disabled") + ">Craft</button>" +
      "<button class='ghost' data-craft='" + r.id + "' data-times='all'" + (can ? "" : " disabled") + ">Craft all</button>" +
      "</div></div>";
  }).join("");
  const owned = Object.entries(state.materials).filter(([k,v]) => v > 0);
  const list = owned.length
    ? owned.map(([k,v]) => k + " " + v.toLocaleString()).join(" · ")
    : "None yet. Mine blocks to gather materials.";
  document.getElementById("crafting").innerHTML = recipes +
    "<div class='sub' style='margin-top:10px'>Materials: " + list + "</div>";
}

function renderIslands(){
  document.getElementById("islands").innerHTML = Object.entries(ISLANDS).map(([id, isl]) => {
    const open = state.skills.mining.level >= isl.unlock;
    const here = state.island === id;
    const label = here ? "You are here" : (open ? "Travel" : "Locked: Mining level " + isl.unlock);
    return "<div class='item'><div><strong>" + isl.name + "</strong>" +
      "<div class='sub'>Gemstone chance x" + isl.gemBonus + "</div></div>" +
      "<button class='" + (here ? "ghost" : "") + "' data-island='" + id + "'" + ((here || !open) ? " disabled" : "") + ">" + label + "</button></div>";
  }).join("");
}

function travelZone(skill, id){
  const z = ZONES[skill] && ZONES[skill][id];
  if (!z) return;
  if (state.zones[skill] === id) return;
  if (state.skills[skill].level < z.unlock){ addLog(z.name + " unlocks at " + SKILLS[skill].name + " level " + z.unlock + "."); return; }
  state.zones[skill] = id;
  addLog("Travelled to " + z.name + ".");
  save(); render();
}
function renderZones(){
  const el = document.getElementById("zones");
  if (!el) return;
  el.innerHTML = Object.entries(ZONES).map(([sk, zs]) =>
    "<div class='sub' style='margin:6px 0 2px'>" + SKILLS[sk].name + " zones</div>" +
    Object.entries(zs).map(([id, z]) => {
      const here = state.zones[sk] === id;
      const open = state.skills[sk].level >= z.unlock;
      const label = here ? "You are here" : (open ? "Travel" : "Locked: " + SKILLS[sk].name + " level " + z.unlock);
      return "<div class='item'><div><strong>" + z.name + "</strong><div class='sub'>" + z.desc + "</div></div>" +
        "<button class='" + (here ? "ghost" : "") + "' data-zone='" + sk + ":" + id + "'" + ((here || !open) ? " disabled" : "") + ">" + label + "</button></div>";
    }).join("")
  ).join("");
}

function describeEffect(n){
  const names = { speed:"mining speed", coin:"coins", gem:"gem chance" };
  return Object.entries(n.effect).map(([k,v]) => "+" + Math.round(v * 100) + "% " + names[k]).join(", ");
}

function heartBuy(id){
  const n = HEART.find(x => x.id === id);
  if (!n || state.heart[n.id]) return;
  if (!n.prereq.every(p => state.heart[p])){ addLog("Unlock the earlier upgrades first."); return; }
  for (const [name, c] of Object.entries(n.cost)){
    if (hexHave(name) < c){ addLog("Not enough " + name + " for " + n.name + "."); return; }
  }
  for (const [name, c] of Object.entries(n.cost)) hexSpend(name, c);
  state.heart[n.id] = true;
  addLog("Heart: " + n.name + " unlocked.");
  save();
  render();
}

function renderHeart(){
  document.getElementById("heart").innerHTML = HEART.filter(n => n.id !== "core").map(n => {
    const owned = !!state.heart[n.id];
    const ready = n.prereq.every(p => state.heart[p]);
    const afford = Object.entries(n.cost).every(([name, c]) => hexHave(name) >= c);
    const costs = Object.entries(n.cost).map(([name, c]) => {
      const have = hexHave(name);
      const label = name === "coins" ? c.toLocaleString() + " coins" : c + " " + name;
      return "<span class='" + (have >= c ? "ok" : "no") + "'>" + label + " (" + have.toLocaleString() + ")</span>";
    }).join(" · ");
    const needs = n.prereq.map(p => HEART.find(x => x.id === p).name).join(", ");
    let body = "";
    if (owned){
      body = "<div class='costs'><span class='ok'>Unlocked</span></div>";
    } else if (!ready){
      body = "<div class='costs sub'>Locked: needs " + needs + "</div>";
    } else {
      body = "<div class='costs'>" + costs + "</div>" +
        "<button data-heart='" + n.id + "'" + (afford ? "" : " disabled") + ">Unlock</button>";
    }
    return "<div class='upgrade'><div><strong>" + n.name + "</strong></div>" +
      "<div class='sub'>" + describeEffect(n) + "</div>" + body + "</div>";
  }).join("");
}

// Specialist tools. Each one goes in the Hand slot and boosts one kind of activity while equipped.
const SPECIALS = [
  { sid:"gemdrill", name:"Gemstone Drill",   cost:{ iron:40, Gemstone:50 },     stats:{ Fortune:3 },          fx:{ gemChance:0.5, speedGem:0.25 },   desc:"+50% gem chance, +25% speed on gem blocks" },
  { sid:"minedrill", name:"Mineral Drill",   cost:{ iron:60, coins:1500 },      stats:{ "Mining Speed":3 },   fx:{ speedOre:0.4 },                  desc:"+40% speed on ore blocks" },
  { sid:"dungpick", name:"Dungeon Pickaxe",  cost:{ "Flawless Gemstone":5, coins:2500 }, stats:{ Strength:4 }, fx:{ dungeonCoin:0.4 },           desc:"+40% dungeon coins" },
  { sid:"slaypick", name:"Slayer Pickaxe",   cost:{ Ruby:3, iron:50 },          stats:{ Strength:4 },        fx:{ bossChance:0.3 },                desc:"+30% boss drop chance" }
];

const ORE_TILES = ["stone","coal","iron","gold"];
const GEM_TILES = ["quartz","amethyst","jasper"];

// Bonus from the item equipped in the Hand slot.
function ctxBonus(key){
  const item = state.gear.find(g => g.id === state.equipped.Hand);
  return (item && item.fx && item.fx[key]) || 0;
}

function tileSpeedBonus(type){
  if (ORE_TILES.includes(type)) return ctxBonus("speedOre");
  if (GEM_TILES.includes(type)) return ctxBonus("speedGem");
  return 0;
}

const FORGE_MINUTES = { gemdrill: 60, minedrill: 120, slaypick: 180, dungpick: 240 };

function specialItem(sp){
  return { name: sp.name, cls: "epic", rarity: "Specialist", slot: "Hand", stats: { ...sp.stats }, fx: { ...sp.fx }, sid: sp.sid };
}

// Pay the materials up front, then the tool is forged over real time.
function buySpecial(sid){
  const sp = SPECIALS.find(x => x.sid === sid);
  if (!sp || state.gear.some(g => g.sid === sid)) return;
  if (state.forge){ addLog("Already forging something. Wait for it to finish."); return; }
  for (const [name, c] of Object.entries(sp.cost)){
    if (hexHave(name) < c){ addLog("Not enough " + name + " for " + sp.name + "."); return; }
  }
  for (const [name, c] of Object.entries(sp.cost)) hexSpend(name, c);
  state.forge = { sid: sp.sid, endAt: Date.now() + FORGE_MINUTES[sp.sid] * 60000 };
  addLog("Forging " + sp.name + ". Ready in " + FORGE_MINUTES[sp.sid] + " minutes.");
  save();
  render();
}

// Called on a timer and on load, so a forge finishes even if the app was closed.
function checkForge(){
  if (!state.forge || Date.now() < state.forge.endAt) return;
  const sp = SPECIALS.find(x => x.sid === state.forge.sid);
  state.forge = null;
  if (sp){
    state.gear.unshift(specialItem(sp));
    addLog("Forged " + sp.name + "!");
    beep(1200);
  }
  save();
  render();
}

function renderSpecials(){
  document.getElementById("specials").innerHTML = SPECIALS.map(sp => {
    const owned = state.gear.some(g => g.sid === sp.sid);
    const forging = state.forge && state.forge.sid === sp.sid;
    const afford = Object.entries(sp.cost).every(([name, c]) => hexHave(name) >= c);
    const costs = Object.entries(sp.cost).map(([name, c]) => {
      const have = hexHave(name);
      const label = name === "coins" ? c.toLocaleString() + " coins" : c + " " + name;
      return "<span class='" + (have >= c ? "ok" : "no") + "'>" + label + " (" + have.toLocaleString() + ")</span>";
    }).join(" · ");
    let body;
    if (owned) body = "<div class='costs'><span class='ok'>Owned</span></div>";
    else if (forging) body = "<div class='costs'><span class='ok'>Forging</span></div>";
    else body = "<div class='costs'>" + costs + "</div><button data-buy='" + sp.sid + "'" + ((afford && !state.forge) ? "" : " disabled") + ">Forge (" + FORGE_MINUTES[sp.sid] + " min)</button>";
    return "<div class='upgrade'><div><strong>" + sp.name + "</strong></div>" +
      "<div class='sub'>" + sp.desc + " · Equip in the Hand slot</div>" + body + "</div>";
  }).join("");
}

function updateForgeInfo(){
  const el = document.getElementById("forgeInfo");
  if (!el) return;
  if (!state.forge){ el.textContent = "Forge is empty."; return; }
  const sp = SPECIALS.find(x => x.sid === state.forge.sid);
  const mins = Math.max(0, Math.ceil((state.forge.endAt - Date.now()) / 60000));
  el.textContent = "Forging " + (sp ? sp.name : "item") + ": " + mins + " min left.";
}


let bagSlot = "Head";
function renderBag(){
  const eq = state.equipped;
  document.getElementById("slots").innerHTML = SLOTS.map(sl => {
    const item = state.gear.find(g => g.id === eq[sl]);
    if (!item){
      return "<div class='slot'><div class='label'>" + sl + "</div><div class='sub'>Empty</div></div>";
    }
    return "<div class='slot'><div class='label'>" + sl + "</div>" +
      "<div class='" + item.cls + "'><strong>" + item.name + "</strong></div>" +
      "<div class='sub'>" + statLine(item) + "</div>" +
      "<button class='ghost' data-unequip='" + sl + "'>Unequip</button></div>";
  }).join("");

  const tabs = SLOTS.map(sl =>
    "<button class='tab" + (sl === bagSlot ? " active" : "") + "' data-bagslot='" + sl + "'>" + sl + " (" + state.gear.filter(g => g.slot === sl).length + ")</button>"
  ).join("");
  const list = state.gear
    .filter(g => g.slot === bagSlot)
    .sort((a, b) => (eq[b.slot] === b.id) - (eq[a.slot] === a.id));
  document.getElementById("gear").innerHTML =
    "<div class='skill-tabs'>" + tabs + "</div>" +
    (list.length
      ? list.map(g => {
          const on = eq[g.slot] === g.id;
          return "<div class='item'><div><span class='" + g.cls + "'><strong>" + g.name + "</strong></span>" +
            (on ? " <span class='label ok'>Equipped</span>" : "") +
            "<div class='sub'>" + statLine(g) + "</div></div>" +
            "<div class='btn-row'>" +
            (on ? "" : "<button class='ghost' data-equip='" + g.id + "'>Equip</button>") +
            "<button class='ghost' data-hex='" + g.id + "'>Hex</button></div></div>";
        }).join("")
      : "<div class='sub'>No " + bagSlot + " gear yet. Mine to find some.</div>");
}

function renderTabs(){
  document.getElementById("tabs").innerHTML = ORDER.map(k =>
    "<button class='tab" + (k === state.active ? " active" : "") + "' data-skill='" + k + "'>" + SKILLS[k].name + "</button>"
  ).join("");
}

function renderTileList(){
  const skill = state.active;
  const lv = state.skills[skill].level;
  document.getElementById("tileList").innerHTML = Object.entries(tilesOf(skill)).map(([k,t]) => {
    const unlocked = lv >= t.minLv;
    return "<div>" + (unlocked ? "" : "Locked, ") + k + ": tier " + t.tier + ", " + t.hardness + "s base, " + t.coin + " coins" +
      (unlocked ? "" : " (unlocks at skill level " + t.minLv + ")") + "</div>";
  }).join("");
}

// ---- Grid input (pointer events cover mouse and touch) ----

const gridEl = document.getElementById("grid");
gridEl.addEventListener("pointerdown", (e) => {
  const el = e.target.closest(".blk[data-i]");
  if (!el) return;
  e.preventDefault();
  startHold(state.active, Number(el.dataset.i));
});
window.addEventListener("pointerup", stopHold);
window.addEventListener("pointercancel", stopHold);
window.addEventListener("pointerleave", stopHold);

document.getElementById("tabs").addEventListener("click", (e) => {
  const el = e.target.closest("[data-skill]");
  if (!el) return;
  stopHold();
  state.active = el.dataset.skill;
  save();
  render();
});

// ---- Upgrades ----

function upgradeTool(){
  const sk = state.skills[state.active];
  const cost = toolCost(sk.tool);
  if (state.coins < cost) return;
  state.coins -= cost;
  sk.tool++;
  addLog(SKILLS[state.active].toolName + " upgraded to tier " + sk.tool + ".");
  save();
  render();
}

// ---- Nucleus runs ----

function nucleusRoll(){
  const r = Math.random();
  if (r < 0.05) return { rarity:"Crypt", cls:"legend", name:"Heart of the Nucleus", stats:{ "Fortune":12, "Luck":12, "Strength":12 } };
  if (r < 0.30) return { rarity:"Nucleus Core", cls:"rare", name:"Nucleus Core", stats:{ "Strength":8, "Luck":8 } };
  return { rarity:"Nucleus", cls:"epic", name:"Nucleus Shard", stats:{ "Mining Speed":5, "Fortune":5 } };
}

function rollNucleus(){
  if (!NUCLEUS_MATS.every(m => (state.crystals[m] || 0) >= 1)){
    addLog("Need one of each crystal to roll.");
    return;
  }
  for (const m of NUCLEUS_MATS) state.crystals[m]--;
  const item = nucleusRoll();
  state.gear.unshift(item);
  if (state.gear.length > 60) state.gear.length = 60;
  addLog("Nucleus roll: " + item.name + "!");
  beep(item.rarity === "Crypt" ? 1500 : 900);
  save();
  render();
}

function startNucleus(){
  if (nucleus && nucleus.active) return;
  if (Date.now() < nucleusCooldownUntil) return;
  nucleus = { active:true, end: Date.now() + NUCLEUS_MS, count:0, mats:{} };
  addLog("Nucleus run started. Break as many blocks as you can in 60 seconds.");
  render();
}

function finishNucleus(){
  const n = nucleus;
  nucleus = { active:false, end:0, count:0, mats:{} };
  nucleusCooldownUntil = Date.now() + NUCLEUS_COOLDOWN_MS;
  let traded = 0;
  for (const m of NUCLEUS_MATS){
    state.mats[m] = (state.mats[m] || 0) + (n.mats[m] || 0);
    const crystals = Math.floor(state.mats[m] / MAT_PER_CRYSTAL);
    if (crystals > 0){
      state.crystals[m] = (state.crystals[m] || 0) + crystals;
      state.mats[m] -= crystals * MAT_PER_CRYSTAL;
      traded += crystals;
    }
  }
  const coins = Math.floor(n.count * 2 * coinMult());
  state.coins += coins;
  gainXp("mining", n.count);
  addLog("Nucleus run done: " + n.count + " breaks. Traded " + traded + " crystal(s). +" + coins + " coins.");
  beep(traded ? 1200 : 700);
  save();
  render();
}

// ---- Dungeon ----

function crypthandle(){
  return { rarity:"Crypt", cls:"legend", name:"Crypt Handle", stats:{ "Fortune":8, "Luck":8, "Strength":8 } };
}

// Dungeon strike minigame: a marker sweeps across a bar, and you strike it in the middle zone for each room.
// Perfect rooms pay 1.5x and can drop gear; good rooms pay 1x; misses pay 0.5x and drop nothing. Transient, never saved.
const DUNGEON_ROOMS = 5;
let dungeonRun = null;
function startDungeonRun(){
  if (dungeonCooling || dungeonRun) return;
  dungeonRun = { room:0, results:[], pos:0, dir:1, speed:55 + 4 * state.dungeon.floor, last:performance.now(), id:0 };
  dungeonRun.id = requestAnimationFrame(dungeonLoop);
  renderDungeonGame();
}
function dungeonLoop(t){
  const d = dungeonRun;
  if (!d) return;
  const dt = (t - d.last) / 1000;
  d.last = t;
  d.pos += d.dir * d.speed * dt;
  if (d.pos >= 100){ d.pos = 100; d.dir = -1; }
  if (d.pos <= 0){ d.pos = 0; d.dir = 1; }
  d.id = requestAnimationFrame(dungeonLoop);
  renderDungeonGame();
}
function dungeonStrike(){
  const d = dungeonRun;
  if (!d) return;
  const dist = Math.abs(d.pos - 50);
  const res = dist <= 5 ? "perfect" : dist <= 12 ? "good" : "miss";
  d.results.push(res);
  floatText(res === "perfect" ? "Perfect!" : res === "good" ? "Good" : "Miss");
  d.room++;
  if (d.room >= DUNGEON_ROOMS){
    cancelAnimationFrame(d.id);
    const results = d.results;
    dungeonRun = null;
    runDungeon(results);
    return;
  }
  d.speed += 4;
  renderDungeonGame();
}
function renderDungeonGame(){
  const box = document.getElementById("dungeonGame");
  if (!box) return;
  const d = dungeonRun;
  box.hidden = !d;
  document.getElementById("dungeonBtn").disabled = !!d || dungeonCooling;
  if (!d) return;
  document.getElementById("dungeonMarker").style.left = d.pos.toFixed(1) + "%";
  document.getElementById("dungeonRoomText").textContent = "Room " + (d.room + 1) + " of " + DUNGEON_ROOMS + ". Strike in the green zone.";
}

function runDungeon(results){
  if (dungeonCooling) return;
  if (!Array.isArray(results)) results = ["good","good","good","good","good"];
  dungeonCooling = true;
  setTimeout(() => { dungeonCooling = false; render(); }, DUNGEON_COOLDOWN_MS);

  const d = state.dungeon;
  const floor = d.floor;
  let coins = 0, xp = 0, gearDrops = 0, handleFound = false;
  const luck = totals()["Luck"] || 0;
  const starMult = 1 + 0.2 * d.stars;

  for (let room = 0; room < 5; room++){
    const res = results[room] || "good";
    const mult = res === "perfect" ? 1.5 : res === "miss" ? 0.5 : 1;
    const hit = res !== "miss";
    if (Math.random() < 0.6){
      coins += Math.floor(30 * floor * (0.5 + Math.random()) * coinMult() * starMult * mult * (1 + ctxBonus("dungeonCoin") + petBonus("dungeonCoin")));
      if (floor >= DRAGON_SLAY_FLOOR) rollDragon("dragon_slaying", DRAGON_SLAY_CHANCE);
      if (Math.random() < 0.05) grantTalisman();
      xp += Math.round((5 + floor * 2) * starMult * mult);
      const baseGear = 0.3 + floor * 0.02 + luck * 0.01;
      const gearChance = res === "perfect" ? Math.min(1, baseGear * 1.5) : baseGear;
      if (hit && Math.random() < gearChance){
        state.gear.unshift(rollGear(luck));
        gearDrops++;
      }
      if (hit && Math.random() < 0.002 * (1 + floor * 0.1)){
        handleFound = true;
      }
    }
  }

  state.coins += coins;
  gainXp("mining", xp);
  if (handleFound){
    state.gear.unshift(crypthandle());
    d.handles++;
  }
  if (state.gear.length > 60) state.gear.length = 60;
  d.runs++;
  if (d.floor < 10) d.floor++;
  else if (d.stars < DUNGEON_STAR_MAX){
    d.stars++;
    addLog("Dungeon star " + d.stars + " of " + DUNGEON_STAR_MAX + " earned.");
  }

  addLog("Floor " + floor + " cleared: +" + coins + " coins, " + gearDrops + " gear" + (handleFound ? ", CRYPT HANDLE!" : "") + ".");
  beep(handleFound ? 1500 : 700);
  save();
  render();
}

// ---- Market, boss, prestige ----

function sellAll(){
  const sellable = state.gear.filter(g => g.rarity !== "Crypt" && state.equipped[g.slot] !== g.id);
  if (!sellable.length){ addLog("No gear to sell. Crypt Handles are kept."); return; }
  let total = 0;
  for (const g of sellable){
    total += Object.values(g.stats).reduce((a,b) => a+b, 0) * 15;
  }
  state.gear = state.gear.filter(g => !sellable.includes(g));
  state.coins += total;
  addLog("Sold gear for " + total + " coins.");
  save();
  render();
}

function prestige(){
  if (state.skills.mining.level < 10){ addLog("Reach mining level 10 to prestige."); return; }
  if (!prestigeArmed){
    prestigeArmed = true;
    addLog("Tap Prestige again within 5 seconds to confirm. It resets everything except your +10% bonus.");
    setTimeout(() => { prestigeArmed = false; render(); }, 5000);
    render();
    return;
  }
  prestigeArmed = false;
  state = Object.assign(freshState(), { prestige: state.prestige + 1, heart: state.heart, forge: state.forge, collections: state.collections, claimed: state.claimed, pets: state.pets, petEquipped: state.petEquipped, petItems: state.petItems, daily: state.daily, talismans: state.talismans, accEquipped: state.accEquipped, accSlots: state.accSlots, bank: state.bank, minions: state.minions, bazaar: state.bazaar, slayer: state.slayer, stats: state.stats, quests: state.quests });
  resetGrids();
  addLog("Prestiged! Permanent coin bonus is now +" + (state.prestige * 10) + "%.");
  save();
  render();
}

// ---- Offline progress ----

function tileAverages(skill){
  const lv = state.skills[skill].level;
  const tiles = Object.values(tilesOf(skill)).filter(t => lv >= t.minLv);
  const w = tiles.reduce((s,t) => s + t.weight, 0);
  return {
    coin: tiles.reduce((s,t) => s + t.weight * t.coin, 0) / w,
    xp: tiles.reduce((s,t) => s + t.weight * t.xp, 0) / w
  };
}

function offlineProgress(){
  const last = state.lastSeen || 0;
  const elapsed = Date.now() - last;
  if (!last || elapsed < 60000) return;

  const ms = Math.min(elapsed, OFFLINE_CAP_MS);
  const minutes = ms / 60000;
  const breaks = Math.floor(minutes * OFFLINE_BREAKS_PER_MIN);
  const skill = state.active;
  const avg = tileAverages(skill);

  const coins = Math.floor(breaks * avg.coin * coinMult());
  const xpGain = Math.floor(breaks * avg.xp);
  state.coins += coins;
  gainXp(skill, xpGain);

  // Offline gives only the fixed average coins and XP. No random drops of any kind.

  const h = Math.floor(minutes / 60), m = Math.floor(minutes % 60);
  const away = (h ? h + "h " : "") + m + "m";
  const cappedNote = elapsed > OFFLINE_CAP_MS ? " (capped at 8h)" : "";
  const box = document.getElementById("welcome");
  box.innerHTML =
    "<strong>Welcome back.</strong> You were away for " + away + cappedNote + ".<br>" +
    "While away, " + SKILLS[skill].name + " gave you <strong>+" + coins.toLocaleString() + " coins</strong> and +" + xpGain + " XP. Drops only come from playing.<br>" +
    "<span class='sub'>Tap to dismiss.</span>";
  box.hidden = false;
  box.onclick = () => { box.hidden = true; };
  addLog("Offline: +" + coins + " coins, +" + xpGain + " XP.");
  save();
}

// ---- Render ----

function renderEvent(){
  const el = document.getElementById("eventLine");
  if (!el) return;
  const { ev, endsAt } = currentEvent();
  const mins = Math.max(1, Math.ceil((endsAt - Date.now()) / 60000));
  const h = Math.floor(mins / 60), m = mins % 60;
  el.textContent = "Event: " + ev.name + " (" + ev.desc + "). Ends in " + (h ? h + "h " : "") + m + "m.";
}
function render(){
  renderEvent();
  const skill = state.active;
  const sk = state.skills[skill];
  const def = SKILLS[skill];

  document.getElementById("coins").textContent = state.coins.toLocaleString();
  document.getElementById("skillName").textContent = def.name;
  document.getElementById("skillLevel").textContent = "Level " + sk.level;
  const need = xpNeeded(sk.level);
  document.getElementById("xpbar").style.width = Math.min(100, sk.xp / need * 100).toFixed(1) + "%";
  document.getElementById("xptext").textContent = sk.xp + " / " + need + " XP";

  renderTabs();
  document.getElementById("gridTitle").textContent = def.verb;
  document.getElementById("speedInfo").textContent = "Speed x" + speedOf(skill).toFixed(2);
  renderGrid();
  renderTileList();

  document.getElementById("toolName").textContent = def.toolName;
  document.getElementById("toolLevel").textContent = "Tier " + sk.tool;
  const cost = toolCost(sk.tool);
  document.getElementById("toolDesc").textContent =
    "Tier " + sk.tool + " gives speed x" + speedOf(skill).toFixed(2) + " and can mine blocks up to tier " + sk.tool + ". Next upgrade: " + cost + " coins.";
  document.getElementById("upgrade").textContent = "Upgrade " + def.toolName + " (" + cost + " coins)";
  document.getElementById("upgrade").disabled = state.coins < cost;

  if (!(nucleus && nucleus.active)){
    const left = Math.ceil((nucleusCooldownUntil - Date.now()) / 1000);
    document.getElementById("nucleusInfo").textContent = left > 0 ? "Cooldown: " + left + "s." : "Ready.";
  }
  document.getElementById("crystalInfo").textContent =
    "Crystals: " + NUCLEUS_MATS.map(m => m + " " + (state.crystals[m] || 0)).join(", ") +
    ". Materials: " + NUCLEUS_MATS.map(m => m + " " + (state.mats[m] || 0)).join(", ") + ".";
  document.getElementById("nucleusRollBtn").disabled = !NUCLEUS_MATS.every(m => (state.crystals[m] || 0) >= 1);

  document.getElementById("dungeonInfo").textContent =
    "Floor " + state.dungeon.floor + " of 10. Stars: " + state.dungeon.stars + " of " + DUNGEON_STAR_MAX + " (+" + (state.dungeon.stars * 20) + "% dungeon rewards). Runs: " + state.dungeon.runs + ". Crypt Handles found: " + state.dungeon.handles + ".";
  document.getElementById("dungeonBtn").textContent = "Run floor " + state.dungeon.floor;
  document.getElementById("dungeonBtn").disabled = dungeonCooling;

  document.getElementById("prestigeBtn").disabled = state.skills.mining.level < 10;
  document.getElementById("prestigeBtn").textContent = prestigeArmed ? "Tap again to confirm" : "Prestige";
  document.getElementById("prestigeInfo").textContent =
    "Mining level 10 required. Resets progress for a permanent +10% coin bonus. Current bonus: +" + (state.prestige * 10) + "%.";

  renderBag();
  renderHex();
  renderCrafting();
  renderIslands();
  renderHeart();
  renderSpecials();
  renderCollections();
  renderPets();
  renderAccessories();
  renderBank();
  renderMinions();
  renderBazaar();
  renderSlayers();
  renderQuests();
  renderBestiary();
  renderTitles();
  renderZones();
  renderDaily();
  renderDev();
  const t = totals();
  document.getElementById("stats").innerHTML =
    Object.entries(t).map(([k,v]) => "<span>" + k + " +" + v + "</span>").join("") || "<span>No stats yet</span>";
}

// ---- Collections: lifetime counts per block. Milestones pay coins and add a permanent coin bonus. ----
const COLL_TIERS = [10, 50, 250, 1000, 5000];
const COLL_COINS = [50, 250, 1000, 5000, 25000];
const COLL_BONUS = 0.005;
function collectionKeys(){
  const keys = new Set(["gemstone"]);
  for (const isl of Object.values(ISLANDS)) for (const k of Object.keys(isl.tiles)) keys.add(k);
  for (const sk of ORDER) for (const k of Object.keys((SKILLS[sk] && SKILLS[sk].tiles) || {})) keys.add(k);
  return [...keys];
}
function countCollection(k, n = 1){ state.collections[k] = (state.collections[k] || 0) + n; }
function collBonus(){
  return Object.keys(state.claimed).length * COLL_BONUS;
}
function nextClaimTier(k){
  const have = state.collections[k] || 0;
  for (let i = 0; i < COLL_TIERS.length; i++){
    if (!state.claimed[k + ":" + i] && have >= COLL_TIERS[i]) return i;
  }
  return -1;
}
function claimCollection(k){
  const i = nextClaimTier(k);
  if (i < 0){ addLog("Nothing to claim for " + k + "."); return; }
  state.claimed[k + ":" + i] = true;
  state.coins += COLL_COINS[i];
  addLog("Collection: " + k + " " + COLL_TIERS[i] + " reached. +" + COLL_COINS[i] + " coins.");
  save();
  render();
}
function renderCollections(){
  const keys = collectionKeys();
  const total = keys.reduce((n, k) => n + Object.keys(state.claimed).filter(c => c.startsWith(k + ":")).length, 0);
  document.getElementById("collBonus").textContent =
    "Permanent coin bonus: +" + (total * COLL_BONUS * 100).toFixed(1) + "% (" + total + " milestones claimed)";
  document.getElementById("collections").innerHTML = keys.map(k => {
    const have = state.collections[k] || 0;
    const next = COLL_TIERS.findIndex((t, i) => !state.claimed[k + ":" + i]);
    const label = k.charAt(0).toUpperCase() + k.slice(1);
    const target = next < 0 ? "All done" : "Next: " + COLL_TIERS[next];
    const claimable = nextClaimTier(k) >= 0;
    return "<div class='item'><div><strong>" + label + "</strong> <span class='label'>" + have + "</span>" +
      "<div class='sub'>" + target + "</div></div>" +
      (claimable ? "<button data-claim='" + k + "'>Claim</button>" : "") + "</div>";
  }).join("");
}

// ---- Pets: eggs drop while mining. The equipped pet gives a permanent bonus that grows with its level. ----
function petXpNeeded(level){ return 50 * level; }
function petById(id){ return state.pets.find(p => p.id === id) || null; }
function petBonus(stat, skill){
  const p = petById(state.petEquipped);
  if (!p) return 0;
  const sp = PET_SPECIES[p.sp];
  if (sp.stat !== stat) return 0;
  if (sp.skill && sp.skill !== skill) return 0;
  const r = PET_RARITY.find(x => x.id === p.rarity);
  const boost = p.item ? PET_ITEMS[p.item].boost : 1;
  return sp.base * r.m * (1 + 0.05 * (p.level - 1)) * boost;
}
function addPetXp(n){
  const p = petById(state.petEquipped);
  if (!p || p.level >= PET_MAX_LEVEL) return;
  if (p.item && Math.random() < PET_ITEMS[p.item].xpChance) n += 1;
  p.xp += n;
  while (p.level < PET_MAX_LEVEL && p.xp >= petXpNeeded(p.level)){
    p.xp -= petXpNeeded(p.level);
    p.level++;
    addLog(PET_SPECIES[p.sp].name + " reached level " + p.level + ".");
  }
  if (p.level >= PET_MAX_LEVEL) p.xp = 0;
}
function rollPetDrops(skill){
  const eq = petById(state.petEquipped);
  const eggBoost = eq && eq.item ? PET_ITEMS[eq.item].eggBoost : 1;
  if (Math.random() < PET_EGG_CHANCE * eggBoost) grantPet();
  const d = DRAGON_OF[skill];
  if (d && state.skills[skill].level >= DRAGON_LEVEL) rollDragon(d, DRAGON_CHANCE);
}
function rollDragon(key, chance){
  if (state.pets.some(p => p.sp === key)) return;
  if (Math.random() < chance) grantPet(key);
}
// forced: a dragon species key. Dragons are always Legendary and only drop once each.
function grantPet(forced){
  if (state.pets.length >= PET_CAP){ addLog("Pet storage is full (" + PET_CAP + ")."); return; }
  let rarity = "Legendary", sp = forced;
  if (!sp){
    let roll = Math.random() * PET_RARITY.reduce((n, r) => n + r.w, 0);
    rarity = (PET_RARITY.find(r => (roll -= r.w) < 0) || PET_RARITY[0]).id;
    const keys = Object.keys(PET_SPECIES).filter(k => !PET_SPECIES[k].dragon);
    sp = keys[Math.floor(Math.random() * keys.length)];
  }
  const pet = { id: "p" + (uidCounter++).toString(36) + Math.random().toString(36).slice(2,6), sp, rarity, level:1, xp:0 };
  state.pets.push(pet);
  if (!state.petEquipped) state.petEquipped = pet.id;
  addLog("Pet egg! " + rarity + " " + PET_SPECIES[sp].name + ".");
  beep(900);
}
function buyPetItem(key){
  const it = PET_ITEMS[key];
  if (!it) return;
  if (state.coins < it.cost){ addLog("Not enough coins for " + it.name + "."); return; }
  state.coins -= it.cost;
  state.petItems[key]++;
  addLog("Bought a " + it.name + ".");
}
function holdPetItem(key){
  const p = petById(state.petEquipped);
  if (!p){ addLog("Equip a pet first."); return; }
  if (!PET_ITEMS[key] || state.petItems[key] < 1) return;
  if (p.item) state.petItems[p.item]++;
  p.item = key;
  state.petItems[key]--;
  addLog(PET_ITEMS[key].name + " held by " + PET_SPECIES[p.sp].name + ".");
}
function removePetItem(){
  const p = petById(state.petEquipped);
  if (!p || !p.item) return;
  state.petItems[p.item]++;
  addLog(PET_ITEMS[p.item].name + " returned to your bag.");
  p.item = null;
}
function petBonusText(p){
  const sp = PET_SPECIES[p.sp];
  const r = PET_RARITY.find(x => x.id === p.rarity);
  return "+" + (sp.base * r.m * (1 + 0.05 * (p.level - 1)) * 100).toFixed(1) + "% " + sp.desc;
}
function renderPets(){
  const el = document.getElementById("pets");
  if (!state.pets.length){
    el.innerHTML = "<div class='sub'>No pets yet. Eggs drop while you mine.</div>";
    return;
  }
  const eq = petById(state.petEquipped);
  const head = eq
    ? "<div class='sub' style='margin-bottom:6px'>Equipped: <span class='" + PET_RARITY.find(r => r.id === eq.rarity).cls + "'><strong>" + eq.rarity + " " + PET_SPECIES[eq.sp].name + "</strong></span> level " + eq.level + " (" + petBonusText(eq) + ")" +
      (eq.level < PET_MAX_LEVEL ? ", XP " + eq.xp + "/" + petXpNeeded(eq.level) : ", max level") + "</div>"
    : "<div class='sub'>No pet equipped.</div>";
  const held = eq && eq.item
    ? "<div class='sub' style='margin-bottom:6px'>Held item: <strong>" + PET_ITEMS[eq.item].name + "</strong> (" + PET_ITEMS[eq.item].desc + ") <button class='ghost' data-petunhold='1'>Remove</button></div>"
    : "";
  const items = Object.keys(PET_ITEMS).map(k => {
    const it = PET_ITEMS[k];
    return "<div class='item'><div><strong>" + it.name + "</strong> <span class='label'>Owned " + state.petItems[k] + "</span>" +
      "<div class='sub'>" + it.desc + " · " + it.cost.toLocaleString() + " coins</div></div>" +
      "<div><button class='ghost' data-petbuy='" + k + "'>Buy</button> " +
      (eq && state.petItems[k] > 0 ? "<button class='ghost' data-pethold='" + k + "'>Hold</button>" : "") + "</div></div>";
  }).join("");
  const list = state.pets.slice().sort((a, b) => (b.id === state.petEquipped) - (a.id === state.petEquipped)).map(p => {
    const on = p.id === state.petEquipped;
    const cls = PET_RARITY.find(r => r.id === p.rarity).cls;
    return "<div class='item'><div><span class='" + cls + "'><strong>" + p.rarity + " " + PET_SPECIES[p.sp].name + "</strong></span> <span class='label'>Lv " + p.level + "</span>" +
      (on ? " <span class='label ok'>Equipped</span>" : "") +
      "<div class='sub'>" + petBonusText(p) + "</div></div>" +
      (on ? "" : "<button class='ghost' data-petequip='" + p.id + "'>Equip</button>") + "</div>";
  }).join("");
  el.innerHTML = head + held + list + "<div class='sub' style='margin:8px 0 4px'>Pet items</div>" + items;
}

// ---- Accessory bag: talismans. Store up to TALISMAN_CAP, equip up to accSlots. One per stat family at a time. ----
const TALISMAN_CHANCE = 0.003;
// Each talisman level adds 20% to its stats.
function talismanMult(t){ return 1 + 0.2 * ((t.level || 1) - 1); }
function talismanUpgradeCost(t){
  const lv = t.level || 1;
  return { coins: 3000 * lv, enchanted_iron: lv };
}
function upgradeTalisman(id){
  const t = state.talismans.find(x => x.id === id);
  if (!t) return;
  const lv = t.level || 1;
  if (lv >= TALISMAN_MAX_LEVEL) return;
  const cost = talismanUpgradeCost(t);
  for (const [name, n] of Object.entries(cost)){
    if (hexHave(name) < n){ addLog("Not enough " + name + " to upgrade " + t.name + "."); return; }
  }
  for (const [name, n] of Object.entries(cost)) hexSpend(name, n);
  t.level = lv + 1;
  addLog(t.name + " upgraded to level " + t.level + ".");
}
function talismanFamily(t){
  return Object.entries(t.stats).sort((a, b) => b[1] - a[1])[0][0];
}
function rollTalisman(){
  const rar = rollRarity(totals()["Luck"] || 0);
  const stats = {};
  const pool = [...STAT_NAMES];
  for (let i = 0; i < rar.stats; i++){
    const idx = Math.floor(Math.random() * pool.length);
    const name = pool.splice(idx, 1)[0];
    stats[name] = Math.max(1, Math.floor((Math.random() * 3 + 1) * rar.mult / 3));
  }
  const t = { id: "t" + (uidCounter++).toString(36) + Math.random().toString(36).slice(2,6), cls: rar.cls, rarity: rar.name, stats, name: "" };
  t.name = rar.name + " Talisman of " + talismanFamily(t);
  return t;
}
function grantTalisman(){
  if (state.talismans.length >= TALISMAN_CAP){ addLog("Accessory bag is full (" + TALISMAN_CAP + ")."); return; }
  const t = rollTalisman();
  state.talismans.push(t);
  addLog("Found " + t.name + "!");
  beep(1100);
}
function equipTalisman(id){
  const t = state.talismans.find(x => x.id === id);
  if (!t || state.accEquipped.includes(id)) return;
  if (state.accEquipped.length >= state.accSlots){ addLog("Accessory slots are full. Unequip one first."); return; }
  const fam = talismanFamily(t);
  const clash = state.accEquipped.map(i => state.talismans.find(x => x.id === i)).find(x => x && talismanFamily(x) === fam);
  if (clash){ addLog("Already equipped: " + clash.name + ". Only one talisman per stat type."); return; }
  state.accEquipped.push(id);
  addLog("Equipped " + t.name + ".");
}
function accExpandCost(){ return 1000 * (state.accSlots - 2); }
function renderAccessories(){
  const eq = state.accEquipped;
  document.getElementById("accInfo").textContent =
    "Slots " + eq.length + "/" + state.accSlots + " · Stored " + state.talismans.length + "/" + TALISMAN_CAP;
  const expand = document.getElementById("accExpand");
  if (state.accSlots >= ACC_MAX_SLOTS){ expand.hidden = true; }
  else { expand.hidden = false; expand.textContent = "Expand to " + (state.accSlots + 1) + " slots: " + accExpandCost().toLocaleString() + " coins"; expand.disabled = state.coins < accExpandCost(); }
  const list = state.talismans.slice().sort((a, b) => eq.includes(b.id) - eq.includes(a.id));
  document.getElementById("acc").innerHTML = list.length
    ? list.map(t => {
        const on = eq.includes(t.id);
        const lv = t.level || 1;
        const stats = Object.entries(t.stats).map(([k,v]) => "+" + Math.round(v * talismanMult(t)) + " " + k).join(", ");
        let upgrade = "";
        if (lv >= TALISMAN_MAX_LEVEL){ upgrade = "<div class='sub ok'>Max level</div>"; }
        else {
          const cost = talismanUpgradeCost(t);
          const can = Object.entries(cost).every(([name, n]) => hexHave(name) >= n);
          const label = "Upgrade to Lv " + (lv + 1) + ": " + Object.entries(cost).map(([name, n]) => n.toLocaleString() + " " + (name === "coins" ? "coins" : name.replace(/_/g, " "))).join(", ");
          upgrade = "<button class='ghost' data-acc-upgrade='" + t.id + "'" + (can ? "" : " disabled") + ">" + label + "</button>";
        }
        return "<div class='item' style='flex-wrap:wrap'><div><span class='" + t.cls + "'><strong>" + t.name + "</strong></span> <span class='label'>Lv " + lv + "/" + TALISMAN_MAX_LEVEL + "</span>" +
          (on ? " <span class='label ok'>Equipped</span>" : "") +
          "<div class='sub'>" + stats + "</div></div>" +
          (on ? "<button class='ghost' data-acc-unequip='" + t.id + "'>Unequip</button>"
              : "<button class='ghost' data-acc-equip='" + t.id + "'>Equip</button>") + "</div>" +
          "<div style='width:100%'>" + upgrade + "</div>";
      }).join("")
    : "<div class='sub'>No talismans yet. They drop while you mine and clear dungeon floors.</div>";
}

// ---- Dev mode: password-gated test tools. Changes stay in memory and are never saved. ----
// DEV_HASH is the SHA-256 of your password, so the password itself is not in the code.
const DEV_HASH = "f279402720160f5ca64168da22fceeacc9005776a5f78a2d666411b56b53e87d";
let devMode = false;
let devLuck = false;
async function sha256Hex(text){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
async function devUnlock(pw){
  if (!DEV_HASH){ addLog("Dev mode is not set up."); render(); return; }
  if (await sha256Hex(pw) === DEV_HASH){
    devMode = true;
    addLog("Dev mode on. Changes are not saved.");
  } else {
    addLog("Wrong password.");
  }
  render();
}
// Leaving dev mode reloads the last real save, which throws away every dev change.
function devLock(){
  devMode = false;
  devLuck = false;
  state = loadState();
  addLog("Dev mode off. Dev changes discarded.");
  render();
}
function devAction(name){
  if (!devMode) return;
  if (name === "coins") state.coins += 10000;
  if (name === "mats"){
    const keys = new Set(["gemstone","Gemstone","Flawed Gemstone","Flawless Gemstone","Perfect Gemstone"]);
    for (const isl of Object.values(ISLANDS)) for (const k of Object.keys(isl.tiles)) keys.add(k);
    for (const sk of ORDER) for (const k of Object.keys((SKILLS[sk] && SKILLS[sk].tiles) || {})) keys.add(k);
    for (const k of keys) state.materials[k] = (state.materials[k] || 0) + 100;
    for (const k of NUCLEUS_MATS) state.crystals[k] = (state.crystals[k] || 0) + 10;
    addLog("Dev: added 100 of each material.");
  }
  if (name === "luck") devLuck = !devLuck;
  if (name === "levelup"){
    const sk = state.skills[state.active];
    sk.level++; sk.xp = 0;
    addLog("Dev: " + SKILLS[state.active].name + " is now level " + sk.level + ".");
  }
  if (name === "skipforge"){
    if (state.forge){ state.forge.endAt = Date.now(); checkForge(); }
    else addLog("Dev: nothing is forging.");
  }
  if (name === "cooldowns"){
    nucleusCooldownUntil = 0;
    dungeonCooling = false;
    addLog("Dev: Nucleus and Dungeon cooldowns cleared.");
  }
  if (name === "collections"){
    for (const k of collectionKeys()) state.collections[k] = (state.collections[k] || 0) + 10;
    addLog("Dev: +10 in every collection.");
  }
  if (name === "gear") dropGear();
  if (name === "pet") grantPet();
  if (name === "talisman") grantTalisman();
  if (name === "dragon") grantPet(DRAGON_OF[state.active] || "dragon_slaying");
  render();
}
function renderDev(){
  document.getElementById("devLocked").hidden = devMode;
  document.getElementById("devTools").hidden = !devMode;
  document.getElementById("devLuckBtn").textContent = "Max luck: " + (devLuck ? "ON" : "OFF");
}

// ---- Bank: coins earn interest, including while you're away. Capped, and the cap can be raised. ----
function bankCap(){ return BANK_CAP_STEP * state.bank.capLevel; }
function bankAccrue(){
  const b = state.bank;
  const now = Date.now();
  if (!b.at){ b.at = now; return; }
  const hours = (now - b.at) / 3600000;
  b.at = now;
  if (hours <= 0 || b.balance <= 0) return;
  b.balance = Math.min(bankCap(), Math.floor(b.balance * Math.pow(1 + BANK_RATE, hours)));
}
function bankDeposit(amount){
  const space = bankCap() - state.bank.balance;
  const amt = Math.min(amount, state.coins, space);
  if (amt <= 0){ addLog(space <= 0 ? "The bank is full. Raise its cap first." : "Nothing to deposit."); return; }
  state.coins -= amt;
  state.bank.balance += amt;
  addLog("Deposited " + amt.toLocaleString() + " coins.");
}
function bankWithdraw(amount){
  const amt = Math.min(amount, state.bank.balance);
  if (amt <= 0){ addLog("Nothing to withdraw."); return; }
  state.bank.balance -= amt;
  state.coins += amt;
  addLog("Withdrew " + amt.toLocaleString() + " coins.");
}
function bankUpgradeCost(){ return 25000 * state.bank.capLevel; }
function bankUpgrade(){
  if (state.bank.capLevel >= BANK_MAX_LEVEL) return;
  const cost = bankUpgradeCost();
  if (state.coins < cost){ addLog("Not enough coins to raise the bank cap."); return; }
  state.coins -= cost;
  state.bank.capLevel++;
  addLog("Bank cap raised to " + bankCap().toLocaleString() + " coins.");
}
function renderBank(){
  bankAccrue();
  const b = state.bank;
  document.getElementById("bankInfo").textContent =
    "Balance " + b.balance.toLocaleString() + " / " + bankCap().toLocaleString() + " coins. Earning " + (BANK_RATE * 100).toFixed(1) + "% per hour.";
  const up = document.getElementById("bankUpgrade");
  if (b.capLevel >= BANK_MAX_LEVEL){ up.hidden = true; }
  else {
    up.hidden = false;
    up.textContent = "Raise cap to " + (BANK_CAP_STEP * (b.capLevel + 1)).toLocaleString() + " for " + bankUpgradeCost().toLocaleString() + " coins";
    up.disabled = state.coins < bankUpgradeCost();
  }
}

// ---- Minions: idle workers that mine one material per hour. Offline time counts, up to the offline cap. ----
function minionPerHour(id){
  const m = state.minions[id];
  return MINIONS[id].perHour * (1 + 0.5 * (m.level - 1));
}
function minionAccrue(){
  const now = Date.now();
  for (const id of Object.keys(MINIONS)){
    const m = state.minions[id];
    if (!m || m.level < 1) continue;
    if (!m.at){ m.at = now; continue; }
    const ms = Math.min(now - m.at, OFFLINE_CAP_MS);
    m.at = now;
    if (ms <= 0) continue;
    const total = m.frac + minionPerHour(id) * (ms / 3600000);
    const whole = Math.floor(total);
    m.frac = total - whole;
    if (whole > 0){
      const item = MINIONS[id].item;
      state.materials[item] = (state.materials[item] || 0) + whole;
      countCollection(item, whole);
    }
  }
}
function minionHireCost(id){ return MINIONS[id].hire; }
function minionUpgradeCost(id){ return { coins: MINIONS[id].hire * state.minions[id].level, iron: 5 * state.minions[id].level }; }
function minionAct(op, id){
  if (!MINIONS[id]) return;
  const m = state.minions[id] || (state.minions[id] = { level:0, at:0, frac:0 });
  if (op === "hire"){
    if (m.level >= 1) return;
    if (state.coins < minionHireCost(id)){ addLog("Not enough coins to hire the " + MINIONS[id].name + "."); return; }
    state.coins -= minionHireCost(id);
    m.level = 1; m.at = Date.now(); m.frac = 0;
    addLog(MINIONS[id].name + " hired.");
  }
  if (op === "up"){
    if (m.level < 1 || m.level >= MINION_MAX_LEVEL) return;
    const cost = minionUpgradeCost(id);
    if (state.coins < cost.coins || hexHave("iron") < cost.iron){ addLog("Not enough coins or iron to upgrade the " + MINIONS[id].name + "."); return; }
    state.coins -= cost.coins;
    hexSpend("iron", cost.iron);
    m.level++;
    addLog(MINIONS[id].name + " upgraded to level " + m.level + ".");
  }
}
function renderMinions(){
  minionAccrue();
  document.getElementById("minions").innerHTML = Object.entries(MINIONS).map(([id, d]) => {
    const m = state.minions[id];
    if (!m || m.level < 1){
      const can = state.coins >= d.hire;
      return "<div class='item'><div><strong>" + d.name + "</strong><div class='sub'>Makes " + d.perHour + " " + d.item + " per hour at level 1.</div></div>" +
        "<button class='ghost' data-minion='hire:" + id + "'" + (can ? "" : " disabled") + ">Hire " + d.hire.toLocaleString() + "</button></div>";
    }
    const rate = Math.round(minionPerHour(id));
    let action;
    if (m.level >= MINION_MAX_LEVEL) action = "<span class='ok'>Max</span>";
    else {
      const c = minionUpgradeCost(id);
      const can = state.coins >= c.coins && hexHave("iron") >= c.iron;
      action = "<button class='ghost' data-minion='up:" + id + "'" + (can ? "" : " disabled") + ">Upgrade: " + c.coins.toLocaleString() + " coins, " + c.iron + " iron</button>";
    }
    return "<div class='item' style='flex-wrap:wrap'><div><strong>" + d.name + "</strong> <span class='label'>Lv " + m.level + "/" + MINION_MAX_LEVEL + "</span>" +
      "<div class='sub'>" + rate + " " + d.item + " per hour</div></div></div><div style='width:100%'>" + action + "</div>";
  }).join("");
}

// ---- Bazaar: a local market. Your trades move prices, and prices drift back toward base while you're away. ----
function bazaarMult(item){ return state.bazaar.mult[item] || 1; }
function bazaarSellPrice(item){ return Math.max(1, Math.round(BAZAAR_BASE[item] * bazaarMult(item))); }
function bazaarBuyPrice(item){ return Math.max(1, Math.round(BAZAAR_BASE[item] * bazaarMult(item) * 1.15)); }
function bazaarAccrue(){
  const b = state.bazaar;
  const now = Date.now();
  if (!b.at){ b.at = now; return; }
  const hours = (now - b.at) / 3600000;
  b.at = now;
  if (hours <= 0) return;
  for (const k of Object.keys(b.mult)){
    const m = 1 + (b.mult[k] - 1) * Math.pow(BAZAAR_RECOVER, hours);
    b.mult[k] = Math.min(2.5, Math.max(0.4, m));
  }
}
function bazaarSell(item, n){
  const have = state.materials[item] || 0;
  const amt = Math.min(n, have);
  if (amt <= 0){ addLog("Nothing to sell."); return; }
  const gain = bazaarSellPrice(item) * amt;
  state.materials[item] = have - amt;
  state.coins += gain;
  state.bazaar.mult[item] = Math.max(0.4, bazaarMult(item) - 0.004 * amt);
  addLog("Sold " + amt + " " + item + " for " + gain.toLocaleString() + " coins.");
}
function bazaarBuy(item, n){
  const cost = bazaarBuyPrice(item) * n;
  if (state.coins < cost){ addLog("Not enough coins to buy " + n + " " + item + "."); return; }
  state.coins -= cost;
  state.materials[item] = (state.materials[item] || 0) + n;
  state.bazaar.mult[item] = Math.min(2.5, bazaarMult(item) + 0.004 * n);
  addLog("Bought " + n + " " + item + " for " + cost.toLocaleString() + " coins.");
}
function renderBazaar(){
  bazaarAccrue();
  document.getElementById("bazaar").innerHTML = Object.keys(BAZAAR_BASE).map(item => {
    const have = state.materials[item] || 0;
    const m = bazaarMult(item);
    const pct = Math.round((m - 1) * 100);
    const trend = pct === 0 ? "base price" : (pct > 0 ? "+" : "") + pct + "% vs base";
    const cls = pct > 0 ? "ok" : (pct < 0 ? "no" : "");
    const pretty = item.replace(/_/g, " ");
    const label = pretty.charAt(0).toUpperCase() + pretty.slice(1);
    return "<div class='item' style='flex-wrap:wrap'><div><strong>" + label + "</strong> <span class='label'>" + have.toLocaleString() + " owned</span>" +
      "<div class='sub'>Sell " + bazaarSellPrice(item).toLocaleString() + " · Buy " + bazaarBuyPrice(item).toLocaleString() + " · <span class='" + cls + "'>" + trend + "</span></div></div></div>" +
      "<div class='btn-row' style='width:100%;margin-top:6px'>" +
      "<button class='ghost' data-bazaar='sell:" + item + ":10'" + (have ? "" : " disabled") + ">Sell 10</button>" +
      "<button class='ghost' data-bazaar='sell:" + item + ":all'" + (have ? "" : " disabled") + ">Sell all</button>" +
      "<button class='ghost' data-bazaar='buy:" + item + ":10'>Buy 10</button></div>";
  }).join("");
}

// Slayers: a timing fight. Strength sets your damage per hit. Timing sets the multiplier: centre is perfect (x2), near centre is good (x1), anything else misses.
const SLAYER_STRIKES = 10;
let slayerBattle = null;  // transient, never saved
let slayerLast = 0;
function slayerReq(id, tier){ return Math.round(SLAYER_REQ[tier] * SLAYERS[id].difficulty); }
function slayerTier(id){ return (state.slayer[id] && state.slayer[id].tier) || 0; }
function slayerStart(id){
  const next = slayerTier(id) + 1;
  if (next > SLAYER_MAX_TIER || slayerBattle) return;
  slayerBattle = {
    id, tier: next, left: SLAYER_STRIKES, sum: 0,
    pos: 0, dir: 1, speed: 70 + 15 * next,
    hp: slayerReq(id, next), power: totals()["Strength"] || 0, last: ""
  };
  slayerLast = 0;
  requestAnimationFrame(slayerLoop);
  render();
}
function slayerLoop(t){
  if (!slayerBattle) return;
  const b = slayerBattle;
  const dt = slayerLast ? Math.min(0.1, (t - slayerLast) / 1000) : 0;
  slayerLast = t;
  b.pos += b.dir * b.speed * dt;
  if (b.pos >= 100){ b.pos = 100; b.dir = -1; }
  if (b.pos <= 0){ b.pos = 0; b.dir = 1; }
  const marker = document.getElementById("slayMarker");
  if (marker) marker.style.left = b.pos + "%";
  requestAnimationFrame(slayerLoop);
}
function slayerStrike(){
  const b = slayerBattle;
  if (!b) return;
  const dist = Math.abs(b.pos - 50);
  const mult = dist <= 5 ? 2 : (dist <= 14 ? 1 : 0);
  b.last = mult === 2 ? "Perfect!" : (mult === 1 ? "Good" : "Miss");
  b.sum += mult;
  b.left--;
  if (b.left <= 0){ slayerResolve(); return; }
  render();
}
function slayerRetreat(){
  if (!slayerBattle) return;
  addLog(SLAYERS[slayerBattle.id].name + " fight ended early. Nothing lost.");
  slayerBattle = null;
  render();
}
function slayerResolve(){
  const b = slayerBattle;
  slayerBattle = null;
  const dealt = Math.round(b.power * b.sum / 10);
  const sl = SLAYERS[b.id];
  if (dealt < b.hp){
    addLog(sl.name + " tier " + b.tier + " survived. You dealt " + dealt + " of " + b.hp + " damage. Nothing lost.");
  } else {
    const rec = state.slayer[b.id] || (state.slayer[b.id] = { tier: 0, kills: 0 });
    rec.tier = b.tier;
    rec.kills++;
    state.stats.slayerWins++;
    state.coins += Math.round(2000 * b.tier * b.tier * eventMult("slayer"));
    state.materials[sl.essence] = (state.materials[sl.essence] || 0) + 5 * b.tier;
    countCollection(sl.essence, 5 * b.tier);
    gainXp("mining", 10 * b.tier);
    addLog(sl.name + " tier " + b.tier + " defeated! +" + (2000 * b.tier * b.tier).toLocaleString() + " coins, +" + 5 * b.tier + " " + sl.essence + ".");
    if (Math.random() < 0.05 * b.tier * (1 + ctxBonus("bossChance"))) grantTalisman();
  }
  save();
  render();
}
function renderSlayers(){
  document.getElementById("slayers").innerHTML = Object.entries(SLAYERS).map(([id, sl]) => {
    const tier = slayerTier(id);
    const done = tier >= SLAYER_MAX_TIER;
    const next = tier + 1;
    const power = totals()["Strength"] || 0;
    const kills = (state.slayer[id] && state.slayer[id].kills) || 0;
    const head = "<div class='item' style='flex-wrap:wrap'><div><strong>" + sl.name + "</strong> <span class='label'>Tier " + tier + "/" + SLAYER_MAX_TIER + "</span>" +
      "<div class='sub'>Wins: " + kills + "</div></div></div>";
    if (done) return head + "<div style='width:100%'><span class='ok'>Complete</span></div>";
    if (slayerBattle && slayerBattle.id === id){
      const b = slayerBattle;
      return head +
        "<div style='width:100%'>" +
        "<div class='sub'>Tier " + b.tier + ". Stop the marker in the centre. Strikes left: " + b.left + ". " + (b.last ? "Last: " + b.last : "") + "</div>" +
        "<div data-strike='1' style='position:relative;height:34px;background:var(--card2);border-radius:10px;margin-top:8px;overflow:hidden'>" +
        "<div style='position:absolute;left:36%;width:28%;top:0;bottom:0;background:rgba(52,199,89,.22)'></div>" +
        "<div style='position:absolute;left:43%;width:14%;top:0;bottom:0;background:rgba(52,199,89,.45)'></div>" +
        "<div id='slayMarker' style='position:absolute;top:0;bottom:0;width:4px;background:var(--gold);left:" + b.pos + "%'></div></div>" +
        "<div class='btn-row' style='margin-top:8px'><button data-strike='1'>Strike</button><button class='ghost' data-retreat='1'>Retreat</button></div>" +
        "</div>";
    }
    return head + "<div style='width:100%'><div class='sub'>Next: tier " + next + ", needs " + slayerReq(id, next) + " Strength (you have " + power + ").</div>" +
      "<button data-slayer='" + id + "'" + (slayerBattle ? " disabled" : "") + ">Fight tier " + next + "</button></div>";
  }).join("");
}

// ---- Quests: progress is checked against lifetime stats or the game state. Each reward is claimed once. ----
function questProgress(q){
  if (q.stat) return state.stats[q.stat] || 0;
  return q.check() ? 1 : 0;
}
function questClaim(id){
  const q = QUESTS.find(x => x.id === id);
  if (!q || state.quests[id]) return;
  if (questProgress(q) < q.goal){ addLog("Quest not finished yet."); return; }
  state.quests[id] = true;
  for (const [k, n] of Object.entries(q.reward)){
    if (k === "coins") state.coins += n;
    else state.materials[k] = (state.materials[k] || 0) + n;
  }
  addLog("Quest done: " + q.text + ". Reward claimed.");
  save();
  render();
}
function renderQuests(){
  document.getElementById("quests").innerHTML = QUESTS.map(q => {
    const have = Math.min(q.goal, questProgress(q));
    const done = !!state.quests[q.id];
    const rewardText = Object.entries(q.reward).map(([k, n]) => (k === "coins" ? n.toLocaleString() + " coins" : n + " " + k.replace(/_/g, " "))).join(", ");
    const action = done ? "<span class='ok'>Claimed</span>"
      : (have >= q.goal ? "<button data-quest='" + q.id + "'>Claim</button>" : "");
    return "<div class='item' style='flex-wrap:wrap'><div><strong>" + q.text + "</strong>" +
      "<div class='sub'>" + (q.goal > 1 ? have.toLocaleString() + " / " + q.goal.toLocaleString() + " · " : "") + "Reward: " + rewardText + "</div></div>" +
      "<div>" + action + "</div></div>";
  }).join("");
}

// ---- Daily chest: one claim per local day. Streak adds coins, capped at day 7. No RNG, so it works offline too. ----
function todayIndex(){ return Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000); }
function dailyReady(){ return state.daily.day < todayIndex(); }
function dailyReward(streak){
  const d = Math.min(streak, 7);
  return { coins: 20000 * d, enchanted_iron: d >= 7 ? 2 : 0 };
}
function claimDaily(){
  if (!dailyReady()) return;
  const today = todayIndex();
  const streak = state.daily.day === today - 1 ? state.daily.streak + 1 : 1;
  const r = dailyReward(streak);
  state.coins += r.coins;
  if (r.enchanted_iron) state.materials.enchanted_iron = (state.materials.enchanted_iron || 0) + r.enchanted_iron;
  state.daily = { day: today, streak };
  addLog("Daily chest: +" + r.coins.toLocaleString() + " coins (streak " + streak + ").");
  beep(900);
  save();
  render();
}
function renderDaily(){
  const el = document.getElementById("daily");
  if (!el) return;
  const streak = state.daily.streak;
  if (dailyReady()){
    const next = dailyReward(state.daily.day === todayIndex() - 1 ? streak + 1 : 1);
    el.innerHTML = "<div class='sub'>Today's chest: " + next.coins.toLocaleString() + " coins" + (next.enchanted_iron ? " + 2 Enchanted Iron" : "") + ". Streak: " + streak + " days.</div>" +
      "<button data-daily='1' style='margin-top:8px'>Claim daily chest</button>";
  } else {
    el.innerHTML = "<div class='sub'>Claimed today. Streak: " + streak + " days. Come back tomorrow.</div>";
  }
}

// ---- Titles: cosmetic milestones from your stats. Shown on the Collect tab. ----
const TITLES = [
  { name:"Pebble Breaker",  desc:"Break 1,000 blocks",         check:() => state.stats.blocks >= 1000 },
  { name:"Rock Hauler",     desc:"Break 10,000 blocks",        check:() => state.stats.blocks >= 10000 },
  { name:"Slayer",          desc:"Win 25 slayer fights",       check:() => state.stats.slayerWins >= 25 },
  { name:"Enchanter",       desc:"Craft 50 enchanted materials", check:() => state.stats.enchanted >= 50 },
  { name:"Pet Keeper",      desc:"Own 10 pets",                check:() => state.pets.length >= 10 },
  { name:"Star Climber",    desc:"Earn a dungeon star",        check:() => state.dungeon.stars >= 1 },
  { name:"Star Master",     desc:"Reach 5 dungeon stars",      check:() => state.dungeon.stars >= DUNGEON_STAR_MAX },
  { name:"Master Angler",   desc:"Reach fishing level 20",     check:() => state.skills.fishing.level >= 20 }
];
function renderTitles(){
  const el = document.getElementById("titles");
  if (!el) return;
  const earned = TITLES.filter(t => t.check()).length;
  el.innerHTML = "<div class='sub'>" + earned + " of " + TITLES.length + " earned. Titles are for show and cost nothing.</div>" +
    TITLES.map(t => "<div class='item'><div><strong>" + t.name + "</strong><div class='sub'>" + t.desc + "</div></div><span class='label " + (t.check() ? "ok" : "") + "'>" + (t.check() ? "Earned" : "Locked") + "</span></div>").join("");
}

// ---- Bestiary: each milestone reached gives a permanent +1 Strength. ----
function bestiaryBonus(){
  let n = 0;
  for (const e of Object.values(BESTIARY_ENTRIES)){
    n += BESTIARY_MILESTONES.filter(m => e.count() >= m).length;
  }
  return n;
}
function renderBestiary(){
  document.getElementById("bestiary").innerHTML = Object.values(BESTIARY_ENTRIES).map(e => {
    const c = e.count();
    const next = BESTIARY_MILESTONES.find(m => c < m);
    const info = next === undefined ? "All milestones reached." : "Next milestone: " + next + " (+1 Strength)";
    return "<div class='item'><div><strong>" + e.name + "</strong> <span class='label'>" + c.toLocaleString() + "</span>" +
      "<div class='sub'>" + info + "</div></div></div>";
  }).join("") + "<div class='sub' style='margin-top:6px'>Bestiary bonus: +" + bestiaryBonus() + " Strength</div>";
}

// ---- Buttons ----

document.addEventListener("click", (e) => {
  const go = e.target.closest("[data-go]");
  if (go){ showPage(go.dataset.go); return; }
  if (e.target.closest("#devUnlockBtn")){
    const box = document.getElementById("devPass");
    const pw = box.value;
    box.value = "";
    devUnlock(pw);
    return;
  }
  if (e.target.closest("#devLockBtn")){ devLock(); return; }
  const devBtn = e.target.closest("[data-dev]");
  if (devBtn){ devAction(devBtn.dataset.dev); return; }
  const accEq = e.target.closest("[data-acc-equip]");
  if (accEq){ equipTalisman(accEq.dataset.accEquip); save(); render(); return; }
  const accUp = e.target.closest("[data-acc-upgrade]");
  if (accUp){ upgradeTalisman(accUp.dataset.accUpgrade); save(); render(); return; }
  const accUq = e.target.closest("[data-acc-unequip]");
  if (accUq){
    state.accEquipped = state.accEquipped.filter(i => i !== accUq.dataset.accUnequip);
    save(); render(); return;
  }
  if (e.target.closest("#accExpand")){
    const cost = accExpandCost();
    if (state.accSlots >= ACC_MAX_SLOTS) return;
    if (state.coins < cost){ addLog("Not enough coins to expand the accessory bag."); return; }
    state.coins -= cost;
    state.accSlots++;
    addLog("Accessory bag expanded to " + state.accSlots + " slots.");
    save(); render(); return;
  }
  const petBtn = e.target.closest("[data-petequip]");
  if (petBtn){
    state.petEquipped = petBtn.dataset.petequip;
    addLog("Pet equipped.");
    save();
    render();
    return;
  }
  const buyPet = e.target.closest("[data-petbuy]");
  if (buyPet){ buyPetItem(buyPet.dataset.petbuy); save(); render(); return; }
  const holdPet = e.target.closest("[data-pethold]");
  if (holdPet){ holdPetItem(holdPet.dataset.pethold); save(); render(); return; }
  if (e.target.closest("[data-petunhold]")){ removePetItem(); save(); render(); return; }
  if (e.target.closest("[data-daily]")){ claimDaily(); return; }
  const zoneBtn = e.target.closest("[data-zone]");
  if (zoneBtn){
    const [sk, id] = zoneBtn.dataset.zone.split(":");
    travelZone(sk, id);
    return;
  }
  if (e.target.closest("[data-dstrike]")){ dungeonStrike(); return; }
  const bazBtn = e.target.closest("[data-bazaar]");
  if (bazBtn){
    const [op, item, arg] = bazBtn.dataset.bazaar.split(":");
    const n = arg === "all" ? Infinity : Number(arg);
    if (op === "sell") bazaarSell(item, n === Infinity ? (state.materials[item] || 0) : n);
    if (op === "buy") bazaarBuy(item, n);
    save(); render();
    return;
  }
  const slBtn = e.target.closest("[data-slayer]");
  if (slBtn){ slayerStart(slBtn.dataset.slayer); return; }
  if (e.target.closest("[data-strike]")){ slayerStrike(); return; }
  if (e.target.closest("[data-retreat]")){ slayerRetreat(); return; }
  const minBtn = e.target.closest("[data-minion]");
  if (minBtn){
    const [op, id] = minBtn.dataset.minion.split(":");
    minionAct(op, id);
    save(); render();
    return;
  }
  const bankBtn = e.target.closest("[data-bank]");
  if (bankBtn){
    const [op, arg] = bankBtn.dataset.bank.split(":");
    const n = arg === "all" ? Infinity : Number(arg);
    if (op === "dep") bankDeposit(n);
    if (op === "wd") bankWithdraw(n === Infinity ? state.bank.balance : n);
    save(); render();
    return;
  }
  const questBtn = e.target.closest("[data-quest]");
  if (questBtn){ questClaim(questBtn.dataset.quest); return; }
  if (e.target.closest("#bankUpgrade")){ bankUpgrade(); save(); render(); return; }
  const forageBtn = e.target.closest("[data-forage], [data-forage-bar]");
  if (forageBtn){ forageChop(); return; }
  const farmBtn = e.target.closest("[data-farm]");
  if (farmBtn){ farmHarvest(Number(farmBtn.dataset.farm)); return; }
  const fishBtn = e.target.closest("[data-fish]");
  if (fishBtn){
    if (fishBtn.dataset.fish === "cast") fishCast(); else fishReel();
    return;
  }
  const claimBtn = e.target.closest("[data-claim]");
  if (claimBtn){
    claimCollection(claimBtn.dataset.claim);
    return;
  }
  const slotBtn = e.target.closest("[data-bagslot]");
  if (slotBtn){
    bagSlot = slotBtn.dataset.bagslot;
    render();
    return;
  }
  const eqBtn = e.target.closest("[data-equip]");
  if (eqBtn){
    const g = state.gear.find(x => x.id === eqBtn.dataset.equip);
    if (g){
      state.equipped[g.slot] = g.id;
      addLog("Equipped " + g.name + " in " + g.slot + ".");
      save();
      render();
    }
    return;
  }
  const hexBtn = e.target.closest("[data-hex]");
  if (hexBtn){
    hexItemId = hexBtn.dataset.hex;
    render();
    showPage("forge");
    document.getElementById("hex").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const upBtn = e.target.closest("[data-upgrade]");
  if (upBtn){
    hexBuy(Number(upBtn.dataset.upgrade));
    return;
  }
  const craftBtn = e.target.closest("[data-craft]");
  if (craftBtn){
    const r = RECIPES.find(x => x.id === craftBtn.dataset.craft);
    if (r) craftRecipe(r, craftBtn.dataset.times === "all" ? Infinity : 1);
    return;
  }
  const uqBtn = e.target.closest("[data-unequip]");
  if (uqBtn){
    state.equipped[uqBtn.dataset.unequip] = null;
    save();
    render();
  }
});

document.getElementById("islands").addEventListener("click", (e) => {
  const b = e.target.closest("[data-island]");
  if (!b) return;
  const id = b.dataset.island;
  const isl = ISLANDS[id];
  if (!isl || id === state.island || state.skills.mining.level < isl.unlock) return;
  stopHold();
  state.island = id;
  resetGrids();
  addLog("Travelled to " + isl.name + ".");
  save();
  render();
});

document.getElementById("heart").addEventListener("click", (e) => {
  const b = e.target.closest("[data-heart]");
  if (b) heartBuy(b.dataset.heart);
});

document.getElementById("specials").addEventListener("click", (e) => {
  const b = e.target.closest("[data-buy]");
  if (b) buySpecial(b.dataset.buy);
});

document.getElementById("upgrade").addEventListener("click", upgradeTool);
document.getElementById("sellAll").addEventListener("click", sellAll);
document.getElementById("prestigeBtn").addEventListener("click", prestige);
document.getElementById("dungeonBtn").addEventListener("click", startDungeonRun);
document.getElementById("nucleusBtn").addEventListener("click", startNucleus);
document.getElementById("nucleusRollBtn").addEventListener("click", rollNucleus);

document.getElementById("exportBtn").addEventListener("click", () => {
  const box = document.getElementById("saveBox");
  box.value = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
  box.select();
  try { navigator.clipboard.writeText(box.value); document.getElementById("saveMsg").textContent = "Save code ready. Copied if your browser allows it."; }
  catch(e){ document.getElementById("saveMsg").textContent = "Save code ready. Select and copy it."; }
});

document.getElementById("importBtn").addEventListener("click", () => {
  const msg = document.getElementById("saveMsg");
  try {
    const code = document.getElementById("saveBox").value.trim();
    const parsed = JSON.parse(decodeURIComponent(escape(atob(code))));
    state = parsed.skills ? sanitize(parsed) : sanitize(migrateV2(parsed));
    resetGrids();
    save();
    render();
    msg.textContent = "Save loaded.";
    addLog("Save code loaded.");
  } catch(e){
    msg.textContent = "That save code didn't work. Check you pasted all of it.";
  }
});

// ---- Start ----

resetGrids();
normalizeGear();
checkForge();
offlineProgress();
bankAccrue();
minionAccrue();
bazaarAccrue();
render();
setInterval(respawnTick, 250);
document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });
window.addEventListener("pagehide", save);
if (!state.gear.length && !state.coins) addLog("Welcome! Hold a block to mine it. Switch skills with the tabs.");

if ("serviceWorker" in navigator){
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

// ---- Navigation ----
const PAGES = ["mine","runs","forge","shop","collections","bag","settings"];
function showPage(p){
  for (const k of PAGES) document.getElementById("page-" + k).hidden = (k !== p);
  document.querySelectorAll(".navbtn").forEach(b => b.classList.toggle("active", b.dataset.page === p));
  window.scrollTo(0, 0);
}
document.querySelector(".nav").addEventListener("click", (e) => {
  const b = e.target.closest("[data-page]");
  if (b) showPage(b.dataset.page);
});
showPage("mine");
