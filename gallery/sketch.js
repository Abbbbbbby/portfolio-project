// this is essentially my l5 project translated into p5js
let canvas;

// variables for loadImage and array lists
let base;
let glass;

let expression1;
let expression2;
let expression3;

let expressions;

let layer1;
let layer2;
let layer3;
let layer4;
let layer5;
let layer6;
let layer7;
let layer8;
let layer9;
let layer10;
let layer11;
let layer12;
let layer13;
let layer14;
let layer15;

let sauceLayers;
let otherLayers;

let topping1;
let topping2;
let topping3;
let topping4;
let topping5;
let topping6;
let topping7;
let topping8;
let topping9;

let frontToppings;
let otherToppings;

// for the function toppingsMaker()
let start;
let range;

// for cuteTextGenerator()
let cuteText;
let textPicked;

async function setup() {
  canvas = createCanvas(500, 625);
  canvas.parent("sketch-holder");

  // set frame rate
  frameRate(60);

  // set background color
  background('white');

  // loadImage() for all the images
  base = await loadImage('assets/p2-base.png');
  glass = await loadImage('assets/p2-glass.png');

  expression1 = await loadImage('assets/expressions/expression-1.png');
  expression2 = await loadImage('assets/expressions/expression-2.png');
  expression3 = await loadImage('assets/expressions/expression-3.png');

  expressions = [expression1, expression2, expression3];

  layer1 = await loadImage('assets/layers/parfaitLayers-1.png');
  layer2 = await loadImage('assets/layers/parfaitLayers-2.png');
  layer3 = await loadImage('assets/layers/parfaitLayers-3.png');
  layer4 = await loadImage('assets/layers/parfaitLayers-4.png');
  layer5 = await loadImage('assets/layers/parfaitLayers-5.png');
  layer6 = await loadImage('assets/layers/parfaitLayers-6.png');
  layer7 = await loadImage('assets/layers/parfaitLayers-7.png');
  layer8 = await loadImage('assets/layers/parfaitLayers-8.png');
  layer9 = await loadImage('assets/layers/parfaitLayers-9.png');
  layer10 = await loadImage('assets/layers/parfaitLayers-10.png');
  layer11 = await loadImage('assets/layers/parfaitLayers-11.png');
  layer12 = await loadImage('assets/layers/parfaitLayers-12.png');
  layer13 = await loadImage('assets/layers/parfaitLayers-13.png');
  layer14 = await loadImage('assets/layers/parfaitLayers-14.png');
  layer15 = await loadImage('assets/layers/parfaitLayers-15.png');

  sauceLayers = [layer1, layer9, layer10, layer11, layer12];
  otherLayers = [layer2, layer3, layer4, layer5, layer6, layer7, layer13, layer14, layer15];

  topping1 = await loadImage('assets/toppings/parfaitToppings-1.png');
  topping2 = await loadImage('assets/toppings/parfaitToppings-2.png');
  topping3 = await loadImage('assets/toppings/parfaitToppings-3.png');
  topping4 = await loadImage('assets/toppings/parfaitToppings-4.png');
  topping5 = await loadImage('assets/toppings/parfaitToppings-5.png');
  topping6 = await loadImage('assets/toppings/parfaitToppings-6.png');
  topping7 = await loadImage('assets/toppings/parfaitToppings-7.png');
  topping8 = await loadImage('assets/toppings/parfaitToppings-8.png');
  topping9 = await loadImage('assets/toppings/parfaitToppings-9.png')

  frontToppings = [topping7, topping8];
  otherToppings = [topping1, topping2, topping3, topping4, topping5, topping6];

  // draw first instance of each part by calling functions
  layerMaker();
  image(base, 0, 0, 500, 625);
  cuteTextGenerator();
  toppingsMaker();
  image(glass, 0, 0, 500, 625);
  image(random(expressions), 0, 0, 500, 625);
}

function layerMaker() {
  image(random(sauceLayers), 0, 250, 500, 625);
  image(random(sauceLayers), 0, 180, 500, 625);
  image(random(sauceLayers), 0, 100, 500, 625);
  image(random(sauceLayers), 0, 10, 500, 625);

  image(random(otherLayers), 0, 225, 500, 625);
  image(random(otherLayers), 0, random(135, 145), 500, 625);
  image(random(otherLayers), 0, random(45, 55), 500, 625);
}

function toppingsMaker() {
  start = floor(random(0, 5));
  range = floor(random(start, 6));

  for (let i = start; i <= range; i += 1){
    image(otherToppings[i], 0, 0, 500, 625);
  }

  image(random(frontToppings), 0, 0, 500, 625);

  if (random([true, false])) {
    image(topping9, 0, 0, 500, 625);
  }
}

function cuteTextGenerator() {
  cuteText = ["pafu pafu nya nya", ":3c", "yay!!", "(^///^)", "(*^ o ^*)", "sweet!!"];
  for (let i = 0; i < 2; i += 1) {
    textPicked = random(cuteText);
    push();
      textAlign(CENTER);
      fill(255);
      textSize(18);
      text(textPicked, 390, (80 + (i*30)));
    pop();
  }
}

function draw() {
  if (frameCount % 120 == 0) {
    clear();
    background('white');

    layerMaker();
    image(base, 0, 0, 500, 625);
    cuteTextGenerator();
    toppingsMaker();
    image(glass, 0, 0, 500, 625);
    image(random(expressions), 0, 0, 500, 625);
  }
}