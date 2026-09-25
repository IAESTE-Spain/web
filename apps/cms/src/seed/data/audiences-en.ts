import type { PageCopy } from "./pages-es";
import { p, richText, ul } from "../rich-text";
import {
  committeesLink,
  contactLink,
  figures,
  interestForm,
} from "./page-parts";

/** Students, companies and universities pages, in English. See `pages-en.ts`. */
export const audiencesEn = {
  students: {
    hero: {
      heading: "Do your internship in another country",
      subheading:
        "Paid internships in your field, from 6 weeks to a year, at companies, labs and universities abroad.",
      primaryCta: interestForm("I want an internship abroad"),
      secondaryCta: committeesLink("Find your committee"),
    },
    benefits: {
      heading: "What you get",
      intro:
        "Since 1948 IAESTE has complemented university studies with experience abroad.",
      items: [
        {
          title: "Experience in your field",
          description:
            "Real technical work related to your studies, at a company or institution abroad.",
        },
        {
          title: "Paid internships",
          description:
            "The pay covers at least accommodation, food and transport.",
        },
        {
          title: "An international network",
          description:
            "Students from all over the world who share your interests and work on common projects.",
        },
        {
          title: "Contacts for life",
          description: "Friends and professional contacts on every continent.",
        },
      ],
    },
    process: {
      heading: "How it works",
      intro:
        "It is an exchange: the internships your committee finds in your city are traded for places abroad.",
      steps: [
        {
          title: "Contact your local committee",
          description:
            "Sign up and take part in IAESTE activities at your university.",
        },
        {
          title: "Your committee finds internships",
          description:
            "It looks for companies in your city to host foreign students. The more it finds, the more places to go abroad.",
        },
        {
          title: "Choose and apply",
          description:
            "Each committee sets the order of choice. The host employer decides on your application.",
        },
        {
          title: "Go",
          description:
            "IAESTE in the host country meets you on arrival and supports you during your stay.",
        },
      ],
    },
    details: {
      heading: "Requirements and conditions",
      body: richText(
        ul([
          "Be enrolled at a university or school that has an agreement with IAESTE Spain.",
          "Internships last from 6 weeks to a year.",
          "You must take out insurance for the whole stay.",
          "If you are accepted, there is a processing fee for the student; your committee will confirm the current amount.",
        ]),
        p(
          "Each committee has its own selection criteria. Ask yours for the details.",
        ),
      ),
    },
    stats: figures.en.world,
    faq: { heading: "Frequently asked questions" },
    cta: {
      heading: "Interested?",
      body: "Leave your details and we will put you in touch with your local committee.",
      button: interestForm("Tell me more"),
    },
  },
  companies: {
    hero: {
      heading: "Bring in international talent",
      subheading:
        "Host students from other countries on technical internships. You define the profile; IAESTE finds, shortlists and supports.",
      primaryCta: contactLink("Offer an internship"),
      secondaryCta: {
        label: "Email office@iaeste.es",
        type: "external" as const,
        url: "mailto:office@iaeste.es",
      },
    },
    benefits: {
      heading: "Why IAESTE",
      intro:
        "Diversity and excellence, with no management fee for the company.",
      items: [
        {
          title: "A tailored profile",
          description:
            "Choose the field, level of study, languages, duration and any other requirements.",
        },
        {
          title: "Time saved",
          description:
            "IAESTE assesses and filters candidates and presents the best fit.",
        },
        {
          title: "Settling in",
          description:
            "IAESTE Spain volunteers stay in touch with the student throughout the stay to help them settle in.",
        },
      ],
    },
    process: {
      heading: "How to take part",
      steps: [
        {
          title: "Write to us",
          description:
            "Email office@iaeste.es or your local committee and we will get back to you.",
        },
        {
          title: "Define the profile",
          description:
            "Field and level of study, specific requirements, languages and dates.",
        },
        {
          title: "Meet your candidate",
          description:
            "IAESTE makes the selection and presents the person who fits best.",
        },
      ],
    },
    details: {
      heading: "Conditions for the company",
      body: richText(
        ul([
          "IAESTE charges the company nothing for its work.",
          "The company pays the student enough to cover their stay in Spain, plus the corresponding social security and income tax.",
          "The company sets the duration, usually between three and eighteen months.",
          "More students are available in summer and at the start of the year.",
        ]),
      ),
    },
    sponsorship: {
      heading: "Sponsors",
      intro:
        "Would you like to support IAESTE Spain as a sponsor? Email office@iaeste.es and we will be in touch.",
    },
    stats: figures.en.world,
    faq: { heading: "Questions from companies" },
    cta: {
      heading: "Have an internship to offer?",
      body: "Write to us and we will explain the next steps.",
      button: contactLink("Contact us"),
    },
  },
  universities: {
    hero: {
      heading: "Open the world to your students",
      subheading:
        "Become an IAESTE member school and offer your students paid technical internships abroad.",
      primaryCta: contactLink("Become a member school"),
      secondaryCta: committeesLink("See local committees"),
    },
    benefits: {
      heading: "Why become a member school",
      items: [
        {
          title: "Professional internships",
          description:
            "Your students apply what they learn in real workplaces in other countries.",
        },
        {
          title: "Internationalisation",
          description:
            "Intercultural skills, adaptability and open minds across your student body.",
        },
        {
          title: "A global network",
          description:
            "Your university joins a network of institutions and employers committed to exchange and technical cooperation.",
        },
        {
          title: "Support from start to finish",
          description:
            "From application to the end of the stay, IAESTE advises and supports students.",
        },
      ],
    },
    process: {
      heading: "How to become a member school",
      steps: [
        {
          title: "Apply",
          description: "Apply to the IAESTE Spain National Secretariat.",
        },
        {
          title: "Registration and fee",
          description:
            "The school fills in basic details and pays an annual fee.",
        },
        {
          title: "Named contacts",
          description:
            "The school names a responsible lecturer and a school delegate, the student who coordinates activity.",
        },
      ],
    },
    details: {
      heading: "Member schools",
      body: richText(
        p(
          "Membership does not oblige a school to host exchange students: places for students coming to Spain are offered by companies and other organisations. The university can also offer an internship itself.",
        ),
        p(
          "Internships are allocated under IAESTE Spain's internal rules, and any student at the school who meets the requirements can apply.",
        ),
      ),
    },
    stats: figures.en.world,
    faq: { heading: "Questions from universities" },
    cta: {
      heading: "Shall we talk?",
      body: "Write to us and we will explain how to start.",
      button: contactLink("Contact us"),
    },
  },
} satisfies Pick<PageCopy, "students" | "companies" | "universities">;
