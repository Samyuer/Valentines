const noBtn = document.getElementById('no');

// This function moves the button to a random position
noBtn.addEventListener('mouseover', () => {
    // Calculate random coordinates within the window
    // We subtract 100 to keep the button from going off-screen
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// For touch screens (so she can't tap it either!)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevents the actual click
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

function Happyval(){
    document.getElementById('yes').style.backgroundColor = "pink";
    document.getElementById('question').innerHTML = "Yayyy! You're My Valentines💖  Scroll Down!";
    document.getElementById('no').style.display = "none";
}

const btn = document.getElementById('yes');
const container = document.getElementById('heartContainer');
const secretMessage = "To my dearest Valentine, I've loved you since the moment we've first met. With each passing day I find myself loving you more and more. For the last 2 years, 4months, and 27 days you've been my love, my heart, and my soul. Thank you for being my Valentines my dear. I love you so much more than you'll ever know 💖  Fuct fact the more you press yes the more hearts";
const secertImage = "valentine.jpeg";
btn.addEventListener('click', () => {
  for (let i = 0; i < 20; i++) {
    createHeart();
    }
    displayMessage();

});


function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('floating-heart');
  
  // Randomize the starting position and timing
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDelay = Math.random() * 2 + "s";
  heart.style.opacity = Math.random();
  
  container.appendChild(heart);
  
  // Remove the heart from the DOM after animation finishes to keep it clean
  setTimeout(() => {
      heart.remove();
    }, 4000);
}


function displayMessage() {
    document.getElementById('message').innerHTML = secretMessage;
       
}
