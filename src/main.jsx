import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  AlertTriangle,
  Bot,
  Boxes,
  Check,
  ChevronRight,
  CircleDot,
  Database,
  Fuel,
  Gauge,
  Info,
  Minus,
  Pickaxe,
  Plus,
  Radar,
  Rocket,
  Satellite,
  Shield,
  Sparkles,
  Timer,
  Users,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import dustMoonSprite from "./assets/planets/dust-moon.png";
import frozenRockSprite from "./assets/planets/frozen-rock.png";
import signalShardSprite from "./assets/planets/signal-shard.png";
import "./styles.css";

const TICK_MS = 250;
const MIN_ZOOM = 0.72;
const MAX_ZOOM = 2.45;
const SHIP_CREW_CAPACITY = 3;

const crewTypes = [
  {
    id: "scouts",
    label: "Scouts",
    icon: Radar,
    bonus: "Survey speed",
  },
  {
    id: "engineers",
    label: "Engineers",
    icon: Wrench,
    bonus: "Generator quality",
  },
  {
    id: "scientists",
    label: "Scientists",
    icon: Database,
    bonus: "Data and rare finds",
  },
  {
    id: "security",
    label: "Security",
    icon: Shield,
    bonus: "Hazard protection",
  },
];

const planetArchetypes = {
  barren: {
    label: "Barren/Dust",
    primary: "alloy",
    secondary: "fuel",
    table: { lowCache: 32, mediumCache: 27, highCache: 6, generator: 17, hazard: 8, rare: 10 },
    caches: ["Surface Scrap Field", "Buried Cargo Pod", "Fuel Canister Wreck"],
    generators: [
      { title: "Metal Ridge", resource: "alloy", base: 0.9, detail: "A stable ridge can support a permanent extraction rig." },
      { title: "Solar Flats", resource: "fuel", base: 0.5, detail: "Wide reflective plains can feed a small fuel refinery." },
    ],
    hazards: [
      { title: "Dust Collapse", security: 1, detail: "Loose regolith swallows the landing zone without a perimeter team." },
      { title: "Micro-Meteor Swarm", security: 1, detail: "A short meteor burst forces the crew into cover." },
    ],
    rare: [
      { title: "Reactor Plate", reward: { artifacts: 1, data: 3 }, detail: "A scorched plate from an old reactor still carries usable design data." },
      { title: "Dense Alloy Seed", reward: { alloy: 38, data: 2 }, detail: "An unusually pure alloy core is embedded below the surface." },
    ],
  },
  frozen: {
    label: "Frozen",
    primary: "fuel",
    secondary: "alloy",
    table: { lowCache: 28, mediumCache: 24, highCache: 6, generator: 20, hazard: 12, rare: 10 },
    caches: ["Ice Pocket", "Frozen Supply Crate", "Cryo Data Fragment"],
    generators: [
      { title: "Subsurface Ice Vein", resource: "fuel", base: 1.25, detail: "A pressurized ice vein can become a durable fuel depot." },
      { title: "Geothermal Melt Channel", resource: "fuel", base: 0.95, detail: "A warm fracture keeps the ice soft enough to refine." },
    ],
    hazards: [
      { title: "Freezing Storm", security: 1, detail: "Whiteout conditions threaten to strand the survey team." },
      { title: "Ice Burrow Collapse", security: 1, detail: "The upper crust cracks under the landing skids." },
    ],
    rare: [
      { title: "Cryo Catalyst", reward: { artifacts: 1, fuel: 18 }, detail: "A strange frozen compound improves future fuel storage." },
      { title: "Ancient Melt Map", reward: { data: 10 }, detail: "Subsurface routes have been etched into the ice by something old." },
    ],
  },
  signal: {
    label: "Signal",
    primary: "data",
    secondary: "fuel",
    table: { lowCache: 20, mediumCache: 18, highCache: 4, generator: 12, hazard: 18, rare: 20, route: 8 },
    caches: ["Signal Echo", "Buried Relay Fragment", "Encoded Cache"],
    generators: [
      { title: "Ancient Relay", resource: "data", base: 0.42, detail: "The relay can be stabilized into a passive data source." },
      { title: "Listening Array", resource: "data", base: 0.5, detail: "A ring of silent antennae still points toward the core." },
    ],
    hazards: [
      { title: "Signal Feedback", security: 1, detail: "The transmission overloads basic suit systems." },
      { title: "Drone Guardian", security: 2, detail: "A small defense drone wakes as the crew approaches the signal." },
    ],
    rare: [
      { title: "Strange Signal", reward: { artifacts: 1, data: 12 }, detail: "The signal contains a map fragment that should not exist." },
      { title: "Route Fragment", reward: { artifacts: 1, data: 8 }, detail: "A partial route toward the galactic center resolves in the noise." },
    ],
  },
  volcanic: {
    label: "Volcanic",
    primary: "alloy",
    secondary: "fuel",
    table: { lowCache: 22, mediumCache: 24, highCache: 8, generator: 18, hazard: 20, rare: 8 },
    caches: ["Thermal Vent Fuel", "Hardened Alloy Flow", "Heat-Shield Wreckage"],
    generators: [
      { title: "Geothermal Plant Site", resource: "fuel", base: 1.15, detail: "A deep vent could power a permanent refinery." },
      { title: "Magma Tap", resource: "alloy", base: 1.65, detail: "Molten seams expose heavy metals close to the surface." },
    ],
    hazards: [
      { title: "Lava Surge", security: 2, detail: "The terrain shifts faster than the survey team can map it." },
      { title: "Toxic Plume", security: 1, detail: "A chemical vent rolls across the site." },
    ],
    rare: [
      { title: "Thermal Lens", reward: { artifacts: 1, fuel: 24 }, detail: "A crystalline lens bends heat into a focused beam." },
    ],
  },
  ruin: {
    label: "Ruin",
    primary: "data",
    secondary: "alloy",
    table: { lowCache: 16, mediumCache: 18, highCache: 6, generator: 12, hazard: 18, rare: 22, route: 8 },
    caches: ["Archive Shard", "Sealed Vault", "Ancient Parts Cache"],
    generators: [
      { title: "Archive Core", resource: "data", base: 0.72, detail: "A broken archive can be restored into a long-term data machine." },
      { title: "Relic Reactor", resource: "fuel", base: 0.85, detail: "The reactor is old, but still warmer than it should be." },
    ],
    hazards: [
      { title: "Guardian Drone", security: 2, detail: "An automated guardian patrols the ruin perimeter." },
      { title: "Sealed Defense System", security: 2, detail: "The ruin starts closing around the crew." },
    ],
    rare: [
      { title: "Ancient Core", reward: { artifacts: 2, data: 20 }, detail: "A compact machine core hums with impossible age." },
      { title: "Core Route Cipher", reward: { artifacts: 1, data: 26 }, detail: "A cipher names a path deeper into the galaxy." },
    ],
  },
};

const sizeBreakpointCounts = {
  tiny: 2,
  small: 3,
  medium: 4,
  large: 5,
  huge: 6,
};

const rawInitialPlanets = [
  {
    id: "home",
    name: "Kepler Base",
    type: "home",
    status: "home",
    x: 50,
    y: 52,
    color: "#6dd7ff",
    accent: "#33b7ff",
    size: 96,
    discovery: 100,
    description: "Your first foothold in the outer rim.",
    traits: ["Homeworld", "Refinery Core"],
  },
  {
    id: "dust",
    name: "Dust Moon",
    type: "mining",
    archetype: "barren",
    status: "new",
    sizeClass: "small",
    richness: "normal",
    danger: "low",
    categoryHints: ["lowCache", "generator", "mediumCache"],
    x: 30,
    y: 31,
    color: "#f0a35c",
    accent: "#ff8f3d",
    sprite: dustMoonSprite,
    size: 62,
    discovery: 0,
    cost: 10,
    duration: 8,
    traits: ["Rich regolith", "Low hazard"],
    loot: { alloy: [24, 38], data: [1, 3], fuel: [0, 8] },
    rare: { name: "Reactor Plate", chance: 0.08, artifact: 1 },
    outpost: { kind: "Mining Outpost", produces: "alloy", base: 0.9, cost: { alloy: 70, data: 8 } },
  },
  {
    id: "frozen",
    name: "Frozen Rock",
    type: "fuel",
    archetype: "frozen",
    status: "new",
    sizeClass: "medium",
    richness: "normal",
    danger: "low",
    categoryHints: ["lowCache", "generator", "hazard", "mediumCache"],
    x: 72,
    y: 36,
    color: "#83f1ff",
    accent: "#38d7ff",
    sprite: frozenRockSprite,
    size: 68,
    discovery: 0,
    cost: 14,
    duration: 11,
    traits: ["Volatile ice", "Stable orbit"],
    loot: { fuel: [20, 40], alloy: [7, 16], data: [1, 2] },
    rare: { name: "Cryo Catalyst", chance: 0.07, artifact: 1 },
    outpost: { kind: "Fuel Depot", produces: "fuel", base: 1.25, cost: { alloy: 60, data: 10 } },
  },
  {
    id: "signal",
    name: "Signal Shard",
    type: "research",
    archetype: "signal",
    status: "new",
    sizeClass: "medium",
    richness: "rich",
    danger: "moderate",
    categoryHints: ["lowCache", "rare", "hazard", "generator"],
    x: 58,
    y: 75,
    color: "#ba7cff",
    accent: "#ff4fab",
    sprite: signalShardSprite,
    size: 58,
    discovery: 0,
    cost: 18,
    duration: 14,
    traits: ["Alien echo", "Poor minerals"],
    loot: { data: [7, 13], alloy: [5, 10], fuel: [0, 5] },
    rare: { name: "Strange Signal", chance: 0.12, artifact: 1 },
    outpost: { kind: "Research Station", produces: "data", base: 0.38, cost: { alloy: 80, data: 12 } },
  },
  {
    id: "basalt",
    name: "Basalt Veil",
    type: "mining",
    archetype: "volcanic",
    status: "locked",
    sizeClass: "medium",
    richness: "rich",
    danger: "moderate",
    categoryHints: ["mediumCache", "hazard", "generator", "highCache"],
    x: 19,
    y: 63,
    color: "#ff6e56",
    accent: "#ff475d",
    size: 66,
    discovery: 0,
    cost: 26,
    duration: 18,
    traits: ["Metal storms", "Deep crust"],
    loot: { alloy: [50, 80], data: [3, 7], fuel: [0, 12] },
    rare: { name: "Dense Alloy Seed", chance: 0.07, artifact: 1 },
    outpost: { kind: "Heavy Mine", produces: "alloy", base: 1.8, cost: { alloy: 170, data: 24 } },
  },
  {
    id: "iris",
    name: "Iris Gate",
    type: "anomaly",
    archetype: "ruin",
    status: "locked",
    sizeClass: "large",
    richness: "pristine",
    danger: "high",
    categoryHints: ["rare", "hazard", "generator", "rare", "route"],
    x: 82,
    y: 66,
    color: "#49e39a",
    accent: "#00d7b5",
    size: 64,
    discovery: 0,
    cost: 34,
    duration: 24,
    traits: ["Warp scar", "Hidden route"],
    loot: { data: [18, 30], alloy: [18, 28], fuel: [0, 18] },
    rare: { name: "Route Fragment", chance: 0.1, artifact: 2 },
    outpost: { kind: "Scanner Array", produces: "data", base: 0.72, cost: { alloy: 220, data: 42 } },
  },
];

const initialPlanets = rawInitialPlanets.map(createPlanet);

const upgrades = [
  {
    id: "refinery",
    name: "Refinery",
    icon: Fuel,
    description: "+1.5 Fuel/sec",
    cost: { alloy: 25 },
    apply: (state) => ({
      ...state,
      income: { ...state.income, fuel: state.income.fuel + 1.5 },
    }),
  },
  {
    id: "sensor",
    name: "Deep Sensors",
    icon: Radar,
    description: "+35% discovery per mission",
    cost: { alloy: 45, data: 10 },
    apply: (state) => ({ ...state, discoveryMult: state.discoveryMult + 0.35 }),
  },
  {
    id: "thrusters",
    name: "Efficient Thrusters",
    icon: Gauge,
    description: "-20% mission time",
    cost: { alloy: 80, data: 18 },
    apply: (state) => ({ ...state, durationMult: state.durationMult * 0.8 }),
  },
  {
    id: "shipyard",
    name: "Shipyard",
    icon: Rocket,
    description: "Unlock colony vessel construction",
    cost: { alloy: 130, data: 28, artifacts: 1 },
    apply: (state) => ({ ...state, shipyard: true }),
  },
];

function createPlanet(planet) {
  if (planet.status === "home") return planet;
  const archetype = planetArchetypes[planet.archetype] || planetArchetypes.barren;
  return {
    ...planet,
    profile: archetype.label,
    visited: false,
    foundDiscoveries: [],
    discoveryResults: {},
    generatorsFound: [],
    survey: {
      sizeClass: planet.sizeClass,
      richness: planet.richness,
      danger: planet.danger,
      discoveries: createSurveySites(planet, archetype),
    },
  };
}

function createSurveySites(planet, archetype) {
  const rng = seededRandom(hashString(`${planet.id}-${planet.archetype}-${planet.sizeClass}`));
  const count = sizeBreakpointCounts[planet.sizeClass] || 3;
  const breakpoints = createBreakpoints(count, rng);

  return breakpoints.map((at, index) => {
    const hintedCategory = planet.categoryHints?.[index];
    const category = hintedCategory || rollWeighted(archetype.table, rng);
    return createDiscovery({ planet, archetype, category, at, index, rng });
  });
}

function createBreakpoints(count, rng) {
  const points = [];
  for (let index = 0; index < count; index += 1) {
    if (index === count - 1) {
      points.push(100);
      continue;
    }
    const base = ((index + 1) / count) * 100;
    const jitter = Math.round((rng() - 0.5) * 12);
    points.push(clamp(Math.round(base + jitter), points[index - 1] ? points[index - 1] + 14 : 18, 92));
  }
  return points;
}

function createDiscovery({ planet, archetype, category, at, index, rng }) {
  const id = `${planet.id}-site-${index}`;
  if (category === "generator") {
    const generator = pick(archetype.generators, rng);
    return {
      id,
      at,
      category,
      title: generator.title,
      detail: generator.detail,
      reward: { data: planet.richness === "pristine" ? 6 : 3 },
      generator,
    };
  }

  if (category === "hazard") {
    const hazard = pick(archetype.hazards, rng);
    return {
      id,
      at,
      category,
      title: hazard.title,
      detail: hazard.detail,
      reward: { data: planet.danger === "high" ? 8 : 3 },
      security: hazard.security,
    };
  }

  if (category === "rare" || category === "route") {
    const rare = pick(archetype.rare, rng);
    return {
      id,
      at,
      category: "rare",
      title: rare.title,
      detail: rare.detail,
      reward: rare.reward,
    };
  }

  const resource = rng() > 0.34 ? archetype.primary : archetype.secondary;
  const range = getCacheRange(category, planet.richness);
  const amount = Math.round(range[0] + rng() * (range[1] - range[0]));
  const cacheName = pick(archetype.caches, rng);

  return {
    id,
    at,
    category,
    title: cacheName,
    detail: `Survey team located a ${category === "highCache" ? "large" : category === "mediumCache" ? "useful" : "small"} ${label(resource)} cache.`,
    reward: { [resource]: amount, data: category === "highCache" ? 4 : 1 },
  };
}

function getCacheRange(category, richness) {
  const richnessMult = { poor: 0.72, normal: 1, rich: 1.35, pristine: 1.7 }[richness] || 1;
  const ranges = {
    lowCache: [8, 17],
    mediumCache: [20, 36],
    highCache: [48, 86],
  };
  const base = ranges[category] || ranges.lowCache;
  return base.map((value) => Math.round(value * richnessMult));
}

function rollWeighted(table, rng) {
  const entries = Object.entries(table);
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = rng() * total;
  for (const [key, weight] of entries) {
    roll -= weight;
    if (roll <= 0) return key;
  }
  return entries[0][0];
}

function pick(items, rng) {
  return items[Math.floor(rng() * items.length)];
}

function hashString(value) {
  let hash = 1779033703 ^ value.length;
  for (let index = 0; index < value.length; index += 1) {
    hash = Math.imul(hash ^ value.charCodeAt(index), 3432918353);
    hash = (hash << 13) | (hash >>> 19);
  }
  return hash >>> 0;
}

function seededRandom(seed) {
  let value = seed;
  return function next() {
    value += 0x6d2b79f5;
    let result = value;
    result = Math.imul(result ^ (result >>> 15), result | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

function getCrewTotal(crew) {
  return crewTypes.reduce((total, type) => total + (crew[type.id] || 0), 0);
}

function getCrewBonus(crew) {
  const scouts = crew.scouts || 0;
  const engineers = crew.engineers || 0;
  const scientists = crew.scientists || 0;
  const security = crew.security || 0;
  return {
    surveyMult: 1 + scouts * 0.24 + scientists * 0.08,
    generatorMult: 1 + engineers * 0.18,
    dataMult: 1 + scientists * 0.18,
    rareMult: 1 + scientists * 0.12,
    cacheMult: 1 + scouts * 0.04 + engineers * 0.05,
    securityScore: security,
  };
}

function getSurveyRate(crew, discoveryMult) {
  return 3.8 * getCrewBonus(crew).surveyMult * discoveryMult;
}

function expeditionFuelCost(planet, crew) {
  return Math.ceil((planet?.cost || 0) + getCrewTotal(crew) * 2);
}

function getDefaultCrewForPlanet(planet, roster) {
  const selected = { scouts: 0, engineers: 0, scientists: 0, security: 0 };
  const add = (id) => {
    if ((selected[id] || 0) >= (roster[id] || 0)) return;
    if (getCrewTotal(selected) >= SHIP_CREW_CAPACITY) return;
    selected[id] += 1;
  };

  add("scouts");
  if (planet?.archetype === "signal" || planet?.archetype === "ruin") add("scientists");
  if (planet?.archetype === "barren" || planet?.archetype === "frozen" || planet?.archetype === "volcanic") add("engineers");
  if (planet?.danger !== "low") add("security");
  if (getCrewTotal(selected) === 1) add("scouts");
  return selected;
}

function getPlanetState(planet, mission) {
  if (planet.status === "home") return "home";
  if (mission?.planetId === planet.id) {
    if (mission.phase === "travel") return "enRoute";
    if (mission.phase === "survey") return "surveying";
    if (mission.phase === "action") return "actionRequired";
  }
  if (planet.colony) return "colonized";
  if (planet.status === "locked") return "locked";
  if (planet.discovery >= 100) return "surveyed";
  if (planet.visited || planet.discovery > 0) return "discovered";
  return "newPlanet";
}

function planetStateLabel(state) {
  return {
    home: "Home Base",
    newPlanet: "New",
    discovered: "Surveyed partially",
    enRoute: "En route",
    surveying: "Surveying",
    actionRequired: "Action required",
    surveyed: "Surveyed",
    colonized: "Colonized",
    locked: "Out of range",
  }[state] || "Unknown";
}

function getNextDiscovery(planet, progress) {
  const found = new Set(planet.foundDiscoveries || []);
  return planet.survey?.discoveries.find((discovery) => !found.has(discovery.id) && discovery.at <= progress);
}

function getActiveDiscovery(planet, mission) {
  if (!mission || mission.phase !== "action" || mission.planetId !== planet.id) return null;
  return planet.survey?.discoveries.find((discovery) => discovery.id === mission.actionId) || null;
}

function getFoundDiscoveries(planet) {
  const found = new Set(planet.foundDiscoveries || []);
  return (planet.survey?.discoveries || [])
    .filter((discovery) => found.has(discovery.id))
    .map((discovery) => ({ ...discovery, result: planet.discoveryResults?.[discovery.id] }));
}

function getDiscoveryProgressItems(planet, activeDiscovery) {
  const found = new Set(planet.foundDiscoveries || []);
  return (planet.survey?.discoveries || []).map((discovery) => {
    const isActive = activeDiscovery?.id === discovery.id;
    const isResolved = found.has(discovery.id);
    const isReached = planet.discovery >= discovery.at;
    return {
      ...discovery,
      isActive,
      isResolved,
      isReached,
      result: planet.discoveryResults?.[discovery.id],
    };
  });
}

function getCrewImpactText(discovery, selectedCrew, bonus = getCrewBonus(selectedCrew)) {
  if (!selectedCrew) return "Crew bonuses will apply when this site is secured.";
  if (discovery.category === "generator") {
    const engineers = selectedCrew.engineers || 0;
    return engineers ? `Engineers improve generator quality x${bonus.generatorMult.toFixed(2)}.` : "No Engineers assigned; generator quality stays baseline.";
  }
  if (discovery.category === "hazard") {
    const security = selectedCrew.security || 0;
    return security >= (discovery.security || 0) ? `Security ${security}/${discovery.security} contains the hazard.` : `Security ${security}/${discovery.security} is too low.`;
  }
  if (discovery.category === "rare") {
    const scientists = selectedCrew.scientists || 0;
    return scientists ? `Scientists amplify rare/data recovery x${bonus.rareMult.toFixed(2)}.` : "No Scientists assigned; rare recovery stays baseline.";
  }
  const scouts = selectedCrew.scouts || 0;
  const engineers = selectedCrew.engineers || 0;
  if (scouts || engineers) return `Scouts/Engineers improve cache recovery x${bonus.cacheMult.toFixed(2)}.`;
  return "No cache specialists assigned; reward stays baseline.";
}

function getDiscoveryOutcome(discovery, selectedCrew) {
  const bonus = getCrewBonus(selectedCrew);
  if (discovery.category === "hazard" && bonus.securityScore < discovery.security) {
    return { failed: true, reward: {}, crewImpact: `Security ${bonus.securityScore}/${discovery.security} - retreat likely.` };
  }

  const reward = {};
  Object.entries(discovery.reward || {}).forEach(([key, value]) => {
    let multiplier = 1;
    if (key === "alloy" || key === "fuel") multiplier *= bonus.cacheMult;
    if (key === "data") multiplier *= bonus.dataMult;
    if (key === "artifacts") multiplier *= bonus.rareMult;
    reward[key] = Math.max(1, Math.round(value * multiplier));
  });

  return {
    failed: false,
    reward,
    generatorQuality: discovery.generator ? Number((discovery.generator.base * bonus.generatorMult).toFixed(2)) : null,
    crewImpact: getCrewImpactText(discovery, selectedCrew, bonus),
  };
}

function discoveryCategoryLabel(category) {
  return (
    {
      lowCache: "Resource Cache",
      mediumCache: "Resource Cache",
      highCache: "Rich Cache",
      generator: "Generator Site",
      hazard: "Hazard",
      rare: "Rare Find",
      route: "Route Clue",
    }[category] || "Discovery"
  );
}

function discoveryActionLabel(discovery, failed) {
  if (failed) return "Attempt Retreat";
  if (discovery.category === "hazard") return "Secure Hazard";
  if (discovery.category === "generator") return "Secure Site";
  if (discovery.category === "rare") return "Recover Relic";
  return "Recover Loot";
}

function discoveryTone(category) {
  if (category === "hazard") return "hazard";
  if (category === "generator") return "generator";
  if (category === "rare" || category === "route") return "rare";
  return "resource";
}

function rewardEntries(reward = {}) {
  return Object.entries(reward).filter(([, value]) => value > 0);
}

function applyPlanetUnlocks(planets) {
  const surveyed = planets.filter((planet) => planet.id !== "home" && planet.discovery >= 100).length;
  return planets.map((planet) => {
    if (planet.status !== "locked") return planet;
    if (planet.id === "basalt" && surveyed >= 2) return { ...planet, status: "new" };
    if (planet.id === "iris" && surveyed >= 3) return { ...planet, status: "new" };
    return planet;
  });
}

function App() {
  const [resources, setResources] = useState({ fuel: 32, alloy: 0, data: 0, artifacts: 0 });
  const [income, setIncome] = useState({ fuel: 0.8, alloy: 0, data: 0 });
  const [planets, setPlanets] = useState(initialPlanets);
  const [selectedId, setSelectedId] = useState(null);
  const [inspectId, setInspectId] = useState(null);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mission, setMission] = useState(null);
  const [expeditionDraft, setExpeditionDraft] = useState(null);
  const [rewardToast, setRewardToast] = useState(null);
  const [log, setLog] = useState(["Scout probe online. Three nearby bodies are within range."]);
  const [crew] = useState({ scouts: 2, engineers: 1, scientists: 1, security: 1 });
  const [purchased, setPurchased] = useState({});
  const [ships, setShips] = useState(0);
  const [shipCost, setShipCost] = useState({ alloy: 120, data: 18 });
  const [shipyard, setShipyard] = useState(false);
  const [discoveryMult, setDiscoveryMult] = useState(1);
  const [durationMult, setDurationMult] = useState(1);
  const [mapView, setMapView] = useState({ scale: 1, x: 0, y: 0 });
  const [mapSize, setMapSize] = useState({ width: 0, height: 0 });
  const mapStageRef = useRef(null);
  const panRef = useRef({ dragging: false, x: 0, y: 0, view: mapView, pointers: new Map(), pinchDistance: 0, pinchScale: 1 });

  const selected = planets.find((planet) => planet.id === selectedId);
  const inspected = planets.find((planet) => planet.id === inspectId);
  const draftPlanet = expeditionDraft ? planets.find((planet) => planet.id === expeditionDraft.planetId) : null;
  const visiblePlanets = planets.filter((planet) => planet.status !== "locked");
  const coreDistance = Math.max(98220 - visiblePlanets.length * 85 - planets.filter((planet) => planet.colony).length * 210, 0);
  const missionPlanet = mission ? planets.find((planet) => planet.id === mission.planetId) : null;
  const homePlanet = planets.find((planet) => planet.id === "home");
  const missionProgress = mission?.phase === "travel" ? 1 - mission.travelRemaining / mission.travelTotal : 0;

  useEffect(() => {
    const timer = setInterval(() => {
      setResources((current) => ({
        fuel: current.fuel + income.fuel * (TICK_MS / 1000),
        alloy: current.alloy + income.alloy * (TICK_MS / 1000),
        data: current.data + income.data * (TICK_MS / 1000),
        artifacts: current.artifacts,
      }));

      setMission((current) => {
        if (!current) return null;
        const planet = planets.find((item) => item.id === current.planetId);
        if (!planet) return null;

        if (current.phase === "travel") {
          const travelRemaining = Math.max(0, current.travelRemaining - TICK_MS / 1000);
          if (travelRemaining > 0) return { ...current, travelRemaining };
          setPlanets((items) => items.map((item) => (item.id === current.planetId ? { ...item, visited: true } : item)));
          addLog(`${planet.name}: landing complete. Survey team deployed.`);
          return { ...current, phase: "survey", travelRemaining: 0 };
        }

        if (current.phase === "survey") {
          return advanceSurvey(current, planet);
        }

        return current;
      });
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [income, planets, discoveryMult]);

  useEffect(() => {
    function updateMapSize() {
      const box = mapStageRef.current?.getBoundingClientRect();
      if (!box) return;
      setMapSize({ width: box.width, height: box.height });
    }

    updateMapSize();
    window.addEventListener("resize", updateMapSize);
    return () => window.removeEventListener("resize", updateMapSize);
  }, []);

  useEffect(() => {
    if (!rewardToast) return undefined;
    const timer = setTimeout(() => setRewardToast(null), 2600);
    return () => clearTimeout(timer);
  }, [rewardToast]);

  function canAfford(cost) {
    if (!cost) return true;
    return Object.entries(cost).every(([key, value]) => resources[key] >= value);
  }

  function spend(cost) {
    setResources((current) => {
      const next = { ...current };
      Object.entries(cost).forEach(([key, value]) => {
        next[key] -= value;
      });
      return next;
    });
  }

  function addLog(message) {
    setLog((current) => [message, ...current].slice(0, 6));
  }

  function roll(min, max) {
    return Math.floor(min + Math.random() * (max - min + 1));
  }

  function selectPlanet(planet) {
    setSelectedId(planet.id);
  }

  function openInspect(planet) {
    if (!planet) return;
    setInspectId(planet.id);
    setSelectedId(null);
  }

  function openExpeditionDraft(planet) {
    if (!planet || planet.status === "home" || planet.status === "locked" || mission) return;
    setExpeditionDraft({ planetId: planet.id, crew: getDefaultCrewForPlanet(planet, crew) });
    setSelectedId(null);
  }

  function adjustDraftCrew(typeId, delta) {
    setExpeditionDraft((current) => {
      if (!current) return current;
      const nextCrew = { ...current.crew };
      const currentValue = nextCrew[typeId] || 0;
      const nextValue = clamp(currentValue + delta, 0, crew[typeId] || 0);
      nextCrew[typeId] = nextValue;
      if (getCrewTotal(nextCrew) > SHIP_CREW_CAPACITY) return current;
      return { ...current, crew: nextCrew };
    });
  }

  function launchExpedition() {
    if (!draftPlanet || !expeditionDraft || mission) return;
    const selectedCrew = expeditionDraft.crew;
    const fuelCost = expeditionFuelCost(draftPlanet, selectedCrew);
    if (getCrewTotal(selectedCrew) < 1 || resources.fuel < fuelCost) return;

    spend({ fuel: fuelCost });
    const duration = Math.max(3, draftPlanet.duration * durationMult);
    setMission({
      planetId: draftPlanet.id,
      phase: "travel",
      crew: selectedCrew,
      travelTotal: duration,
      travelRemaining: duration,
    });
    setExpeditionDraft(null);
    addLog(`${draftPlanet.name}: expedition launched with ${getCrewTotal(selectedCrew)} crew.`);
  }

  function advanceSurvey(current, planet) {
    const nextProgress = Math.min(100, planet.discovery + getSurveyRate(current.crew, discoveryMult) * (TICK_MS / 1000));
    const nextDiscovery = getNextDiscovery(planet, nextProgress);

    if (nextDiscovery) {
      setPlanets((items) =>
        items.map((item) =>
          item.id === planet.id
            ? {
                ...item,
                visited: true,
                discovery: Math.max(item.discovery, nextDiscovery.at),
              }
            : item,
        ),
      );
      addLog(`${planet.name}: ${nextDiscovery.title} detected at ${nextDiscovery.at}%.`);
      return { ...current, phase: "action", actionId: nextDiscovery.id };
    }

    if (nextProgress >= 100) {
      setPlanets((items) =>
        applyPlanetUnlocks(
          items.map((item) =>
            item.id === planet.id
              ? {
                  ...item,
                  visited: true,
                  discovery: 100,
                }
              : item,
          ),
        ),
      );
      addLog(`${planet.name}: survey complete. Colonization profile ready.`);
      return null;
    }

    setPlanets((items) =>
      items.map((item) =>
        item.id === planet.id
          ? {
              ...item,
              visited: true,
              discovery: nextProgress,
            }
          : item,
      ),
    );
    return current;
  }

  function resolveDiscovery(planet) {
    if (!planet || !mission || mission.phase !== "action" || mission.planetId !== planet.id) return;
    const discovery = getActiveDiscovery(planet, mission);
    if (!discovery) return;

    const outcome = getDiscoveryOutcome(discovery, mission.crew);
    if (outcome.failed) {
      addLog(`${planet.name}: ${discovery.title} forced a retreat. Bring more Security next time.`);
      setRewardToast({
        type: "hazard",
        title: "Expedition retreated",
        detail: `${discovery.title} needs ${discovery.security} Security.`,
        reward: {},
      });
      setMission(null);
      return;
    }

    setResources((current) => ({
      fuel: current.fuel + (outcome.reward.fuel || 0),
      alloy: current.alloy + (outcome.reward.alloy || 0),
      data: current.data + (outcome.reward.data || 0),
      artifacts: current.artifacts + (outcome.reward.artifacts || 0),
    }));

    setPlanets((current) => {
      const updated = current.map((item) => {
        if (item.id !== planet.id) return item;
        return {
          ...item,
          visited: true,
          discovery: Math.max(item.discovery, discovery.at),
          foundDiscoveries: [...new Set([...(item.foundDiscoveries || []), discovery.id])],
          discoveryResults: {
            ...(item.discoveryResults || {}),
            [discovery.id]: {
              reward: outcome.reward,
              generatorQuality: outcome.generatorQuality,
              crewImpact: outcome.crewImpact,
            },
          },
          generatorsFound: discovery.generator ? [...(item.generatorsFound || []), { ...discovery.generator, quality: outcome.generatorQuality }] : item.generatorsFound || [],
        };
      });
      return discovery.at >= 100 ? applyPlanetUnlocks(updated) : updated;
    });

    const lootText = Object.entries(outcome.reward)
      .filter(([, value]) => value > 0)
      .map(([key, value]) => `+${value} ${label(key)}`)
      .join(", ");
    addLog(`${planet.name}: ${discovery.title} secured${lootText ? ` (${lootText})` : ""}.`);
    setRewardToast({
      type: discovery.category,
      title: discovery.title,
      detail: lootText || discoveryCategoryLabel(discovery.category),
      reward: outcome.reward,
    });

    if (discovery.at >= 100) {
      addLog(`${planet.name}: survey complete. Colonization profile ready.`);
      setMission(null);
      return;
    }

    setMission((current) => (current ? { ...current, phase: "survey", actionId: null } : null));
  }

  function buyUpgrade(upgrade) {
    if (purchased[upgrade.id] || !canAfford(upgrade.cost)) return;
    spend(upgrade.cost);
    const state = upgrade.apply({ income, discoveryMult, durationMult, shipyard });
    if (state.income) setIncome(state.income);
    if (state.discoveryMult !== undefined) setDiscoveryMult(state.discoveryMult);
    if (state.durationMult !== undefined) setDurationMult(state.durationMult);
    if (state.shipyard !== undefined) setShipyard(state.shipyard);
    setPurchased((current) => ({ ...current, [upgrade.id]: true }));
    addLog(`${upgrade.name} installed.`);
  }

  function buildShip() {
    if (!shipyard || !canAfford(shipCost)) return;
    spend(shipCost);
    setShips((current) => current + 1);
    setShipCost((current) => ({
      alloy: Math.round(current.alloy * 1.65),
      data: Math.round(current.data * 1.55),
    }));
    addLog("Colony vessel assembled and ready.");
  }

  function colonize(planet) {
    if (!planet || planet.discovery < 100 || planet.colony || ships < 1 || !canAfford(planet.outpost.cost)) return;
    spend(planet.outpost.cost);
    setShips((current) => current - 1);
    setPlanets((current) => current.map((item) => (item.id === planet.id ? { ...item, colony: true, outpostLevel: 1 } : item)));
    setIncome((current) => ({
      ...current,
      [planet.outpost.produces]: current[planet.outpost.produces] + planet.outpost.base,
    }));
    addLog(`Colony vessel converted into ${planet.name} ${planet.outpost.kind}.`);
  }

  function upgradeOutpost(planet) {
    if (!planet?.colony) return;
    const level = planet.outpostLevel || 1;
    const cost = outpostUpgradeCost(planet);
    if (!canAfford(cost)) return;
    spend(cost);
    setPlanets((current) => current.map((item) => (item.id === planet.id ? { ...item, outpostLevel: level + 1 } : item)));
    setIncome((current) => ({
      ...current,
      [planet.outpost.produces]: current[planet.outpost.produces] + planet.outpost.base * (1 + level * 0.4),
    }));
    addLog(`${planet.name} outpost upgraded to level ${level + 1}.`);
  }

  function outpostUpgradeCost(planet) {
    const level = planet?.outpostLevel || 1;
    return { alloy: Math.round(planet.outpost.cost.alloy * level * 0.85), data: Math.round((planet.outpost.cost.data || 0) * level * 0.8) };
  }

  function setZoom(nextScale) {
    setMapView((current) => ({ ...current, scale: clamp(nextScale, MIN_ZOOM, MAX_ZOOM) }));
  }

  function onWheel(event) {
    event.preventDefault();
    setMapView((current) => ({ ...current, scale: clamp(current.scale + (event.deltaY > 0 ? -0.08 : 0.08), MIN_ZOOM, MAX_ZOOM) }));
  }

  function onPointerDown(event) {
    event.currentTarget.setPointerCapture(event.pointerId);
    const pointers = panRef.current.pointers;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      panRef.current.pinchDistance = distance(a, b);
      panRef.current.pinchScale = mapView.scale;
      panRef.current.dragging = false;
      return;
    }
    panRef.current = { ...panRef.current, dragging: true, x: event.clientX, y: event.clientY, view: mapView };
  }

  function onPointerMove(event) {
    const pointers = panRef.current.pointers;
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const nextScale = panRef.current.pinchScale * (distance(a, b) / Math.max(1, panRef.current.pinchDistance));
      setZoom(nextScale);
      return;
    }
    if (!panRef.current.dragging) return;
    const dx = event.clientX - panRef.current.x;
    const dy = event.clientY - panRef.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) setSelectedId(null);
    setMapView({ ...panRef.current.view, x: panRef.current.view.x + dx, y: panRef.current.view.y + dy });
  }

  function onPointerUp(event) {
    panRef.current.pointers.delete(event.pointerId);
    panRef.current.dragging = false;
  }

  return (
    <main className="app">
      <section className="galaxyScreen">
        <div ref={mapStageRef} className="mapStage" onWheel={onWheel} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
          <div className="mapTransform" style={{ transform: `translate(${mapView.x}px, ${mapView.y}px) scale(${mapView.scale})` }}>
            <div className="starfield" />
            <div className="nebula nebulaA" />
            <div className="nebula nebulaB" />
            {mission?.phase === "travel" && missionPlanet && homePlanet && <ExpeditionRoute from={homePlanet} to={missionPlanet} progress={missionProgress} mapSize={mapSize} />}
            {planets.map((planet) => {
              const state = getPlanetState(planet, mission);
              const showProgress = state === "surveying" || state === "actionRequired" || state === "discovered";
              return (
                <button
                  key={planet.id}
                  className={`planet ${state} ${selectedId === planet.id ? "selected" : ""} ${mission?.planetId === planet.id ? "missionTarget" : ""}`}
                  style={{ left: `${planet.x}%`, top: `${planet.y}%`, "--planet": planet.color, "--accent": planet.accent, "--size": `${planet.size}px` }}
                  onClick={(event) => {
                    event.stopPropagation();
                    selectPlanet(planet);
                  }}
                  onPointerDown={(event) => event.stopPropagation()}
                  aria-label={planet.name}
                >
                  <span className="planetGlow" />
                  <PlanetVisual planet={planet} />
                  {state === "newPlanet" && <b className="planetBadge">New</b>}
                  {state === "actionRequired" && <b className="planetBadge alert">!</b>}
                  {planet.colony && <span className="colonyRing" />}
                  {showProgress && (
                    <span className="planetProgress">
                      <i style={{ width: `${planet.discovery}%` }} />
                    </span>
                  )}
                  <small>{state === "locked" ? "Unknown" : planet.name}</small>
                </button>
              );
            })}
          </div>
        </div>

        <header className="topOverlay">
          <button className="titleCluster" onClick={() => openInspect(planets.find((planet) => planet.id === "home"))}>
            <span>Beyond the Rim</span>
            <strong>{Math.round(coreDistance).toLocaleString()} LY</strong>
          </button>
          <button className="resourceStrip" onClick={() => setResourcesOpen(true)} aria-label="Open resources">
            <ResourceMini icon={Fuel} value={resources.fuel} />
            <ResourceMini icon={Boxes} value={resources.alloy} />
            <ResourceMini icon={Database} value={resources.data} />
            <ResourceMini icon={Sparkles} value={resources.artifacts} />
          </button>
        </header>

        {mission && (
          <button className={`missionPill ${mission.phase}`} onClick={() => missionPlanet && openInspect(missionPlanet)}>
            <Satellite size={17} />
            <span>{missionPlanet?.name} · {missionPhaseLabel(mission)}</span>
            <strong>{missionPhaseValue(mission, missionPlanet)}</strong>
            <i style={{ width: `${missionPhaseProgress(mission, missionPlanet)}%` }} />
          </button>
        )}

        <div className="zoomControls">
          <button onClick={() => setZoom(mapView.scale + 0.18)} aria-label="Zoom in">
            <Plus size={18} />
          </button>
          <button onClick={() => setZoom(mapView.scale - 0.18)} aria-label="Zoom out">
            <Minus size={18} />
          </button>
        </div>

        {selected && (
          <div className="quickSheet">
            <button className="sheetClose" onClick={() => setSelectedId(null)} aria-label="Close planet actions">
              <X size={17} />
            </button>
            <div className="quickPlanet" style={{ "--planet": selected.color, "--accent": selected.accent }}>
              {selected.sprite ? <img className="miniPlanetSprite" src={selected.sprite} alt="" /> : <span className="miniPlanet" />}
              <div>
                <p>{selected.name}</p>
                <small>{planetStateLabel(getPlanetState(selected, mission))}</small>
              </div>
            </div>
            <div className="quickActions">
              {selected.status !== "home" && selected.status !== "locked" && (
                <button className="primaryAction" disabled={!!mission} onClick={() => openExpeditionDraft(selected)}>
                  <Satellite size={18} />
                  Send Expedition
                </button>
              )}
              <button className="secondaryAction" onClick={() => openInspect(selected)}>
                <Info size={18} />
                {selected.status === "home" ? "Inspect Base" : "Inspect Planet"}
              </button>
            </div>
          </div>
        )}

        {draftPlanet && expeditionDraft && (
          <ExpeditionDraftOverlay
            planet={draftPlanet}
            roster={crew}
            selectedCrew={expeditionDraft.crew}
            resources={resources}
            durationMult={durationMult}
            onAdjust={adjustDraftCrew}
            onClose={() => setExpeditionDraft(null)}
            onLaunch={launchExpedition}
          />
        )}
      </section>

      {inspected && (
        <InspectView
          planet={inspected}
          resources={resources}
          income={income}
          mission={mission}
          crew={crew}
          ships={ships}
          shipyard={shipyard}
          shipCost={shipCost}
          upgrades={upgrades}
          purchased={purchased}
          log={log}
          durationMult={durationMult}
          canAfford={canAfford}
          onClose={() => setInspectId(null)}
          onSend={() => openExpeditionDraft(inspected)}
          onResolveDiscovery={() => resolveDiscovery(inspected)}
          onColonize={() => colonize(inspected)}
          onUpgradeOutpost={() => upgradeOutpost(inspected)}
          onBuildShip={buildShip}
          onBuyUpgrade={buyUpgrade}
          outpostUpgradeCost={outpostUpgradeCost(inspected)}
        />
      )}

      {resourcesOpen && <ResourceView resources={resources} income={income} ships={ships} shipyard={shipyard} onClose={() => setResourcesOpen(false)} />}
      {rewardToast && <RewardToast toast={rewardToast} />}
    </main>
  );
}

function ExpeditionRoute({ from, to, progress, mapSize }) {
  const route = getSurfaceRoute(from, to, mapSize);
  const activeX = route.start.x + (route.end.x - route.start.x) * progress;
  const activeY = route.start.y + (route.end.y - route.start.y) * progress;

  return (
    <div className="expeditionLayer" style={{ "--from-x": `${route.start.x}%`, "--from-y": `${route.start.y}%`, "--to-x": `${route.end.x}%`, "--to-y": `${route.end.y}%` }} aria-hidden="true">
      <svg className="expeditionRoute" viewBox="0 0 100 100" preserveAspectRatio="none">
        <line className="routeTrack" x1={route.start.x} y1={route.start.y} x2={route.end.x} y2={route.end.y} />
        <line className="routeProgress" x1={route.start.x} y1={route.start.y} x2={activeX} y2={activeY} />
        <line className="routeSignal" x1={route.start.x} y1={route.start.y} x2={route.end.x} y2={route.end.y} />
      </svg>
      <span className="routeParticle particleOne" />
      <span className="routeParticle particleTwo" />
      <span className="routeParticle particleThree" />
    </div>
  );
}

function getSurfaceRoute(from, to, mapSize) {
  if (!mapSize.width || !mapSize.height) {
    return { start: { x: from.x, y: from.y }, end: { x: to.x, y: to.y } };
  }

  const fromPx = { x: (from.x / 100) * mapSize.width, y: (from.y / 100) * mapSize.height };
  const toPx = { x: (to.x / 100) * mapSize.width, y: (to.y / 100) * mapSize.height };
  const dx = toPx.x - fromPx.x;
  const dy = toPx.y - fromPx.y;
  const length = Math.hypot(dx, dy) || 1;
  const unit = { x: dx / length, y: dy / length };
  const fromRadius = from.size / 2;
  const toRadius = to.size / 2;

  const startPx = { x: fromPx.x + unit.x * fromRadius, y: fromPx.y + unit.y * fromRadius };
  const endPx = { x: toPx.x - unit.x * toRadius, y: toPx.y - unit.y * toRadius };

  return {
    start: { x: (startPx.x / mapSize.width) * 100, y: (startPx.y / mapSize.height) * 100 },
    end: { x: (endPx.x / mapSize.width) * 100, y: (endPx.y / mapSize.height) * 100 },
  };
}

function InspectView({
  planet,
  resources,
  income,
  mission,
  crew,
  ships,
  shipyard,
  shipCost,
  upgrades,
  purchased,
  log,
  durationMult,
  canAfford,
  onClose,
  onSend,
  onResolveDiscovery,
  onColonize,
  onUpgradeOutpost,
  onBuildShip,
  onBuyUpgrade,
  outpostUpgradeCost,
}) {
  const isHome = planet.status === "home";
  const isActionMode = mission?.planetId === planet.id && mission.phase === "action";

  return (
    <section className={`inspectScreen ${isActionMode ? "actionInspect" : ""}`} style={{ "--planet": planet.color, "--accent": planet.accent }}>
      <div className="inspectStars" />
      <header className="inspectTop">
        <button onClick={onClose} aria-label="Back to galaxy">
          <ArrowLeft size={22} />
        </button>
        <span>{isHome ? "Base Command" : "Planet Inspection"}</span>
        <button aria-label="Planet info">
          <CircleDot size={22} />
        </button>
      </header>

      <section className="planetHero">
        <p>{planet.traits.join(" / ")}</p>
        <h1>{planet.name}</h1>
        <PlanetVisual planet={planet} variant="hero" />
      </section>

      <section className="inspectPanel">
        {isHome ? (
          <BaseCommand
            resources={resources}
            income={income}
            crew={crew}
            ships={ships}
            shipyard={shipyard}
            shipCost={shipCost}
            upgrades={upgrades}
            purchased={purchased}
            log={log}
            canAfford={canAfford}
            onBuildShip={onBuildShip}
            onBuyUpgrade={onBuyUpgrade}
          />
        ) : (
          <PlanetDetails
            planet={planet}
            mission={mission}
            crew={crew}
            ships={ships}
            durationMult={durationMult}
            canAfford={canAfford}
            outpostUpgradeCost={outpostUpgradeCost}
            onSend={onSend}
            onResolveDiscovery={onResolveDiscovery}
            onColonize={onColonize}
            onUpgradeOutpost={onUpgradeOutpost}
          />
        )}
      </section>
    </section>
  );
}

function PlanetDetails({ planet, mission, crew, ships, durationMult, canAfford, outpostUpgradeCost, onSend, onResolveDiscovery, onColonize, onUpgradeOutpost }) {
  const state = getPlanetState(planet, mission);
  const activeDiscovery = getActiveDiscovery(planet, mission);
  const foundDiscoveries = getFoundDiscoveries(planet);
  const timelineItems = getDiscoveryProgressItems(planet, activeDiscovery);
  const unvisited = state === "newPlanet";
  const locked = state === "locked";
  const missionCrew = mission?.planetId === planet.id ? mission.crew : null;

  if (locked) {
    return (
      <>
        <div className="emptyInspection">
          <AlertTriangle size={24} />
          <strong>Out of scanner range</strong>
          <p>This body is visible as a silhouette, but current equipment cannot plot a safe route or read the surface.</p>
        </div>
      </>
    );
  }

  if (unvisited) {
    return (
      <>
        <div className="statRow ghostStats">
          <StatChip icon={Radar} label="Survey" value="Unknown" />
          <StatChip icon={Fuel} label="Fuel" value={`${planet.cost}+`} />
          <StatChip icon={Timer} label="Travel" value={`${Math.ceil(planet.duration * durationMult)}s`} />
        </div>

        <div className="emptyInspection">
          <Satellite size={24} />
          <strong>No surface data</strong>
          <p>Send a crewed expedition to land, begin automatic survey, and reveal the first discovery breakpoint.</p>
        </div>

        <button className="bigLaunch" disabled={!!mission} onClick={onSend}>
          <Satellite size={20} />
          Send Expedition
          <ChevronRight size={20} />
        </button>
      </>
    );
  }

  return (
    <>
      <div className="statRow">
        <StatChip icon={Radar} label="State" value={planetStateLabel(state)} />
        <StatChip icon={Fuel} label="Fuel" value={`${planet.cost}+`} />
        <StatChip icon={Timer} label="Travel" value={`${Math.ceil(planet.duration * durationMult)}s`} />
      </div>

      {activeDiscovery && <DiscoveryActionCard discovery={activeDiscovery} crew={mission.crew} onResolve={onResolveDiscovery} />}

      <div className="progressBlock">
        <div className="progressLabel">
          <span>Survey progress</span>
          <strong>{Math.floor(planet.discovery)}%</strong>
        </div>
        <div className="bar">
          <span style={{ width: `${planet.discovery}%` }} />
        </div>
        <SurveyTimeline items={timelineItems} progress={planet.discovery} />
      </div>

      {missionCrew && (
        <div className="crewSummary">
          {crewTypes.map((type) => {
            const Icon = type.icon;
            return (
              <span key={type.id}>
                <Icon size={14} />
                {missionCrew[type.id] || 0}
              </span>
            );
          })}
        </div>
      )}

      <div className="infoCard findingsCard">
        <strong>Findings</strong>
        {foundDiscoveries.length ? (
          <div className="discoveryList">
            {foundDiscoveries.map((discovery) => (
              <div className={`findingItem ${discoveryTone(discovery.category)}`} key={discovery.id}>
                <Check size={15} />
                <span>
                  <strong>{discovery.title}</strong>
                  <small>{discovery.at}% · {discoveryCategoryLabel(discovery.category)}</small>
                </span>
                <RewardChips reward={discovery.result?.reward || discovery.reward} compact />
              </div>
            ))}
          </div>
        ) : (
          <p>No secured findings yet. Resolve the current discovery to add it here.</p>
        )}
        <small>{planet.profile} / {planet.sizeClass} / {planet.danger} danger</small>
      </div>

      {planet.colony ? (
        <div className="infoCard success">
          <strong>{planet.outpost.kind} Lv. {planet.outpostLevel || 1}</strong>
          <p>
            Produces {planet.outpost.base.toFixed(2)} base {label(planet.outpost.produces)}/sec before upgrades.
          </p>
          <button className="fullAction" disabled={!canAfford(outpostUpgradeCost)} onClick={onUpgradeOutpost}>
            <Gauge size={18} />
            Upgrade Outpost
          </button>
          <Cost cost={outpostUpgradeCost} />
        </div>
      ) : (
        <div className="infoCard">
          <strong>{planet.outpost.kind}</strong>
          <p>At 100% survey, convert one colony vessel into a permanent resource machine.</p>
          <button className="fullAction secondary" disabled={planet.discovery < 100 || ships < 1 || !canAfford(planet.outpost.cost)} onClick={onColonize}>
            <Bot size={18} />
            Establish Outpost
          </button>
          <Cost cost={planet.outpost.cost} />
        </div>
      )}

      <button className="bigLaunch" disabled={!!mission} onClick={onSend}>
        <Satellite size={20} />
        {mission?.planetId === planet.id ? "Expedition Active" : "Send Expedition"}
        <ChevronRight size={20} />
      </button>
    </>
  );
}

function DiscoveryActionCard({ discovery, crew, onResolve }) {
  const outcome = getDiscoveryOutcome(discovery, crew);
  const hazardBlocked = outcome.failed;
  const tone = discoveryTone(discovery.category);
  const hasReward = rewardEntries(outcome.reward).length > 0;

  return (
    <div className={`discoveryAction ${tone} ${hazardBlocked ? "danger" : ""}`}>
      <div className="discoveryHeader">
        <span>{discoveryCategoryLabel(discovery.category)}</span>
        <strong>{discovery.title}</strong>
        <p>{discovery.detail}</p>
      </div>

      <div className="rewardPreview">
        {hasReward ? <RewardChips reward={outcome.reward} /> : <span className="emptyReward">No recoverable loot</span>}
        {outcome.generatorQuality && (
          <span className="rewardChip generatorChip">
            <Zap size={14} />
            {outcome.generatorQuality}/s site
          </span>
        )}
      </div>

      <div className={`crewImpact ${hazardBlocked ? "warning" : ""}`}>
        {hazardBlocked ? <AlertTriangle size={16} /> : <Users size={16} />}
        <span>{outcome.crewImpact}</span>
      </div>

      <button onClick={onResolve}>
        {hazardBlocked ? <AlertTriangle size={18} /> : <Check size={18} />}
        {discoveryActionLabel(discovery, hazardBlocked)}
      </button>
    </div>
  );
}

function SurveyTimeline({ items, progress }) {
  if (!items.length) return null;
  return (
    <div className="surveyTimeline" aria-label="Survey discovery timeline">
      {items.map((item) => {
        const tone = discoveryTone(item.category);
        const labelText = item.isResolved || item.isActive ? item.title : item.isReached ? "Signal found" : "???";
        return (
          <div className={`timelineMarker ${tone} ${item.isResolved ? "resolved" : ""} ${item.isActive ? "active" : ""} ${item.isReached ? "reached" : ""}`} style={{ left: `${item.at}%` }} key={item.id}>
            <i />
            <span>
              <strong>{item.at}%</strong>
              <small>{labelText}</small>
            </span>
          </div>
        );
      })}
      <em style={{ left: `${Math.min(100, Math.max(0, progress))}%` }} />
    </div>
  );
}

function RewardChips({ reward, compact = false }) {
  const entries = rewardEntries(reward);
  if (!entries.length) return null;
  return (
    <div className={compact ? "rewardChips compact" : "rewardChips"}>
      {entries.map(([key, value]) => {
        const Icon = resourceIcon(key);
        return (
          <span className={`rewardChip ${key}`} key={key}>
            <Icon size={compact ? 12 : 15} />
            +{value} {label(key)}
          </span>
        );
      })}
    </div>
  );
}

function RewardToast({ toast }) {
  return (
    <div className={`rewardToast ${discoveryTone(toast.type)}`}>
      <strong>{toast.title}</strong>
      <RewardChips reward={toast.reward} compact />
      <span>{toast.detail}</span>
    </div>
  );
}

function ExpeditionDraftOverlay({ planet, roster, selectedCrew, resources, durationMult, onAdjust, onClose, onLaunch }) {
  const totalCrew = getCrewTotal(selectedCrew);
  const bonus = getCrewBonus(selectedCrew);
  const fuelCost = expeditionFuelCost(planet, selectedCrew);
  const canLaunch = totalCrew > 0 && totalCrew <= SHIP_CREW_CAPACITY && resources.fuel >= fuelCost;

  return (
    <div className="draftBackdrop">
      <section className="draftSheet" style={{ "--planet": planet.color, "--accent": planet.accent }}>
        <header>
          <div>
            <span>Prepare Expedition</span>
            <strong>{planet.name}</strong>
          </div>
          <button onClick={onClose} aria-label="Close expedition setup">
            <X size={18} />
          </button>
        </header>

        <div className="draftStats">
          <span>
            <Fuel size={15} />
            {fuelCost} Fuel
          </span>
          <span>
            <Timer size={15} />
            {Math.ceil(planet.duration * durationMult)}s travel
          </span>
          <span>
            <Users size={15} />
            {totalCrew}/{SHIP_CREW_CAPACITY}
          </span>
        </div>

        <div className="crewPicker">
          {crewTypes.map((type) => {
            const Icon = type.icon;
            const value = selectedCrew[type.id] || 0;
            return (
              <div className="crewRow" key={type.id}>
                <Icon size={19} />
                <div>
                  <strong>{type.label}</strong>
                  <small>{type.bonus} · {roster[type.id] || 0} available</small>
                </div>
                <button onClick={() => onAdjust(type.id, -1)} disabled={value <= 0} aria-label={`Remove ${type.label}`}>
                  <Minus size={16} />
                </button>
                <b>{value}</b>
                <button onClick={() => onAdjust(type.id, 1)} disabled={value >= (roster[type.id] || 0) || totalCrew >= SHIP_CREW_CAPACITY} aria-label={`Add ${type.label}`}>
                  <Plus size={16} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="bonusSummary">
          <span>Survey x{bonus.surveyMult.toFixed(2)}</span>
          <span>Generator x{bonus.generatorMult.toFixed(2)}</span>
          <span>Data x{bonus.dataMult.toFixed(2)}</span>
          <span>Security {bonus.securityScore}</span>
        </div>

        <button className="bigLaunch" disabled={!canLaunch} onClick={onLaunch}>
          <Satellite size={20} />
          Launch Expedition
          <ChevronRight size={20} />
        </button>
      </section>
    </div>
  );
}

function BaseCommand({ resources, income, crew, ships, shipyard, shipCost, upgrades, purchased, log, canAfford, onBuildShip, onBuyUpgrade }) {
  return (
    <>
      <div className="statRow">
        <StatChip icon={Fuel} label="Fuel/sec" value={`+${format(income.fuel)}`} />
        <StatChip icon={Boxes} label="Alloy/sec" value={`+${format(income.alloy)}`} />
        <StatChip icon={Rocket} label="Vessels" value={ships} />
      </div>

      <div className="crewRoster">
        {crewTypes.map((type) => {
          const Icon = type.icon;
          return (
            <span key={type.id}>
              <Icon size={16} />
              <strong>{crew[type.id] || 0}</strong>
              {type.label}
            </span>
          );
        })}
      </div>

      <div className="infoCard">
        <strong>Fleet Construction</strong>
        <p>{shipyard ? "Colony vessels can be converted into outpost cores." : "Install the Shipyard to begin building colony vessels."}</p>
        <button className="fullAction secondary" disabled={!shipyard || !canAfford(shipCost)} onClick={onBuildShip}>
          <Rocket size={18} />
          Build Colony Vessel
        </button>
        <Cost cost={shipCost} />
      </div>

      <div className="upgradeStack">
        {upgrades.map((upgrade) => {
          const Icon = upgrade.icon;
          const bought = purchased[upgrade.id];
          return (
            <button key={upgrade.id} className="upgradeItem" disabled={bought || !canAfford(upgrade.cost)} onClick={() => onBuyUpgrade(upgrade)}>
              <Icon size={18} />
              <span>
                <strong>{upgrade.name}</strong>
                <small>{bought ? "Installed" : upgrade.description}</small>
                {!bought && <Cost cost={upgrade.cost} compact />}
              </span>
            </button>
          );
        })}
      </div>

      <div className="logStack">
        {log.slice(0, 4).map((entry, index) => (
          <p key={`${entry}-${index}`}>{entry}</p>
        ))}
      </div>
    </>
  );
}

function ResourceView({ resources, income, ships, shipyard, onClose }) {
  const rows = [
    { key: "fuel", icon: Fuel, label: "Fuel", note: "Powers probe routes and early expansion." },
    { key: "alloy", icon: Boxes, label: "Alloy", note: "Builds upgrades, vessels and outpost infrastructure." },
    { key: "data", icon: Database, label: "Data", note: "Unlocks sensors, thrusters and deeper survey tools." },
    { key: "artifacts", icon: Sparkles, label: "Artifacts", note: "Rare progression pieces from unusual finds." },
  ];

  return (
    <section className="resourceScreen">
      <header className="inspectTop">
        <button onClick={onClose} aria-label="Back to galaxy">
          <ArrowLeft size={22} />
        </button>
        <span>Resources</span>
        <button aria-label="Resource info">
          <Database size={22} />
        </button>
      </header>
      <div className="resourceList">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div className="resourceDetail" key={row.key}>
              <Icon size={24} />
              <div>
                <strong>{format(resources[row.key])}</strong>
                <span>{row.label}</span>
                <small>{row.note}</small>
              </div>
              <em>{income[row.key] !== undefined ? `+${format(income[row.key])}/s` : "rare"}</em>
            </div>
          );
        })}
      </div>
      <div className="infoCard">
        <strong>Fleet</strong>
        <p>{ships} colony vessels ready. Shipyard {shipyard ? "online" : "locked"}.</p>
      </div>
    </section>
  );
}

function PlanetVisual({ planet, variant = "map" }) {
  const Component = variant === "hero" ? "div" : "span";

  if (planet.sprite) {
    return (
      <Component className={`${variant === "hero" ? "heroPlanet" : "planetBody"} planetVisual planetSpriteVisual ${planetVisualClass(planet)}`} aria-hidden="true">
        <span className="spriteOuterGlow" />
        <img className="planetSpriteImage" src={planet.sprite} alt="" />
        {variant === "hero" && (
          <>
            <span className="spriteIdle idleA" />
            <span className="spriteIdle idleB" />
            <span className="spriteIdle idleC" />
          </>
        )}
      </Component>
    );
  }

  return (
    <Component className={`${variant === "hero" ? "heroPlanet" : "planetBody"} planetVisual ${planetVisualClass(planet)}`} aria-hidden="true">
      <span className="outerGlow" />
      <span className="outerRing ringA" />
      <span className="outerRing ringB" />
      <span className="outerCloud cloudA" />
      <span className="outerCloud cloudB" />
      <span className="planetSurface">
        <span className="planetAura" />
        <span className="planetBand bandA" />
        <span className="planetBand bandB" />
        <span className="planetBand bandC" />
        <span className="planetFeature featureA" />
        <span className="planetFeature featureB" />
        <span className="planetFeature featureC" />
        <span className="planetSpark sparkA" />
        <span className="planetSpark sparkB" />
        <span className="planetShade" />
      </span>
    </Component>
  );
}

function missionPhaseLabel(mission) {
  if (mission.phase === "travel") return "en route";
  if (mission.phase === "survey") return "surveying";
  if (mission.phase === "action") return "action required";
  return "active";
}

function missionPhaseValue(mission, planet) {
  if (mission.phase === "travel") return `${Math.ceil(mission.travelRemaining)}s`;
  if (mission.phase === "survey") return `${Math.floor(planet?.discovery || 0)}%`;
  if (mission.phase === "action") return "Resolve";
  return "";
}

function missionPhaseProgress(mission, planet) {
  if (mission.phase === "travel") return Math.round(100 - (mission.travelRemaining / mission.travelTotal) * 100);
  if (mission.phase === "survey" || mission.phase === "action") return Math.floor(planet?.discovery || 0);
  return 0;
}

function planetVisualClass(planet) {
  if (planet.status === "home") return "visualHome";
  return (
    {
      barren: "visualBarren",
      frozen: "visualFrozen",
      signal: "visualSignal",
      volcanic: "visualVolcanic",
      ruin: "visualRuin",
    }[planet.archetype] || "visualBarren"
  );
}

function ResourceMini({ icon: Icon, value }) {
  return (
    <span>
      <Icon size={15} />
      <strong>{format(value)}</strong>
    </span>
  );
}

function StatChip({ icon: Icon, label, value }) {
  return (
    <div className="statChip">
      <Icon size={17} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Cost({ cost, compact = false }) {
  if (!cost) return null;
  return (
    <div className={compact ? "cost compact" : "cost"}>
      {Object.entries(cost)
        .filter(([, value]) => value > 0)
        .map(([key, value]) => (
          <span key={key}>
            {Math.ceil(value)} {label(key)}
          </span>
        ))}
    </div>
  );
}

function label(key) {
  return { fuel: "Fuel", alloy: "Alloy", data: "Data", artifacts: "Artifacts" }[key] || key;
}

function resourceIcon(key) {
  return { fuel: Fuel, alloy: Boxes, data: Database, artifacts: Sparkles }[key] || Sparkles;
}

function format(value) {
  return Math.floor(value * 10) / 10;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

createRoot(document.getElementById("root")).render(<App />);
