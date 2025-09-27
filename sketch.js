function setup() {
  createCanvas(400, 400);
  background(200, 220, 255);
}

function draw() {
  fill(255, 200, 0);
  ellipse(200, 200, 100, 100);
  
  for (let i = 0; i < 20; i++) {
    line(200, 200, random(width), random(height));
  }
  
  noLoop();
}
