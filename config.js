// ─────────────────────────────────────────────────────────────
// THIS IS THE HEART OF THE SITE
// Everything here should sound like us, not like a birthday
// template assembled by someone who has never met him.
// ─────────────────────────────────────────────────────────────

const CONFIG = {

  // What I call him
  NICKNAME: "Mkungo K",

  // Who this is from
  FROM: "your favorite gremlin",

  // The birthday this little tradition started.
  // Every year this date rolls over and the site grows with him.
  FIRST_BIRTHDAY: "2025-08-10",

  // His actual birth year.
  // Update this once and never touch it again.
  BIRTH_YEAR: 2003,


  // ─────────────────────────────────────────────────────────
  // THINGS THAT ARE VERY HIM
  //
  // These are the things, interests and little details that
  // make the birthday messages feel like they're actually
  // about Mkungo.
  // ─────────────────────────────────────────────────────────

  INTERESTS: [
    "Leo and Luna, his two little shadows",
    "Mr. Nonchalant, permanently somewhere on the playlist",
    "Ariana Grande, on repeat, forever and always",
    "being rich, or at the very least looking like the plan is working",
    "cooking, which i fully intend to benefit from",
    "the cookbook I still plan to use one day",
    "earth-boy fits, linen, beads and bare feet in the grass",
    "Your rich-boy agenda and all the big dreams that come with it",
    "being warm enough to make cuddling with you dangerously easy",
    "thrifted finds and earth-boy fits",
  ],


  // ─────────────────────────────────────────────────────────
  // INSIDE JOKES / RUNNING BITS
  //
  // These should eventually be replaced with things only
  // the two of us would understand.
  // ─────────────────────────────────────────────────────────

  INSIDE_JOKES: [
    "remember when Leo jumped out of a bag and disappeared into the bushes at Toyota?",
    "the fact that I am taller than him and will never let him forget it",
    "his very specific dancing style and that head movement he does",
    "the way he can be completely unbothered one minute and somehow hilarious the next",
    "his rich-boy agenda",
    "the little things he does that he probably doesn't realize I notice",
  ],


  // ─────────────────────────────────────────────────────────
  // REAL MEMORIES
  //
  // Add one meaningful memory for each birthday.
  // The site can use these instead of generic messages.
  //
  // 1 = first birthday this site celebrated
  // 2 = second birthday
  // 3 = third birthday
  // and so on...
  // ─────────────────────────────────────────────────────────


  MEMORIES: {
    1: "the year we started this, April 2026",

    2: "the day we met for the first time at my house",

    3: "that random night I somehow ended up strangling you in my sleep while you were shouting, 'I can't breathe 😂'",

  },


  // ─────────────────────────────────────────────────────────
  // REAL PHOTOS
  //
  // Optional, same numbering as MEMORIES: 1 = first birthday,
  // 2 = second, and so on. Drop image files into the /photos
  // folder, then point a birthday number at the filename here.
  // Any year without an entry just keeps showing the placeholder
  // icon and color, so you can add these whenever you have them,
  // no rush, nothing breaks in the meantime.
  // ─────────────────────────────────────────────────────────

  PHOTOS: {
    1: "photos/mk.jpeg",
  },


  // ─────────────────────────────────────────────────────────
  // PINNED MESSAGES
  //
  // For when you want a photo to say one exact thing, word for
  // word, every single time, instead of the generator blending
  // it with a random term of endearment or a "remember" line.
  //
  // Same numbering as MEMORIES: 1 = first birthday, 2 = second,
  // and so on. If a number appears here, it completely overrides
  // anything MEMORIES or the generator would have produced for
  // that photo, and the "regenerate this note" option is hidden
  // for it, since there's nothing left to regenerate.
  // ─────────────────────────────────────────────────────────

  PINNED_MESSAGES: {
    1: "I love and appreciate you. Happy birthday to my favorite person. You are loved and I see you. I hope you live the best life yet and get to have the best experiences this life can offer. Note that growth is layered. I love you always.\n\nLove.",
  },



  // ─────────────────────────────────────────────────────────
  // HIS PERSONALITY IN MY WORDS
  //
  // This section helps keep generated messages sounding like
  // something I would actually say to him.
  // ─────────────────────────────────────────────────────────

  VOICE: {

    // What I actually call him.
    TERMS_OF_ENDEARMENT: [
      "babe",
      "my love",
      "K",
    ],


    // Specific things I love about him.
    // These should eventually be very personal.
    THINGS_I_LOVE_ABOUT_HIM: [
      "the way you speak, magical voice",
      "how you look at me",
    ],


    // Things I want him to remember when he visits this site.
    THINGS_I_WANT_HIM_TO_REMEMBER: [
      "you are loved",
      "I notice the little things about you",
      "I am proud of the person you are becoming",
      "you never have to have everything figured out",
      "I hope you get everything you've been working toward",
      "yes, I fully support the rich-boy agenda",
      "I hope you become successful without losing the person you are along the way",
      "I hope you always keep the parts of yourself that make you, you",
    ],
  },


  // ─────────────────────────────────────────────────────────
  // OUR RELATIONSHIP
  //
  // This tells the message generator that this isn't a generic
  // birthday website. This is something made by his girlfriend.
  // ─────────────────────────────────────────────────────────

  RELATIONSHIP: {

    STATUS: "boyfriend",

    MESSAGE_STYLE: [
      "personal",
      "warm",
      "playful",
      "romantic",
      "slightly teasing",
      "specific",
      "natural",
      "genuine",
      "like something I would actually say to him",
    ],


    // Things the generated messages should avoid.
    AVOID: [
      "generic birthday quotes",
      "corporate language",
      "overly polished love-letter language",
      "repeating the same compliment",
      "generic motivational quotes",
      "sounding like a greeting card",
      "sounding like an AI wrote it",
      "inventing memories",
      "using the same sentence structure repeatedly",
      "being romantic just for the sake of being romantic",
    ],
  },


  // ─────────────────────────────────────────────────────────
  // THE POINT OF THIS LITTLE WEBSITE
  //
  // This isn't just a birthday page. It should become a record
  // of him, and eventually a record of us.
  // ─────────────────────────────────────────────────────────

  SITE_PURPOSE:
    "A little corner of the internet made for Mkungo K. " +
    "A place that grows with him every year, keeps the memories " +
    "worth keeping, celebrates the person he is becoming, and " +
    "reminds him that somewhere along the way, he became one " +
    "of my favorite people.",


  // ─────────────────────────────────────────────────────────
  // OPTIONAL YEARLY NOTES
  //
  // These can give the generator different material as the
  // years go by instead of repeating the same birthday message.
  // ─────────────────────────────────────────────────────────

  YEARLY_THEMES: [
    "another year of becoming",
    "the things we've experienced together",
    "the person he is becoming",
    "the dreams he's chasing",
    "the little things that make him who he is",
    "the memories we haven't made yet",
    "the future we're still figuring out",
  ],


  // ─────────────────────────────────────────────────────────
  // A SMALL REMINDER FOR FUTURE ME
  //
  // Every year, add something real.
  //
  // A photo.
  // A memory.
  // An inside joke.
  // Something he said.
  // Something that happened.
  //
  // That's what will make this site special years from now.
  // ─────────────────────────────────────────────────────────
};


// Makes this file readable both by the browser (as a plain <script> global)
// and by the /api/reminder serverless function (as a CommonJS module).

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
