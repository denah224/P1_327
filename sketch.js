let cats = [];
let button1;
let gameState = 'menu';
let counter = 0;
let restartButton;

function preload(){
  myImage1 = loadImage ('tubbs.png'); // menu image
  startImage = loadImage ('candyImage.jpg'); // game start image
  winImage = loadImage ('winner.jpg'); // win image

  //cat images
  catImage1 = loadImage ('cat1.png');
  catImage2 = loadImage ('cat2.png');
  catImage3 = loadImage ('cat3.png');
  catImage4 = loadImage ('cat4.png');
  catImage5 = loadImage ('cat5.png');
  catImage6 = loadImage ('cat6.png');
  catImage7 = loadImage ('cat7.png');
  catImage8 = loadImage ('cat8.png'); 
  catImage9 = loadImage ('cat9.png');
  catImage10 = loadImage ('cat10.png');
}

function setup() {
  createCanvas(1440, 810);
  textFont('Caveat Brush');
  textAlign(CENTER);
  textSize(35);

  // set up for cat positions
  cats = [  
  { img: catImage1, x: 1150, y: 400 ,w: 120, h: 90, visible: true }, // good
  { img: catImage2, x: 230, y: 350, w: 120, h: 120, visible: true }, // good
  { img: catImage3, x: 1180, y: 250, w: 130, h: 100, visible: true }, // good
  { img: catImage4, x: 700, y: 500, w: 150, h: 120, visible: true }, // good
  { img: catImage5, x: 100, y: 250, w: 90, h: 100, visible: true }, // good
  { img: catImage6, x: 750, y: 195, w: 100, h: 160, visible: true }, // good
  { img: catImage7, x: 986, y: 130, w: 100, h: 100, visible: true }, // good
  { img: catImage8, x: 300, y: 600, w: 110, h: 110, visible: true }, // good
  { img: catImage9, x: 850, y: 650, w: 100, h: 80, visible: true },
  { img: catImage10, x: 10, y: 570, w: 140, h: 120, visible: true }
];

//function for button designs
function styleButton(button) {
  button.style('font-family', 'Caveat Brush');
  button.style('width', '150px');
  button.style('height', '100px');
  button.style('font-size', '45px');
  button.style('border-radius', '20px');
  button.style('border', '4px solid #000000');
}

  //start button
  button1= createButton('Start!');
  button1.position(640, 370);
  button1.style('background-color', '#88E788');
  styleButton(button1);
  button1.mousePressed(() => {
    gameState = 'start';
    button1.hide();
  });
}

function draw() {
  background('#FFFFFF');

  if (gameState === 'menu') {
    image(myImage1, 100,370,myImage1.width * 1.0, myImage1.height * 1.0);
    text("Welcome to Tubbs' Chaotic Cats!", width/ 2, 200);
    text('Find & click on as many cats as you can find!', width/2, 260);
    text('Press the start button to begin!', width / 2, 310);

  } else if (gameState === 'start') {
    //win screen
    if (counter === cats.length) {
      background('#FFFFFF');
      image(winImage, 100, 50, width, height);
      textSize(50); 
      fill ('#000000');
      text("You found all of Tubbs' cats!", width/2, 100);

      //restart button
      if (!restartButton) {
        restartButton = createButton('Play Again!');
        restartButton.position(width/2 - 75, height/2 + 260); 
        restartButton.style('background-color', '#FDFD96');
        restartButton.style('font-family', 'Caveat Brush');
        restartButton.style('width', '150px');
        restartButton.style('height', '120px');
        restartButton.style('font-size', '40px');
        restartButton.style('border-radius', '20px');
        restartButton.style('border', '4px solid #000000');
        restartButton.mousePressed(() => {
          counter = 0;
          cats.forEach(cat => cat.visible = true);
          restartButton.hide();
          restartButton = null;
        }
        );
        }
      }
        else {
          //reg game screen
          image(startImage, 0, 0, width, height);
          for (let i = 0; i < cats.length; i++) {
            let cat = cats[i];
            if (cat.visible) {
              image(cat.img, cat.x, cat.y, cat.w, cat.h);
        }
    }
    }

    textSize(40);
    fill('#FFFFFF'); //change color of te
    text('Cats Found: ' + counter, 100,40);
  }
}

function mousePressed() {
  if (gameState === 'start') {
    for (let i = 0; i < cats.length; i++) {
      let cat = cats[i];
      if (
        cat.visible &&
        mouseX > cat.x &&
        mouseX < cat.x + cat.w &&
        mouseY > cat.y &&
        mouseY < cat.y + cat.h
      ) {
        cat.visible = false; 
        counter++;
        break;
        // checkCatClick(cat);
      }
    }
    }
}
