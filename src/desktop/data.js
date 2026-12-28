export const WEAPONS = [
  { id: 'pistol', name: 'Pistol', mag: 12, reserve: 48, max: 120, damage: 1, cooldown: 0.24, reload: 1.25, spread: 0.025, auto: false, pellets: 1, range: 65, noise: 38, recoil: 0.018 },
  { id: 'shotgun', name: 'Shotgun', mag: 6, reserve: 18, max: 48, damage: 0.65, cooldown: 0.85, reload: 1.9, spread: 0.13, auto: false, pellets: 8, range: 30, noise: 52, recoil: 0.055 },
  { id: 'rifle', name: 'Carbine', mag: 30, reserve: 60, max: 180, damage: 0.85, cooldown: 0.105, reload: 1.7, spread: 0.035, auto: true, pellets: 1, range: 80, noise: 44, recoil: 0.012 },
];

export const ENEMIES = {
  drifter: { name: 'Drifter', hp: 2, speed: 1.05, damage: 10, scale: 1, color: null },
  runner: { name: 'Runner', hp: 2, speed: 2.65, damage: 8, scale: 0.94, color: '#8b4938' },
  frostback: { name: 'Frostback', hp: 7, speed: 0.78, damage: 20, scale: 1.22, color: '#8fb5cc' },
  screamer: { name: 'Screamer', hp: 2, speed: 0.85, damage: 5, scale: 1.02, color: '#b8a0c8' },
};

export const DIFFICULTY = {
  story: { name: 'Story', damage: 0.5, speed: 0.8, count: -2 },
  normal: { name: 'Survivor', damage: 1, speed: 1, count: 0 },
  hard: { name: 'Hard winter', damage: 1.5, speed: 1.15, count: 3 },
};

export const STAGES = [
  { title: 'Cold Open', text: 'Clear the two Drifters on the street ahead.' },
  { title: 'Porch Lights', text: 'Search three supply caches along the street.' },
  { title: 'The Kid Next Door', text: 'Follow the knocking and find Toby.' },
  { title: 'The Voice in the Phone', text: 'Reach the ringing phone and answer it.' },
  { title: 'Hold the Line', text: 'Survive until the phone line goes dead.' },
  { title: 'Beyond the Street', text: 'Take Toby to the north end of the street.' },
];
