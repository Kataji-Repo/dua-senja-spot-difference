// The four scenes of Dua Senja, in rising difficulty.
// Each difference names the spot a player must mark, in panel space,
// and the label revealed once it is found. Painters in paint/ draw the
// left panel plain and the right panel with every difference switched on.
import { paintWarung } from './paint/warung.js';
import { paintHarbor } from './paint/harbor.js';
import { paintGarden } from './paint/garden.js';
import { paintStation } from './paint/station.js';

export const SCENES = [
  {
    id: 'warung',
    title: 'Warung Kopi Senja',
    place: 'a coffee stall at dusk',
    seconds: 100,
    paint: paintWarung,
    diffs: [
      { id: 'sign', x: 240, y: 115, r: 54, label: 'The sign now says KOPI PAGI' },
      { id: 'roof', x: 240, y: 171, r: 42, label: 'The middle roof stripe turned teal' },
      { id: 'jar', x: 220, y: 249, r: 30, label: 'A shelf jar is missing' },
      { id: 'lantern', x: 118, y: 248, r: 32, label: 'The left lantern changed colour' },
      { id: 'clock', x: 330, y: 238, r: 32, label: 'The wall clock tells another time' },
      { id: 'orange', x: 54, y: 372, r: 30, label: 'An orange left the crate' },
      { id: 'cat', x: 184, y: 422, r: 44, label: 'The cat dropped its tail' },
    ],
  },
  {
    id: 'harbor',
    title: 'Pelabuhan Fajar',
    place: 'fishing boats at first light',
    seconds: 95,
    paint: paintHarbor,
    diffs: [
      { id: 'sail', x: 262, y: 252, r: 36, label: 'The sail stripe turned teal' },
      { id: 'flag', x: 254, y: 188, r: 30, label: 'The masthead flag changed colour' },
      { id: 'hull', x: 238, y: 362, r: 38, label: 'The hull stripe turned gold' },
      { id: 'lamp', x: 541, y: 257, r: 32, label: 'The lighthouse lamp went dark' },
      { id: 'gull', x: 372, y: 58, r: 32, label: 'One gull left the flock' },
      { id: 'buoy', x: 140, y: 336, r: 34, label: 'The buoy changed colour' },
      { id: 'fish', x: 260, y: 376, r: 32, label: 'A drying fish is missing' },
      { id: 'docklight', x: 390, y: 368, r: 32, label: 'The dock lantern changed colour' },
    ],
  },
  {
    id: 'garden',
    title: 'Rumah Kaca Pagi',
    place: 'inside the botanical glasshouse',
    seconds: 90,
    paint: paintGarden,
    diffs: [
      { id: 'tulip', x: 110, y: 412, r: 32, label: 'One flower turned blue' },
      { id: 'butterfly', x: 190, y: 344, r: 34, label: 'The butterfly changed colour' },
      { id: 'snail', x: 246, y: 442, r: 34, label: 'The snail slid away' },
      { id: 'birdhouse', x: 150, y: 262, r: 38, label: 'The birdhouse roof turned teal' },
      { id: 'pot', x: 196, y: 96, r: 40, label: 'A hanging pot is missing' },
      { id: 'hat', x: 452, y: 334, r: 32, label: 'The gardener swapped hats' },
      { id: 'droplet', x: 298, y: 340, r: 46, label: 'The fountain lost its outer arc' },
      { id: 'sign', x: 98, y: 384, r: 54, label: 'The sign arrow points the other way' },
    ],
  },
  {
    id: 'station',
    title: 'Stasiun Tengah Malam',
    place: 'the last train home',
    seconds: 85,
    paint: paintStation,
    diffs: [
      { id: 'board', x: 431, y: 214, r: 44, label: 'The departure minute changed' },
      { id: 'trainwindow', x: 446, y: 307, r: 34, label: 'One train window went dark' },
      { id: 'towerclock', x: 298, y: 112, r: 38, label: 'The tower clock tells another time' },
      { id: 'suitcase', x: 254, y: 386, r: 38, label: 'The suitcase changed colour' },
      { id: 'pigeon', x: 336, y: 402, r: 32, label: 'One pigeon is missing' },
      { id: 'signal', x: 470, y: 361, r: 32, label: 'The signal turned green' },
      { id: 'poster', x: 63, y: 310, r: 32, label: 'The poster moon turned full' },
      { id: 'scarf', x: 150, y: 352, r: 32, label: 'The traveller swapped scarves' },
      { id: 'drink', x: 543, y: 351, r: 28, label: 'A vending drink is missing' },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((sum, scene) => sum + scene.diffs.length, 0);
