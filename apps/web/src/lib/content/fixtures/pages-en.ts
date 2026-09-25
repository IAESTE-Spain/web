import type { GlobalPageKey, StaticPage } from "../types";
import { p, rich, ul } from "./helpers";

type Draft = Omit<StaticPage, "key" | "updatedAt">;

const HERO_ALT = "Decorative navy background with the IAESTE emblem";
const hero = (n: number) => ({
  url: `/images/placeholder-hero-${String(n)}.jpg`,
  alt: HERO_ALT,
  width: 2400,
  height: 1350,
});

/** Development fixtures for the fixed pages, in English. */
export const pagesEn: Record<GlobalPageKey, Draft> = {
  about: {
    title: "About IAESTE Spain",
    lead: "We are the Spanish Committee for the Exchange of Technical Students, an IAESTE member since 1951. Student volunteers who find internships for other students.",
    heroImage: hero(3),
    sections: [
      {
        id: "who",
        heading: "Who we are",
        body: rich(
          p(
            "IAESTE, the International Association for the Exchange of Students for Technical Experience, is an international non-profit association based in Luxembourg with consultative status at the UN Economic and Social Council and UNESCO. It arranges paid internships in more than 100 countries for students of technical and scientific degrees.",
          ),
          p(
            "In Spain, IAESTE is a student association. Its members are schools and faculties across the country, organised in local committees and regional delegations, with a General Secretariat at the Universitat Politècnica de València. We joined the network in 1951. At first only the industrial engineering schools of Madrid and Barcelona took part.",
          ),
        ),
      },
      {
        id: "what",
        heading: "What we do",
        body: rich(
          p(
            "Every year we find internships at Spanish companies for students from other countries, exchange them at the IAESTE annual conference and share the places we bring back among our own students. Around 60 students leave Spain each year, and about as many arrive to intern here.",
          ),
          p(
            "Some 300 volunteers run all of it. They talk to companies, process applications, meet arriving students, find them housing and organise their social programme. It is real work, and it is also how you earn a place.",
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
        kind: "list",
        id: "history",
        heading: "History",
        style: "timeline",
        items: [
          {
            label: "1948",
            title: "IAESTE is founded",
            description:
              "Ten European countries found it in January 1948 at Imperial College London, at the initiative of James Newby.",
          },
          {
            label: "1951",
            title: "Spain joins",
            description:
              "The industrial engineering schools of Madrid and Barcelona start, and Bilbao organises the same year.",
          },
          {
            label: "1959",
            title: "Beyond Europe",
            description:
              "With a UNESCO grant, IAESTE reaches Asia, South America and Africa.",
          },
          {
            label: "1981",
            title: "Regional delegations",
            description:
              "Catalonia is the first delegation. Valencia organises as a federation in 1986 and Andalusia founds its committee in Málaga in 1993.",
          },
          {
            label: "2005",
            title: "An association in Luxembourg",
            description:
              "IAESTE registers as a non-profit association based in Luxembourg.",
          },
          {
            label: "2020",
            title: "Remote internships",
            description:
              "IAESTE opens remote internships and, from 2021, accepts students from countries without a committee.",
          },
        ],
      },
      {
        id: "values",
        heading: "Mission, vision and values",
        body: rich(
          p(
            "To promote international understanding, cooperation and trust among students, academic institutions, employers and society. To run a high-quality internship programme between member countries. To operate regardless of origin, culture, sex, sexual orientation, gender identity or expression, beliefs or disability.",
          ),
          p(
            "We bridge all cultures through technical experience. Five values guide the work of every committee: trust, commitment, diversity, growth and friendship.",
          ),
        ),
      },
    ],
  },
  students: {
    title: "Do your internship in another country",
    lead: "Paid internships in your field, from 4 to 52 weeks, at companies, labs and universities in more than 100 countries. You earn your place by working in your committee.",
    heroImage: hero(4),
    cta: { label: "Find your committee", href: "/committees" },
    sections: [
      {
        kind: "list",
        id: "offer",
        heading: "What you get",
        intro:
          "Since 1948 IAESTE has rounded off technical degrees with work abroad. More than 374,000 students have done it.",
        style: "cards",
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
      {
        kind: "list",
        id: "how",
        heading: "How it works",
        intro:
          "It is an exchange. The internships your committee finds in your city are swapped one for one for places in other countries, and the calendar is the same every year.",
        style: "steps",
        items: [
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
      {
        id: "details",
        heading: "Requirements and conditions",
        body: rich(
          ul(
            "Be enrolled on a bachelor's, master's or PhD at a member centre of IAESTE Spain, or have graduated less than a year ago. Most offers are in engineering, science, architecture, computing and other technical degrees.",
            "Meet what each offer asks for. Many require two completed years, a level of English and sometimes another language or a specific tool.",
            "The student fee is 220 € (320 € if your centre is not a member) and is paid when you apply. It is refunded in full if the employer cancels for reasons unrelated to your profile, and by half if you withdraw at least 45 days before the start.",
            "You need travel, health and accident insurance for the whole stay. We recommend Swisscare. Travel, visa and insurance are at your cost.",
            "Do not contact the employer until they accept you. Applications always go through your committee and the IAESTE exchange platform.",
          ),
          p(
            "Each committee sets the order in which its members choose a place based on the work done during the year. Ask yours how the points are counted.",
          ),
        ),
      },
    ],
  },
  companies: {
    title: "Bring in international talent",
    lead: "Host a technical student from another country at your company. You define the profile and the dates. IAESTE shortlists, handles the paperwork and takes care of arrival and housing.",
    heroImage: hero(5),
    cta: { label: "Email IAESTE", href: "mailto:office@iaeste.es" },
    sections: [
      {
        kind: "list",
        id: "why",
        heading: "Why IAESTE",
        intro:
          "More than 3,000 organisations host IAESTE interns every year. There is no management fee for the company.",
        style: "cards",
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
      {
        kind: "list",
        id: "how",
        heading: "How to take part",
        style: "steps",
        items: [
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
      {
        id: "conditions",
        heading: "Conditions for the company",
        body: rich(
          ul(
            "IAESTE charges the company nothing for its work.",
            "The company pays the student at least 800 € net a month, to cover their stay in Spain, and covers social security and income tax. The first payment is made within six weeks of starting.",
            "Internships last from 6 weeks to 12 months and the company sets the length. Students from outside the European Economic Area usually stay up to 12 weeks.",
            "Internships can start between 1 June and 31 May of the following year. Most take place in summer.",
            "Each student has an assigned supervisor, a working day of around 8 hours and tasks that match their training. Manual work and restrictions by sex are not accepted.",
            "At the end, the company fills in a short report on the internship.",
          ),
        ),
      },
    ],
  },
  universities: {
    title: "Open the world to your students",
    lead: "Make your school or faculty a member centre of IAESTE Spain. Your students will be able to apply for paid technical internships in more than 100 countries.",
    heroImage: hero(5),
    cta: { label: "Contact us", href: "/contact" },
    sections: [
      {
        kind: "list",
        id: "offer",
        heading: "Why become a member centre",
        style: "cards",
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
      {
        kind: "list",
        id: "how",
        heading: "How to become a member centre",
        style: "steps",
        items: [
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
      {
        id: "details",
        heading: "Member centres",
        body: rich(
          p(
            "Membership does not oblige a centre to host exchange students. Places for those coming to Spain are offered by companies and other organisations, though a university department can also offer an internship.",
          ),
          p(
            "The centre has a voice and a vote at the General Assembly, which meets every November, and chooses its delegate. Internships are shared among centres at the national auction according to the offers each brings, and any student at the centre who meets the requirements can apply for one.",
          ),
        ),
      },
    ],
  },
  "get-involved": {
    title: "Get involved with IAESTE",
    lead: "Join the committee at your university or start a new one. You learn by doing here, and the work you put in is what earns you a place.",
    heroImage: hero(4),
    sections: [
      {
        kind: "list",
        id: "join",
        heading: "Volunteer",
        intro:
          "A local committee is a group of students who make the exchange work in their city. There is a job for every profile.",
        style: "cards",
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
      {
        kind: "list",
        id: "found",
        heading: "Start a committee",
        intro:
          "If your school or faculty is not a member centre, we will help you set one up.",
        style: "steps",
        items: [
          {
            title: "Write to us",
            description:
              "Leave your details or email office@iaeste.es. We will tell you the deadlines of the current campaign and the centre fee.",
          },
          {
            title: "Talk to your university",
            description:
              "The centre applies to the General Secretariat with a letter backed by its academic office. It needs a responsible lecturer and a centre delegate.",
          },
          {
            title: "Find the first companies",
            description:
              "Offers are handed in by mid-December. Every internship you secure in your city is a place abroad for your committee.",
          },
        ],
      },
    ],
  },
  contact: {
    title: "Contact",
    lead: "If you are a student, your local committee is the best place to start. For anything else, write to the General Secretariat.",
    sections: [],
  },
  privacy: {
    title: "Privacy",
    lead: "How IAESTE Spain handles personal data.",
    heroImage: hero(3),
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
