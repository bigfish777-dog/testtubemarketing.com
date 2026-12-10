// Every word on the filming day page, kept apart from the layout so the
// copy survives redesigns untouched. Copy is
// Fish's (and the approved Investment section); don't rewrite it here.
// **double stars** = bold, _underscores_ = italic (rendered by rich.tsx):
// emphasis for skim readers (Fish, 8 Dec 2026).

export const hero = {
  tag: "Client filming day / Spring 2027",
  h1Lead: "Get months of ads and content filmed in a",
  h1Accent: "single day.",
  sub: "One day at a spa hotel in the Midlands next spring. We plan your shoot with you first, a professional videographer films it, and **you get it back edited and ready to use.** Then dinner, and a bed for the night.",
  cta: "I'm interested",
  ctaNote: "No booking and nothing to pay yet.",
  navCta: "I'm interested",
};

export const sheet = {
  head: ["Call sheet", "TTM-FD-01"],
  rows: [
    { k: "Production", v: "TTM client filming day" },
    { k: "When", v: "Late March or April 2027", note: "date to be confirmed" },
    { k: "Where", v: "A spa hotel in the Midlands", note: "venue to be confirmed" },
    { k: "Cast", v: "TTM clients, and a few friends of TTM" },
    { k: "Crew", v: "A professional videographer, plus Ad and Fish" },
    { k: "Wrap", v: "Dinner together, then stay over" },
  ],
  foot: ["Places limited", "Taking names"],
};

export const why = {
  h2: "Why we're doing this",
  paras: [
    "We're making more ads and videos for our clients than ever. Most of them start the same way: a script from us, then you, a phone and a spare ten minutes.",
    "Most of our clients are brilliant in a room. Then the camera goes on and it all goes a bit wooden. **That's normal, and it's why most ads filmed on a phone don't look like the person we know.**",
    "Hiring a videographer for a day yourself costs a grand or more to do properly - _and that's before anyone's planned what to film_.",
    "So Ad and I are doing it once, for everyone. Somewhere lovely, a proper videographer, everybody's shoot planned in advance, and **the lot filmed in one day.**",
  ],
  sign: "Fish",
  signRole: "Co-founder, Test Tube Marketing",
};

export const how = {
  h2: "How the day works",
  intro: "Four parts. You only need to be on camera for one of them.",
  steps: [
    {
      when: "Before the day",
      title: "We plan your shoot with you",
      text: "We'll get on a call and work out exactly what you're filming: the ads you need now, the ones you'll want later in the year, and some social content to keep you going in between. **We'll help you with the scripts too**, so you're not making it up on the spot.",
    },
    {
      when: "On the day",
      title: "Your slot with the videographer",
      text: "**You get your own time on camera**, filmed around the house and grounds, with us there to keep it on track. When you're not filming, there's the spa, and a room full of other business owners we rate.",
    },
    {
      when: "In the evening",
      title: "Dinner, and a bed for the night",
      text: "We all eat together, then stay over and head home the next morning. **Rooms are paid for separately.** If you'd rather arrive the night before as well, you're welcome to, at your own cost.",
    },
    {
      when: "Afterwards",
      title: "Your content, edited and ready",
      text: "**Your footage comes back edited and ready to use.** There'll be a sensible limit on how much each person films, so everyone gets a proper turn.",
    },
  ],
};

export const invest = {
  h2: "The investment",
  intro: "We don't have prices yet.",
  paras: [
    "We're getting quotes from a few hotels and videographers to work out what the day will cost. We'll confirm the figure along with the date and venue.",
    "This day isn't designed to make us money. There'll be an investment to secure your place, and **for our clients it'll be less than you'd pay to hire a videographer yourself.**",
  ],
  tiers: [
    { k: "Our clients", v: "Places are offered to you first." },
    {
      k: "Invited guests",
      v: "Depending on demand, we may invite a small number of past clients and people we know well, who we think would be good to have there. Their places cost more.",
    },
  ],
  policyLead: "And we have a strict",
  policyQuote: "no dickhead",
  policyTail: "policy.",
};

export const unknowns = {
  h2: "What we don't know yet",
  rows: [
    { k: "The date", v: "It'll definitely be late March or April 2027, and not in a school holiday. We'll confirm it as soon as the venue's booked." },
    { k: "The venue", v: "We're talking to a shortlist of spa hotels in the Midlands now." },
  ],
};

export const form = {
  h2: "Interested?",
  intro:
    "Leave your details and Ad or I will be in touch once the date and venue are set. **This isn't a booking, and there's nothing to pay yet.**",
};

export const foot = {
  company: "Test Tube Marketing Ltd, Balsall Common",
  privacy: "Privacy policy",
};
