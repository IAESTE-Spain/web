import { h, p, richText, ul } from "./rich-text";

const REVIEW_NOTE =
  "Pending legal review. A qualified person must review this text, fill in the items marked [CONFIRMAR: …] and approve it before it is published. On approval, delete this paragraph.";

export const legalEn = {
  privacy: {
    title: "Privacy policy",
    body: richText(
      p(REVIEW_NOTE),
      h("h2", "Data protection policy"),
      p(
        "The Management / Governing Body of IAESTE España (hereinafter, the data controller) assumes maximum responsibility and commitment to the establishment, implementation and maintenance of this Data Protection Policy, guaranteeing the continuous improvement of the data controller with the aim of achieving excellence in compliance with Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 on the protection of natural persons with regard to the processing of personal data and on the free movement of such data, and repealing Directive 95/46/EC (General Data Protection Regulation) (OJ L 119/1, 04-05-2016), and Spanish personal data protection regulations (Organic Law, specific sectoral legislation and its implementing rules).",
      ),
      p(
        "The Data Protection Policy of IAESTE España is based on the principle of proactive responsibility, whereby the data controller is responsible for compliance with the regulatory and jurisprudential framework governing this Policy, and is able to demonstrate this to the competent supervisory authorities.",
      ),
      p(
        "In this regard, the data controller shall be governed by the following principles that should serve all its personnel as a guide and reference framework in the processing of personal data:",
      ),
      ul([
        "Data protection by design: the data controller shall apply, both at the time of determining the processing means and at the time of the processing itself, appropriate technical and organizational measures, such as pseudonymization, designed to effectively apply data protection principles, such as data minimization, and to integrate the necessary safeguards into the processing.",
        "Data protection by default: the controller shall implement appropriate technical and organizational measures to ensure that, by default, only personal data which are necessary for each specific purpose of the processing are processed.",
        "Data protection throughout the information life cycle: measures ensuring the protection of personal data shall be applicable throughout the complete information life cycle.",
        "Lawfulness, fairness and transparency: personal data shall be processed lawfully, fairly and in a transparent manner in relation to the data subject.",
        "Purpose limitation: personal data shall be collected for specified, explicit and legitimate purposes and shall not be further processed in a manner incompatible with those purposes.",
        "Data minimization: personal data shall be adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed.",
        "Accuracy: personal data shall be accurate and, where necessary, kept up to date; every reasonable step must be taken to ensure that personal data that are inaccurate, having regard to the purposes for which they are processed, are erased or rectified without delay.",
        "Storage limitation: personal data shall be kept in a form which permits identification of data subjects for no longer than is necessary for the purposes of the processing of personal data.",
        "Integrity and confidentiality: personal data shall be processed in a manner that ensures appropriate security of the personal data, including protection against unauthorized or unlawful processing and against accidental loss, destruction or damage, using appropriate technical or organizational measures.",
        "Information and training: one of the keys to guaranteeing the protection of personal data is the training and information provided to the personnel involved in their processing. Throughout the information life cycle, all personnel with access to data will be appropriately trained and informed about their obligations regarding compliance with data protection regulations.",
      ]),
      p(
        "The Data Protection Policy of IAESTE España is communicated to all personnel of the data controller and made available to all interested parties.",
      ),
      p(
        "Consequently, this Data Protection Policy involves all personnel of the data controller, who must know and assume it, considering it as their own, each member being responsible for applying it and verifying the data protection rules applicable to their activity, as well as identifying and contributing the improvement opportunities they consider appropriate with the aim of achieving excellence in relation to its compliance.",
      ),
      p(
        "This Policy will be reviewed by the Management / Governing Body of IAESTE España, as many times as deemed necessary, to adapt, at all times, to the current provisions on personal data protection.",
      ),
      h("h2", "Personal data this website processes"),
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
      h("h3", "Forms"),
      p("When you send a form on this website, we store this data:"),
      ul([
        "Your name, your email address and your message, if you write one.",
        "If you are a student, your university and, if you give them, what you study and your WhatsApp number.",
        "If you write to us for another reason, the name of your company or university.",
        "The language of the page you send the form from.",
        "The campaign tags utm_source, utm_medium and utm_campaign, when you arrive from a campaign link. They are those of the first page you visit if you accept cookies, and those of the form's page if you do not.",
        "If you ask for the newsletter, the date, the time and the IP address from which you give your consent.",
      ]),
      p(
        "We use this data to answer your request. If you are a student, we send it to the IAESTE local committee of the university you choose. If no committee covers that university, or you write to us for another reason, we send it to the national office of IAESTE España. The campaign tags tell us which campaign the request came from. The date, the time and the IP address let us show when and from where you gave your consent.",
      ),
      h("h3", "Newsletter"),
      p(
        "If you tick the box to receive the newsletter, we send you an email with a link to confirm your address. The link expires after 7 days. We only add you to the newsletter if you click that link. Every newsletter email has an unsubscribe link and a header that lets your email program unsubscribe you in one click. Unsubscribing is free and takes effect immediately.",
      ),
      h("h3", "Usage statistics"),
      p(
        "We also count visits to the website to learn how it is used. The Usage statistics section below explains what is recorded.",
      ),
      h("h2", "Legal basis"),
      ul([
        "Answering the forms: handling the request you make to us, as a pre-contractual measure taken at your request, under Article 6(1)(b) GDPR, and the legitimate interest of IAESTE España in answering people who are interested in its programmes, under Article 6(1)(f) GDPR.",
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
