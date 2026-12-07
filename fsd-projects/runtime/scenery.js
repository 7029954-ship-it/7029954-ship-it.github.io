// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 1050, y: 219, width: 169, height: 169 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      { x: 91, width: 120, height: 250, scrollFactor: 0.25 },
      { x: 310, width: 143, height: 300, scrollFactor: 0.25 },
      { x: 585, width: 105, height: 208, scrollFactor: 0.25 },
      { x: 1070, width: 122, height: 229, scrollFactor: 0.25 },
      { x: 1281, width: 126, height: 270, scrollFactor: 0.25 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
     { x: 240, width: 50, height: 137, scrollFactor: 0.6 },
      { x: 560, width: 55, height: 154, scrollFactor: 0.6 },
      { x: 950, width: 50, height: 138, scrollFactor: 0.6 },
      { x: 1311, width: 57, height: 160, scrollFactor: 0.6 }
    ],
  },
};
