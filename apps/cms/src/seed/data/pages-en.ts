import type { PageCopy } from "./pages-es";
import { h, p, richText } from "../rich-text";
import { audiencesEn } from "./audiences-en";
import { committeesLink, figures, interestForm } from "./page-parts";

/**
 * Page copy in English, matching `pages-es.ts` slot for slot. Based on the
 * English version of the old iaeste.es where it existed (/en/…, checked
 * 2026-09-25), rewritten in plain British English.
 */

export const pagesEn = {
  home: {
    hero: {
      eyebrow: "Work · Experience · Discover",
      heading: "Paid internships abroad",
      subheading:
        "IAESTE connects science, engineering, technology and applied arts students with paid technical internships at companies in other countries.",
      primaryCta: interestForm("I want an internship abroad"),
      secondaryCta: committeesLink("Find your committee"),
    },
    audiences: {
      heading: "Who IAESTE is for",
      intro: "Students, companies and universities each have their own way in.",
      students: {
        title: "Students",
        body: "Live abroad while gaining work experience in your field, on a paid internship.",
        linkLabel: "How to go abroad",
      },
      companies: {
        title: "Companies",
        body: "Bring in international talent: you define the profile, we find and shortlist the candidate.",
        linkLabel: "Host a student",
      },
      universities: {
        title: "Universities",
        body: "Become a member school and open technical internships worldwide to your students.",
        linkLabel: "Become a member school",
      },
    },
    about: {
      heading: "What IAESTE is",
      intro:
        "IAESTE (International Association for the Exchange of Students for Technical Experience) is an international, non-profit student association that arranges paid internships abroad. Every year students from Spanish universities go abroad, and students from around the world come to Spain for theirs.",
      linkLabel: "About IAESTE Spain",
    },
    stats: figures.en.world,
    experiences: {
      heading: "Experiences",
      intro: "In the words of the people who lived them.",
    },
    events: {
      heading: "Upcoming events",
      intro: "Talks and activities run by the local committees.",
    },
    network: {
      heading: "A network of committees across Spain",
      intro:
        "Each local committee is a group of students at your university. They find companies, welcome new arrivals and decide who goes. If your campus has none, you can start one.",
    },
    cta: {
      heading: "Start with your committee",
      body: "Leave your details and we will tell you how it works at your university.",
      button: interestForm("Tell me more"),
    },
  },
  about: {
    hero: {
      heading: "About IAESTE Spain",
      subheading:
        "A non-profit student association, part of an international network founded in 1948.",
    },
    whoWeAre: {
      heading: "Who we are",
      body: richText(
        p(
          "IAESTE is an international non-profit association. It represents the interests of students, companies and universities through paid internships abroad lasting from one month to a year.",
        ),
        p(
          "Beyond the professional experience, an internship is a personal and cultural one: it opens new perspectives and helps overcome prejudice.",
        ),
        h("h3", "What we do"),
        p(
          "In Spain, our students go abroad while students from all over the world come here for their internships.",
        ),
        p(
          "Student volunteers run all of it: they welcome new arrivals, organise events, do the marketing, talk to companies and handle the paperwork. It is real work, and a way to learn.",
        ),
      ),
    },
    milestones: [
      {
        year: 1948,
        title: "IAESTE is founded",
        description:
          "Representatives of 10 European countries found it in January 1948 at Imperial College London.",
      },
      {
        year: 1951,
        title: "Spain joins",
        description: "Spain becomes an IAESTE member country.",
      },
      {
        year: 2005,
        title: "Registered in Luxembourg",
        description:
          "IAESTE becomes a registered association under Luxembourg law.",
      },
    ],
    stats: figures.en.spain,
    mission: {
      heading: "Mission",
      body: "To promote international understanding, cooperation and trust between students, academic institutions, employers and society; to offer a high-quality practical training programme; and to do so regardless of origin, culture, sex, sexual orientation, gender identity or expression, beliefs or disability.",
    },
    vision: {
      heading: "Vision",
      body: "We build bridges between all cultures through technical experience.",
    },
    values: {
      heading: "Values",
      intro:
        "We are committed to fostering international understanding and shaping the future of young people.",
      items: [
        { title: "Trust" },
        { title: "Commitment" },
        { title: "Diversity" },
        { title: "Growth" },
        { title: "Friendship" },
      ],
    },
    team: {
      heading: "Team",
      intro: "The people who coordinate IAESTE Spain.",
    },
  },
  ...audiencesEn,
  join: {
    hero: {
      heading: "Get involved with IAESTE",
      subheading:
        "Join the committee at your university or start a new one. You learn by doing here, and make friends for life.",
      primaryCta: committeesLink("Find your committee"),
      secondaryCta: interestForm("My university has no committee"),
    },
    volunteer: {
      heading: "Volunteer",
      intro:
        "Volunteering is the best way to prepare for working life, and the route to your own internship.",
      items: [
        {
          title: "Personal development",
          description:
            "Presenting, running events, people management, technology and public relations.",
        },
        {
          title: "Internationalisation",
          description:
            "A network of students from around the world, shared events and projects.",
        },
        {
          title: "Reach your goals",
          description:
            "Get your own internship abroad and help other students get theirs.",
        },
        {
          title: "Grow your network",
          description:
            "Professional contacts at companies and friends on every continent.",
        },
      ],
    },
    startCommittee: {
      heading: "Start a committee",
      intro: "If your campus has no committee, we will help you set one up.",
      steps: [
        {
          title: "Write to us",
          description:
            "Leave your details or email office@iaeste.es and we will tell you what it takes.",
        },
        {
          title: "Talk to your university",
          description:
            "The school becomes a member and names a responsible lecturer and a delegate.",
        },
        {
          title: "Find the first companies",
          description:
            "Every internship you secure in your city is a place abroad for your committee.",
        },
      ],
    },
    network: {
      heading: "Local committees",
      intro: "Find the committee nearest to you.",
    },
    cta: {
      heading: "Want to join?",
      body: "Leave your details and we will put you in touch with your committee.",
      button: interestForm("I want to take part"),
    },
  },
  contact: {
    hero: {
      heading: "Contact",
      subheading:
        "If you are a student, your local committee is the best place to start. For anything else, write to us.",
    },
    channels: [
      {
        label: "Companies and sponsors",
        email: "office@iaeste.es",
        description: "Offer an internship or partner with IAESTE Spain.",
      },
      {
        label: "Universities",
        email: "office@iaeste.es",
        description: "Become a member school.",
      },
      {
        label: "Everything else",
        email: "office@iaeste.es",
        description: "IAESTE Spain National Secretariat.",
      },
    ],
    form: {
      heading: "Write to us",
      intro: "We will reply as soon as we can.",
    },
  },
} satisfies PageCopy;
