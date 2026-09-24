import type { StaticPage, StaticPageKey } from "../types";
import { h3, p, rich, ul } from "./helpers";

type Draft = Omit<StaticPage, "key" | "updatedAt">;

/** Development fixtures for the fixed pages, in English. */
export const pagesEn: Record<StaticPageKey, Draft> = {
  about: {
    title: "About IAESTE Spain",
    lead: "A non-profit student association and part of an international network founded in 1948.",
    heroImage: {
      url: "/images/placeholder-hero-3.jpg",
      alt: "Decorative navy background with the IAESTE emblem",
      width: 2400,
      height: 1350,
    },
    sections: [
      {
        id: "who",
        heading: "Who we are",
        body: rich(
          p(
            "IAESTE (International Association for the Exchange of Students for Technical Experience) is an international non-profit association. It represents students, employers and universities through paid internships abroad.",
          ),
          p(
            "It was founded in January 1948 at Imperial College London by representatives of 10 European countries. Spain joined in 1951.",
          ),
        ),
      },
      {
        id: "what",
        heading: "What we do",
        body: rich(
          p(
            "Students from Spanish universities do internships abroad, and students from around the world come to do theirs here.",
          ),
          p(
            "Hundreds of student volunteers make it work: they welcome new arrivals, run events and marketing, talk to companies and handle the paperwork. It is real work, and a way to learn.",
          ),
        ),
        image: {
          url: "/images/placeholder-section-1.jpg",
          alt: "Decorative illustration with the IAESTE emblem on a navy background",
          width: 1200,
          height: 800,
        },
      },
      {
        id: "values",
        heading: "Mission and values",
        body: rich(
          p(
            "We build bridges between cultures through technical experience. We give higher-education students practical experience related to their studies, offer employers motivated trainees, and enrich the communities that host them.",
          ),
          p(
            "We operate regardless of origin, culture, sex, sexual orientation, gender identity or expression, beliefs or disability. Our values: trust, commitment, diversity, growth and friendship.",
          ),
        ),
      },
    ],
  },
  students: {
    title: "Internships abroad",
    lead: "Paid internships in your field, from 6 weeks to a year, at companies, labs and universities in other countries.",
    heroImage: {
      url: "/images/placeholder-hero-4.jpg",
      alt: "Decorative navy background with the IAESTE emblem",
      width: 2400,
      height: 1350,
    },
    cta: { label: "Find your committee", href: "/committees" },
    sections: [
      {
        id: "offer",
        heading: "What you get",
        body: rich(
          ul(
            [
              "Experience in your field.",
              "Real technical work related to what you study.",
            ],
            [
              "A paid internship.",
              "Enough to cover at least accommodation, food and transport.",
            ],
            [
              "People waiting for you.",
              "IAESTE in the host country meets you and helps you settle in.",
            ],
            [
              "A network for life.",
              "Students from all over the world who have done the same.",
            ],
          ),
        ),
      },
      {
        id: "how",
        heading: "How a place is earned",
        body: rich(
          p(
            "Places come from the exchange: your local committee finds internships in your city for foreign students and trades them for places abroad. The more companies your city secures, the more students go.",
          ),
          p(
            "So the first step is your local committee. Each committee sets its own criteria for allocating places, usually based on the work you do for the association.",
          ),
        ),
      },
      {
        id: "who",
        heading: "Who can go",
        body: rich(
          p(
            "University students of engineering, science, architecture and applied arts. Exact requirements depend on each placement: field, year and languages.",
          ),
        ),
      },
    ],
  },
  companies: {
    title: "Technical talent from around the world",
    lead: "Host students from other countries as interns, with the profile you need and no management fee.",
    heroImage: {
      url: "/images/placeholder-hero-5.jpg",
      alt: "Decorative navy background with the IAESTE emblem",
      width: 2400,
      height: 1350,
    },
    cta: { label: "Email IAESTE", href: "mailto:office@iaeste.es" },
    sections: [
      {
        id: "why",
        heading: "What we offer",
        body: rich(
          ul(
            [
              "A tailored profile.",
              "Choose the field, level of study, languages, length and technical requirements.",
            ],
            [
              "Shortlisting.",
              "IAESTE screens candidates and presents the best match.",
            ],
            [
              "Support.",
              "IAESTE Spain volunteers stay in touch with the intern so they settle in well.",
            ],
          ),
        ),
      },
      {
        id: "how",
        heading: "How to take part",
        body: rich(
          p(
            "Email ",
            { text: "office@iaeste.es", href: "mailto:office@iaeste.es" },
            " with what you are looking for. The company sets the length, usually between three and 18 months, and pays the intern enough to cover their stay.",
          ),
          p(
            "Every internship you offer in Spain opens a place abroad for a student from your city.",
          ),
        ),
      },
    ],
  },
  universities: {
    title: "Put your university on the map",
    lead: "As an IAESTE member centre, your students get access to technical internships worldwide.",
    heroImage: {
      url: "/images/placeholder-hero-5.jpg",
      alt: "Decorative navy background with the IAESTE emblem",
      width: 2400,
      height: 1350,
    },
    cta: { label: "Contact us", href: "/contact" },
    sections: [
      {
        id: "offer",
        heading: "What your school gains",
        body: rich(
          ul(
            [
              "Internships for your students.",
              "Paid professional experience in their field, in other countries.",
            ],
            [
              "Internationalisation.",
              "Students who come back with a new perspective, and students from abroad arriving in your city.",
            ],
            [
              "A global network.",
              "Students, alumni, employers and universities worldwide.",
            ],
          ),
        ),
      },
      {
        id: "how",
        heading: "How to become a member centre",
        body: rich(
          p(
            "Apply to the National Secretariat. The centre completes a basic registration, pays an annual fee and names a responsible professor and a student delegate who coordinates activity.",
          ),
        ),
      },
    ],
  },
  experiences: {
    title: "Experiences",
    lead: "People from the network on what IAESTE has meant to them.",
    sections: [],
  },
  blog: {
    title: "Blog",
    lead: "How IAESTE works, news from the network and guides to going abroad.",
    sections: [],
  },
  events: {
    title: "Events",
    lead: "Information sessions, meetups and committee activities.",
    sections: [],
  },
  committees: {
    title: "Local committees",
    lead: "Each committee is a group of students at one university. It is your first contact with IAESTE.",
    cta: { label: "Start a committee", href: "/get-involved" },
    sections: [],
  },
  "get-involved": {
    title: "Join the network",
    lead: "Join the committee at your university or start a new one. You learn by doing here, and make friends for life.",
    heroImage: {
      url: "/images/placeholder-hero-4.jpg",
      alt: "Decorative navy background with the IAESTE emblem",
      width: 2400,
      height: 1350,
    },
    sections: [
      {
        id: "join",
        heading: "Join your committee",
        body: rich(
          p(
            "Committees find companies, welcome students from all over the world, run events and handle social media. All of it counts: it is how members earn their places abroad.",
          ),
        ),
      },
      {
        id: "found",
        heading: "Start one at your university",
        body: rich(
          p(
            "If your campus has no committee, we help you set one up: what you need, how to approach your university and how to find the first companies.",
          ),
          h3("What it takes"),
          ul(
            "A group of motivated students.",
            "A professor who supports you.",
            "Your school or faculty's backing to become a member centre.",
          ),
        ),
      },
    ],
  },
  contact: {
    title: "Contact",
    lead: "Your local committee is the best place to start. For anything else, write to us.",
    sections: [],
  },
  faq: {
    title: "Frequently asked questions",
    lead: "What students, companies and universities ask us most.",
    sections: [],
  },
  privacy: {
    title: "Privacy",
    lead: "How IAESTE Spain handles personal data.",
    heroImage: {
      url: "/images/placeholder-hero-3.jpg",
      alt: "Decorative navy background with the IAESTE emblem",
      width: 2400,
      height: 1350,
    },
    sections: [
      {
        id: "controller",
        heading: "Controller",
        body: rich(
          p(
            "The data controller is the board of IAESTE Spain. You can reach it at ",
            { text: "office@iaeste.es", href: "mailto:office@iaeste.es" },
            ".",
          ),
        ),
      },
      {
        id: "basis",
        heading: "Legal basis",
        body: rich(
          p(
            "We process data under Regulation (EU) 2016/679 (GDPR). This text is provisional and will be replaced by the reviewed privacy policy.",
          ),
        ),
      },
    ],
  },
};
