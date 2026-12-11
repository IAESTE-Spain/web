import type { PageCopy } from "./pages-es";
import { audiencesEn } from "./audiences-en";
import { coconEn } from "./cocon";
import { committeesLink, figures, interestForm } from "./page-parts";
import { h, p, richText } from "./rich-text";

/** Page copy in English, matching `pages-es.ts` slot for slot. */

export const pagesEn = {
  home: {
    seo: {
      title: "Paid internships abroad",
      description:
        "Students who find paid internships in more than 100 countries for other students. Join the committee at your university, or help us start one.",
    },
    hero: {
      eyebrow: "Work · Experience · Discover",
      heading: "Paid internships abroad",
      subheading:
        "IAESTE finds paid technical internships in more than 100 countries for students of engineering, science, architecture and other technical degrees. In Spain, eight local committees of student volunteers make it happen.",
      primaryCta: interestForm("I want an internship abroad"),
      secondaryCta: committeesLink("Find your committee"),
    },
    audiences: {
      heading: "Who IAESTE is for",
      intro: "Students, companies and universities. Each has its own way in.",
      students: {
        title: "Students",
        body: "Paid internships of 4 to 52 weeks at companies, labs and universities in other countries. You earn your place by working in your committee.",
        linkLabel: "How to go abroad",
      },
      companies: {
        title: "Companies",
        body: "Host a technical student from another country. You set the profile and the dates. IAESTE shortlists and handles the arrival.",
        linkLabel: "Host a student",
      },
      universities: {
        title: "Universities",
        body: "Make your school or faculty a member centre and your students can apply for internships worldwide.",
        linkLabel: "Become a member centre",
      },
    },
    about: {
      heading: "A place here is a place abroad",
      intro:
        "IAESTE is not a job board. Every internship a committee finds in its city for a foreign student is swapped, one for one, for an internship in another country for a student from here. It has worked that way since 1948.",
      linkLabel: "About IAESTE Spain",
    },
    stats: figures.en.home,
    experiences: {
      heading: "Experiences",
      intro: "The people who lived it, in their own words.",
    },
    events: {
      heading: "Upcoming events",
      intro:
        "Talks, information sessions and activities run by the local committees.",
    },
    network: {
      heading: "Eight committees across Spain",
      intro:
        "Each local committee is a group of students at your university. They find companies, welcome new arrivals and decide who goes. If your campus has none, we will help you start one.",
    },
    cta: {
      heading: "Start with your committee",
      body: "Tell us where you study and we will tell you how to take part from your university.",
      button: interestForm("Tell me more"),
    },
  },
  about: {
    seo: {
      title: "Who we are and what we do",
      description:
        "We are an association of student volunteers that finds paid internships in other countries, and Spain has been part of the network since 1951.",
    },
    hero: {
      heading: "About IAESTE Spain",
      subheading:
        "We are the Spanish Committee for the Exchange of Technical Students, an IAESTE member since 1951. Student volunteers who find internships for other students.",
    },
    whoWeAre: {
      heading: "Who we are",
      body: richText(
        p(
          "IAESTE, the International Association for the Exchange of Students for Technical Experience, is an international non-profit association based in Luxembourg with consultative status at the UN Economic and Social Council and UNESCO. It arranges paid internships in more than 100 countries for students of technical and scientific degrees.",
        ),
        p(
          "In Spain, IAESTE is a student association. Its members are schools and faculties across the country, organised in local committees and regional delegations, with a General Secretariat at the Universitat Politècnica de València. We joined the network in 1951. At first only the industrial engineering schools of Madrid and Barcelona took part.",
        ),
        h("h3", "What we do"),
        p(
          "Every year we find internships at Spanish companies for students from other countries, exchange them at the IAESTE annual conference and share the places we bring back among our own students. Around 60 students leave Spain each year, and about as many arrive to intern here.",
        ),
        p(
          "Some 300 volunteers run all of it. They talk to companies, process applications, meet arriving students, find them housing and organise their social programme. It is real work, and it is also how you earn a place.",
        ),
      ),
    },
    milestones: [
      {
        year: 1948,
        title: "IAESTE is founded",
        description:
          "Ten European countries found it in January 1948 at Imperial College London, at the initiative of James Newby, who ran the college's vacation work committee.",
      },
      {
        year: 1951,
        title: "Spain joins",
        description:
          "The Spanish Committee for the Exchange of Technical Students joins IAESTE. The industrial engineering schools of Madrid and Barcelona start, and Bilbao organises the same year.",
      },
      {
        year: 1959,
        title: "Beyond Europe",
        description:
          "With a UNESCO grant, IAESTE reaches Asia, South America and Africa.",
      },
      {
        year: 1981,
        title: "Regional delegations",
        description:
          "IAESTE Catalunya becomes the first delegation with a decentralised model. Valencia organises as a federation in 1986 and Andalusia founds its committee in Málaga in 1993.",
      },
      {
        year: 1985,
        title: "200,000 students",
        description:
          "IAESTE celebrates its 200,000th intern during the UN International Youth Year.",
      },
      {
        year: 2005,
        title: "An association in Luxembourg",
        description:
          "IAESTE registers as a non-profit association based in Luxembourg.",
      },
      {
        year: 2020,
        title: "Remote internships",
        description:
          "IAESTE opens remote internships and, from 2021, accepts students from countries without a committee.",
      },
    ],
    stats: figures.en.about,
    mission: {
      heading: "Mission",
      body: "To promote international understanding, cooperation and trust among students, academic institutions, employers and society. To run a high-quality internship programme between member countries. To operate regardless of origin, culture, sex, sexual orientation, gender identity or expression, beliefs or disability.",
    },
    vision: {
      heading: "Vision",
      body: "We bridge all cultures through technical experience.",
    },
    values: {
      heading: "Values",
      intro:
        "Give students technical experience relevant to their studies, give employers prepared and motivated people, and enrich those who travel and those who host. Five values guide the work of every committee.",
      items: [
        {
          title: "Trust",
          description:
            "Between countries, committees, employers and students. The whole exchange rests on it.",
        },
        {
          title: "Commitment",
          description:
            "To the student who arrives and to the company that hosts them.",
        },
        {
          title: "Diversity",
          description: "Students of more than 160 nationalities.",
        },
        {
          title: "Growth",
          description:
            "Professional and personal, for those who travel and those who organise.",
        },
        {
          title: "Friendship",
          description: "The network that remains once the internship ends.",
        },
      ],
    },
    team: {
      heading: "Team",
      intro:
        "The people who coordinate IAESTE Spain from the General Secretariat and the delegations.",
    },
  },
  ...audiencesEn,
  join: {
    hero: {
      heading: "Get involved with IAESTE",
      subheading:
        "Join the committee at your university or start a new one. You learn by doing here, and the work you put in is what earns you a place.",
      primaryCta: committeesLink("Find your committee"),
      secondaryCta: interestForm("My university has no committee"),
    },
    volunteer: {
      heading: "Volunteer",
      intro:
        "A local committee is a group of students who make the exchange work in their city. There is a job for every profile, and each year the association meets at the General Assembly in November and the international conference in January.",
      items: [
        {
          title: "Companies",
          description:
            "You find companies in your city and persuade them to host a foreign student. Every offer you secure is a place abroad for your committee.",
        },
        {
          title: "Reception",
          description:
            "You meet whoever arrives, help them with housing and go with them on their first day at work.",
        },
        {
          title: "Events and social programme",
          description:
            "You organise the activities for the students interning in your city and the information sessions at your university.",
        },
        {
          title: "Marketing, finance and IT",
          description:
            "Social media, accounts, the website and the committee's tools. What you learn here goes on your CV.",
        },
      ],
    },
    startCommittee: {
      heading: "Start a committee",
      intro:
        "If your school or faculty is not a member centre, we will help you set one up.",
      steps: [
        {
          title: "Write to us",
          description:
            "Leave your details or email office@iaeste.es. We will tell you the deadlines of the current campaign and the centre fee.",
        },
        {
          title: "Talk to your university",
          description:
            "The centre applies to the General Secretariat with a letter backed by its academic office. It needs a responsible lecturer and a centre delegate, the student who coordinates the day to day.",
        },
        {
          title: "Find the first companies",
          description:
            "Offers are handed in by mid-December. Every internship you secure in your city is a place abroad for your committee.",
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
  cocon: coconEn,
  contact: {
    seo: {
      title: "Get in touch with us",
      description:
        "Write to us if you want an internship abroad, a student at your company or a committee at your university. Our office is in Valencia.",
    },
    hero: {
      heading: "Contact",
      subheading:
        "If you are a student, your local committee is the best place to start. For anything else, write to the General Secretariat.",
    },
    channels: [
      {
        label: "Companies and sponsors",
        email: "office@iaeste.es",
        description:
          "Offer an internship at your company or partner with IAESTE Spain.",
      },
      {
        label: "Universities",
        email: "office@iaeste.es",
        description: "Become a member centre or start a committee.",
      },
      {
        label: "Everything else",
        email: "office@iaeste.es",
        description:
          "IAESTE Spain General Secretariat, at the Universitat Politècnica de València. Phone +34 963 699 480.",
      },
    ],
    form: {
      heading: "Write to us",
      intro: "We will reply as soon as we can.",
    },
  },
} satisfies PageCopy;
