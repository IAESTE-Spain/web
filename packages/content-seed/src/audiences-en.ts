import type { PageCopy } from "./pages-es";
import {
  committeesLink,
  contactLink,
  figures,
  interestForm,
} from "./page-parts";
import { p, richText, ul } from "./rich-text";

/** Students, companies and universities pages, in English. See `pages-en.ts`. */
export const audiencesEn = {
  students: {
    seo: {
      title: "Internships abroad for students",
      description:
        "Paid internships of 4 to 52 weeks at companies and universities in other countries. Here is what you need, what it costs and how to get a place.",
    },
    hero: {
      heading: "Do your internship in another country",
      subheading:
        "Paid internships in your field, from 4 to 52 weeks, at companies, labs and universities in more than 100 countries. You earn your place by working in your committee.",
      primaryCta: interestForm("I want an internship abroad"),
      secondaryCta: committeesLink("Find your committee"),
    },
    benefits: {
      heading: "What you get",
      intro:
        "Since 1948 IAESTE has rounded off technical degrees with work abroad. More than 374,000 students have done it.",
      items: [
        {
          title: "Real work in your field",
          description:
            "A technical position related to your studies, with an assigned supervisor and tasks set out in advance in the offer.",
        },
        {
          title: "Paid internships",
          description:
            "The employer pays you an allowance that covers at least housing, food and local transport. The first payment arrives within six weeks of starting.",
        },
        {
          title: "Someone is waiting for you",
          description:
            "The IAESTE committee in the host country finds you housing, meets you on arrival and goes with you on your first day.",
        },
        {
          title: "A network for life",
          description:
            "Students of more than 160 nationalities, a social programme where you intern and an alumni network around the world.",
        },
      ],
    },
    process: {
      heading: "How it works",
      intro:
        "It is an exchange. The internships your committee finds in your city are swapped one for one for places in other countries, and the calendar is the same every year.",
      steps: [
        {
          title: "Join your committee, in September",
          description:
            "Sign up with the committee at your university and take part. The earlier you start, the more points you have when places are shared out.",
        },
        {
          title: "Your committee finds internships, October to December",
          description:
            "You look for companies in your city willing to host a foreign student. Offers are handed in by mid-December.",
        },
        {
          title: "Exchange and auction, in January and February",
          description:
            "At the IAESTE annual conference in January, Spain swaps its offers with the other countries. In February the national auction shares the places among the centres, and your committee decides who chooses first.",
        },
        {
          title: "Application and departure, from March",
          description:
            "You prepare your nomination in March. The employer answers within a few weeks and, once accepted, you usually leave between June and December.",
        },
      ],
    },
    details: {
      heading: "Requirements and conditions",
      body: richText(
        ul([
          "Be enrolled on a bachelor's, master's or PhD at a member centre of IAESTE Spain, or have graduated less than a year ago. Most offers are in engineering, science, architecture, computing and other technical degrees.",
          "Meet what each offer asks for. Many require two completed years, a level of English and sometimes another language or a specific tool.",
          "The student fee is 220 € and is paid when you apply. It is refunded in full if the employer cancels for reasons unrelated to your profile, and by half if you withdraw at least 45 days before the start.",
          "You need travel, health and accident insurance for the whole stay. We recommend Swisscare. Travel, visa and insurance are at your cost.",
          "Do not contact the employer until they accept you. Applications always go through your committee and the IAESTE exchange platform.",
        ]),
        p(
          "Each committee sets the order in which its members choose a place based on the work done during the year. Ask yours how the points are counted.",
        ),
      ),
    },
    stats: figures.en.students,
    faq: { heading: "Frequently asked questions" },
    cta: {
      heading: "Interested?",
      body: "Leave your details and we will put you in touch with your local committee.",
      button: interestForm("Tell me more"),
    },
  },
  companies: {
    seo: {
      title: "Host an international student intern",
      description:
        "Offer an internship and host a technical student from another country. You set the profile and the dates, and we do the paperwork at no charge.",
    },
    hero: {
      heading: "Bring in international talent",
      subheading:
        "Host a technical student from another country at your company. You define the profile and the dates. IAESTE shortlists, handles the paperwork and takes care of arrival and housing.",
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
        "More than 3,000 organisations host IAESTE interns every year. There is no management fee for the company.",
      items: [
        {
          title: "A tailored profile",
          description:
            "Field, level of study, languages, duration, dates and the tools or techniques you need. All of it goes in the offer.",
        },
        {
          title: "Candidates already screened",
          description:
            "IAESTE committees in the home country check transcripts, languages and motivation before presenting the candidate. You make the final decision.",
        },
        {
          title: "No arrival paperwork",
          description:
            "The local committee in your city meets the student, finds them housing, helps with the visa if needed and runs their social programme.",
        },
        {
          title: "You can hire them afterwards",
          description:
            "If the internship goes well, the company can offer a contract at the end. That is an agreement between you, outside the programme.",
        },
      ],
    },
    process: {
      heading: "How to take part",
      steps: [
        {
          title: "Write to us",
          description:
            "Email office@iaeste.es or your nearest local committee. Offers for the January exchange are handed in by mid-December, though you can offer an internship at any time of year.",
        },
        {
          title: "Fill in the offer",
          description:
            "Field and level of study, languages, duration, dates, pay and tasks. It is the document the other countries use to present candidates.",
        },
        {
          title: "Choose the candidate",
          description:
            "You receive the application between March and April, with CV, transcript and motivation letter. If it does not fit, we ask for a second one.",
        },
        {
          title: "Welcome the student",
          description:
            "We take care of their arrival. You assign a supervisor and tasks that match their training.",
        },
      ],
    },
    details: {
      heading: "Conditions for the company",
      body: richText(
        ul([
          "IAESTE charges the company nothing for its work.",
          "The company pays the student at least 800 € net a month, to cover their stay in Spain, and covers social security and income tax. The first payment is made within six weeks of starting.",
          "Internships last from 6 weeks to 12 months and the company sets the length. Students from outside the European Economic Area usually stay up to 12 weeks.",
          "Internships can start between 1 June and 31 May of the following year. Most take place in summer.",
          "Each student has an assigned supervisor, a working day of around 8 hours and tasks that match their training. Manual work and restrictions by sex are not accepted.",
          "At the end, the company fills in a short report on the internship.",
        ]),
      ),
    },
    sponsorship: {
      heading: "Sponsors",
      intro:
        "IAESTE Spain is a non-profit association run by volunteers. If your company wants to support it as a sponsor, email office@iaeste.es.",
    },
    stats: figures.en.companies,
    faq: { heading: "Questions from companies" },
    cta: {
      heading: "Have an internship to offer?",
      body: "Tell us what kind of internship you have in mind and we will send you the offer form.",
      button: contactLink("Contact us"),
    },
  },
  universities: {
    seo: {
      title: "International internships for your students",
      description:
        "Make your school or faculty a member centre and your students can apply for paid technical internships in more than 100 countries. Here is how to join.",
    },
    hero: {
      heading: "Open the world to your students",
      subheading:
        "Make your school or faculty a member centre of IAESTE Spain. Your students will be able to apply for paid technical internships in more than 100 countries.",
      primaryCta: contactLink("Become a member centre"),
      secondaryCta: committeesLink("See local committees"),
    },
    benefits: {
      heading: "Why become a member centre",
      items: [
        {
          title: "Internships abroad",
          description:
            "Your students work at companies, labs and universities in other countries, with a supervisor, pay and a position that matches what they study.",
        },
        {
          title: "Internationalisation at home",
          description:
            "Students from other countries intern at companies in your city and mix with yours. UPV and UMH recognise IAESTE work as credits.",
        },
        {
          title: "A network of 1,000 universities",
          description:
            "Direct contact with institutions and employers in more than 70 countries that have been exchanging students since 1948.",
        },
        {
          title: "A committee that trains",
          description:
            "Committee students learn to negotiate with companies, handle paperwork and run events. Many leave with an internship of their own.",
        },
      ],
    },
    process: {
      heading: "How to become a member centre",
      steps: [
        {
          title: "Application",
          description:
            "A letter to the IAESTE Spain General Secretariat backed by the centre's academic office, naming the degrees it teaches, the responsible lecturer and the centre delegate.",
        },
        {
          title: "Approval and fee",
          description:
            "The Standing Committee approves the membership. The centre pays an annual fee, receives a centre code and its offers count from that moment.",
        },
        {
          title: "First campaign",
          description:
            "The committee secures its first offers before mid-December and takes part in the national auction in February.",
        },
      ],
    },
    details: {
      heading: "Member centres",
      body: richText(
        p(
          "Membership does not oblige a centre to host exchange students. Places for those coming to Spain are offered by companies and other organisations, though a university department can also offer an internship.",
        ),
        p(
          "The centre has a voice and a vote at the General Assembly, which meets every November, and chooses its delegate. Internships are shared among centres at the national auction according to the offers each brings, and any student at the centre who meets the requirements can apply for one.",
        ),
      ),
    },
    stats: figures.en.universities,
    faq: { heading: "Questions from universities" },
    cta: {
      heading: "Shall we talk?",
      body: "Write to us and we will explain the deadlines of the current campaign. If you have no committee yet, we will help you start one.",
      button: contactLink("Contact us"),
    },
  },
} satisfies Pick<PageCopy, "students" | "companies" | "universities">;
