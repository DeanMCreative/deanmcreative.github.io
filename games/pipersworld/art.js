// Put pictures in the "art" folder and name them here, e.g. file: "art/unicorn.png"
// "" keeps the built-in drawing. height = size on screen. Characters face right.
const ART = {
  // Piper's unicorn. legs = where each leg swings from (fractions of the picture)
  player:     { file: "", height: 130, rig: { folder: "art/unicorn/",
                legs: [[0.348,0.547],[0.566,0.59],[0.8,0.596]] } },
  princess:   { file: "art/princess.png", height: 200 },
  cloud1:     { file: "art/cloud1.png", height: 130 },
  cloud2:     { file: "art/cloud2.png", height: 120 },
  cloud3:     { file: "art/cloud3.png", height: 130 },
  cloud4:     { file: "art/cloud4.png", height: 110 },
  cloud5:     { file: "art/cloud5.png", height: 115 },
  cloud6:     { file: "art/cloud6.png", height: 115 },
  dirt:       { file: "art/dirt.png" },       // repeats across raised ground
  grasstop:   { file: "art/grasstop.png" },   // repeats along the top
  platform:   { file: "art/platform.png" },   // stretched to each floating platform
  star:       { file: "art/star.png", height: 70 },
  rainbow:    { file: "art/rainbow.png", height: 420 },
  hill1:      { file: "art/hill1.png", height: 260 },
  hill2:      { file: "art/hill2.png", height: 190 },
  grass1:     { file: "art/grass1.png", height: 45 },
  grass2:     { file: "art/grass2.png", height: 55 },
  grass3:     { file: "art/grass3.png", height: 55 },
  grass4:     { file: "art/grass4.png", height: 65 },
  key:        { file: "art/key.png", height: 75 },
  gate:       { file: "art/gate.png", height: 280 },
  gateopen:   { file: "art/gate-open.png", height: 280 },
  tree1:      { file: "art/tree1.png", height: 280 },
  tree2:      { file: "art/tree2.png", height: 320 },
  tree3:      { file: "art/tree3.png", height: 240 },
  castle:     { file: "art/castle.png", height: 440 },
  flower1:    { file: "art/flower1.png", height: 85 },
  flower2:    { file: "art/flower2.png", height: 105 },
  flower3:    { file: "art/flower3.png", height: 90 },
  flower4:    { file: "art/flower4.png", height: 80 },
  flower5:    { file: "art/flower5.png", height: 100 },
  background: { file: "", height: 720 }   // a wide picture works best
};
