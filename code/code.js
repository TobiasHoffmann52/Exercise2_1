function setup() {
  createCanvas(800, 800);
  noStroke();

  // Magenta
  let r1 = 179;
  let g1 = 29;
  let b1 = 181;

  // Green
  let r2 = 31;
  let g2 = 145;
  let b2 = 9;

  // Blue
  let r3 = 39;
  let g3 = 98;
  let b3 = 176;

  // Yellow
  let r4 = 245;
  let g4 = 245;
  let b4 = 78;


  // Amount of increments
  let steps = 100;
  let rectWidth = width / steps;
  let rectHeight = height / steps;

  // Calculate the difference between the four colors
  let rStep1 = (r2-r1) / steps;
  let gStep1 = (g2-g1) / steps;
  let bStep1 = (b2-b1) / steps;

  let rStep2 = (r4-r3) / steps;
  let gStep2 = (g4-g3) / steps;
  let bStep2 = (b4-b3) / steps;

  for (let i = 0; i < steps; i++) {
    let r = r1 + rStep1 * i;
    let g = g1 + gStep1 * i;
    let b = b1 + bStep1 * i;

    fill(r, g, b,);
    rect(i * rectWidth, 0, rectWidth, height);
  }

  for (let i = 0; i < steps; i++) {
    let r = r3 + rStep2 * i;
    let g = g3 + gStep2 * i;
    let b = b3 + bStep2 * i;

    fill(r, g, b,255/2);
    rect(0, i * rectHeight, width, rectHeight);
  }
}

function draw() {
}
