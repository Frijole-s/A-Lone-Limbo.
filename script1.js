// variables
let container = document.getElementById("container");
let leftbutton = document.getElementById("left");
let rightbutton = document.getElementById("right");
let backbutton = document.getElementById("back");

// Left room
let lImg = document.getElementById("storageRoom");
let turn = document.getElementById("turnAround");
let shelves = document.getElementById("shelf");
let box = document.getElementById("boxes");
let flashlight = document.getElementById("flashlight");

// Right room
let rImg = document.getElementById("displayRoom");
let tabletButton = document.getElementById("tablet");
let tabs = document.getElementById("tab");
let tabhold = document.getElementsByClassName("holds");
let cShock = document.getElementById("shock");

//Monsters
let attack = document.getElementById("depression");
let dHallway = "";
const dEYE = document.getElementById("dEye");
let prid = document.getElementById("pride");
let prideStage = 1;
let anxiety = document.getElementById("anxiety");

let bgImg = document.getElementById("background");
let lWalk = document.getElementById("walk");
let rWalk = document.getElementById("walk");
let ventbutton = document.getElementById("top");
let leftHallBtn = document.getElementById("leftHallBtn");
let rightHallBtn = document.getElementById("rightHallBtn");

// Sounds
let hallWalkSound = document.getElementById("walkSound");
let ladderSound = document.getElementById("ladder");
let tabletOpen = document.getElementById("openTab");
let winding = document.getElementById("wind");
let zap = document.getElementById("zaps");
let flashSound = document.getElementById("flash-sound");
let cloth = document.getElementById("cloth");

//DEATHS
let depressionDeath = document.getElementById("depressionDeath");
let prideDeath = document.getElementById("prideDeath");
let anxietyDeath = document.getElementById("anxietyDeath");
let slothDeath = document.getElementById("slothDeath")
let depTimer;
let anxTimer;
let videoStarted = false;
let righHallwayCompleted = false;
let leftHallwayCompleted = false;

let shelvesArray = [
  { top: "380px", left: "450px" },
  { top: "200px", left: "1130px" },
  { top: "150px", left: "420px" },
  { top: "500px", left: "630px" },
  { top: "520px", left: "230px" },
];

let boxesArray = [
  { top: "380px", left: "450px" }, //fine
  { top: "200px", left: "1130px" },
  { top: "150px", left: "980px" },
  { top: "200px", left: "700px" },
  { top: "480px", left: "1000px" },
];

let anxietySide = "";
let playerSide = "";
let swapInterval;
let foundCount = 0;

let gameTimer = setTimeout(
  function() {
      console.log("DEAD");
      slothDeath.style.display = "block";
  },
  420000, // 7 minutes
);

document.body.style.cursor = "url('Images/Dot.png'), auto";
// Door Movement
function topVent() {
  console.log("Vent");
  bgImg.src = "Images/Hiding.png";

  leftbutton.style.display = "none";
  rightbutton.style.display = "none";
  ventbutton.style.display = "none";
  backbutton.style.display = "block";
  attack.style.display = "none";
  ladderSound.play();

  // Timer for when attacked
  if (depTimer) {
    console.log("SAFE");
    attack.style.display = "block";
    if (dHallway === "right") {
      attack.style.transform = "scaleX(-1)";
    }
    attack.src = "Images/Depression(Hiding).mp4";
    attack.play();
    videoStarted = true;
    bgImg.style.display = "none";
    clearTimeout(depTimer);
    depTimer = null;
  }
}

function leftDoor() {
  console.log("Left");
  bgImg.src = "Images/SafeRoom(Left).png";
  leftbutton.style.display = "none";
  ventbutton.style.display = "none";
  rightbutton.style.display = "none";
  backbutton.style.display = "block";
  attack.style.display = "none";
  bgImg.style.display = "block";
  leftHallBtn.style.display = "block";

  let randomNumber = Math.random(); //0 - 1
  if (randomNumber <= 0.4) {
    // 40% chance enemy is in the hallway
    console.log("Boo");
    leftHallBtn.style.display = "none";
    dEYE.style.display = "block";
    dHallway = "left";
    depTimer = setTimeout(() => {
      console.log("DEAD");
      depressionDeath.style.display = "block";
      depTimer = null;
    }, 5000);
  }
}

function rightDoor() {
  console.log("Right");
  bgImg.src = "Images/SafeRoom(Right).png";
  leftbutton.style.display = "none";
  ventbutton.style.display = "none";
  rightbutton.style.display = "none";
  backbutton.style.display = "block";
  attack.style.display = "none";
  bgImg.style.display = "block";
  rightHallBtn.style.display = "block";

  let randomNumber = Math.random(); //0 - 1
  if (randomNumber <= 0.4) {
    // 40% chance enemy is in the hallway
    console.log("Boo");
    rightHallBtn.style.display = "none";
    dEYE.style.display = "block";
    dHallway = "right";
    depTimer = setTimeout(() => {
      console.log("DEAD");
      depressionDeath.style.display = "block";
      depTimer = null;
    }, 5000);
  }
}

function back() {
  console.log("Back");

  //check if they WERE in the vent && video over
  if (videoStarted && !attack.ended) {
    console.log("DEAD");
    depressionDeath.style.display = "block";
  }

  // remove or adds the buttons and display
  bgImg.src = "Images/SafeRoom(Forward).png";
  leftbutton.style.display = "block";
  rightbutton.style.display = "block";
  ventbutton.style.display = "block";
  attack.style.display = "none";
  backbutton.style.display = "none";
  bgImg.style.display = "block";
  dEYE.style.display = "none";
  leftHallBtn.style.display = "none";
  rightHallBtn.style.display = "none";
  prid.style.display = "none";
  rImg.style.display = "none";
  tabletButton.style.display = "none";
  cShock.style.display = "none";
  shelves.style.display = "none";
  box.style.display = "none";
  flashlight.style.display = "none";
  lImg.style.display = "none";

  if(leftHallwayCompleted && righHallwayCompleted){
    clearTimeout(gameTimer)
    container.style.display = "none";
  }
}

// Left Areas

function leftHall() {
  if (leftHallwayCompleted) return;
  console.log("left hall");
  bgImg.style.display = "none";
  lWalk.style.display = "block";
  leftHallBtn.style.display = "none";
  backbutton.style.display = "none";
  hallWalkSound.play();
  lWalk.play();

  setTimeout(function () {
    lImg.style.display = "block";
    lWalk.style.display = "none";
    turn.style.display = "block";
    shelves.style.display = "block";
    box.style.display = "none";
    flashlight.style.display = "flex";
    playerSide = "shelves";
    let randomNumber = Math.random(); // 0 - 1
    console.log(randomNumber);
    if (randomNumber <= 0.5) {
      anxietySide = "shelves";
    } else {
      anxietySide = "boxes";
    }

    showAnxiety();

    console.log(anxietySide, playerSide, "leftHallway");
    anxTimer = setInterval(() => {
      // todo die if they don't find anxiety in 5 seconds they die

      anxietyDeath.style.display = "block";
      console.log("DEAD");

      clearInterval(anxTimer);
      anxTimer = null;
    }, 15000);

    document.addEventListener("click", anxietyClick);

    document.addEventListener("mousemove", function (event) {
      let x = event.clientX - document.body.clientWidth * 1.5;
      let y = event.clientY - document.body.clientHeight * 1.5;
      flashlight.style.transform = `translate(${x}px, ${y}px)`;
    });
  }, 8000);
}

function anxietyClick(event) {
  let anxietyPos = anxiety.getBoundingClientRect();
  let xHit =
    event.clientX >= anxietyPos.x && event.clientX <= anxietyPos.x + 155;
  let yHit =
    event.clientY >= anxietyPos.y && event.clientY <= anxietyPos.y + 155;

  if (anxietySide == playerSide && xHit && yHit) {
    console.log("HIT");
    foundCount++;
    clearInterval(anxTimer);
    anxiety.style.display = "none";

    if (foundCount >= 5) {
      anxTimer = null;
      document.removeEventListener("click", anxietyClick);
      console.log("DONE");
      turn.style.display = "none";
      backbutton.style.display = "block";
      leftHallwayCompleted = true;
    } else {
      randomNumber = Math.random(); //0 - 1

      if (randomNumber <= 0.5) {
        anxietySide = "shelves";
      } else {
        anxietySide = "boxes";
      }

      console.log(anxietySide, playerSide, "inner interval");
      showAnxiety();

      anxTimer = setInterval(() => {
        // todo die if they don't find anxiety in 15 seconds they die

        anxietyDeath.style.display = "block";
        console.log("DEAD");

        clearInterval(anxTimer);
        anxTimer = null;
      }, 15000);
    }
  }
}

function showAnxiety() {
  if (anxietySide == "shelves" && playerSide == "shelves") {
    // 50% chance its on either

    anxiety.style.display = "block";

    anxiety.style.left = shelvesArray[foundCount].left;
    anxiety.style.top = shelvesArray[foundCount].top;
  } else if (anxietySide == "boxes" && playerSide == "boxes") {
    anxiety.style.display = "block";
    anxiety.style.left = boxesArray[foundCount].left;
    anxiety.style.top = boxesArray[foundCount].top;
  } else {
    anxiety.style.display = "none";
  }
}

function turnAround() {
  flashlight.style.backgroundImage = `radial-gradient(circle at center, transparent, #000 0%)`;
  flashSound.play();
  cloth.play();
  setTimeout(() => {
    flashlight.style.backgroundImage = `radial-gradient(circle at center, transparent, #000 15%)`;
  }, 1000);
  anxiety.style.display = "none";

  if (playerSide == "shelves") {
    shelves.style.display = "none";
    box.style.display = "block";
    playerSide = "boxes";
  } else {
    shelves.style.display = "block";
    box.style.display = "none";
    playerSide = "shelves";
  }

  console.log(anxietySide, playerSide, "turnAround");
  showAnxiety();
}

// Right Areas
function rightHall() {
  if (righHallwayCompleted) return;
  console.log("right hall");
  bgImg.style.display = "none";
  rightHallBtn.style.display = "none";
  backbutton.style.display = "none";

  // Play audio immediately
  hallWalkSound.currentTime = 0;
  hallWalkSound.play();

  // Show video element but wait until it has enough data before playing
  rWalk.style.display = "block";
  rWalk.currentTime = 0;

  function startVideo() {
    rWalk.play();
    rWalk.removeEventListener("canplaythrough", startVideo);

    setTimeout(function () {
      rImg.style.display = "block";
      rWalk.style.display = "none";
      tabletButton.style.display = "block";
      cShock.style.display = "block";
      cShock.addEventListener("click", shock);
      prid.style.display = "block";
      updatePride();
    }, 8000);
  }

  // If already buffered enough, play right away; otherwise wait for ready signal
  if (rWalk.readyState >= 3) {
    startVideo();
  } else {
    rWalk.addEventListener("canplaythrough", startVideo);
    rWalk.load(); // kick off buffering if not started
  }
}

function updatePride() {
  if (prideStage == 1) {
    prid.src = "Images/Pride(Phase1).png";
    console.log("Phase 1");
    prid.style.scale = "50%";
    prid.style.left = "400px";
    prid.style.top = "100px";
  } else if (prideStage == 2) {
    console.log("Phase 2");
    prid.src = "Images/Pride(Phase1Twitch).png";
    prid.style.scale = "75%";
    prid.style.left = "5px";
    prid.style.top = "175px";
  } else if (prideStage == 3) {
    console.log("Phase 3");
    prid.src = "Images/Pride(Phase 3).png";
    prid.style.left = "60%";
    prid.style.top = "25%";
    prid.style.scale = "100%";
  } else {
    console.log("Final phase");
    // attack
    prid.src = "Images/Pride(FinalPhase).png";
    prid.style.scale = "150%";
    prid.style.bottom = "25%";
    prid.style.left = "25%";

    setTimeout(() => {
      if (prideStage == 4) {
        prideDeath.style.display = "block";
      }
    }, 3000);
  }

  if (prideStage < 4 && !righHallwayCompleted) {
    let randMs = Math.floor(Math.random() * 11000) + 5000; // 5000 - 10000
    setTimeout(() => {
      prideStage++;
      updatePride();
    }, randMs);
  }
}

function tablet() {
  console.log("Toggle Tablet");
  tabletOpen.play();
  if (tabs.style.display == "block") {
    tabs.style.display = "none";
    for (let i = 0; i < tabhold.length; i++) {
      tabhold[i].style.display = "none";
    }
  } else {
    tabs.style.display = "block";

    let completion = [];
    let intervals = [];

    for (let i = 0; i < tabhold.length; i++) {
      tabhold[i].style.display = "block";
      completion[i] = 1;
      intervals[i] = null;

      tabhold[i].addEventListener("mousedown", function () {
        if (!intervals[i] && completion[i] < 15) {
          winding.loop = true;
          winding.play();
          intervals[i] = setInterval(function () {
            if (completion[i] == 15) {
              clearInterval(intervals[i]);
              intervals[i] = null;
              winding.pause();
              tabhold[i].style.background = "green";
              tabhold[i].style.opacity = "1";

              checkAllCompleted();
            } else {
              completion[i]++;
            }
          }, 1000); // 15 seconds
        }
      });

      tabhold[i].addEventListener("mouseup", function () {
        winding.pause();
        clearInterval(intervals[i]);
        intervals[i] = null;
      });

      function checkAllCompleted() {
        console.log("CHECK ALL COMPLETED");
        let completeCount = 0;
        for (let i = 0; i < tabhold.length; i++) {
          if (completion[i] == 15) completeCount++;
        }
        if (completeCount == 4) {
          // TODO: ALL DONE
          console.log("ALL DONE");
          righHallwayCompleted = true;
          prideStage = 1;
          updatePride();
          cShock.style.display = "none";
          tabs.style.display = "none";
          tabletButton.style.display = "none";
          backbutton.style.display = "block";
          for (let i = 0; i < tabhold.length; i++) {
            tabhold[i].style.display = "none";
          }
        }
      }
    }
  }
}

function shock() {
  console.log(prideStage);
  if (prideStage == 4) {
    prideStage = 1;
    zap.play();
    updatePride();
  }
}

document.addEventListener("dragstart", (e) => {
  e.preventDefault();
});
