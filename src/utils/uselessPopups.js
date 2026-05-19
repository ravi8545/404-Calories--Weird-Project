// Useless and cursed popups for maximum frustration
export const uselessPopups = [
  "Are you emotionally prepared for this burger?",
  "This pizza contains responsibility.",
  "System thinks you deserve fries.",
  "Your salad has trust issues.",
  "This kebab contains your regrets.",
  "Are you sure you're hydrated enough?",
  "The biryani has spoken. It demands respect.",
  "This choco lava cake might judge you.",
  "Your dignity is on the line. Continue?",
  "Calories: exist. Your willpower: ?",
  "This momos contains ancient wisdom.",
  "Is your heart ready for this samosa?",
  "You have been chosen by this paneer.",
  "This naan sees into your soul.",
  "The universe wonders: really?",
];

export const getRandomUselessPopup = () => {
  return uselessPopups[Math.floor(Math.random() * uselessPopups.length)];
};

export const fakeAds = [
  "👨‍⚕️ Doctors HATE this sandwich!",
  "🎉 You won 3 onions! (non-transferable)",
  "🥔 Click here to become a potato",
  "💰 Single fries in your area",
  "⚡ This one trick DESTROYS your diet",
  "🚀 Restaurants don't want you to know this",
  "🧠 Brain-dead? This kebab will fix it!",
  "💎 Limited edition: A FORK",
];

export const notificationToasts = [
  "Your salad is judging you.",
  "Chef is emotionally unavailable.",
  "Fries detected in your soul.",
  "This curry doesn't believe in you.",
  "Your order has abandonment issues.",
  "The biryani has entered the chat.",
  "Your wallet is crying.",
  "This pizza took 3 years to perfect.",
  "Garlic detected. Breath check: FAILED.",
  "Your phone called your mom about this order.",
];

export const getRandomToast = () => {
  return notificationToasts[Math.floor(Math.random() * notificationToasts.length)];
};
