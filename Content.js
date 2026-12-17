const randomImages = ["https://i.redd.it/cyq3di3sbdsa1.png"];

function replaceImages() {
  const imgs = document.querySelectorAll("img");

  for (const image of imgs) {
    const index = Math.floor(Math.random() * randomImages.length);
    image.src = randomImages[index];
  }
}

// Run initially
replaceImages();

// Observe dynamically added elements
const observer = new MutationObserver(() => {
  replaceImages();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
