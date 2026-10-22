import type { BrandCopy } from "./brand-es";

/** The brand guide at /brand in English; see `brand-es.ts`. */
export const brandEn: BrandCopy = {
  hero: {
    eyebrow: "Brand",
    heading: "The iaeste.es brand",
    lead: "How the IAESTE Spain website looks and writes, so that what you publish on it and on social media fits with the rest. It's for anyone who edits the site, at the national office or in a local committee.",
  },
  tools: {
    posts: {
      title: "Social media posts",
      body: "An Instagram post or story from an experience, a testimonial, an offer or an event on the site, or from your own photo and text.",
      cta: "Create a post",
    },
    generator: {
      title: "Logo generator",
      body: "Your committee's logo, or one for a working group or a project. Type the name and download it as SVG or PNG.",
      cta: "Make a logo",
    },
    certificate: {
      title: "Certificates",
      body: "A certificate of recognition for volunteers, speakers or attendees, ready to save as a PDF.",
      cta: "Create a certificate",
    },
    covers: {
      title: "Profile covers",
      body: "Your committee's LinkedIn, Facebook, YouTube or X cover, with your photo, your logo and your text.",
      cta: "Make a cover",
    },
  },
  logo: {
    heading: "Logo",
    lead: "The site's logo puts the IAESTE emblem, the word IAESTE and the country or committee together. It belongs to IAESTE international and is never redrawn. Always use the files on the logos page or the logo generator.",
    cta: "See logos",
    horizontal: {
      title: "Horizontal",
      body: "The one in the site's header and footer. Use it for anything wider than it is tall: covers, email signatures and slides.",
    },
    vertical: {
      title: "Vertical",
      body: "For square or tall formats, such as a social media profile picture, a poster or a roll-up.",
    },
    rules: [
      {
        title: "Clear space",
        body: "Keep a margin around the logo as tall as the I in IAESTE. No text or image goes inside it.",
      },
      {
        title: "Minimum size",
        body: "On screen, 120 px wide for the horizontal logo and 80 px for the vertical one. In print, 30 mm and 20 mm. Any smaller and the emblem turns into a blot.",
      },
      {
        title: "Backgrounds",
        body: "Navy on light backgrounds. White on navy or on a dark photo. If the photo is busy where the logo would sit, move the logo.",
      },
    ],
    dontsHeading: "What we don't do",
    donts: [
      { text: "Use any colour other than navy, black or white." },
      { text: "Stretch, rotate or crop it." },
      { text: "Add shadows, outlines or gradients." },
      {
        text: "Set the committee name in another typeface or build a logo of your own. For your committee's, use the logo generator.",
      },
      { text: "Place it over the busiest part of a photo." },
    ],
  },
  colour: {
    heading: "Colour",
    lead: "The site uses IAESTE's official palette and nothing else. Navy is the base, blue is for things you click and sky is for accents. Use them the same way outside the site so it's recognisable.",
    swatches: [
      {
        token: "navy",
        name: "Navy",
        use: "Logo, headings, and the site's header and footer.",
      },
      { token: "blue", name: "Blue", use: "Buttons and links." },
      {
        token: "blueStrong",
        name: "Strong blue",
        use: "Button hover and blue text on white.",
      },
      {
        token: "blueSecondary",
        name: "Secondary blue",
        use: "Charts and icons next to blue.",
      },
      {
        token: "sky",
        name: "Sky",
        use: "Accents on navy, like the eyebrows in headers.",
      },
      {
        token: "paper",
        name: "Paper",
        use: "Background of light sections.",
      },
      { token: "line", name: "Light grey", use: "Borders and dividers." },
      { token: "grey", name: "Grey", use: "Secondary text on white." },
      { token: "ink", name: "Ink", use: "Body text." },
    ],
    gradientsHeading: "Offer gradients",
    gradientsBody:
      "IAESTE uses two gradients for internship offers. On the site and on social media, keep them for offers, so people recognise one at a glance.",
  },
  type: {
    heading: "Type",
    lead: "The site uses one family, Jost. Futura, IAESTE's own, stays in the logo.",
    typeface: {
      title: "Jost",
      body: "The typeface of the whole site, drawn after Futura. Use it in posts, slides and documents too. The opening line in medium (500), headings in semibold (600), body text in regular (400) or light (300) for the lead under it and buttons in bold (700). It's free to download from Google Fonts.",
    },
    futura: {
      title: "Futura",
      body: "IAESTE's typeface and the logo's. It needs a paid licence, so the site uses Jost. You don't need it: committee names are already drawn into the logo files.",
    },
    sentenceCase: {
      title: "Sentence case",
      body: "Headings, buttons and labels are written like a normal sentence, in the admin panel too. Never all caps, which reads as shouting on screen and is harder to read.",
    },
    sample: "Paid internships in over 80 countries",
  },
  voice: {
    heading: "Voice",
    lead: "The site talks like a student who has done the internship telling another one about it. Direct, specific and no hype. Write news, events and experiences the same way.",
    rules: [
      {
        text: "Talk to students directly, as you. Address companies by name.",
      },
      {
        text: "The fact before the adjective. “Eight weeks in a lab in Munich” says more than “an amazing experience”.",
      },
      {
        text: "Everyday words. Use, help, many. Not leverage, facilitate or numerous.",
      },
      {
        text: "No superlatives and no rows of emoji. One exclamation mark per text at most.",
      },
      {
        text: "IAESTE España in Spanish, IAESTE Espanya in Catalan, IAESTE Spain in English. Local committee, not delegation.",
      },
      {
        text: "Spanish first. The Catalan or English version says the same thing, not a summary.",
      },
    ],
    before: "Live a UNIQUE and UNFORGETTABLE experience with IAESTE!! 🌍✈️🔥",
    after:
      "Marta spent twelve weeks designing turbines in Hamburg. Offers for next summer open in November.",
  },
  web: {
    heading: "On the site",
    lead: "What you fill in in the admin panel shows up in several places at once: the listing, the page, Google and the preview when a link is shared. These guidelines make it look right in all of them.",
    rules: [
      {
        title: "Titles",
        body: "Say what's happening in under 70 characters, with no full stop at the end. It's what people read on Google and WhatsApp.",
      },
      {
        title: "Summaries",
        body: "One or two sentences that make sense without the title. They show up in the listing and when the link is shared.",
      },
      {
        title: "Cover images",
        body: "Landscape and at least 2000 px wide. Set the focal point when you upload it so the crop doesn't cut off faces.",
      },
      {
        title: "Alt text",
        body: "Every image gets a sentence describing what it shows. People who can't see it rely on it, and so does Google.",
      },
      {
        title: "Links",
        body: "A link says where it goes: “See the offers”, not “click here”. On social media, link to the page on the site, not to a PDF.",
      },
      {
        title: "Languages",
        body: "Whatever you don't translate shows in Spanish on the English and Catalan versions. Better that than an unchecked machine translation.",
      },
    ],
  },
  photos: {
    heading: "Photos",
    lead: "The best photos on the site are of our students and committees. A real phone photo beats a stock image.",
    rules: [
      {
        text: "People doing something, in the lab, on site, on a committee trip. Better than empty landscapes.",
      },
      {
        text: "Before publishing someone's face or story, get their permission in writing. A message or an email is enough. The admin panel won't let you publish an experience without ticking it.",
      },
      {
        text: "For social media, ask for portrait photos and leave room at the top and bottom for text. For the site, landscape.",
      },
      {
        text: "With no photo of our own, use Pexels, which is free and needs no credit. Skip photos of people posing in an office.",
      },
      {
        text: "If someone else took the photo, put their name in the image's credit field.",
      },
    ],
    filesHeading: "IAESTE photos",
    filesBody:
      "For when you don't have a photo of your own. The navy version holds white text on top.",
  },
  social: {
    heading: "Social media",
    lead: "What we post on social media leads to the site, so it has to look like it. Students find us on Instagram, so the templates are made for Instagram. They work just as well on LinkedIn and WhatsApp.",
    feed: {
      title: "Post",
      body: "1080 × 1350 px, portrait 4:5. It fills more of the screen than a square post.",
    },
    story: {
      title: "Story",
      body: "1080 × 1920 px, 9:16. Keep the top 250 px and the bottom 340 px clear, where Instagram's buttons sit.",
    },
    tagging: {
      title: "Who to tag",
      body: "Tag @iaeste_spain in everything a local committee posts, and @iaeste_official when the post is about the programme as a whole.",
    },
    alt: {
      title: "Alt text",
      body: "Describe what the image shows in one sentence. People who can't see it rely on it.",
    },
    coversHeading: "Profile covers",
    coversBody:
      "With the site's photo and colours, ready to upload to the committee's page.",
  },
  documents: {
    heading: "More files",
    lead: "Other brand files to download.",
  },
  logosPage: {
    heading: "Logos",
    lead: "The IAESTE Spain logo and IAESTE international's logos, as SVG and as PNG with a transparent background. The IAESTE Spain logo also comes as EPS for print.",
    note: "If a logo is missing or one looks wrong, write to the web team.",
  },
  generatorPage: {
    heading: "Logo generator",
    lead: "For a committee, a working group or a project. Type the name and download the logo as SVG or as a 2000 px PNG, with the text already converted to outlines.",
  },
  postsPage: {
    heading: "Social media posts",
    lead: "Pick a template, fill it in and download the image for Instagram.",
    captionTip:
      "Say in two or three sentences what is happening and what the reader should do, with the date or deadline. Instagram does not link from captions, so say the link is in the bio. Tag @iaeste_spain, and @iaeste_official if the post is about the programme as a whole.",
  },
  certificatePage: {
    heading: "Certificates of recognition",
    lead: "To thank volunteers, speakers and attendees for their work. Fill in the details, check the preview and save the certificate as a PDF.",
  },
  coversPage: {
    heading: "Profile covers",
    lead: "Pick the network, add your photo, logo and text, and download the cover at the exact size. Logo and text stay inside what phones show.",
  },
};
