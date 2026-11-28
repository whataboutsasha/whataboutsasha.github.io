// All website copy and links live here, so text can be edited without touching layout code.
// Anything marked TODO still needs real info before launch.

export const seo = {
  title: 'Online Pilates with a Teacher | Beginner Pilates at Home',
  description:
    'Live, guided online pilates with a certified teacher. Beginner-friendly group and private classes from home. Your first class is free!',
};

// One booking page for every class for now; each card can get its own link later.
const BOOKING = 'https://app.acuityscheduling.com/schedule.php?owner=40929920';

export const links = {
  // External booking pages. While a link is null, its button shows as "coming soon".
  bookFree: BOOKING,
  bookGroup: BOOKING,
  bookPrivate: BOOKING,
  instagram: 'https://www.instagram.com/whataboutsasha/',
  whatsapp: 'https://wa.me/351932162583',
};

export const hero = {
  brand: 'Treat.',
  tagline: 'Online pilates with a teacher',
  bookLabel: 'Book a Class',
  aboutLabel: 'About',
  // Full-screen photo behind the first slide (in public/images): the park with the pink
  // blanket. Only turned upright and resized: colours untouched, and the photo's own colour
  // profile (Display P3, from the iPhone) kept, so it looks like the original. Each screen loads one:
  // regular screens the 1800px copy, sharp (Retina) desktop screens a 3024px one,
  // phones a 1500px one (sharp enough for their screens, but lighter).
  // backgroundPosition picks which part stays in view when cropping (horizontal %, vertical %).
  background: '/images/park.jpg',
  backgroundLarge: '/images/park-large.jpg',
  backgroundSmall: '/images/park-small.jpg',
  backgroundPosition: '50% 85%', // low, so wide screens show the pink blanket
};

export const book = {
  heading: 'Book a Class',
  intro:
    'Pick the format that feels right for you. All classes are live, guided and beginner-friendly, so you can enjoy pilates at home with a teacher by your side.',
  timezoneNote: 'All times in CET (Central European Time).',
  cards: [
    {
      id: 'free',
      title: 'First Class Free',
      description:
        'New here? Your first class is on me. The easiest way to try live pilates, meet me and see how it feels.',
      facts: ['50 min', 'All levels', 'Google Meet'],
      schedule: ['Tue 9:00', 'Thu 19:00', 'Fri 9:00'],
      // The code is highlighted inside the sentence
      promo: 'Use FIRSTFREE to get a free class',
      promoCode: 'FIRSTFREE',
      price: 'Free',
      link: 'bookFree',
      // 16:9, 1600 × 900 px, in public/images
      image: '/images/book-free.jpg',
      imageAlt: 'A golden retriever puppy lying on a purple yoga mat in a bright room, looking at the camera',
    },
    {
      id: 'group',
      title: 'Group Class',
      description:
        'Move together, get stronger and join a friendly community. A full-body mat workout for strength, mobility and control.',
      facts: ['50 min', 'All levels', 'Google Meet'],
      schedule: ['Tue 9:00', 'Thu 19:00', 'Fri 9:00'],
      price: '€10',
      link: 'bookGroup',
      // 16:9, 1600 × 900 px, in public/images
      image: '/images/book-group.jpg',
      imageAlt: 'Sasha in red kneeling on a light blue mat with her arms open, below three women doing a pilates exercise at home on a video call',
    },
    {
      id: 'private',
      title: 'Private Class',
      description:
        'Your time, your goals, my full attention. Pilates tailored to your body, your pace and your goals.',
      facts: ['One-on-one', 'Tailored to you', 'Google Meet'],
      schedule: ["We'll find a time that works for you"],
      price: '€60',
      link: 'bookPrivate',
      // 16:9, 1600 × 900 px, in public/images
      image: '/images/book-private.jpg',
      imageAlt: 'Sasha in red sitting on a light blue mat at home, hugging one knee and looking at the camera',
    },
  ],
};

export const about = {
  heading: 'Hi, I’m Sasha',
  // Shown 4:5 on desktop and 4:3 on tablet/phone, cropped to fill. imagePosition picks which part
  // stays in view when cropping (horizontal %, vertical %).
  image: '/images/about.jpg',
  imageAlt: 'A pilates class in a bright studio: a woman smiles down at a dog curled up under her legs on the mat while others sit and watch',
  imagePosition: '50% 55%',
  lead:
    'Join me for live, guided pilates at home. Whether you’re brand new to pilates or have practiced for years, you’ll feel at home here. Come as you are, have fun and move to feel better.',
  paragraphs: [
    'I’ve had many different relationships with movement. As a kid I was playful, trying things and quitting them. Then came the years of punishing myself with movement to reach an ideal that had nothing to do with my actual body. Only as an adult did I finally start to enjoy it.',
    'This year I became a certified pilates teacher with Muse Movement. It’s one of the best decisions I’ve ever made, and I can’t wait to share it with you!',
    'Unfortunately, unrealistic standards are back (maybe they never really left). And I think trying to squeeze yourself into them is the biggest waste of time. The biggest antidote I’ve found is joy. It’s taking up as much space as you need and not being afraid to be too much.',
    'In my guided pilates classes we build strength, move for joy and feel alive.',
  ],
  signoff: 'Isn’t that the biggest treat?',
};

export const faq = {
  heading: 'FAQ',
  items: [
    {
      q: 'Is online pilates good for beginners?',
      a: 'Absolutely! Beginner pilates is very welcome here. I guide you through every movement, and you can go at your own pace.',
    },
    {
      q: 'Do I need experience or special equipment?',
      a: 'No experience needed. Bring a mat and wear something comfy. Weights, a yoga block or a pilates ball are optional.',
    },
    {
      q: 'How do online pilates classes work?',
      a: 'You book a class, I send you a Google Meet link, and you join live from home. I’ll guide you through the whole class.',
    },
    {
      q: 'What’s the difference between group and private classes?',
      a: 'Group classes are social, energetic and a great way to join the community. Private classes are one-on-one and fully tailored to you.',
    },
    {
      q: 'Can I join from anywhere?',
      a: 'Yes! All you need is an internet connection and enough space for your mat. Just check the class time in your own time zone.',
    },
    {
      q: 'How does the free first class work?',
      a: 'The free first class is for people who have never had a class with me. It is one per person. It is available for group classes only. I will give you a one-time code on my website. Enter it at checkout to book your free class.',
    },
    {
      q: 'What if I miss a class?',
      a: 'No worries, life happens! [Add your rebooking or cancellation policy here.]', // TODO
    },
    {
      q: 'How do I book?',
      a: '[Add booking steps here.]', // TODO
    },
  ],
};

export const contact = {
  heading: 'Let’s Connect',
  text: 'Questions before your first class? I’d love to hear from you! Send me a message anytime.',
};

// The class policies page (/policies). Laid out like the Muse Movement studio policies:
// numbered sections, each a list of short rules. Optional bold label per rule:
// { label: 'Group classes', text: 'Cancel at least … hours before class.' }
// PLACEHOLDERS ONLY: Sasha writes the real text. Everything in [brackets] is to be replaced.
export const policies = {
  heading: 'Class Policies',
  intro: '[Short intro]',
  updated: '[Last updated: date]',
  backLabel: 'Back to the website',
  sections: [
    { title: '[Section 1, e.g. booking & payment]', items: [{ text: '[Rule]' }, { text: '[Rule]' }] },
    { title: '[Section 2, e.g. cancellations]', items: [{ text: '[Rule]' }, { text: '[Rule]' }] },
    { title: '[Section 3, e.g. joining a class]', items: [{ text: '[Rule]' }, { text: '[Rule]' }] },
    { title: '[Section 4, e.g. health & safety]', items: [{ text: '[Rule]' }, { text: '[Rule]' }] },
  ],
};
