var e=`{
  "schemaVersion": 4,
  "id": "village",
  "name": "Barrio San Roque",
  "size": { "width": 60, "depth": 48 },
  "ground": "grass",
  "objects": [
    {"id": "church", "type": "church", "position": {"x": 30, "z": 11}, "facing": "s"},
    {"id": "watchtower", "type": "watchtower", "position": {"x": 42, "z": 7}, "facing": "s"},
    {"id": "town-center", "type": "town-center", "position": {"x": 17, "z": 12}, "facing": "e"},
    {"id": "casa-west", "type": "bahay-na-bato", "position": {"x": 20, "z": 27}, "facing": "e"},
    {"id": "casa-east", "type": "bahay-na-bato", "position": {"x": 40, "z": 27}, "facing": "w"},
    {"id": "market", "type": "market", "position": {"x": 30, "z": 37}, "facing": "n"},
    {"id": "granary", "type": "granary", "position": {"x": 8, "z": 15}, "facing": "s"},
    {"id": "kubo-1", "type": "bahay-kubo", "position": {"x": 8, "z": 6}, "facing": "s"},
    {"id": "kubo-2", "type": "bahay-kubo", "position": {"x": 10, "z": 40}, "facing": "e"},
    {"id": "kubo-3", "type": "bahay-kubo", "position": {"x": 50, "z": 40}, "facing": "s", "scale": 1.1},
    {"id": "kubo-4", "type": "bahay-kubo", "position": {"x": 52, "z": 13}, "facing": "w"},
    {"id": "churchyard-wall", "type": "stone-wall-a", "position": {"x": 30, "z": 4}, "facing": "s"},
    {"id": "garden-wall", "type": "stone-wall-b", "position": {"x": 46, "z": 20}, "facing": "e"},
    {"id": "sandbags", "type": "sandbag-wall", "position": {"x": 30, "z": 45}, "facing": "s"},
    {"id": "palms-1", "type": "palms", "position": {"x": 4, "z": 25}, "facing": "s"},
    {"id": "mango-1", "type": "mango", "position": {"x": 56, "z": 27}, "facing": "s"},
    {"id": "balete-1", "type": "balete", "position": {"x": 50, "z": 4}, "facing": "s", "scale": 1.2},
    {"id": "banana-1", "type": "banana", "position": {"x": 5, "z": 44}, "facing": "s", "scale": 1.2},
    {"id": "bamboo-1", "type": "bamboo", "position": {"x": 14, "z": 34}, "facing": "s"},
    {"id": "cane-1", "type": "sugarcane", "position": {"x": 55, "z": 45}, "facing": "s"},
    {"id": "boulders-1", "type": "boulders", "position": {"x": 23, "z": 44}, "facing": "s"},
    {"id": "log-1", "type": "log", "position": {"x": 36, "z": 21}, "facing": "e"},
    {"id": "stump-1", "type": "stump", "position": {"x": 24, "z": 20}, "facing": "s"},
    {"id": "fern-1", "type": "fern", "position": {"x": 12, "z": 21}, "facing": "s"},
    {"id": "taro-1", "type": "taro", "position": {"x": 45, "z": 34}, "facing": "s"},
    {"id": "mound-1", "type": "mound", "position": {"x": 35, "z": 42}, "facing": "s"}
  ],
  "markers": [
    {"id": "spawn-west", "type": "spawn", "position": {"x": 3, "z": 32}, "player": 1},
    {"id": "spawn-east", "type": "spawn", "position": {"x": 57, "z": 20}, "player": 2},
    {"id": "capture-plaza", "type": "capture", "position": {"x": 30, "z": 24}, "radius": 8},
    {"id": "capture-north", "type": "capture", "position": {"x": 22, "z": 5}, "radius": 6},
    {"id": "note-church-door", "type": "note", "position": {"x": 30, "z": 17}, "text": "The church door faces the plaza."}
  ]
}
`;export{e as default};