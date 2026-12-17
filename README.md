# My First Chrome Extension

My first-ever Chrome extension — a small project built to learn the fundamentals of browser extensions. It replaces every image on YouTube with a random image of my choosing.

This one is a milestone: the first extension I've ever built from scratch. It started as a learning exercise and ended up being a fun way to understand how Chrome extensions actually work.

---

## What It Does

While you browse YouTube, the extension scans the page for every `<img>` element and swaps its source with a random image from a preset list. It also watches the page for images that load later (such as thumbnails that appear as you scroll) and replaces those too.

By default the list contains a single image, but you can add as many URLs as you like.

## How It Works

- **`manifest.json`** — The extension's configuration. Uses Manifest V3 and injects the content script only into `https://www.youtube.com/*`.
- **`Content.js`** — The logic. `replaceImages()` loops through every image on the page and assigns a random source. A `MutationObserver` watches for newly added elements and re-runs the replacement so nothing is missed.

## Installation

1. Download or clone this repository to your computer.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select this project's folder.
5. Open [YouTube](https://www.youtube.com) and watch the images change.

To update the images, open `Content.js` and add your own URLs to the `randomImages` array, then reload the extension from `chrome://extensions`.

## Project Structure

```
my-chrome-extension/
├── manifest.json   # Extension configuration (Manifest V3)
├── Content.js      # Image-replacement logic + MutationObserver
└── README.md       # You are here
```

## What I Learned

- How a Manifest V3 extension is structured.
- How content scripts are injected into matching pages.
- How to manipulate the DOM and keep up with dynamically loaded content using a `MutationObserver`.

## Resources

- [YouTube walkthrough](https://www.youtube.com/watch?v=Zt_6UXvoKHM)
- [ChatGPT conversation](https://chatgpt.com/share/6b23abc4-9144-83ec-97ab-2bbdeb941359)

> This is a learning project. Images are hardcoded, so treat it as a playground for experimenting with Chrome extension ideas.
