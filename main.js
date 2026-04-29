(() => {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const hotbarEl = document.getElementById("hotbar");
  const inventoryEl = document.getElementById("inventory");
  const statusEl = document.getElementById("status");
  const healthEl = document.getElementById("health");
  const armorEl = document.getElementById("armor");
  const hungerEl = document.getElementById("hunger");
  const timeEl = document.getElementById("time");
  const helpButton = document.getElementById("helpButton");
  const mainMenu = document.getElementById("mainMenu");
  const playButton = document.getElementById("playButton");
  const skinButton = document.getElementById("skinButton");
  const settingsButton = document.getElementById("settingsButton");
  const statsButton = document.getElementById("statsButton");
  const multiplayerButton = document.getElementById("multiplayerButton");
  const pauseMenu = document.getElementById("pauseMenu");
  const resumeButton = document.getElementById("resumeButton");
  const pauseSettingsButton = document.getElementById("pauseSettingsButton");
  const pauseSkinButton = document.getElementById("pauseSkinButton");
  const pauseStatsButton = document.getElementById("pauseStatsButton");
  const quitButton = document.getElementById("quitButton");
  const settingsPanel = document.getElementById("settingsPanel");
  const skinPanel = document.getElementById("skinPanel");
  const statsPanel = document.getElementById("statsPanel");
  const statsContent = document.getElementById("statsContent");
  const achievementsPanel = document.getElementById("achievementsPanel");
  const achievementsContent = document.getElementById("achievementsContent");
  const multiplayerPanel = document.getElementById("multiplayerPanel");
  const inviteCodeInput = document.getElementById("inviteCodeInput");
  const friendlyFireToggle = document.getElementById("friendlyFireToggle");
  const respawnToggle = document.getElementById("respawnToggle");
  const guestBuildToggle = document.getElementById("guestBuildToggle");
  const shareInventoryToggle = document.getElementById("shareInventoryToggle");
  const worldNameInput = document.getElementById("worldNameInput");
  const commandsToggle = document.getElementById("commandsToggle");
  const sensitivityInput = document.getElementById("sensitivityInput");
  const audioInput = document.getElementById("audioInput");
  const renderInput = document.getElementById("renderInput");
  const opacityInput = document.getElementById("opacityInput");
  const shadingToggle = document.getElementById("shadingToggle");
  const particlesToggle = document.getElementById("particlesToggle");
  const toolbeltEl = document.getElementById("toolbelt");
  const seedbeltEl = document.getElementById("seedbelt");
  const offhandEl = document.getElementById("offhand");
  const commandBar = document.getElementById("commandBar");
  const commandInput = document.getElementById("commandInput");
  const creativePanel = document.getElementById("creativePanel");
  const creativeItemsEl = document.getElementById("creativeItems");
  const creativeSearch = document.getElementById("creativeSearch");
  const creativeClose = document.getElementById("creativeClose");
  const toast = document.getElementById("toast");

  const WORLD_SIZE = 72;
  const TILE_W = 54;
  const TILE_H = 28;
  const LEVEL_H = 16;
  let VIEW_RADIUS = 19;
  const SAVE_KEY = "mine-mine-world-v1";
  const DEFAULT_WORLD_NAME = "ShoutOutMaybeZero";
  const DAY_LENGTH = 16 * 60 * 1000;
  const NIGHT_LENGTH = 18 * 60 * 1000;
  const CYCLE_LENGTH = DAY_LENGTH + NIGHT_LENGTH;
  const ACHIEVEMENTS = window.MINE_MINE_DATA?.achievements || [];
  const MULTIPLAYER_DEFAULTS = window.MINE_MINE_DATA?.multiplayerDefaults || {};

  const BLOCKS = {
    grass: { name: "Grass", top: "#6fb44e", left: "#4f843b", right: "#5f9a45", solid: true },
    pinegrass: { name: "Pinegrass", top: "#4d8b62", left: "#315d45", right: "#3d7354", solid: true },
    frostgrass: { name: "Frostgrass", top: "#b9d9df", left: "#6f9ea8", right: "#8ebcc4", solid: true },
    redgrass: { name: "Redgrass", top: "#9e5b4a", left: "#693b35", right: "#7f493e", solid: true },
    dirt: { name: "Dirt", top: "#8b623d", left: "#67482e", right: "#755234", solid: true },
    stone: { name: "Stone", top: "#8f9491", left: "#626a67", right: "#747c78", solid: true },
    coal_ore: { name: "Coal Ore", top: "#555955", left: "#353a37", right: "#444844", solid: true },
    iron_ore: { name: "Iron Ore", top: "#a78b73", left: "#6d5544", right: "#856751", solid: true },
    aether_ore: { name: "Aether Ore", top: "#63cfff", left: "#2f7898", right: "#43a7c9", solid: true, glow: "#9eeeff" },
    cave_mouth: { name: "Cave Mouth", top: "#15171a", left: "#0b0d0f", right: "#101215", solid: true },
    sand: { name: "Sand", top: "#d8c579", left: "#a99755", right: "#c0ad66", solid: true },
    water: { name: "Water", top: "rgba(72, 145, 198, 0.72)", left: "rgba(34, 96, 153, 0.7)", right: "rgba(43, 116, 179, 0.7)", solid: false },
    wood: { name: "Wood", top: "#9a693f", left: "#6a4428", right: "#7e532f", solid: true },
    leaf: { name: "Leaf", top: "#4f9d55", left: "#347039", right: "#438646", solid: true },
    brick: { name: "Brick", top: "#ad5947", left: "#74392f", right: "#8c473b", solid: true },
    rift: { name: "Rift Gate", top: "#4a195f", left: "#24122d", right: "#351847", solid: true, glow: "#d984ff" },
    ember: { name: "Emberstone", top: "#c45545", left: "#6f2e2c", right: "#923b34", solid: true, glow: "#ff8c58" },
    dusk: { name: "Duskgrass", top: "#6570a4", left: "#383f6b", right: "#4c5687", solid: true },
    obsidian: { name: "Obsidian", top: "#242036", left: "#15131f", right: "#1d1a2b", solid: true },
    crystal: { name: "Crystal", top: "#9ff4ff", left: "#377f98", right: "#55adc5", solid: true, glow: "#b9fbff" },
    void: { name: "Void", top: "rgba(16, 13, 30, 0.82)", left: "rgba(7, 6, 16, 0.78)", right: "rgba(11, 9, 23, 0.78)", solid: false },
    farmland: { name: "Farmland", top: "#6d4f32", left: "#4b3523", right: "#5a4029", solid: true },
    carrot_crop: { name: "Carrot Crop", top: "#4f9d55", left: "#326b38", right: "#438646", solid: true, crop: true },
    watermelon_crop: { name: "Watermelon Crop", top: "#3f9b4f", left: "#266835", right: "#317b3f", solid: true, crop: true },
    aether_block: { name: "Aether Block", top: "#5ecfff", left: "#287d9f", right: "#3baed4", solid: true, glow: "#b7f5ff" },
    blue_portal: { name: "Blue Portal", top: "rgba(79, 190, 255, 0.84)", left: "rgba(21, 83, 145, 0.72)", right: "rgba(31, 116, 189, 0.72)", solid: false, glow: "#7ddcff" },
    cloudstone: { name: "Cloudstone", top: "#d8f1ff", left: "#89bfd0", right: "#addbea", solid: true },
    skyshale: { name: "Skyshale", top: "#7c88b8", left: "#465175", right: "#5c6893", solid: true },
    bed: { name: "Bed", top: "#dfefe9", left: "#786c64", right: "#a33e52", solid: true },
    torch: { name: "Torch", top: "#ffd36c", left: "#8b5b2f", right: "#b87838", solid: true, glow: "#ffc75a" }
  };

  const HOTBAR = ["grass", "dirt", "stone", "sand", "water", "wood", "aether_block", "bed"];
  const TOOLS = [
    { id: "hand", name: "Hand", damage: 8, reach: 4.5 },
    { id: "blade", name: "Blade", damage: 18, reach: 4.8 },
    { id: "hammer", name: "Hammer", damage: 26, reach: 4.2 },
    { id: "spear", name: "Spear", damage: 20, reach: 6.4 },
    { id: "hoe", name: "Hoe", damage: 6, reach: 4.6 },
    { id: "pickaxe", name: "Pickaxe", damage: 12, reach: 4.6 },
    { id: "knife", name: "Knife", damage: 34, reach: 3.8 }
  ];
  const SEEDS = [
    { id: "carrot_seed", name: "Carrot", crop: "carrot_crop", produce: "carrot" },
    { id: "watermelon_seed", name: "Watermelon", crop: "watermelon_crop", produce: "watermelon" }
  ];
  const ITEM_NAMES = {
    carrot_seed: "Carrot Seeds",
    watermelon_seed: "Watermelon Seeds",
    carrot: "Carrot",
    watermelon: "Watermelon",
    coal: "Coal",
    iron_ore_item: "Iron Ore",
    iron_ingot: "Iron Ingot",
    aether_shard: "Aether Shard",
    stick: "Stick",
    knife: "Knife",
    torch: "Torch",
    leather_armor: "Leather Armor",
    iron_armor: "Iron Armor"
  };
  const ITEM_CATALOG = buildItemCatalog();
  const dimensions = {
    overworld: new Map(),
    end: new Map()
  };
  const keys = new Set();
  const mouse = { x: 0, y: 0, tile: null };
  const mobs = [];

  const player = {
    x: WORLD_SIZE / 2,
    y: WORLD_SIZE / 2,
    z: 0,
    health: 100,
    armor: 0,
    hunger: 100,
    selected: 1,
    selectedTool: 0,
    selectedSeed: 0,
    offhand: "torch",
    dimension: "overworld",
    gamemode: "survival",
    jump: 0,
    jumpVelocity: 0,
    runPhase: 0,
    attackCooldown: 0,
    hurtCooldown: 0,
    inventory: { grass: 12, dirt: 18, stone: 10, sand: 8, water: 4, wood: 8, leaf: 6, brick: 6, aether_block: 0, bed: 1, carrot_seed: 6, watermelon_seed: 4, carrot: 0, watermelon: 0, coal: 0, iron_ore_item: 0, iron_ingot: 0, aether_shard: 0, stick: 4, knife: 0, torch: 3, leather_armor: 0, iron_armor: 0 }
  };

  let camera = { x: player.x, y: player.y };
  let dayTicks = 0;
  let lastTime = performance.now();
  let messageTimer = 0;
  let message = "Ready";
  let riftPulse = 0;
  let gameStarted = false;
  let paused = false;
  let worldMeta = { name: DEFAULT_WORLD_NAME, commands: false, achievementsEnabled: true };
  const multiplayer = {
    inviteCode: "",
    friendlyFire: Boolean(MULTIPLAYER_DEFAULTS.friendlyFire),
    respawnOnDeath: MULTIPLAYER_DEFAULTS.respawnOnDeath !== false,
    allowGuestsBuild: MULTIPLAYER_DEFAULTS.allowGuestsBuild !== false,
    shareInventory: Boolean(MULTIPLAYER_DEFAULTS.shareInventory)
  };
  const crops = new Map();
  const stats = {
    mined: {},
    collected: {},
    placed: {},
    killed: {},
    deaths: 0,
    slept: 0,
    portals: 0,
    crafted: {},
    achievements: {}
  };
  const settings = {
    sensitivity: 1,
    audio: 0.45,
    renderDistance: 19,
    hudOpacity: 0.74,
    shading: true,
    particles: true,
    skin: "scout"
  };
  let audioCtx = null;

  const MOB_TYPES = {
    grazer: { name: "Grazer", color: "#f0d7a1", accent: "#806844", health: 18, speed: 0.0016, hostile: false },
    skitter: { name: "Skitter", color: "#7e3545", accent: "#ffc15a", health: 24, speed: 0.0032, hostile: true },
    warden: { name: "Rift Warden", color: "#34304f", accent: "#b9fbff", health: 52, speed: 0.0025, hostile: true },
    cave_stalker: { name: "Cave Stalker", color: "#252a2d", accent: "#78d8ff", health: 34, speed: 0.0035, hostile: true },
    night_wisp: { name: "Night Wisp", color: "#263f6c", accent: "#d8f3ff", health: 20, speed: 0.004, hostile: true },
    aether_imp: { name: "Aether Imp", color: "#286d92", accent: "#aff4ff", health: 42, speed: 0.003, hostile: true }
  };

  function buildItemCatalog() {
    const families = ["Block", "Panel", "Ore", "Tool", "Blade", "Core", "Shard", "Lamp", "Door", "Trim"];
    const materials = ["Ash", "Copper", "Moss", "Slate", "Ivory", "Umber", "Pearl", "Jade", "Rift", "Sun"];
    const variants = ["Raw", "Cut", "Polished", "Cracked", "Smooth", "Etched", "Glowing", "Heavy", "Light", "Ancient"];
    const items = [];
    for (let i = 0; i < 2000; i += 1) {
      const family = families[i % families.length];
      const material = materials[Math.floor(i / families.length) % materials.length];
      const variant = variants[Math.floor(i / (families.length * materials.length)) % variants.length];
      items.push({
        id: `catalog_${i}`,
        name: `${variant} ${material} ${family}`,
        color: `hsl(${(i * 37) % 360} 54% ${38 + (i % 18)}%)`,
        placeAs: HOTBAR[i % HOTBAR.length]
      });
    }
    return items;
  }

  function applySettings() {
    VIEW_RADIUS = Number(settings.renderDistance) || 19;
    document.documentElement.style.setProperty("--hud-alpha", String(settings.hudOpacity));
    sensitivityInput.value = settings.sensitivity;
    audioInput.value = settings.audio;
    renderInput.value = settings.renderDistance;
    opacityInput.value = settings.hudOpacity;
    shadingToggle.checked = settings.shading;
    particlesToggle.checked = settings.particles;
    document.querySelectorAll(".skin-choice").forEach((button) => {
      button.classList.toggle("selected", button.dataset.skin === settings.skin);
    });
  }

  function key(x, y) {
    return `${x},${y}`;
  }

  function seededNoise(x, y) {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return n - Math.floor(n);
  }

  function smoothNoise(x, y) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const a = seededNoise(xi, yi);
    const b = seededNoise(xi + 1, yi);
    const c = seededNoise(xi, yi + 1);
    const d = seededNoise(xi + 1, yi + 1);
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    return lerp(lerp(a, b, u), lerp(c, d, u), v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function hexToRgb(color) {
    if (!color || color.startsWith("rgba")) return null;
    const raw = color.replace("#", "");
    return [
      parseInt(raw.slice(0, 2), 16),
      parseInt(raw.slice(2, 4), 16),
      parseInt(raw.slice(4, 6), 16)
    ];
  }

  function shade(color, amount) {
    const rgb = hexToRgb(color);
    if (!rgb) return color;
    const next = rgb.map((value) => clamp(Math.round(value + (amount >= 0 ? (255 - value) * amount : value * amount)), 0, 255));
    return `rgb(${next.join(",")})`;
  }

  function lightAt(x, y) {
    const cycle = dayTicks % CYCLE_LENGTH;
    const daylight = player.dimension === "overworld"
      ? (cycle < DAY_LENGTH ? 0.72 + Math.sin((cycle / DAY_LENGTH) * Math.PI) * 0.28 : 0.18)
      : player.dimension === "aether" ? 0.78 : 0.35;
    let torch = 0;
    if (player.offhand === "torch" && (player.inventory.torch || 0) > 0) {
      torch = Math.max(0, 1 - Math.hypot(player.x - x, player.y - y) / 10) * 0.92;
    }
    return clamp(Math.max(daylight, torch), 0.08, 1.25);
  }

  function generateWorld() {
    dimensions.overworld.clear();
    dimensions.end.clear();
    dimensions.aether = new Map();
    mobs.length = 0;
    crops.clear();
    generateOverworld();
    generateEnd();
    generateAether();
    spawnMobs();
  }

  function activeWorld() {
    return dimensions[player.dimension] || dimensions.overworld;
  }

  function generateOverworld() {
    const world = dimensions.overworld;
    const center = WORLD_SIZE / 2;
    for (let y = 0; y < WORLD_SIZE; y += 1) {
      for (let x = 0; x < WORLD_SIZE; x += 1) {
        const dx = (x - center) / center;
        const dy = (y - center) / center;
        const island = Math.max(0, 1 - Math.hypot(dx, dy));
        const hills = smoothNoise(x / 8, y / 8) * 2.8 + smoothNoise(x / 17, y / 17) * 3.2;
        let height = Math.floor(island * 7 + hills - 1.5);
        height = Math.max(0, Math.min(8, height));
        const blocks = [];

        const biomeNoise = smoothNoise(x / 18 + 40, y / 18 - 12);
        const biomeTop = biomeNoise < 0.23 ? "frostgrass" : biomeNoise > 0.72 ? "redgrass" : biomeNoise > 0.55 ? "pinegrass" : "grass";
        if (height <= 2) {
          blocks.push("water");
        } else {
          for (let z = 0; z < height; z += 1) {
            let block = z === height - 1 ? (height < 4 ? "sand" : biomeTop) : (z < height - 3 ? "stone" : "dirt");
            if (z > 1 && z < height - 1) {
              const oreRoll = seededNoise(x * 3 + z, y * 5 - z);
              if (oreRoll > 0.982) block = "aether_ore";
              else if (oreRoll > 0.95) block = "iron_ore";
              else if (oreRoll > 0.91) block = "coal_ore";
            }
            blocks.push(block);
          }
        }

        world.set(key(x, y), blocks);

        if (height > 4 && seededNoise(x + 200, y - 80) > 0.985) {
          blocks.push("cave_mouth");
        }
        if (height > 4 && seededNoise(x, y) > 0.962) {
          plantTree(x, y, height);
        }
      }
    }

    buildRiftGate(world, center, center + 7);
  }

  function generateAether() {
    const world = dimensions.aether;
    const center = WORLD_SIZE / 2;
    for (let y = 0; y < WORLD_SIZE; y += 1) {
      for (let x = 0; x < WORLD_SIZE; x += 1) {
        const dx = (x - center) / center;
        const dy = (y - center) / center;
        const island = Math.max(0, 1 - Math.hypot(dx * 0.95, dy * 1.1));
        const currents = smoothNoise(x / 7 + 300, y / 7 + 300) * 3 + smoothNoise(x / 19, y / 19) * 3;
        const height = Math.max(0, Math.min(10, Math.floor(island * 8 + currents - 2)));
        const blocks = [];
        if (height < 2) {
          blocks.push("blue_portal");
        } else {
          for (let z = 0; z < height; z += 1) {
            blocks.push(z === height - 1 ? "cloudstone" : "skyshale");
          }
        }
        world.set(key(x, y), blocks);
      }
    }
    buildBluePortal(world, center, center);
  }

  function buildBluePortal(world, cx, cy) {
    const stack = world.get(key(cx, cy));
    if (!stack) return;
    while (stack.length < 5) stack.push("cloudstone");
    stack.push("blue_portal");
  }

  function generateEnd() {
    const world = dimensions.end;
    const center = WORLD_SIZE / 2;
    for (let y = 0; y < WORLD_SIZE; y += 1) {
      for (let x = 0; x < WORLD_SIZE; x += 1) {
        const dx = (x - center) / center;
        const dy = (y - center) / center;
        const island = Math.max(0, 1 - Math.hypot(dx * 1.1, dy * 0.9));
        const ripples = smoothNoise(x / 5 + 120, y / 5 - 40) * 3 + smoothNoise(x / 15, y / 15 + 88) * 2;
        let height = Math.floor(island * 8 + ripples - 2.2);
        height = Math.max(0, Math.min(9, height));
        const blocks = [];

        if (height <= 1) {
          blocks.push("void");
        } else {
          for (let z = 0; z < height; z += 1) {
            if (z === height - 1) blocks.push(seededNoise(x + 7, y - 3) > 0.82 ? "ember" : "dusk");
            else blocks.push(z < height - 3 ? "obsidian" : "stone");
          }
        }

        world.set(key(x, y), blocks);

        if (height > 4 && seededNoise(x + 90, y + 11) > 0.975) {
          blocks.push("crystal", "crystal");
        }
      }
    }

    buildRiftGate(world, center, center);
  }

  function buildRiftGate(world, cx, cy) {
    for (let oy = -1; oy <= 1; oy += 1) {
      for (let ox = -1; ox <= 1; ox += 1) {
        const stack = world.get(key(cx + ox, cy + oy));
        if (!stack) continue;
        while (stack.length < 4) stack.push("stone");
        stack.push(Math.abs(ox) + Math.abs(oy) === 0 ? "rift" : "obsidian");
      }
    }
  }

  function plantTree(x, y, height) {
    const trunk = dimensions.overworld.get(key(x, y));
    if (!trunk || trunk[trunk.length - 1] !== "grass") return;
    trunk.push("wood", "wood", "wood");
    for (let oy = -1; oy <= 1; oy += 1) {
      for (let ox = -1; ox <= 1; ox += 1) {
        const stack = dimensions.overworld.get(key(x + ox, y + oy));
        if (stack && stack.length >= height && Math.abs(ox) + Math.abs(oy) < 3) {
          stack.push("leaf");
        }
      }
    }
  }

  function loadWorld() {
    try {
      const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
      if (!saved) return false;
      dimensions.overworld.clear();
      dimensions.end.clear();
      dimensions.aether = new Map();
      if (saved.dimensions) {
        for (const [name, entries] of Object.entries(saved.dimensions)) {
          dimensions[name] = new Map(entries);
        }
      } else {
        for (const [k, stack] of saved.world) dimensions.overworld.set(k, stack);
        buildRiftGate(dimensions.overworld, WORLD_SIZE / 2, WORLD_SIZE / 2 + 7);
        generateEnd();
      }
      if (!dimensions.aether || !dimensions.aether.size) generateAether();
      Object.assign(player, saved.player);
      player.dimension = player.dimension || "overworld";
      player.gamemode = player.gamemode || "survival";
      player.selectedTool = player.selectedTool || 0;
      player.selectedSeed = player.selectedSeed || 0;
      player.jump = 0;
      player.jumpVelocity = 0;
      player.runPhase = 0;
      player.attackCooldown = 0;
      player.hurtCooldown = 0;
      if (player.armor == null) player.armor = 0;
      if (player.hunger == null) player.hunger = 100;
      if (!player.offhand) player.offhand = "torch";
      player.inventory.ember = player.inventory.ember || 0;
      player.inventory.crystal = player.inventory.crystal || 0;
      if (player.inventory.carrot_seed == null) player.inventory.carrot_seed = 6;
      if (player.inventory.watermelon_seed == null) player.inventory.watermelon_seed = 4;
      if (player.inventory.carrot == null) player.inventory.carrot = 0;
      if (player.inventory.watermelon == null) player.inventory.watermelon = 0;
      for (const [id, amount] of Object.entries({ aether_block: 0, bed: 1, coal: 0, iron_ore_item: 0, iron_ingot: 0, aether_shard: 0, stick: 4, knife: 0, torch: 3, leather_armor: 0, iron_armor: 0 })) {
        if (player.inventory[id] == null) player.inventory[id] = amount;
      }
      Object.assign(stats, saved.stats || {});
      if (!stats.achievements) stats.achievements = {};
      crops.clear();
      for (const [cropKey, crop] of saved.crops || []) crops.set(cropKey, crop);
      worldMeta = saved.worldMeta || { name: DEFAULT_WORLD_NAME, commands: false, achievementsEnabled: true };
      if (worldMeta.achievementsEnabled == null) worldMeta.achievementsEnabled = !worldMeta.commands;
      Object.assign(multiplayer, saved.multiplayer || {});
      Object.assign(settings, saved.settings || {});
      applySettings();
      mobs.length = 0;
      if (saved.mobs) mobs.push(...saved.mobs);
      else spawnMobs();
      dayTicks = saved.dayTicks || 0;
      return true;
    } catch {
      return false;
    }
  }

  function saveWorld() {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      dimensions: Object.fromEntries(Object.entries(dimensions).map(([name, map]) => [name, [...map.entries()]])),
      player,
      worldMeta,
      multiplayer,
      settings,
      mobs,
      crops: [...crops.entries()],
      stats,
      dayTicks
    }));
    say("World saved");
  }

  function resize() {
    const scale = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    canvas.width = Math.floor(window.innerWidth * scale);
    canvas.height = Math.floor(window.innerHeight * scale);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }

  function stackAt(x, y) {
    return activeWorld().get(key(x, y));
  }

  function topBlock(x, y) {
    const stack = stackAt(x, y);
    return stack && stack.length ? stack[stack.length - 1] : null;
  }

  function cropKey(dimension, x, y) {
    return `${dimension}:${x},${y}`;
  }

  function itemName(id) {
    return BLOCKS[id]?.name || ITEM_NAMES[id] || id;
  }

  function addStat(category, id, amount = 1) {
    if (!stats[category]) stats[category] = {};
    stats[category][id] = (stats[category][id] || 0) + amount;
  }

  function totalValues(values) {
    return Object.values(values || {}).reduce((sum, value) => sum + value, 0);
  }

  function achievementComplete(definition) {
    const [kind, id, amount] = definition.check.split(":");
    if (kind === "worldStarted") return gameStarted;
    if (kind === "mined") return (stats.mined[id] || 0) >= Number(amount);
    if (kind === "collected") return (stats.collected[id] || 0) >= Number(amount);
    if (kind === "crafted") return (stats.crafted[id] || 0) >= Number(amount);
    if (kind === "portals") return stats.portals >= Number(id);
    if (kind === "slept") return stats.slept >= Number(id);
    if (kind === "food") return ((stats.collected.carrot || 0) + (stats.collected.watermelon || 0)) >= Number(id);
    if (kind === "placedTotal") return totalValues(stats.placed) >= Number(id);
    if (kind === "nightKills") return ((stats.killed.night_wisp || 0) + (stats.killed.cave_stalker || 0)) >= Number(id);
    if (kind === "noDeathPortal") return stats.deaths === 0 && stats.portals > 0;
    return false;
  }

  function updateAchievements() {
    if (!worldMeta.achievementsEnabled) return;
    for (const achievement of ACHIEVEMENTS) {
      if (!stats.achievements[achievement.id] && achievementComplete(achievement)) {
        stats.achievements[achievement.id] = Date.now();
        showToast(`Achievement: ${achievement.name}`);
      }
    }
  }

  function showToast(text) {
    toast.textContent = text;
    toast.classList.remove("hidden");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.add("hidden"), 2800);
  }

  function addItem(id, amount = 1) {
    player.inventory[id] = (player.inventory[id] || 0) + amount;
    addStat("collected", id, amount);
  }

  function isNight() {
    return dayTicks % CYCLE_LENGTH >= DAY_LENGTH;
  }

  function sleepIfPossible() {
    if (!nearBlock("bed", 2.4)) return false;
    if (!isNight()) {
      say("You can only sleep at night");
      return true;
    }
    const days = Math.floor(dayTicks / CYCLE_LENGTH);
    dayTicks = (days + 1) * CYCLE_LENGTH + 1000;
    stats.slept += 1;
    say("Slept through the night");
    return true;
  }

  function nearBlock(blockId, radius) {
    const px = Math.floor(player.x);
    const py = Math.floor(player.y);
    for (let y = py - 3; y <= py + 3; y += 1) {
      for (let x = px - 3; x <= px + 3; x += 1) {
        if (topBlock(x, y) === blockId && Math.hypot(x + 0.5 - player.x, y + 0.5 - player.y) <= radius) return true;
      }
    }
    return false;
  }

  function heightAt(x, y) {
    const stack = stackAt(x, y);
    return stack ? stack.length : 0;
  }

  function worldToScreen(x, y, z = 0) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2 + 88;
    return {
      x: (x - camera.x - (y - camera.y)) * TILE_W / 2 + cx,
      y: (x - camera.x + y - camera.y) * TILE_H / 2 + cy - z * LEVEL_H
    };
  }

  function screenToWorld(px, py) {
    let best = null;
    let bestDistance = Infinity;
    const minX = Math.max(0, Math.floor(camera.x - VIEW_RADIUS));
    const maxX = Math.min(WORLD_SIZE - 1, Math.ceil(camera.x + VIEW_RADIUS));
    const minY = Math.max(0, Math.floor(camera.y - VIEW_RADIUS));
    const maxY = Math.min(WORLD_SIZE - 1, Math.ceil(camera.y + VIEW_RADIUS));

    for (let y = minY; y <= maxY; y += 1) {
      for (let x = minX; x <= maxX; x += 1) {
        const h = Math.max(1, heightAt(x, y));
        const p = worldToScreen(x + 0.5, y + 0.5, h);
        const d = Math.abs(px - p.x) / (TILE_W / 2) + Math.abs(py - p.y) / (TILE_H / 2);
        if (d < 1 && d < bestDistance) {
          bestDistance = d;
          best = { x, y };
        }
      }
    }
    return best;
  }

  function drawDiamond(x, y, z, blockId, highlight = false) {
    const block = BLOCKS[blockId] || BLOCKS.dirt;
    const top = worldToScreen(x, y, z + 1);
    const left = worldToScreen(x, y + 1, z);
    const right = worldToScreen(x + 1, y, z);
    const front = worldToScreen(x + 1, y + 1, z);
    const topRight = worldToScreen(x + 1, y, z + 1);
    const topLeft = worldToScreen(x, y + 1, z + 1);
    const topFront = worldToScreen(x + 1, y + 1, z + 1);

    const light = lightAt(x + 0.5, y + 0.5);
    polygon([top, topRight, topFront, topLeft], shade(block.top, light - 0.78));
    polygon([topLeft, topFront, front, left], shade(block.left, light - 0.98));
    polygon([topRight, topFront, front, right], shade(block.right, light - 0.9));
    if (settings.shading) {
      const rim = Math.max(0, 1 - light) * 0.32;
      ctx.strokeStyle = `rgba(0, 0, 0, ${0.16 + rim})`;
      ctx.lineWidth = 1;
      trace([top, topRight, topFront, topLeft]);
      ctx.stroke();
      const topGradient = ctx.createLinearGradient(topLeft.x, topLeft.y, topRight.x, topRight.y);
      topGradient.addColorStop(0, `rgba(255,255,255,${0.08 * light})`);
      topGradient.addColorStop(0.45, "rgba(255,255,255,0)");
      topGradient.addColorStop(1, `rgba(0,0,0,${0.18 * (1.25 - light)})`);
      polygon([top, topRight, topFront, topLeft], topGradient);
      const specks = blockId === "water" || blockId === "void" ? 2 : 4;
      for (let i = 0; i < specks; i += 1) {
        const n = seededNoise(x * 11 + i, y * 13 + z);
        const sx = lerp(topLeft.x, topRight.x, n);
        const sy = lerp(topLeft.y, topRight.y, n) + 4 + seededNoise(y + i, x - z) * 8;
        ctx.fillStyle = `rgba(255, 255, 255, ${0.05 + n * 0.08})`;
        ctx.fillRect(sx, sy, 2, 2);
      }
    }

    if (block.glow) {
      ctx.save();
      ctx.globalAlpha = 0.55 + Math.sin(riftPulse) * 0.18;
      ctx.strokeStyle = block.glow;
      ctx.lineWidth = blockId === "rift" ? 4 : 2;
      trace([top, topRight, topFront, topLeft]);
      ctx.stroke();
      ctx.restore();
    }

    if (highlight) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#ffe07c";
      trace([top, topRight, topFront, topLeft]);
      ctx.stroke();
    }

    if (blockId === "water" || blockId === "void") {
      ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
      ctx.fillRect(top.x - 7, top.y + 3, 14, 2);
    }

    if (blockId === "farmland") {
      ctx.strokeStyle = "rgba(42, 25, 13, 0.55)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.moveTo(lerp(topLeft.x, top.x, 0.28 + i * 0.18), lerp(topLeft.y, top.y, 0.28 + i * 0.18));
        ctx.lineTo(lerp(topFront.x, topRight.x, 0.28 + i * 0.18), lerp(topFront.y, topRight.y, 0.28 + i * 0.18));
        ctx.stroke();
      }
    }

    if (block.crop) {
      const crop = crops.get(cropKey(player.dimension, x, y));
      const stage = crop ? crop.stage : 0;
      const center = worldToScreen(x + 0.5, y + 0.5, z + 1.15);
      ctx.fillStyle = blockId === "carrot_crop" ? "#f08035" : "#5ec45e";
      ctx.fillRect(center.x - 4, center.y - 5 - stage * 2, 8, 5 + stage * 2);
      ctx.fillStyle = "#2f7f3d";
      ctx.fillRect(center.x - 8, center.y - 9 - stage * 2, 16, 4);
    }
  }

  function polygon(points, fill) {
    trace(points);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function trace(points) {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i].x, points[i].y);
    ctx.closePath();
  }

  function drawWorld() {
    const minX = Math.max(0, Math.floor(camera.x - VIEW_RADIUS));
    const maxX = Math.min(WORLD_SIZE - 1, Math.ceil(camera.x + VIEW_RADIUS));
    const minY = Math.max(0, Math.floor(camera.y - VIEW_RADIUS));
    const maxY = Math.min(WORLD_SIZE - 1, Math.ceil(camera.y + VIEW_RADIUS));
    const tiles = [];

    for (let y = minY; y <= maxY; y += 1) {
      for (let x = minX; x <= maxX; x += 1) {
        tiles.push({ x, y, order: x + y });
      }
    }

    tiles.sort((a, b) => a.order - b.order);
    for (const tile of tiles) {
      const stack = stackAt(tile.x, tile.y);
      if (!stack) continue;
      for (let z = 0; z < stack.length; z += 1) {
        const visible = z === stack.length - 1 || stack[z] !== stack[z + 1] || stack[z] === "water";
        if (visible) {
          drawDiamond(tile.x, tile.y, z, stack[z], mouse.tile && mouse.tile.x === tile.x && mouse.tile.y === tile.y && z === stack.length - 1);
        }
      }
    }
  }

  function drawPlayer() {
    const z = Math.max(1, heightAt(Math.floor(player.x), Math.floor(player.y)));
    const p = worldToScreen(player.x + 0.5, player.y + 0.5, z + 0.1 + player.jump);
    const leg = Math.sin(player.runPhase) * 5;
    const skin = {
      scout: ["#30405d", "#d9a066", "#2c251f"],
      ranger: ["#3e6042", "#c88f62", "#222616"],
      rift: ["#3a2b5c", "#c7d7ff", "#101018"]
    }[settings.skin] || ["#30405d", "#d9a066", "#2c251f"];
    ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 10 + player.jump * 12, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = skin[0];
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(p.x - 4, p.y + 5);
    ctx.lineTo(p.x - 5 - leg, p.y + 17);
    ctx.moveTo(p.x + 4, p.y + 5);
    ctx.lineTo(p.x + 5 + leg, p.y + 17);
    ctx.stroke();

    ctx.fillStyle = skin[0];
    ctx.fillRect(p.x - 7, p.y - 18, 14, 23);
    ctx.strokeStyle = skin[0];
    ctx.beginPath();
    ctx.moveTo(p.x - 7, p.y - 11);
    ctx.lineTo(p.x - 15, p.y - 8 + leg);
    ctx.moveTo(p.x + 7, p.y - 11);
    ctx.lineTo(p.x + 15, p.y - 8 - leg);
    ctx.stroke();
    ctx.fillStyle = skin[1];
    ctx.fillRect(p.x - 6, p.y - 32, 12, 12);
    ctx.fillStyle = skin[2];
    ctx.fillRect(p.x - 7, p.y - 35, 14, 5);

    if (player.offhand === "torch" && (player.inventory.torch || 0) > 0) {
      const glow = ctx.createRadialGradient(p.x - 18, p.y - 12, 2, p.x - 18, p.y - 12, 86);
      glow.addColorStop(0, "rgba(255, 198, 92, 0.32)");
      glow.addColorStop(1, "rgba(255, 198, 92, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x - 18, p.y - 12, 86, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffc75a";
      ctx.fillRect(p.x - 20, p.y - 20, 4, 12);
    }
  }

  function drawMobs() {
    const visible = mobs
      .filter((mob) => mob.dimension === player.dimension && mob.health > 0)
      .sort((a, b) => (a.x + a.y) - (b.x + b.y));

    for (const mob of visible) {
      const type = MOB_TYPES[mob.type];
      const z = Math.max(1, heightAt(Math.floor(mob.x), Math.floor(mob.y)));
      const p = worldToScreen(mob.x + 0.5, mob.y + 0.5, z + 0.15);

      ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
      ctx.beginPath();
      ctx.ellipse(p.x, p.y + 9, 13, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = type.color;
      ctx.fillRect(p.x - 10, p.y - 18, 20, 20);

      ctx.fillStyle = type.accent;
      ctx.fillRect(p.x - 6, p.y - 12, 4, 4);
      ctx.fillRect(p.x + 2, p.y - 12, 4, 4);

      if (mob.type === "warden") {
        ctx.strokeStyle = type.accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.x - 8, p.y - 20);
        ctx.lineTo(p.x - 15, p.y - 29);
        ctx.moveTo(p.x + 8, p.y - 20);
        ctx.lineTo(p.x + 15, p.y - 29);
        ctx.stroke();
      }

      ctx.fillStyle = "#1b1b1b";
      ctx.fillRect(p.x - 12, p.y - 28, 24, 3);
      ctx.fillStyle = type.hostile ? "#ff6961" : "#80d880";
      ctx.fillRect(p.x - 12, p.y - 28, 24 * (mob.health / type.health), 3);
    }
  }

  function drawSky() {
    const cycle = dayTicks % CYCLE_LENGTH;
    const t = cycle < DAY_LENGTH ? Math.sin((cycle / DAY_LENGTH) * Math.PI) : 0.08;
    const top = player.dimension === "end"
      ? lerpColor([10, 8, 20], [50, 35, 82], t)
      : player.dimension === "aether"
        ? lerpColor([21, 68, 96], [122, 217, 244], Math.max(0.35, t))
      : lerpColor([21, 30, 48], [121, 181, 219], t);
    const bottom = player.dimension === "end"
      ? lerpColor([27, 21, 43], [91, 62, 91], t)
      : player.dimension === "aether"
        ? lerpColor([34, 88, 113], [214, 244, 255], Math.max(0.35, t))
      : lerpColor([55, 67, 80], [196, 220, 206], t);
    const gradient = ctx.createLinearGradient(0, 0, 0, window.innerHeight);
    gradient.addColorStop(0, `rgb(${top.join(",")})`);
    gradient.addColorStop(1, `rgb(${bottom.join(",")})`);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

    ctx.fillStyle = player.dimension === "end"
      ? `rgba(185, 251, 255, ${0.2 + t * 0.25})`
      : player.dimension === "aether"
        ? `rgba(121, 231, 255, ${0.18 + t * 0.22})`
      : `rgba(255, 226, 120, ${0.24 + t * 0.45})`;
    ctx.beginPath();
    ctx.arc(window.innerWidth - 120, 110, player.dimension === "end" ? 56 : 38, 0, Math.PI * 2);
    ctx.fill();

    if ((player.dimension === "end" || player.dimension === "aether") && settings.particles) {
      for (let i = 0; i < 90; i += 1) {
        const x = seededNoise(i, 31) * window.innerWidth;
        const y = seededNoise(47, i) * window.innerHeight * 0.75;
        const radius = 1 + seededNoise(i, i) * 2.2;
        ctx.fillStyle = `rgba(185, 251, 255, ${0.18 + seededNoise(i + 2, i - 3) * 0.42})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function lerpColor(a, b, t) {
    return a.map((value, index) => Math.round(lerp(value, b[index], t)));
  }

  function update(delta) {
    if (!gameStarted || paused) {
      dayTicks += delta * 0.025;
      riftPulse += delta * 0.004;
      return;
    }
    const moving = keys.has("w") || keys.has("arrowup") || keys.has("s") || keys.has("arrowdown") || keys.has("a") || keys.has("arrowleft") || keys.has("d") || keys.has("arrowright");
    const sprinting = moving && (keys.has("shift") || keys.has("shiftleft") || keys.has("shiftright"));
    const speed = delta * 0.009 * (sprinting ? 1.65 : 1);
    let dx = 0;
    let dy = 0;
    if (keys.has("w") || keys.has("arrowup")) dy -= speed;
    if (keys.has("s") || keys.has("arrowdown")) dy += speed;
    if (keys.has("a") || keys.has("arrowleft")) dx -= speed;
    if (keys.has("d") || keys.has("arrowright")) dx += speed;

    const nx = clamp(player.x + dx, 2, WORLD_SIZE - 3);
    const ny = clamp(player.y + dy, 2, WORLD_SIZE - 3);
    if (BLOCKS[topBlock(Math.floor(nx), Math.floor(ny))]?.solid !== false) {
      player.x = nx;
      player.y = ny;
    }
    if (moving && player.gamemode !== "creative") {
      player.hunger = Math.max(0, player.hunger - delta * (sprinting ? 0.0024 : 0.0011));
    }
    if (player.hunger <= 0 && player.hurtCooldown <= 0 && player.gamemode !== "creative") {
      player.health = Math.max(0, player.health - 3);
      player.hurtCooldown = 1300;
      if (player.health <= 0) respawnPlayer();
    } else if (player.hunger > 70 && player.health < 100 && player.gamemode !== "creative") {
      player.health = Math.min(100, player.health + delta * 0.002);
    }
    if (moving) player.runPhase += delta * (sprinting ? 0.025 : 0.014);
    else player.runPhase = lerp(player.runPhase, 0, 0.08);

    player.jump += player.jumpVelocity * delta;
    player.jumpVelocity -= 0.000055 * delta;
    if (player.jump <= 0) {
      player.jump = 0;
      player.jumpVelocity = 0;
    }

    camera.x = lerp(camera.x, player.x, 0.08 + settings.sensitivity * 0.07);
    camera.y = lerp(camera.y, player.y, 0.08 + settings.sensitivity * 0.07);
    dayTicks += delta;
    riftPulse += delta * 0.006;
    player.attackCooldown = Math.max(0, player.attackCooldown - delta);
    player.hurtCooldown = Math.max(0, player.hurtCooldown - delta);
    updateCrops(delta);
    spawnNightThreats(delta);
    updateMobs(delta);
    if (nearRift() && messageTimer <= 0) say("Press E at the Rift Gate");
    messageTimer = Math.max(0, messageTimer - delta);
  }

  function updateCrops(delta) {
    for (const crop of crops.values()) {
      crop.age += delta;
      crop.stage = Math.min(3, Math.floor(crop.age / 4500));
    }
  }

  function spawnMobs() {
    for (let i = 0; i < 26; i += 1) {
      spawnMob(i % 4 === 0 ? "skitter" : "grazer", "overworld");
    }
    for (let i = 0; i < 18; i += 1) {
      spawnMob(i % 5 === 0 ? "warden" : "skitter", "end");
    }
    for (let i = 0; i < 14; i += 1) {
      spawnMob(i % 4 === 0 ? "aether_imp" : "night_wisp", "aether");
    }
  }

  function spawnMob(type, dimension) {
    const oldDimension = player.dimension;
    player.dimension = dimension;
    for (let attempt = 0; attempt < 120; attempt += 1) {
      const x = Math.floor(6 + seededNoise(attempt * 7 + mobs.length, attempt + 13) * (WORLD_SIZE - 12));
      const y = Math.floor(6 + seededNoise(attempt + 44, attempt * 9 + mobs.length) * (WORLD_SIZE - 12));
      const block = topBlock(x, y);
      if (BLOCKS[block]?.solid !== false && block !== "rift") {
        mobs.push({
          id: `${dimension}-${type}-${mobs.length}`,
          type,
          dimension,
          x,
          y,
          health: MOB_TYPES[type].health,
          wander: seededNoise(x, y) * Math.PI * 2,
          attackTimer: 0
        });
        break;
      }
    }
    player.dimension = oldDimension;
  }

  function spawnNightThreats(delta) {
    if (!isNight() || player.dimension !== "overworld") return;
    if (mobs.filter((mob) => mob.dimension === "overworld" && mob.health > 0 && (mob.type === "night_wisp" || mob.type === "cave_stalker")).length > 18) return;
    if (seededNoise(dayTicks / 900, player.x + player.y) < 0.985) return;
    const type = nearBlock("cave_mouth", 9) ? "cave_stalker" : "night_wisp";
    const angle = seededNoise(dayTicks, player.x) * Math.PI * 2;
    const x = clamp(Math.floor(player.x + Math.cos(angle) * 8), 2, WORLD_SIZE - 3);
    const y = clamp(Math.floor(player.y + Math.sin(angle) * 8), 2, WORLD_SIZE - 3);
    if (BLOCKS[topBlock(x, y)]?.solid === false) return;
    mobs.push({
      id: `night-${type}-${Date.now()}-${mobs.length}`,
      type,
      dimension: "overworld",
      x,
      y,
      health: MOB_TYPES[type].health,
      wander: angle,
      attackTimer: 0
    });
  }

  function updateMobs(delta) {
    for (const mob of mobs) {
      if (mob.dimension !== player.dimension || mob.health <= 0) continue;
      const type = MOB_TYPES[mob.type];
      const distance = Math.hypot(player.x - mob.x, player.y - mob.y);
      let dx = Math.cos(mob.wander) * type.speed * delta;
      let dy = Math.sin(mob.wander) * type.speed * delta;

      if (type.hostile && distance < 9) {
        dx = ((player.x - mob.x) / Math.max(0.1, distance)) * type.speed * delta * 1.6;
        dy = ((player.y - mob.y) / Math.max(0.1, distance)) * type.speed * delta * 1.6;
      } else if (seededNoise(dayTicks + mob.x, mob.y) > 0.992) {
        mob.wander += seededNoise(mob.y, dayTicks + mob.x) * 1.7 - 0.85;
      }

      const nx = clamp(mob.x + dx, 2, WORLD_SIZE - 3);
      const ny = clamp(mob.y + dy, 2, WORLD_SIZE - 3);
      if (BLOCKS[topBlock(Math.floor(nx), Math.floor(ny))]?.solid !== false) {
        mob.x = nx;
        mob.y = ny;
      } else {
        mob.wander += Math.PI / 2;
      }

      mob.attackTimer = Math.max(0, mob.attackTimer - delta);
      if (type.hostile && distance < 1.2 && mob.attackTimer <= 0 && player.hurtCooldown <= 0) {
        const rawDamage = mob.type === "warden" ? 18 : 8;
        const armorReduction = clamp(player.armor / 100, 0, 0.65);
        player.health = Math.max(0, player.health - Math.ceil(rawDamage * (1 - armorReduction)));
        player.hurtCooldown = 800;
        mob.attackTimer = 1100;
        say(`${type.name} hit you`);
        if (player.health <= 0) respawnPlayer();
        renderHud();
      }
    }
  }

  function respawnPlayer() {
    if (!multiplayer.respawnOnDeath && player.gamemode !== "creative") {
      setPaused(true);
      say("Respawn is disabled");
      return;
    }
    player.health = 100;
    player.hunger = 100;
    player.dimension = "overworld";
    player.x = WORLD_SIZE / 2;
    player.y = WORLD_SIZE / 2;
    camera.x = player.x;
    camera.y = player.y;
    stats.deaths += 1;
    say("You woke up back at the island");
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function mine(tile) {
    const reach = TOOLS[player.selectedTool].reach + (player.gamemode === "creative" ? 20 : 0);
    if (!tile || distanceToPlayer(tile) > reach) return say("Too far away");
    if (attackMobAt(tile)) return;
    const stack = stackAt(tile.x, tile.y);
    if (!stack || !stack.length) return;
    const block = stack.pop();
    const planted = crops.get(cropKey(player.dimension, tile.x, tile.y));
    if (planted && block === planted.crop) {
      harvestCrop(tile, planted);
      return;
    }
    if (block === "water" || block === "void") {
      stack.push(block);
      return say(`${BLOCKS[block].name} cannot be collected`);
    }
    if (["stone", "coal_ore", "iron_ore", "aether_ore", "obsidian", "skyshale"].includes(block) && TOOLS[player.selectedTool].id !== "pickaxe" && player.gamemode !== "creative") {
      stack.push(block);
      return say("Use a pickaxe for this block");
    }
    const drop = block === "coal_ore" ? "coal" : block === "iron_ore" ? "iron_ore_item" : block === "aether_ore" ? "aether_shard" : block;
    addItem(drop, 1);
    addStat("mined", block, 1);
    if (!stack.length) stack.push(player.dimension === "end" ? "void" : "water");
    say(`Mined ${BLOCKS[block].name}`);
    renderHud();
  }

  function attackMobAt(tile) {
    if (player.attackCooldown > 0) return false;
    const target = mobs
      .filter((mob) => mob.dimension === player.dimension && mob.health > 0)
      .find((mob) => Math.floor(mob.x) === tile.x && Math.floor(mob.y) === tile.y);
    if (!target) return false;

    const type = MOB_TYPES[target.type];
    const tool = TOOLS[player.selectedTool];
    if (tool.id === "knife" && (player.inventory.knife || 0) <= 0 && player.gamemode !== "creative") {
      say("Craft a knife first: 5 iron ingots and 1 stick");
      return true;
    }
    target.health -= player.gamemode === "creative" ? 999 : tool.damage;
    player.attackCooldown = 360;
    if (target.health <= 0) {
      const drop = target.type === "grazer" ? "leaf" : target.type === "warden" ? "crystal" : target.type === "aether_imp" ? "aether_shard" : "ember";
      addItem(drop, 1);
      addStat("killed", target.type, 1);
      say(`${type.name} dropped ${itemName(drop)}`);
    } else {
      say(`Hit ${type.name}`);
    }
    renderHud();
    return true;
  }

  function harvestCrop(tile, crop) {
    const id = cropKey(player.dimension, tile.x, tile.y);
    const seed = SEEDS.find((entry) => entry.crop === crop.crop);
    const stack = stackAt(tile.x, tile.y);
    crops.delete(id);
    if (stack && stack[stack.length - 1] === crop.crop) stack.pop();
    if (stack && stack[stack.length - 1] !== "farmland") stack.push("farmland");
    const mature = crop.stage >= 3;
    const produce = mature ? (seed.produce === "watermelon" ? 2 : 3) : 1;
    player.inventory[seed.produce] = (player.inventory[seed.produce] || 0) + produce;
    player.inventory[seed.id] = (player.inventory[seed.id] || 0) + (mature ? 2 : 1);
    say(mature ? `Harvested ${seed.name}` : `Pulled young ${seed.name}`);
    renderHud();
  }

  function place(tile) {
    const reach = TOOLS[player.selectedTool].reach + (player.gamemode === "creative" ? 20 : 0);
    if (!tile || distanceToPlayer(tile) > reach) return say("Too far away");
    if (handleFarming(tile)) return;
    const block = HOTBAR[player.selected];
    if (player.gamemode !== "creative" && (player.inventory[block] || 0) <= 0) return say(`No ${BLOCKS[block].name} left`);
    const stack = stackAt(tile.x, tile.y);
    if (!stack || stack.length > 11) return;
    if (stack.length === 1 && (stack[0] === "water" || stack[0] === "void") && block !== "water") stack.pop();
    stack.push(block);
    if (player.gamemode !== "creative") player.inventory[block] -= 1;
    addStat("placed", block, 1);
    if (block === "water") tryCreateBluePortal(tile);
    say(`Placed ${BLOCKS[block].name}`);
    renderHud();
  }

  function tryCreateBluePortal(tile) {
    const neighbors = [
      [tile.x + 1, tile.y], [tile.x - 1, tile.y], [tile.x, tile.y + 1], [tile.x, tile.y - 1],
      [tile.x + 1, tile.y + 1], [tile.x - 1, tile.y - 1]
    ];
    const frameCount = neighbors.filter(([x, y]) => topBlock(x, y) === "aether_block").length;
    if (frameCount < 4) return;
    const stack = stackAt(tile.x, tile.y);
    if (!stack) return;
    stack[stack.length - 1] = "blue_portal";
    stats.portals += 1;
    say("A blue portal opens");
  }

  function handleFarming(tile) {
    const stack = stackAt(tile.x, tile.y);
    if (!stack || !stack.length) return false;
    const top = stack[stack.length - 1];
    const tool = TOOLS[player.selectedTool];
    if (tool.id === "hoe" && top === "grass") {
      stack[stack.length - 1] = "farmland";
      say("Prepared farmland");
      playTone(140, 0.05);
      renderHud();
      return true;
    }
    if (top === "farmland") {
      const seed = SEEDS[player.selectedSeed];
      if (player.gamemode !== "creative" && (player.inventory[seed.id] || 0) <= 0) {
        say(`No ${seed.name} seeds`);
        return true;
      }
      stack.push(seed.crop);
      crops.set(cropKey(player.dimension, tile.x, tile.y), {
        crop: seed.crop,
        seed: seed.id,
        age: 0,
        stage: 0
      });
      if (player.gamemode !== "creative") player.inventory[seed.id] -= 1;
      say(`Planted ${seed.name}`);
      playTone(220, 0.06);
      renderHud();
      return true;
    }
    return false;
  }

  function distanceToPlayer(tile) {
    return Math.hypot(tile.x + 0.5 - player.x, tile.y + 0.5 - player.y);
  }

  function say(text) {
    message = text;
    messageTimer = 2400;
  }

  function nearRift() {
    const px = Math.floor(player.x);
    const py = Math.floor(player.y);
    for (let y = py - 2; y <= py + 2; y += 1) {
      for (let x = px - 2; x <= px + 2; x += 1) {
        if (topBlock(x, y) === "rift" && Math.hypot(x + 0.5 - player.x, y + 0.5 - player.y) < 2.4) {
          return true;
        }
      }
    }
    return false;
  }

  function useRift() {
    if (sleepIfPossible()) return;
    if (eatIfPossible()) return;
    if (nearBlock("blue_portal", 2.4)) return useBluePortal();
    if (!nearRift()) return say("No Rift Gate nearby");
    player.dimension = player.dimension === "end" ? "overworld" : "end";
    const center = WORLD_SIZE / 2;
    player.x = center + (player.dimension === "end" ? 2 : 0);
    player.y = center + (player.dimension === "end" ? 2 : 7);
    camera.x = player.x;
    camera.y = player.y;
    say(player.dimension === "end" ? "Entered the rift dimension" : "Returned to the island");
    renderHud();
  }

  function eatIfPossible() {
    const food = (player.inventory.carrot || 0) > 0 ? "carrot" : (player.inventory.watermelon || 0) > 0 ? "watermelon" : null;
    if (!food || player.hunger >= 95) return false;
    player.inventory[food] -= 1;
    player.hunger = Math.min(100, player.hunger + (food === "watermelon" ? 28 : 14));
    say(`Ate ${itemName(food)}`);
    renderHud();
    return true;
  }

  function useBluePortal() {
    player.dimension = player.dimension === "aether" ? "overworld" : "aether";
    const center = WORLD_SIZE / 2;
    player.x = center + 1;
    player.y = center + 1;
    camera.x = player.x;
    camera.y = player.y;
    stats.portals += 1;
    say(player.dimension === "aether" ? "Entered the blue realm" : "Returned from the blue realm");
    renderHud();
  }

  function craftProgression() {
    if ((player.inventory.iron_ingot || 0) >= 5 && (player.inventory.stick || 0) >= 1 && (player.inventory.knife || 0) <= 0) {
      player.inventory.iron_ingot -= 5;
      player.inventory.stick -= 1;
      addItem("knife", 1);
      addStat("crafted", "knife", 1);
      say("Crafted Knife");
      return true;
    }
    if ((player.inventory.iron_ingot || 0) >= 8 && (player.inventory.iron_armor || 0) <= 0) {
      player.inventory.iron_ingot -= 8;
      addItem("iron_armor", 1);
      player.armor = 55;
      addStat("crafted", "iron_armor", 1);
      say("Crafted Iron Armor");
      return true;
    }
    if ((player.inventory.leaf || 0) >= 4 && (player.inventory.coal || 0) >= 1) {
      player.inventory.leaf -= 4;
      player.inventory.coal -= 1;
      addItem("torch", 4);
      addStat("crafted", "torch", 4);
      say("Made Torches");
      return true;
    }
    if ((player.inventory.aether_shard || 0) >= 4) {
      player.inventory.aether_shard -= 4;
      addItem("aether_block", 1);
      addStat("crafted", "aether_block", 1);
      say("Forged Aether Block");
      return true;
    }
    if ((player.inventory.iron_ore_item || 0) >= 1 && (player.inventory.coal || 0) >= 1) {
      player.inventory.iron_ore_item -= 1;
      player.inventory.coal -= 1;
      addItem("iron_ingot", 1);
      addStat("crafted", "iron_ingot", 1);
      say("Smelted Iron Ingot");
      return true;
    }
    say("Need ore, coal, aether shards, or knife parts");
    return false;
  }

  function runCommand(raw) {
    const text = raw.trim();
    if (!text) return;
    if (!worldMeta.commands) return say("Commands are disabled for this world");
    const parts = text.replace(/^\//, "").split(/\s+/);
    const command = parts[0]?.toLowerCase();
    if (command === "gamemode") {
      const mode = (parts[1] || "").toLowerCase();
      if (!["creative", "survival"].includes(mode)) return say("Use /gamemode creative or /gamemode survival");
      player.gamemode = mode;
      player.health = 100;
      worldMeta.achievementsEnabled = false;
      say(`Gamemode set to ${mode}`);
      renderHud();
      return;
    }
    if (command === "give") {
      const item = parts[1];
      const amount = clamp(Number(parts[2]) || 64, 1, 999);
      if (!BLOCKS[item] && !ITEM_NAMES[item]) return say("Unknown item");
      player.inventory[item] = (player.inventory[item] || 0) + amount;
      worldMeta.achievementsEnabled = false;
      say(`Gave ${amount} ${itemName(item)}`);
      renderHud();
      return;
    }
    if (command === "time") {
      const days = Math.floor(dayTicks / CYCLE_LENGTH);
      dayTicks = days * CYCLE_LENGTH + (parts[1] === "night" ? DAY_LENGTH + 1000 : 1000);
      worldMeta.achievementsEnabled = false;
      say(`Time set to ${parts[1] || "day"}`);
      return;
    }
    if (command === "craft") {
      craftProgression();
      renderHud();
      return;
    }
    say("Unknown command");
  }

  function renderCreativeItems(query = "") {
    const q = query.trim().toLowerCase();
    const shown = ITEM_CATALOG
      .filter((item) => !q || item.name.toLowerCase().includes(q))
      .slice(0, 120);
    creativeItemsEl.innerHTML = shown.map((item) => `
      <button class="creative-item" type="button" data-id="${item.id}">
        <span>${item.name}</span>
        <span class="swatch" style="width:16px;height:16px;background:${item.color}"></span>
      </button>
    `).join("");
  }

  function renderStats() {
    const groups = [
      ["Collected", stats.collected],
      ["Mined", stats.mined],
      ["Placed", stats.placed],
      ["Mobs Defeated", stats.killed],
      ["Crafted", stats.crafted],
      ["World", { deaths: stats.deaths, slept: stats.slept, portals: stats.portals }]
    ];
    statsContent.innerHTML = groups.map(([title, values]) => {
      const entries = Object.entries(values || {}).sort((a, b) => b[1] - a[1]).slice(0, 18);
      return `
        <section class="stat-group">
          <h2>${title}</h2>
          ${entries.length ? entries.map(([id, count]) => `<div><span>${itemName(id)}</span><span>${count}</span></div>`).join("") : "<div><span>None yet</span><span>0</span></div>"}
        </section>
      `;
    }).join("");
    const locked = worldMeta.achievementsEnabled ? "Achievements enabled" : "Achievements disabled";
    statsContent.insertAdjacentHTML("afterbegin", `<section class="stat-group"><h2>Session</h2><div><span>${locked}</span><span>${Object.keys(stats.achievements).length}/${ACHIEVEMENTS.length}</span></div></section>`);
  }

  function renderAchievements() {
    achievementsContent.innerHTML = ACHIEVEMENTS.map((achievement) => {
      const done = Boolean(stats.achievements[achievement.id]);
      return `
        <section class="achievement ${done ? "done" : ""}">
          <strong>${achievement.name}</strong>
          <span>${worldMeta.achievementsEnabled ? achievement.text : "Disabled because cheats/session overrides are enabled."}</span>
        </section>
      `;
    }).join("");
  }

  function openAchievements() {
    updateAchievements();
    renderAchievements();
    achievementsPanel.classList.remove("hidden");
  }

  function openStats() {
    renderStats();
    statsPanel.classList.remove("hidden");
  }

  function setPaused(value) {
    paused = value;
    pauseMenu.classList.toggle("hidden", !paused);
    if (paused) renderStats();
  }

  function makeInviteCode() {
    const base = `${worldMeta.name}-${Date.now()}`;
    let code = 0;
    for (let i = 0; i < base.length; i += 1) code = (code * 31 + base.charCodeAt(i)) >>> 0;
    return `MM-${code.toString(36).toUpperCase().slice(0, 6)}`;
  }

  function syncMultiplayerPanel() {
    if (!multiplayer.inviteCode) multiplayer.inviteCode = makeInviteCode();
    inviteCodeInput.value = multiplayer.inviteCode;
    friendlyFireToggle.checked = multiplayer.friendlyFire;
    respawnToggle.checked = multiplayer.respawnOnDeath;
    guestBuildToggle.checked = multiplayer.allowGuestsBuild;
    shareInventoryToggle.checked = multiplayer.shareInventory;
  }

  function openMultiplayer() {
    syncMultiplayerPanel();
    multiplayerPanel.classList.remove("hidden");
    showToast("Invite session settings are local until a server is connected.");
  }

  function renderHud() {
    toolbeltEl.innerHTML = TOOLS.map((tool, index) => `
      <button class="tool ${index === player.selectedTool ? "selected" : ""}" type="button" data-tool="${index}">
        <span>${tool.name}</span><kbd>${index + 1}</kbd>
      </button>
    `).join("");

    seedbeltEl.innerHTML = SEEDS.map((seed, index) => `
      <button class="seed ${index === player.selectedSeed ? "selected" : ""}" type="button" data-seed="${index}">
        <span>${seed.name}</span><small>${player.inventory[seed.id] || 0}</small>
      </button>
    `).join("");

    offhandEl.innerHTML = `
      <button class="offhand-slot ${player.offhand === "torch" ? "active" : ""}" type="button" title="Offhand">
        <span>Offhand</span><small>${player.offhand === "torch" ? `Torch ${player.inventory.torch || 0}` : "Empty"}</small>
      </button>
    `;

    hotbarEl.innerHTML = HOTBAR.map((id, index) => `
      <button class="slot ${index === player.selected ? "selected" : ""}" type="button" data-index="${index}" title="${BLOCKS[id].name}">
        <kbd>${index + 1}</kbd>
        <span class="swatch" style="background:${BLOCKS[id].top}"></span>
        <small>${player.inventory[id] || 0}</small>
      </button>
    `).join("");

    const inventoryIds = [...new Set([...HOTBAR, "torch", "leaf", "brick", "ember", "crystal", "coal", "iron_ore_item", "iron_ingot", "aether_shard", "stick", "knife", "leather_armor", "iron_armor", "carrot_seed", "watermelon_seed", "carrot", "watermelon"])];
    inventoryEl.innerHTML = inventoryIds.map((id) => `
      <div><span>${itemName(id)}</span><span>${player.inventory[id] || 0}</span></div>
    `).join("");

    const mode = player.gamemode === "creative" ? "Creative" : `Health ${Math.round(player.health)}`;
    const place = player.dimension === "end" ? "Rift" : player.dimension === "aether" ? "Blue Realm" : "Island";
    healthEl.textContent = `${mode} - ${place}`;
    armorEl.innerHTML = `<span class="bar">Armor <i style="--value:${player.armor}%;--fill:#8ab6ff"></i></span>`;
    hungerEl.innerHTML = `<span class="bar">Hunger <i style="--value:${player.hunger}%;--fill:#f0b45c"></i></span>`;
    statusEl.textContent = messageTimer > 0 ? message : worldMeta.name;
    updateAchievements();
  }

  function drawFrame(now) {
    const delta = Math.min(48, now - lastTime);
    lastTime = now;
    update(delta);
    drawSky();
    drawWorld();
    drawMobs();
    drawPlayer();
    statusEl.textContent = messageTimer > 0 ? message : `${worldMeta.name} - ${player.gamemode}`;
    const cycle = dayTicks % CYCLE_LENGTH;
    timeEl.textContent = `${isNight() ? "Night" : "Day"} ${Math.floor(dayTicks / CYCLE_LENGTH) + 1} - ${Math.ceil((isNight() ? CYCLE_LENGTH - cycle : DAY_LENGTH - cycle) / 60000)}m`;
    requestAnimationFrame(drawFrame);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("keydown", (event) => {
    const keyName = event.key.toLowerCase();
    if (document.activeElement === commandInput || document.activeElement === worldNameInput || document.activeElement === creativeSearch) return;
    keys.add(keyName);
    if (/^[1-8]$/.test(keyName)) {
      player.selected = Number(keyName) - 1;
      renderHud();
    }
    if (keyName === "p") saveWorld();
    if (keyName === "e") useRift();
    if (keyName === " " && player.jump === 0) {
      player.jumpVelocity = 0.018;
      playTone(280, 0.04);
    }
    if (keyName === "q") {
      player.selectedTool = (player.selectedTool + 1) % TOOLS.length;
      renderHud();
    }
    if (keyName === "z") {
      player.selectedSeed = (player.selectedSeed + 1) % SEEDS.length;
      renderHud();
    }
    if (keyName === "f") {
      craftProgression();
      renderHud();
    }
    if (keyName === "o") {
      player.offhand = player.offhand === "torch" ? null : "torch";
      renderHud();
    }
    if (keyName === "t" || keyName === "/") {
      event.preventDefault();
      if (worldMeta.commands) {
        commandBar.classList.remove("hidden");
        commandInput.value = keyName === "/" ? "/" : "";
        commandInput.focus();
      } else {
        say("Commands are disabled for this world");
      }
    }
    if (keyName === "c" && player.gamemode === "creative") {
      creativePanel.classList.toggle("hidden");
      renderCreativeItems(creativeSearch.value);
    }
    if (keyName === "escape") {
      if (mainMenu.classList.contains("hidden")) setPaused(!paused);
    }
  });
  window.addEventListener("keyup", (event) => keys.delete(event.key.toLowerCase()));

  canvas.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    mouse.tile = screenToWorld(mouse.x, mouse.y);
  });
  canvas.addEventListener("mouseleave", () => {
    mouse.tile = null;
  });
  canvas.addEventListener("contextmenu", (event) => event.preventDefault());
  canvas.addEventListener("mousedown", (event) => {
    event.preventDefault();
    if (event.button === 2) place(mouse.tile);
    if (event.button === 0) mine(mouse.tile);
  });
  canvas.addEventListener("wheel", (event) => {
    event.preventDefault();
    player.selected = (player.selected + Math.sign(event.deltaY) + HOTBAR.length) % HOTBAR.length;
    renderHud();
  }, { passive: false });

  hotbarEl.addEventListener("click", (event) => {
    const slot = event.target.closest(".slot");
    if (!slot) return;
    player.selected = Number(slot.dataset.index);
    renderHud();
  });

  toolbeltEl.addEventListener("click", (event) => {
    const tool = event.target.closest(".tool");
    if (!tool) return;
    player.selectedTool = Number(tool.dataset.tool);
    renderHud();
  });

  offhandEl.addEventListener("click", () => {
    player.offhand = player.offhand === "torch" ? null : "torch";
    renderHud();
  });

  seedbeltEl.addEventListener("click", (event) => {
    const seed = event.target.closest(".seed");
    if (!seed) return;
    player.selectedSeed = Number(seed.dataset.seed);
    renderHud();
  });

  commandInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      runCommand(commandInput.value);
      commandInput.value = "";
      commandBar.classList.add("hidden");
      canvas.focus();
    }
    if (event.key === "Escape") {
      commandBar.classList.add("hidden");
      canvas.focus();
    }
  });

  playButton.addEventListener("click", () => {
    if (!gameStarted) {
      worldMeta.name = worldNameInput.value.trim() || DEFAULT_WORLD_NAME;
      worldMeta.commands = commandsToggle.checked;
      worldMeta.achievementsEnabled = !worldMeta.commands;
      if (!dimensions.overworld.size) generateWorld();
      gameStarted = true;
      renderHud();
    }
    mainMenu.classList.add("hidden");
    paused = false;
    pauseMenu.classList.add("hidden");
    playTone(180, 0.08);
  });

  settingsButton.addEventListener("click", () => settingsPanel.classList.toggle("hidden"));
  multiplayerButton.addEventListener("click", openMultiplayer);
  skinButton.addEventListener("click", () => skinPanel.classList.toggle("hidden"));
  statsButton.addEventListener("click", openAchievements);
  helpButton.addEventListener("click", () => mainMenu.classList.remove("hidden"));
  resumeButton.addEventListener("click", () => setPaused(false));
  pauseSettingsButton.addEventListener("click", () => settingsPanel.classList.toggle("hidden"));
  pauseSkinButton.addEventListener("click", () => skinPanel.classList.toggle("hidden"));
  pauseStatsButton.addEventListener("click", openStats);
  quitButton.addEventListener("click", () => {
    saveWorld();
    setPaused(false);
    gameStarted = false;
    mainMenu.classList.remove("hidden");
  });

  document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => document.getElementById(button.dataset.close).classList.add("hidden"));
  });

  [sensitivityInput, audioInput, renderInput, opacityInput, shadingToggle, particlesToggle].forEach((input) => {
    input.addEventListener("input", () => {
      settings.sensitivity = Number(sensitivityInput.value);
      settings.audio = Number(audioInput.value);
      settings.renderDistance = Number(renderInput.value);
      settings.hudOpacity = Number(opacityInput.value);
      settings.shading = shadingToggle.checked;
      settings.particles = particlesToggle.checked;
      applySettings();
    });
  });

  [friendlyFireToggle, respawnToggle, guestBuildToggle, shareInventoryToggle].forEach((input) => {
    input.addEventListener("input", () => {
      multiplayer.friendlyFire = friendlyFireToggle.checked;
      multiplayer.respawnOnDeath = respawnToggle.checked;
      multiplayer.allowGuestsBuild = guestBuildToggle.checked;
      multiplayer.shareInventory = shareInventoryToggle.checked;
      if (!multiplayer.respawnOnDeath) {
        worldMeta.achievementsEnabled = false;
        showToast("Respawn override enabled cheats and disabled achievements.");
      }
    });
  });

  skinPanel.addEventListener("click", (event) => {
    const choice = event.target.closest(".skin-choice");
    if (!choice) return;
    settings.skin = choice.dataset.skin;
    document.querySelectorAll(".skin-choice").forEach((button) => button.classList.toggle("selected", button === choice));
  });

  creativeSearch.addEventListener("input", () => renderCreativeItems(creativeSearch.value));
  creativeClose.addEventListener("click", () => creativePanel.classList.add("hidden"));
  creativeItemsEl.addEventListener("click", (event) => {
    const button = event.target.closest(".creative-item");
    if (!button) return;
    const item = ITEM_CATALOG.find((entry) => entry.id === button.dataset.id);
    if (!item) return;
    player.inventory[item.placeAs] = 999;
    player.selected = HOTBAR.indexOf(item.placeAs);
    say(`${item.name} loaded as ${BLOCKS[item.placeAs].name}`);
    renderHud();
  });

  function playTone(frequency, duration) {
    if (!settings.audio) return;
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = frequency;
    gain.gain.value = settings.audio * 0.05;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  function bootPreview() {
    loadWorld();
    worldNameInput.value = worldMeta.name === DEFAULT_WORLD_NAME ? "" : worldMeta.name;
    commandsToggle.checked = Boolean(worldMeta.commands);
    if (!dimensions.overworld.size) generateWorld();
  }

  bootPreview();
  resize();
  applySettings();
  renderHud();
  requestAnimationFrame(drawFrame);
})();
