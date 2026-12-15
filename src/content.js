// PERSONALISE ALL WRITTEN CONTENT IN THIS FILE.
// Replace the [ADD ...] text with your own words. Keep the keys and array structure intact.
// IMPORTANT: Do not change unlockTimestamp unless you intentionally want to change the birthday unlock.
export const content = {
  herName: "Srijita",
  nickname: "Joyee",
  fromName: "Baban",
  birthday: "16 December 1999",
  relationshipStart: "4 March 2023",
  unlockTimestamp: "2026-12-16T00:00:00+05:30",
  timezone: "Asia/Kolkata",

  // Replace only the bracketed text with your own words. Keep each section short.
  birthdayLine: "HAPPY BIRTHDAY LOVE....",
  intro: "MANY MANY HAPPY RETURN OF THE DAY...",

  // Four short reasons are enough.
  reasons: [
    "You probably don't realise how much your smile can change my mood. Even on a tiring day, seeing you happy makes everything feel a little better. I hope you never stop smiling like that.",
    "It's the little things you do that mean the most to me. The way you ask if I've eaten, whether I'm okay or how my day went. Maybe they seem like ordinary things to you, but I notice them, and I love them.",
    "Life isn't always exciting or easy, but having you beside me makes the journey so much better. Even the most normal days become memories when I'm spending them with you.",
    "I don't need a special reason to love you. I love you for who you are, including all your little quirks, your moods, your craziness and everything that makes you different. I wouldn't want you to be anyone else."
  ],

  // Two short paragraphs for your letter.
  letter: [
    "Sometimes I wonder if I tell you enough how important you are to me. You have become such a beautiful part of my life, and I'm genuinely grateful for that.\n\n I know we're not perfect. We have our silly arguments, misunderstandings, different opinions and those moments when we don't agree on anything. But even after all that, I wouldn't want to imagine my days without you.",
    "You make me happy in ways you probably don't even realise. Your smile, your little habits, the way you talk, and even the smallest things you do have become things I cherish. \n\n I don't promise that every day will be perfect, but I do promise that I'll keep choosing us, keep learning, keep understanding and keep trying to make this relationship stronger.\n\n Thank you for being you. Thank you for coming into my life."
  ],

  // Two milestones in your story.
  timeline: [
    { date: "4 March 2023", title: "Our First Date", text: "After School our first informal meeting", tag: "THE BEGINNING" },
    { date: "26 July 2026", title: "Our First Date with Family", text: "Moving towards a new beginning", tag: "A FAVOURITE DAY" }
  ],

  // Add 9 photos in public/assets/photos/ using photo-01.jpg ... photo-09.jpg.
  photos: Array.from({ length: 9 }, (_, i) => ({
    src: `/assets/photos/photo-${String(i + 1).padStart(2, "0")}.jpg`,
  })),

  // Chapter Six gift reveal: write your own message here.
  giftMessage: "I know I can't always be there to make every moment special, but I wanted to create something that would make you smile whenever you see it.\n This little surprise is just a small way of reminding you how much you mean to me. It's not about the gift itself; it's about the person receiving it.\n And that person is my favourite one. ❤️",

  // One video only: public/assets/videos/video-01.mp4
  videos: [
    { src: "/assets/videos/video-01.mp4", title: "Birthday Wish", caption: "An heartfelt Birthday wish from my end" }
  ],

  // Two little notes.
  hiddenNotes: [
  {
    title: "For When You Miss Me",
    text: "Hey Joyee, I wish I could be there with you whenever you need a hug or just someone to sit beside you. Until then, remember that you're always on my mind, no matter how busy life gets. I miss our random talks, your smile and even your little complaints. Take care of yourself, okay? Your Baban loves you. ❤️"
  },
  {
    title: "A Little Reminder For You",
    text: "Hey my favourite person, just a little reminder that you're doing better than you think. Don't be too hard on yourself. I know you have dreams, worries and days when things don't go as planned. But I believe in you, even on the days when you doubt yourself. Keep smiling, keep being your crazy self, and never forget how special you are to me. Lots of love, Your Baban. ❤️"
  }
],

  // Two simple promises for the future.
  promises: [
    "I promise to keep choosing you, not just on the easy and happy days, but also when things get difficult. I'll keep putting effort into us because what we have is worth it.",
    "I promise to keep making memories with you, laughing at silly jokes, supporting your dreams and finding new reasons to fall in love with you. I don't know exactly what the future holds, but I know I want you in it."
  ],

  finalMessage: "আমার বাবাটা khub bhalo thak khub shustho thak ami chai jaate tr shob moner bashona purno hok"
};
