// ALL PERSONAL CONTENT LIVES HERE. Replace every [BRACKETED] placeholder.
// Photos: drop files into public/images/<folder>/ and use the path below (relative to public/images/).
// Until a photo exists, a clearly labelled dark placeholder is shown in its place.

export type Layout = "full" | "left" | "right";
// For a video, set file to an .mp4 and optionally poster to a still image in the same folder.
export interface Memory { file: string; poster?: string; alt: string; caption?: string; date?: string; layout: Layout }
export interface Chapter { date: string; title: string; text: string; file?: string }

export const content = {
  pageTitle: "Happy Birthday, Mpho",
  name: "Mpho",
  birthday: "5 December",
  opening: {
    line: "I MADE THIS LIL SUMN FOR YOU",
    hint: "Open",
  },
  hero: {
    file: "hero/hero.jpg",
    alt: "[Describe the hero photo]",
    message: "MOST SPECIAL GIRL IN MY LIFE",
  },
  memoriesIntro: "OUR MOMENTS",
  memories: [
    { file: "memories/01.JPG", alt: "", caption: "MY NEW WALLPAPER", date: "3 December", layout: "full" },
    { file: "memories/02.jpg", alt: "", caption: "First Kiss", date: "4 September", layout: "left" },
    { file: "memories/03.JPG", alt: "", caption: "First Date", date: "24 August", layout: "right" },
  ] as Memory[],
  lovesTitle: "Things I love about you",
  loves: [
    "Your beautiful smile :)",
    "Your sense of humor",
    "BUBBLE BUTT",
    "How caring you are",
    "Your aura",
  ],
  story: [
    { date: "24 August", title: "How we met", text: "It was a cinema date planned by our parents but also you lol. You were so shy to ask me out and i didn't quite understand why. We watched Spiderman, spoke about superheroes, filled our mouths with snuck-in snacks and didn't know it would be the start of something so beautiful.", file: "portraits/story-01.jpg" },
    { date: "6 September", title: "Best Night of My Year", text: "We had our first kiss on this day", file: "portraits/story-04.jpg" },
  ] as Chapter[],
  letter: {
    greeting: "Dear Mpho,",
    // PLACEHOLDER: replace these paragraphs with your own letter. Add as many as you like.
    paragraphs: [
      "Today we celebrate you, the coolest person I know. Your presence lights up every room, and your laughter is contagious. I am so grateful for every moment we've shared and look forward to many more adventures together.",
      "I wish we could spend many more birthdays together, creating memories that will last a lifetime. You deserve all the happiness in the world, and I hope this year brings you endless joy and love.",
    ],
    signoff: "Always,",
    from: "Stunna",
  },
  finale: {
    file: "portraits/finale.jpg",
    alt: "[Describe the closing photo]",
    message: "Happy Birthday Ma Heart!!",
    closing: "I LOVE YOU.",
  },
};
