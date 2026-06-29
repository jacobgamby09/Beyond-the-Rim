import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  Bot,
  Boxes,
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
  Sparkles,
  Timer,
  X,
  Zap,
} from "lucide-react";
import "./styles.css";

const TICK_MS = 250;
const MIN_ZOOM = 0.72;
const MAX_ZOOM = 2.45;

const initialPlanets = [
  {
    id: "home",
    name: "Kepler Base",
    type: "home",
    status: "home",
    x: 50,
    y: 52,
    color: "#6dd7ff",
    accent: "#33b7ff",
    size: 78,
    discovery: 100,
    description: "Your first foothold in the outer rim.",
    traits: ["Homeworld", "Refinery Core"],
  },
  {
    id: "dust",
    name: "Dust Moon",
    type: "mining",
    status: "known",
    x: 30,
    y: 31,
    color: "#f0a35c",
    accent: "#ff8f3d",
    size: 46,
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
    status: "known",
    x: 72,
    y: 36,
    color: "#83f1ff",
    accent: "#38d7ff",
    size: 52,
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
    status: "known",
    x: 58,
    y: 75,
    color: "#ba7cff",
    accent: "#ff4fab",
    size: 40,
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
    status: "fog",
    x: 19,
    y: 63,
    color: "#ff6e56",
    accent: "#ff475d",
    size: 50,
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
    status: "fog",
    x: 82,
    y: 66,
    color: "#49e39a",
    accent: "#00d7b5",
    size: 44,
    discovery: 0,
    cost: 34,
    duration: 24,
    traits: ["Warp scar", "Hidden route"],
    loot: { data: [18, 30], alloy: [18, 28], fuel: [0, 18] },
    rare: { name: "Route Fragment", chance: 0.1, artifact: 2 },
    outpost: { kind: "Scanner Array", produces: "data", base: 0.72, cost: { alloy: 220, data: 42 } },
  },
];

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

function App() {
  const [resources, setResources] = useState({ fuel: 32, alloy: 0, data: 0, artifacts: 0 });
  const [income, setIncome] = useState({ fuel: 0.8, alloy: 0, data: 0 });
  const [planets, setPlanets] = useState(initialPlanets);
  const [selectedId, setSelectedId] = useState(null);
  const [inspectId, setInspectId] = useState(null);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mission, setMission] = useState(null);
  const [log, setLog] = useState(["Scout probe online. Three nearby bodies are within range."]);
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
  const visiblePlanets = planets.filter((planet) => planet.status !== "fog");
  const coreDistance = Math.max(98220 - visiblePlanets.length * 85 - planets.filter((planet) => planet.colony).length * 210, 0);
  const missionPlanet = mission ? planets.find((planet) => planet.id === mission.planetId) : null;
  const homePlanet = planets.find((planet) => planet.id === "home");
  const missionProgress = mission ? 1 - mission.remaining / mission.total : 0;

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
        const remaining = Math.max(0, current.remaining - TICK_MS / 1000);
        if (remaining > 0) return { ...current, remaining };
        completeMission(current.planetId);
        return null;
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
    if (planet.status === "fog") return;
    setSelectedId(planet.id);
  }

  function openInspect(planet) {
    if (!planet) return;
    setInspectId(planet.id);
    setSelectedId(null);
  }

  function sendProbe(planet) {
    if (!planet || planet.status === "home" || mission || resources.fuel < planet.cost) return;
    spend({ fuel: planet.cost });
    const duration = Math.max(3, planet.duration * durationMult);
    setMission({ planetId: planet.id, total: duration, remaining: duration });
    setSelectedId(null);
    addLog(`Probe launched toward ${planet.name}.`);
  }

  function completeMission(planetId) {
    const planet = planets.find((item) => item.id === planetId);
    if (!planet) return;

    const gained = {};
    Object.entries(planet.loot).forEach(([key, range]) => {
      gained[key] = roll(range[0], range[1]);
    });

    const rareHit = Math.random() < planet.rare.chance;
    const discoveryGain = Math.round((22 + Math.random() * 12) * discoveryMult);

    setResources((current) => ({
      fuel: current.fuel + (gained.fuel || 0),
      alloy: current.alloy + (gained.alloy || 0),
      data: current.data + (gained.data || 0),
      artifacts: current.artifacts + (rareHit ? planet.rare.artifact : 0),
    }));

    setPlanets((current) => {
      const updated = current.map((item) => {
        if (item.id !== planetId) return item;
        const discovery = Math.min(100, item.discovery + discoveryGain);
        return { ...item, discovery, status: "known" };
      });
      const discoveredCount = updated.filter((item) => item.discovery >= 100).length;
      if (discoveredCount >= 3) {
        return updated.map((item) => (item.id === "basalt" || item.id === "iris" ? { ...item, status: "known" } : item));
      }
      if (discoveredCount >= 2) {
        return updated.map((item) => (item.id === "basalt" ? { ...item, status: "known" } : item));
      }
      return updated;
    });

    const lootText = Object.entries(gained)
      .filter(([, value]) => value > 0)
      .map(([key, value]) => `+${value} ${label(key)}`)
      .join(", ");
    addLog(`${planet.name}: ${lootText}. Discovery +${discoveryGain}%.${rareHit ? ` Rare find: ${planet.rare.name}.` : ""}`);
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
            {mission && missionPlanet && homePlanet && <ExpeditionRoute from={homePlanet} to={missionPlanet} progress={missionProgress} mapSize={mapSize} />}
            {planets.map((planet) => (
              <button
                key={planet.id}
                className={`planet ${selectedId === planet.id ? "selected" : ""} ${mission?.planetId === planet.id ? "missionTarget" : ""} ${planet.status === "fog" ? "hidden" : ""} ${planet.status === "home" ? "home" : ""}`}
                style={{ left: `${planet.x}%`, top: `${planet.y}%`, "--planet": planet.color, "--accent": planet.accent, "--size": `${planet.size}px` }}
                onClick={(event) => {
                  event.stopPropagation();
                  selectPlanet(planet);
                }}
                onPointerDown={(event) => event.stopPropagation()}
                aria-label={planet.name}
              >
                <span className="planetGlow" />
                <span className="planetBody">
                  <span />
                </span>
                {planet.colony && <span className="colonyRing" />}
                <small>{planet.status === "fog" ? "Unknown" : planet.name}</small>
              </button>
            ))}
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
          <button className="missionPill" onClick={() => missionPlanet && openInspect(missionPlanet)}>
            <Satellite size={17} />
            <span>{missionPlanet?.name}</span>
            <strong>{Math.ceil(mission.remaining)}s</strong>
            <i style={{ width: `${100 - (mission.remaining / mission.total) * 100}%` }} />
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
              <span className="miniPlanet" />
              <div>
                <p>{selected.name}</p>
                <small>{selected.status === "home" ? "Home Base" : `${Math.floor(selected.discovery)}% discovered`}</small>
              </div>
            </div>
            <div className="quickActions">
              {selected.status !== "home" && (
                <button className="primaryAction" disabled={!!mission || resources.fuel < selected.cost} onClick={() => sendProbe(selected)}>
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
      </section>

      {inspected && (
        <InspectView
          planet={inspected}
          resources={resources}
          income={income}
          mission={mission}
          ships={ships}
          shipyard={shipyard}
          shipCost={shipCost}
          upgrades={upgrades}
          purchased={purchased}
          log={log}
          durationMult={durationMult}
          canAfford={canAfford}
          onClose={() => setInspectId(null)}
          onSend={() => sendProbe(inspected)}
          onColonize={() => colonize(inspected)}
          onUpgradeOutpost={() => upgradeOutpost(inspected)}
          onBuildShip={buildShip}
          onBuyUpgrade={buyUpgrade}
          outpostUpgradeCost={outpostUpgradeCost(inspected)}
        />
      )}

      {resourcesOpen && <ResourceView resources={resources} income={income} ships={ships} shipyard={shipyard} onClose={() => setResourcesOpen(false)} />}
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
  onColonize,
  onUpgradeOutpost,
  onBuildShip,
  onBuyUpgrade,
  outpostUpgradeCost,
}) {
  const isHome = planet.status === "home";
  const isMissionTarget = mission?.planetId === planet.id;

  return (
    <section className="inspectScreen" style={{ "--planet": planet.color, "--accent": planet.accent }}>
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
        <div className={`heroPlanet ${planet.type}`}>
          <span />
          <i />
        </div>
      </section>

      <section className="inspectPanel">
        {isHome ? (
          <BaseCommand
            resources={resources}
            income={income}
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
            isMissionTarget={isMissionTarget}
            ships={ships}
            durationMult={durationMult}
            canAfford={canAfford}
            outpostUpgradeCost={outpostUpgradeCost}
            onSend={onSend}
            onColonize={onColonize}
            onUpgradeOutpost={onUpgradeOutpost}
          />
        )}
      </section>
    </section>
  );
}

function PlanetDetails({ planet, mission, isMissionTarget, ships, durationMult, canAfford, outpostUpgradeCost, onSend, onColonize, onUpgradeOutpost }) {
  return (
    <>
      <div className="statRow">
        <StatChip icon={Radar} label="Discovery" value={`${Math.floor(planet.discovery)}%`} />
        <StatChip icon={Fuel} label="Fuel" value={planet.cost} />
        <StatChip icon={Timer} label="Time" value={`${Math.ceil(planet.duration * durationMult)}s`} />
      </div>

      <div className="progressBlock">
        <div className="progressLabel">
          <span>Survey progress</span>
          <strong>{Math.floor(planet.discovery)}%</strong>
        </div>
        <div className="bar">
          <span style={{ width: `${planet.discovery}%` }} />
        </div>
      </div>

      <div className="infoCard">
        <strong>Expected Finds</strong>
        <p>{Object.keys(planet.loot).map(label).join(" / ")}</p>
        <small>Rare signal: {planet.rare.name}</small>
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
          <p>At 100% discovery, convert one colony vessel into a permanent resource machine.</p>
          <button className="fullAction secondary" disabled={planet.discovery < 100 || ships < 1 || !canAfford(planet.outpost.cost)} onClick={onColonize}>
            <Bot size={18} />
            Establish Outpost
          </button>
          <Cost cost={planet.outpost.cost} />
        </div>
      )}

      <button className="bigLaunch" disabled={!!mission || !canAfford({ fuel: planet.cost })} onClick={onSend}>
        <Satellite size={20} />
        {isMissionTarget ? "Expedition In Progress" : "Send Expedition"}
        <ChevronRight size={20} />
      </button>
    </>
  );
}

function BaseCommand({ resources, income, ships, shipyard, shipCost, upgrades, purchased, log, canAfford, onBuildShip, onBuyUpgrade }) {
  return (
    <>
      <div className="statRow">
        <StatChip icon={Fuel} label="Fuel/sec" value={`+${format(income.fuel)}`} />
        <StatChip icon={Boxes} label="Alloy/sec" value={`+${format(income.alloy)}`} />
        <StatChip icon={Rocket} label="Vessels" value={ships} />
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
