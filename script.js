const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

const buttonContainer = document.querySelector(".button-container");

// Set initial positions
const setInitialPositions = () => {
  const rect = buttonContainer.getBoundingClientRect();
  const gap = 1.5 * 16; // approx gap in px
  const btnWidth = yesBtn.offsetWidth;
  const startX = (rect.width - btnWidth * 2 - gap) / 2;

  yesBtn.style.left = `${startX + btnWidth + gap}px`;
  yesBtn.style.top = '0px';
  noBtn.style.left = `${startX}px`;
  noBtn.style.top = '0px';
};

// Move no button to random position within button-container (mobile/desktop compatible)
const moveNoButton = () => {
  const containerRect = buttonContainer.getBoundingClientRect();
  const maxX = containerRect.width - noBtn.offsetWidth;
  const maxY = containerRect.height - noBtn.offsetHeight;

  const newX = Math.floor(Math.random() * maxX);
  const newY = Math.floor(Math.random() * maxY);

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
};


setInitialPositions(); // Set starting positions

// Evasive behavior on hover/enter/move/tap (dupe removed)
['pointerenter', 'pointermove', 'mousemove', 'touchstart', 'touchmove', 'click'].forEach(event => {
  noBtn.addEventListener(event, (e) => {
    e.preventDefault();
    moveNoButton();
  }, { passive: false });
});

// yes button functionality
yesBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  const timeoutId = setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    gifResult.play();
  }, 3000);
});
