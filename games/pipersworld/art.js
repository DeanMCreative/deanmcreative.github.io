// Put pictures in the "art" folder and name them here, e.g. file: "art/unicorn.png"
// "" keeps the built-in drawing. height = size on screen. Characters face right.
const ART = {
  // Piper's unicorn. legs = where each leg swings from (fractions of the picture)
  player:     { file: "", height: 180, rig: { folder: "art/unicorn/",
                legs: [[0.348,0.547],[0.566,0.59],[0.8,0.596]] } },
  princess:   { file: "", height: 150 },
  star:       { file: "", height: 60 },
  key:        { file: "", height: 60 },
  gate:       { file: "", height: 240 },
  castle:     { file: "", height: 440 },
  background: { file: "", height: 720 }   // a wide picture works best
};
