import { h, p, richText, ul } from "./rich-text";

const REVIEW_NOTE =
  "Pending legal review. A qualified person must review this text, fill in the items marked [CONFIRMAR: …] and approve it before it is published. On approval, delete this paragraph.";

export const legalEn = {
  privacy: {
    title: "Privacy policy",
    body: richText(
      p(REVIEW_NOTE),
      p(
        "This policy explains what personal data IAESTE España processes on this website, what it uses it for and what rights you have. It is governed by Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016, known as the General Data Protection Regulation or GDPR, and by Spanish Organic Law 3/2018 of 5 December on the Protection of Personal Data and the Guarantee of Digital Rights, known as LOPDGDD.",
      ),
      h("h2", "Who is responsible"),
      p(
        "The controller of your data is IAESTE España, Spanish tax number CIF V78838323.",
      ),
      ul([
        "Address: Universitat Politècnica de València, Edificio 8K, planta baja, ala oeste, despachos 11-13, 46022 Valencia, Spain",
        "Email: office@iaeste.es",
        "Phone: +34 963 699 480",
        "Data protection officer: [CONFIRMAR: delegado de protección de datos, si existe]",
      ]),
      h("h2", "What data we process and why"),
      h("h3", "Interest form"),
      p("When you send the interest form, we store this data:"),
      ul([
        "Your name, your email address and your university.",
        "What you are interested in: an internship abroad, joining or starting a committee, or hosting a student at your company.",
        "What you study and which year you are in, if you give them.",
        "The language of the page you send the form from.",
        "The campaign tags utm_source, utm_medium and utm_campaign, when you arrive from a campaign link. They are those of the first page you visit if you accept cookies, and those of the form's page if you do not.",
        "The date, the time and the IP address from which you give your consent.",
      ]),
      p(
        "We use this data to answer your request. We send it to the IAESTE local committee of the university you choose. If no committee covers that university, we send it to the national office of IAESTE España. The campaign tags tell us which campaign the request came from. The date, the time and the IP address let us show when and from where you gave your consent.",
      ),
      h("h3", "Newsletter"),
      p(
        "If you do not tick the box to opt out of the newsletter, we send you an email with a link to confirm your address. The link expires after 7 days. We only add you to the newsletter if you click that link. Every newsletter email has an unsubscribe link and a header that lets your email program unsubscribe you in one click. Unsubscribing is free and takes effect immediately.",
      ),
      h("h3", "Usage statistics"),
      p(
        "We also count visits to the website to learn how it is used. The Usage statistics section below explains what is recorded.",
      ),
      h("h2", "Legal basis"),
      ul([
        "Answering the interest form: handling the request you make to us, as a pre-contractual measure taken at your request, under Article 6(1)(b) GDPR, and the legitimate interest of IAESTE España in answering people who are interested in its programmes, under Article 6(1)(f) GDPR.",
        "Sending you the newsletter: your consent, under Article 6(1)(a) GDPR, which you give when you confirm your email address. You can withdraw it at any time by unsubscribing.",
        "Usage statistics: the legitimate interest of IAESTE España in knowing how the website is used and improving it, under Article 6(1)(f) GDPR.",
      ]),
      h("h2", "Who receives your data"),
      p(
        "Your request goes to the IAESTE local committee of the university you choose. If no committee covers that university, it goes to the national office of IAESTE España.",
      ),
      p(
        "These providers process data on behalf of IAESTE España, as processors:",
      ),
      ul([
        "Resend, which sends the emails.",
        "Hetzner Online GmbH, which hosts the website, the database and the statistics server, in a data centre in Falkenstein (Germany).",
        "Joel Taylor, who runs the Umami statistics server at analytics.joeltaylor.business on behalf of IAESTE España.",
      ]),
      h("h3", "International transfers"),
      p(
        "Resend stores data in the United States: the content of the emails, their delivery logs and the recipient addresses, for 30 days. The transfer is made under the European Commission's standard contractual clauses, which are part of Resend's data processing agreement, and Resend is certified under the EU-U.S. Data Privacy Framework. The other providers process the data within the European Economic Area.",
      ),
      h("h2", "How long we keep your data"),
      ul([
        "Contacts from the form and the newsletter: until you unsubscribe or ask us to delete them. We review contacts every two years and delete those we no longer need.",
        "Contacts who do not confirm their email address: we delete them 30 days after the confirmation link expires.",
        "Usage statistics: 25 months.",
      ]),
      h("h2", "Your rights"),
      p("You have these rights over your data:"),
      ul([
        "Access: to know what data about you we process and to receive a copy.",
        "Rectification: to correct inaccurate or incomplete data.",
        "Erasure: to ask us to delete your data.",
        "Restriction: to ask us to stop using your data and only keep it, in the cases the GDPR provides for.",
        "Objection: to object to our processing of your data on the basis of legitimate interest, as in the usage statistics.",
        "Portability: to receive the data you gave us in a structured, commonly used format, or to ask us to send it to another organisation.",
      ]),
      p(
        "To exercise them, write to office@iaeste.es and say which right you want to exercise. You do not need to write to us to unsubscribe from the newsletter. The unsubscribe link in any email is enough.",
      ),
      p(
        "If you think the processing of your data does not comply with the law, you can file a complaint with the Spanish Data Protection Agency, Agencia Española de Protección de Datos, at www.aepd.es.",
      ),
      p(
        "IAESTE España does not take decisions about you based solely on automated processing of your data.",
      ),
      h("h2", "Usage statistics"),
      p(
        "To learn how the website is used and improve it, we use Umami, an analytics tool installed on a server run on behalf of IAESTE España.",
      ),
      p(
        "Umami does not use cookies and stores nothing on your device. It uses your IP address only to work out which country you visit from, and does not store it.",
      ),
      p(
        "To tell your visits apart from other people's, Umami computes a value from your IP address and browser type, using a key that changes regularly. While the key stays the same, that value links your visits to each other. This makes the data pseudonymised, and the GDPR still treats it as personal data.",
      ),
      p("Umami records:"),
      ul([
        "The page you visit and the website you came from.",
        "Your device type and browser language.",
        "Your country.",
        "Page performance figures, such as how long the page takes to load.",
        "Some actions: clicking a button or a link, opening a question, using the committee finder or the language switcher, and sending the form.",
      ]),
      p(
        "It does not record what you type in the form or what you search for in the committee finder. IAESTE España does not share this data with third parties, does not use it for advertising and does not combine it with the form data.",
      ),
      h("h2", "Cookies and similar technologies"),
      p(
        "This website uses no advertising cookies, and Umami, the statistics tool, uses no cookies. The website uses these:",
      ),
      ul([
        "iaeste_consent stores whether you accepted or rejected cookies, so we do not ask you again. It lasts a year. It is needed to remember your choice and does not require consent.",
        "NEXT_LOCALE stores the language you choose when it differs from your browser's. It is deleted when you close the browser. It is a preference you choose and does not require consent.",
        "iaeste_utm stores the campaign tags (utm_source, utm_medium and utm_campaign) of the first page you visit, so we know which campaign your request came from if you send us the form. It is deleted when you close the browser. We only store it if you accept it.",
      ]),
      p(
        'You can change your choice at any time with the "Cookie settings" link in the footer. If you reject cookies, the website works the same.',
      ),
      p(
        "People who edit the website in the content management system get a cookie when they log in. It is strictly necessary for them to log in.",
      ),
      p("If we add other cookies, we will update this policy first."),
    ),
  },
  legalNotice: {
    title: "Legal notice",
    body: richText(
      p(REVIEW_NOTE),
      p(
        "In compliance with Spanish Law 34/2002 of 11 July on Information Society Services and Electronic Commerce, known as LSSI, we provide the following information:",
      ),
      ul([
        "Name: IAESTE España",
        "Spanish tax number, CIF/NIF: V78838323",
        "Activity: non-profit association that arranges internships abroad for students",
        "Address: Universitat Politècnica de València, Edificio 8K, planta baja, ala oeste, despachos 11-13, 46022 Valencia, Spain",
        "Phone: +34 963 699 480",
        "Email: office@iaeste.es",
        "Website: www.iaeste.es",
      ]),
      p(
        "Reproducing, distributing, publicly communicating or transforming all or part of the content of this website without the express consent of IAESTE España is prohibited.",
      ),
    ),
  },
};
