// Server-only. This file never ships to the browser.
// Extend to ~365 single-word nouns, ordered by difficulty if you like.
const WORDS = [
  "elephant", "umbrella", "guitar", "bicycle", "volcano", "pizza", "mirror",
  "lighthouse", "penguin", "passport", "kettle", "camel", "telescope", "scooter",
  "mango", "bridge", "candle", "helmet", "ladder", "tiger", "compass", "pillow",
  "sandwich", "rainbow", "anchor", "backpack", "cactus", "diamond", "noodles",
  "hammer", "spider", "clock", "lantern", "tractor", "samosa", "peacock",
  "button", "wallet", "bell", "pyramid",
];

// Day 0 = 7 Dec 2026. Day rolls over at midnight IST (UTC+5:30).
const START = Date.UTC(2026, 11, 7);
const IST = 19800000;

function dayNumber() {
  return Math.floor((Date.now() + IST - START) / 864e5);
}

function todaysWord() {
  const n = dayNumber();
  return WORDS[((n % WORDS.length) + WORDS.length) % WORDS.length];
}

module.exports = { dayNumber, todaysWord };