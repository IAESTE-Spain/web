import type { PageCopy } from "./pages-es";
import { audiencesCa } from "./audiences-ca";
import { coconCa } from "./cocon";
import { committeesLink, figures, interestForm } from "./page-parts";
import { h, p, richText } from "./rich-text";

/** Page copy in Catalan, matching `pages-es.ts` slot for slot. */

export const pagesCa = {
  home: {
    seo: {
      title: "Pràctiques remunerades a l'estranger",
      description:
        "Estudiants que aconsegueixen pràctiques pagades a més de 100 països per a altres estudiants. Entra al comitè de la teva universitat o ajuda'ns a crear-ne un.",
    },
    hero: {
      eyebrow: "Work · Experience · Discover",
      heading: "Pràctiques remunerades a l'estranger",
      subheading:
        "IAESTE aconsegueix pràctiques tècniques pagades en més de 100 països per a estudiants d'enginyeria, ciències, arquitectura i altres estudis tècnics. A Espanya ho fan possible vuit comitès locals d'estudiants voluntaris.",
      primaryCta: interestForm("Vull marxar de pràctiques"),
      secondaryCta: committeesLink("Troba el teu comitè"),
    },
    audiences: {
      heading: "Per a qui és IAESTE",
      intro:
        "Estudiants, empreses i universitats. Cadascú hi entra per la seva porta.",
      students: {
        title: "Estudiants",
        body: "Pràctiques pagades de 4 a 52 setmanes en empreses, laboratoris i universitats d'altres països. La plaça te la guanyes treballant al teu comitè.",
        linkLabel: "Com marxar de pràctiques",
      },
      companies: {
        title: "Empreses",
        body: "Acull a la teva empresa un estudiant tècnic d'un altre país. Tu fixes el perfil i les dates. IAESTE fa la preselecció i s'ocupa de l'arribada.",
        linkLabel: "Acollir un estudiant",
      },
      universities: {
        title: "Universitats",
        body: "Fes de la teva escola o facultat un centre membre i els teus estudiants podran optar a pràctiques arreu del món.",
        linkLabel: "Fer-se centre membre",
      },
    },
    about: {
      heading: "Una plaça aquí és una plaça a fora",
      intro:
        "IAESTE no és una borsa de treball. Cada pràctica que un comitè aconsegueix a la seva ciutat per a un estudiant estranger es canvia, una per una, per una pràctica en un altre país per a un estudiant d'aquí. Funciona així des del 1948.",
      linkLabel: "Coneix IAESTE Espanya",
    },
    stats: figures.ca.home,
    experiences: {
      heading: "Experiències",
      intro: "Qui ho ha viscut ho explica en primera persona.",
    },
    events: {
      heading: "Propers esdeveniments",
      intro:
        "Xerrades, sessions informatives i activitats dels comitès locals.",
    },
    network: {
      heading: "Vuit comitès arreu d'Espanya",
      intro:
        "Cada comitè local és un grup d'estudiants de la teva universitat. Aconsegueixen empreses, reben els qui arriben i decideixen qui marxa. Si al teu campus no n'hi ha cap, t'ajudem a fundar-ne un.",
    },
    cta: {
      heading: "Comença pel teu comitè",
      body: "Explica'ns on estudies i et direm com pots participar-hi des de la teva universitat.",
      button: interestForm("Vull més informació"),
    },
  },
  about: {
    seo: {
      title: "Qui som i què fem",
      description:
        "Som una associació d'estudiants voluntaris que aconsegueix pràctiques pagades en altres països, i Espanya forma part de la xarxa des del 1951.",
    },
    hero: {
      heading: "Sobre IAESTE Espanya",
      subheading:
        "Som el Comitè Espanyol per a l'Intercanvi d'Estudiants Tècnics, membre d'IAESTE des del 1951. Estudiants voluntaris que aconsegueixen pràctiques per a altres estudiants.",
    },
    whoWeAre: {
      heading: "Qui som",
      body: richText(
        p(
          "IAESTE, la International Association for the Exchange of Students for Technical Experience, és una associació internacional sense ànim de lucre amb seu a Luxemburg i estatus consultiu davant el Consell Econòmic i Social de les Nacions Unides i la UNESCO. Organitza pràctiques remunerades en més de 100 països per a estudiants de titulacions tècniques i científiques.",
        ),
        p(
          "A Espanya, IAESTE és una associació d'estudiants. Els seus membres són escoles i facultats de tot el país, organitzades en comitès locals i delegacions regionals, amb una Secretaria General a la Universitat Politècnica de València. Vam entrar a la xarxa el 1951. Al principi només hi participaven les escoles d'Enginyeria Industrial de Madrid i Barcelona.",
        ),
        h("h3", "Què fem"),
        p(
          "Cada curs aconseguim pràctiques en empreses espanyoles per a estudiants d'altres països, les intercanviem a la conferència anual d'IAESTE i repartim les places que en portem entre els nostres estudiants. Cada any surten d'Espanya uns 60 estudiants, i n'arriben uns altres tants per fer-hi pràctiques.",
        ),
        p(
          "Tot ho mouen uns 300 voluntaris. Parlen amb empreses, tramiten candidatures, van a buscar els estudiants que arriben, els troben allotjament i organitzen el seu programa social. És feina de debò, i també és la manera de guanyar-se una plaça.",
        ),
      ),
    },
    milestones: [
      {
        year: 1948,
        title: "Neix IAESTE",
        description:
          "Deu països europeus la funden el gener del 1948 a l'Imperial College de Londres, per iniciativa de James Newby, responsable del comitè de treball de vacances del college.",
      },
      {
        year: 1951,
        title: "Espanya s'hi suma",
        description:
          "El Comitè Espanyol per a l'Intercanvi d'Estudiants Tècnics entra a IAESTE. Comencen les escoles d'Enginyeria Industrial de Madrid i Barcelona, i Bilbao s'organitza el mateix any.",
      },
      {
        year: 1959,
        title: "El salt fora d'Europa",
        description:
          "Amb una ajuda de la UNESCO, IAESTE arriba a l'Àsia, a l'Amèrica del Sud i a l'Àfrica.",
      },
      {
        year: 1981,
        title: "Delegacions regionals",
        description:
          "IAESTE Catalunya es constitueix com la primera delegació amb un model descentralitzat. València s'organitza com a federació el 1986 i Andalusia funda el seu comitè a Màlaga el 1993.",
      },
      {
        year: 1985,
        title: "200 000 estudiants",
        description:
          "IAESTE celebra el seu estudiant número 200 000 durant l'Any Internacional de la Joventut de les Nacions Unides.",
      },
      {
        year: 2005,
        title: "Associació a Luxemburg",
        description:
          "IAESTE es registra com a associació sense ànim de lucre amb seu a Luxemburg.",
      },
      {
        year: 2020,
        title: "Pràctiques a distància",
        description:
          "IAESTE obre les pràctiques a distància i, des del 2021, admet estudiants de països sense comitè.",
      },
    ],
    stats: figures.ca.about,
    mission: {
      heading: "Missió",
      body: "Promoure l'enteniment internacional, la cooperació i la confiança entre estudiants, institucions acadèmiques, empreses i la societat. Gestionar un programa de pràctiques de qualitat entre els països membres. Actuar amb independència de l'origen, la cultura, el sexe, l'orientació sexual, la identitat o expressió de gènere, les creences i la discapacitat.",
    },
    vision: {
      heading: "Visió",
      body: "Estenem ponts entre totes les cultures a través de l'experiència tècnica.",
    },
    values: {
      heading: "Valors",
      intro:
        "Donar als estudiants experiència tècnica relacionada amb els seus estudis, oferir a les empreses persones preparades i motivades, i enriquir qui viatja i qui acull. Cinc valors guien la feina de tots els comitès.",
      items: [
        {
          title: "Confiança",
          description:
            "Entre països, comitès, empreses i estudiants. Tot l'intercanvi s'hi basa.",
        },
        {
          title: "Compromís",
          description:
            "Amb l'estudiant que arriba i amb l'empresa que l'acull.",
        },
        {
          title: "Diversitat",
          description: "Estudiants de més de 160 nacionalitats.",
        },
        {
          title: "Creixement",
          description:
            "Professional i personal, per a qui viatja i per a qui organitza.",
        },
        {
          title: "Amistat",
          description: "La xarxa que queda quan s'acaben les pràctiques.",
        },
      ],
    },
    team: {
      heading: "Equip",
      intro:
        "Les persones que coordinen IAESTE Espanya des de la Secretaria General i les delegacions.",
    },
  },
  ...audiencesCa,
  join: {
    hero: {
      heading: "Participa a IAESTE",
      subheading:
        "Uneix-te al comitè de la teva universitat o funda'n un de nou. Aquí s'aprèn fent, i la feina que fas és el que et dona dret a una plaça.",
      primaryCta: committeesLink("Troba el teu comitè"),
      secondaryCta: interestForm("A la meva universitat no hi ha comitè"),
    },
    volunteer: {
      heading: "Fes-te voluntari",
      intro:
        "Un comitè local és un grup d'estudiants que fa funcionar l'intercanvi a la seva ciutat. Hi ha feina per a tots els perfils, i cada any l'associació es reuneix a l'Assemblea General de novembre i a la conferència internacional de gener.",
      items: [
        {
          title: "Empreses",
          description:
            "Busques empreses de la teva ciutat i les convences perquè acullin un estudiant estranger. Cada oferta que aconsegueixes és una plaça a fora per al teu comitè.",
        },
        {
          title: "Recepció",
          description:
            "Vas a buscar qui arriba, l'ajudes amb l'allotjament i l'acompanyes el primer dia de feina.",
        },
        {
          title: "Esdeveniments i programa social",
          description:
            "Organitzes les activitats per als estudiants que fan pràctiques a la teva ciutat i les sessions informatives a la teva universitat.",
        },
        {
          title: "Màrqueting, finances i tecnologia",
          description:
            "Xarxes socials, comptes, web i les eines del comitè. El que aprens aquí surt al teu currículum.",
        },
      ],
    },
    startCommittee: {
      heading: "Funda un comitè",
      intro:
        "Si la teva escola o facultat no és centre membre, t'ajudem a posar-lo en marxa.",
      steps: [
        {
          title: "Escriu-nos",
          description:
            "Deixa'ns les teves dades o escriu a office@iaeste.es. T'expliquem els terminis de la campanya en curs i la quota de centre.",
        },
        {
          title: "Parla amb la teva universitat",
          description:
            "El centre sol·licita l'alta a la Secretaria General amb una carta avalada per la seva secretaria acadèmica. Calen un professor responsable i un delegat de centre, l'estudiant que coordina el dia a dia.",
        },
        {
          title: "Aconsegueix les primeres empreses",
          description:
            "Les ofertes es lliuren a mitjan desembre. Cada pràctica que aconsegueixis a la teva ciutat és una plaça a l'estranger per al teu comitè.",
        },
      ],
    },
    network: {
      heading: "Comitès locals",
      intro: "Troba el comitè més proper.",
    },
    cta: {
      heading: "T'hi apuntes?",
      body: "Deixa'ns les teves dades i et posem en contacte amb el teu comitè.",
      button: interestForm("Vull participar"),
    },
  },
  cocon: coconCa,
  contact: {
    seo: {
      title: "Contacta amb nosaltres",
      description:
        "Escriu-nos si vols marxar de pràctiques, acollir un estudiant a la teva empresa o crear un comitè a la teva universitat. Tenim l'oficina a València.",
    },
    hero: {
      heading: "Contacte",
      subheading:
        "Si ets estudiant, el teu comitè local és el millor punt de partida. Per a tota la resta, escriu a la Secretaria General.",
    },
    channels: [
      {
        label: "Empreses i patrocini",
        email: "office@iaeste.es",
        description:
          "Oferir pràctiques a la teva empresa o col·laborar amb IAESTE Espanya.",
      },
      {
        label: "Universitats",
        email: "office@iaeste.es",
        description: "Fer-se centre membre o fundar un comitè.",
      },
      {
        label: "Altres consultes",
        email: "office@iaeste.es",
        description:
          "Secretaria General d'IAESTE Espanya, a la Universitat Politècnica de València. Telèfon +34 963 699 480.",
      },
    ],
    form: {
      heading: "Escriu-nos",
      intro: "Et responem tan aviat com puguem.",
    },
  },
} satisfies PageCopy;
