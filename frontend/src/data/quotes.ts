export const gratitudeQuotes = [
  "Gratitude is the healthiest of all human emotions. The more you express gratitude for what you have, the more likely you will have even more to express gratitude for.",
  "Gratitude turns what we have into enough, and more. It turns denial into acceptance.",
  "The greatest gift is the gift of gratitude. As you learn to consciously appreciate what you have, your life becomes filled with more and more blessings.",
  "Gratitude is a powerful catalyst for happiness. It's the spark that lights a fire of joy in your soul.",
  "When you practice gratitude, there is a sense of respect toward other things. You acknowledge the beauty of simple things.",
  "Appreciating what you have will shift your focus from what you don't have, and that shift will eventually change your life.",
  "Gratitude is the sign of noble souls. It's the foundation for a meaningful and peaceful life.",
  "The more grateful I am, the more beauty I see. Gratitude unlocks the fullness of life.",
  "Gratitude is not just the best of virtues, but the parent of all virtues. Every good thing flows from appreciation.",
  "A grateful heart is a magnet for miracles. When you appreciate what you have, the universe responds with abundance.",
];

export const getRandomQuoteForToday = (): string => {
  // Use today's date to generate a consistent daily quote
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24
  );
  const index = dayOfYear % gratitudeQuotes.length;
  return gratitudeQuotes[index];
};