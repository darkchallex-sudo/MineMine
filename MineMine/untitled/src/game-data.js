window.MINE_MINE_DATA = {
  achievements: [
    { id: "first_steps", name: "First Steps", group: "World", text: "Start a named world.", check: "worldStarted" },
    { id: "stone_patience", name: "Stone Patience", group: "Mining", text: "Mine 64 stone.", check: "mined:stone:64" },
    { id: "coal_veins", name: "Coal Veins", group: "Mining", text: "Collect 32 coal.", check: "collected:coal:32" },
    { id: "iron_run", name: "Iron Run", group: "Progression", text: "Smelt 12 iron ingots.", check: "collected:iron_ingot:12" },
    { id: "knife_work", name: "Knife Work", group: "Combat", text: "Craft a knife.", check: "crafted:knife:1" },
    { id: "night_stands", name: "Night Stands", group: "Combat", text: "Defeat 20 night enemies.", check: "nightKills:20" },
    { id: "blue_engineer", name: "Blue Engineer", group: "Portals", text: "Open a blue portal.", check: "portals:1" },
    { id: "aether_run", name: "Aether Run", group: "Portals", text: "Collect 16 aether shards.", check: "collected:aether_shard:16" },
    { id: "rested", name: "Rested", group: "World", text: "Sleep through 5 nights.", check: "slept:5" },
    { id: "harvest_table", name: "Harvest Table", group: "Farming", text: "Harvest 50 food items.", check: "food:50" },
    { id: "builder_pack", name: "Builder Pack", group: "Building", text: "Place 256 blocks.", check: "placedTotal:256" },
    { id: "no_deaths", name: "Careful Legend", group: "Mastery", text: "Open a portal with zero deaths.", check: "noDeathPortal" }
  ],
  multiplayerDefaults: {
    friendlyFire: false,
    respawnOnDeath: true,
    allowGuestsBuild: true,
    shareInventory: false
  }
};
