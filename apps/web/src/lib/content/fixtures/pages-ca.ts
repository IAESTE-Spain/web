import type { GlobalPageKey, StaticPage } from "../types";
import { p, rich, ul } from "./helpers";

type Draft = Omit<StaticPage, "key" | "updatedAt">;

const HERO_ALT = "Fons decoratiu blau marí amb l'emblema d'IAESTE";
const hero = (n: number) => ({
  url: `/images/placeholder-hero-${String(n)}.jpg`,
  alt: HERO_ALT,
  width: 2400,
  height: 1350,
});

/** Development fixtures for the fixed pages, in Catalan. */
export const pagesCa: Record<GlobalPageKey, Draft> = {
  about: {
    title: "Sobre IAESTE Espanya",
    lead: "Som el Comitè Espanyol per a l'Intercanvi d'Estudiants Tècnics, membre d'IAESTE des de 1951. Estudiants voluntaris que aconsegueixen pràctiques per a altres estudiants.",
    heroImage: hero(3),
    sections: [
      {
        id: "who",
        heading: "Qui som",
        body: rich(
          p(
            "IAESTE, la International Association for the Exchange of Students for Technical Experience, és una associació internacional sense ànim de lucre amb seu a Luxemburg i estatus consultiu davant el Consell Econòmic i Social de les Nacions Unides i la UNESCO. Organitza pràctiques remunerades en més de 100 països per a qui cursa estudis tècnics i científics.",
          ),
          p(
            "A Espanya, IAESTE és una associació d'estudiants. Els seus membres són escoles i facultats de tot el país, organitzades en comitès locals i delegacions regionals, amb una Secretaria General a la Universitat Politècnica de València. Vam entrar a la xarxa el 1951. Al principi només hi participaven les escoles d'Enginyeria Industrial de Madrid i Barcelona.",
          ),
        ),
      },
      {
        id: "what",
        heading: "Què fem",
        body: rich(
          p(
            "Cada curs aconseguim pràctiques en empreses espanyoles per a estudiants d'altres països, les intercanviem a la conferència anual d'IAESTE i repartim les places que portem entre els nostres estudiants. Cada any surten d'Espanya uns 60 estudiants, i n'arriben més o menys els mateixos per fer-hi pràctiques.",
          ),
          p(
            "Tot això ho mouen uns 300 voluntaris. Parlen amb empreses, tramiten candidatures, reben els estudiants que arriben, els troben allotjament i organitzen el seu programa social. És feina de debò, i també és la manera de guanyar-se una plaça.",
          ),
        ),
        image: {
          url: "/images/placeholder-section-1.jpg",
          alt: "Il·lustració decorativa amb l'emblema d'IAESTE sobre fons blau",
          width: 1200,
          height: 800,
        },
      },
      {
        kind: "list",
        id: "history",
        heading: "Història",
        style: "timeline",
        items: [
          {
            label: "1948",
            title: "Neix IAESTE",
            description:
              "Deu països europeus la funden el gener de 1948 a l'Imperial College de Londres, per iniciativa de James Newby.",
          },
          {
            label: "1951",
            title: "Espanya s'hi suma",
            description:
              "Comencen les escoles d'Enginyeria Industrial de Madrid i Barcelona, i Bilbao s'organitza el mateix any.",
          },
          {
            label: "1959",
            title: "El salt fora d'Europa",
            description:
              "Amb un ajut de la UNESCO, IAESTE arriba a l'Àsia, l'Amèrica del Sud i l'Àfrica.",
          },
          {
            label: "1981",
            title: "Delegacions regionals",
            description:
              "Catalunya és la primera delegació. València s'organitza com a federació el 1986 i Andalusia funda el seu comitè a Màlaga el 1993.",
          },
          {
            label: "2005",
            title: "Associació a Luxemburg",
            description:
              "IAESTE es registra com a associació sense ànim de lucre amb seu a Luxemburg.",
          },
          {
            label: "2020",
            title: "Pràctiques en remot",
            description:
              "IAESTE obre les pràctiques en remot i, des del 2021, admet estudiants de països sense comitè.",
          },
        ],
      },
      {
        id: "values",
        heading: "Missió, visió i valors",
        body: rich(
          p(
            "Promoure l'enteniment internacional, la cooperació i la confiança entre estudiants, institucions acadèmiques, empreses i la societat. Gestionar un programa de pràctiques de qualitat entre els països membres. Actuar amb independència de l'origen, la cultura, el sexe, l'orientació sexual, la identitat o expressió de gènere, les creences i la discapacitat.",
          ),
          p(
            "Estenem ponts entre totes les cultures a través de l'experiència tècnica. Cinc valors guien la feina de tots els comitès: confiança, compromís, diversitat, creixement i amistat.",
          ),
        ),
      },
    ],
  },
  students: {
    title: "Fes les pràctiques en un altre país",
    lead: "Pràctiques remunerades en el teu camp, de 4 a 52 setmanes, en empreses, laboratoris i universitats de més de 100 països. La plaça te la guanyes treballant al teu comitè.",
    heroImage: hero(4),
    cta: { label: "Troba el teu comitè", href: "/committees" },
    sections: [
      {
        kind: "list",
        id: "offer",
        heading: "Què t'emportes",
        intro:
          "Des de 1948, IAESTE completa els estudis tècnics amb feina a l'estranger. Més de 374 000 estudiants ja ho han fet.",
        style: "cards",
        items: [
          {
            title: "Feina de debò en el teu àmbit",
            description:
              "Un lloc tècnic relacionat amb els teus estudis, amb un supervisor assignat i tasques definides per endavant a l'oferta.",
          },
          {
            title: "Pràctiques pagades",
            description:
              "L'empresa et paga un ajut que cobreix com a mínim l'allotjament, el menjar i el transport local. El primer pagament arriba com a màxim sis setmanes després de començar.",
          },
          {
            title: "Algú t'espera",
            description:
              "El comitè d'IAESTE del país de destinació et troba allotjament, et rep quan arribes i t'acompanya el primer dia.",
          },
          {
            title: "Una xarxa per sempre",
            description:
              "Estudiants de més de 160 nacionalitats, programa social a la destinació i una xarxa d'antics alumnes arreu del món.",
          },
        ],
      },
      {
        kind: "list",
        id: "how",
        heading: "Com funciona",
        intro:
          "És un intercanvi. Les pràctiques que aconsegueix el teu comitè a la teva ciutat es canvien una per una per places en altres països, i el calendari és el mateix cada curs.",
        style: "steps",
        items: [
          {
            title: "Entra al teu comitè, al setembre",
            description:
              "Apunta't al comitè de la teva universitat i participa-hi. Com més aviat comencis, més punts tindràs quan es reparteixin les places.",
          },
          {
            title: "El teu comitè aconsegueix pràctiques, d'octubre a desembre",
            description:
              "Busqueu empreses de la vostra ciutat que acullin un estudiant estranger. Les ofertes es lliuren a mitjan desembre.",
          },
          {
            title: "Intercanvi i subhasta, al gener i al febrer",
            description:
              "A la conferència anual d'IAESTE, al gener, Espanya intercanvia les seves ofertes amb els altres països. Al febrer, la subhasta nacional reparteix les places entre els centres i el teu comitè decideix qui tria primer.",
          },
          {
            title: "Candidatura i viatge, a partir de març",
            description:
              "Prepares la teva nominació al març. L'empresa respon en unes quantes setmanes i, si t'accepta, normalment marxes entre juny i desembre.",
          },
        ],
      },
      {
        id: "details",
        heading: "Requisits i condicions",
        body: rich(
          ul(
            "Estar matriculat en un grau, màster o doctorat d'un centre membre d'IAESTE Espanya, o haver acabat fa menys d'un any. La majoria de les ofertes són d'enginyeria, ciències, arquitectura, informàtica i altres estudis tècnics.",
            "Complir el que demana cada oferta. Moltes exigeixen dos cursos aprovats, un nivell d'anglès i de vegades un altre idioma o una eina concreta.",
            "La quota d'estudiant és de 220 € (320 € si el teu centre no és membre) i es paga en presentar la candidatura. Es retorna sencera si l'empresa cancel·la per motius aliens al teu perfil, i la meitat si hi renuncies amb almenys 45 dies d'antelació.",
            "Necessites una assegurança de viatge, salut i accidents per a tota l'estada. Recomanem Swisscare. El viatge, el visat i l'assegurança els pagues tu.",
            "No contactis amb l'empresa fins que no t'accepti. La candidatura va sempre a través del teu comitè i de la plataforma d'intercanvi d'IAESTE.",
          ),
          p(
            "Cada comitè fixa l'ordre en què els seus membres trien plaça segons la feina feta durant el curs. Pregunta al teu com es compten els punts.",
          ),
        ),
      },
    ],
  },
  companies: {
    title: "Incorpora talent internacional",
    lead: "Acull a la teva empresa un estudiant tècnic d'un altre país. Tu defineixes el perfil i les dates. IAESTE fa la preselecció, gestiona els tràmits i s'ocupa de l'arribada i l'allotjament.",
    heroImage: hero(5),
    cta: { label: "Escriure a IAESTE", href: "mailto:office@iaeste.es" },
    sections: [
      {
        kind: "list",
        id: "why",
        heading: "Per què IAESTE",
        intro:
          "Més de 3000 organitzacions acullen estudiants d'IAESTE cada any. Per a l'empresa no hi ha cap cost de gestió.",
        style: "cards",
        items: [
          {
            title: "Perfil a mida",
            description:
              "Especialitat, nivell d'estudis, idiomes, durada, dates i les eines o tècniques que necessites. Tot va a l'oferta.",
          },
          {
            title: "Candidats ja filtrats",
            description:
              "Els comitès d'IAESTE del país d'origen revisen l'expedient, els idiomes i la motivació abans de presentar-te el candidat. La decisió final és teva.",
          },
          {
            title: "Sense tràmits d'arribada",
            description:
              "El comitè local de la teva ciutat rep l'estudiant, li troba allotjament, l'ajuda amb el visat si cal i organitza el seu programa social.",
          },
          {
            title: "Després el pots contractar",
            description:
              "Si les pràctiques van bé, l'empresa li pot oferir un contracte quan acabin. És un acord entre vosaltres, fora del programa.",
          },
        ],
      },
      {
        kind: "list",
        id: "how",
        heading: "Com participar",
        style: "steps",
        items: [
          {
            title: "Escriu-nos",
            description:
              "Envia un correu a office@iaeste.es o al comitè local més proper. Les ofertes per a l'intercanvi de gener es lliuren a mitjan desembre, tot i que pots oferir pràctiques en qualsevol moment de l'any.",
          },
          {
            title: "Omple l'oferta",
            description:
              "Camp i nivell d'estudis, idiomes, durada, dates, remuneració i tasques. És el document amb què els altres països presenten candidats.",
          },
          {
            title: "Tria el candidat",
            description:
              "Reps la candidatura entre març i abril, amb currículum, expedient i carta de motivació. Si no encaixa, en demanem una segona.",
          },
          {
            title: "Rep l'estudiant",
            description:
              "Nosaltres ens encarreguem de la seva arribada. Tu li assignes un supervisor i tasques d'acord amb la seva formació.",
          },
        ],
      },
      {
        id: "conditions",
        heading: "Condicions per a l'empresa",
        body: rich(
          ul(
            "La gestió d'IAESTE no té cap cost per a l'empresa.",
            "L'empresa paga a l'estudiant com a mínim 800 € nets al mes, per cobrir la seva estada a Espanya, i es fa càrrec de la Seguretat Social i l'IRPF. El primer pagament es fa com a màxim sis setmanes després de començar.",
            "La durada va de 6 setmanes a 12 mesos i la fixa l'empresa. Els estudiants de fora de l'Espai Econòmic Europeu solen quedar-se fins a 12 setmanes.",
            "Les pràctiques poden començar entre l'1 de juny i el 31 de maig de l'any següent. La majoria es fan a l'estiu.",
            "Cada estudiant té un supervisor assignat, una jornada d'unes 8 hores i tasques d'acord amb la seva formació. No s'accepten tasques manuals ni restriccions per sexe.",
            "En acabar, l'empresa omple un breu informe sobre les pràctiques.",
          ),
        ),
      },
    ],
  },
  universities: {
    title: "Obre el món al teu alumnat",
    lead: "Fes de la teva escola o facultat un centre membre d'IAESTE Espanya. Els teus estudiants podran optar a pràctiques tècniques remunerades en més de 100 països.",
    heroImage: hero(5),
    cta: { label: "Contactar", href: "/contact" },
    sections: [
      {
        kind: "list",
        id: "offer",
        heading: "Per què ser centre membre",
        style: "cards",
        items: [
          {
            title: "Pràctiques a l'estranger",
            description:
              "Els teus estudiants treballen en empreses, laboratoris i universitats d'altres països, amb supervisor, remuneració i un lloc d'acord amb el que estudien.",
          },
          {
            title: "Internacionalització a casa",
            description:
              "Estudiants d'altres països fan pràctiques en empreses de la teva ciutat i conviuen amb els teus. La UPV i la UMH reconeixen la feina a IAESTE com a crèdits.",
          },
          {
            title: "Una xarxa de 1000 universitats",
            description:
              "Contacte directe amb institucions i empreses de més de 70 països que intercanvien estudiants des de 1948.",
          },
          {
            title: "Un comitè que forma",
            description:
              "Els estudiants del comitè aprenen a negociar amb empreses, gestionar tràmits i organitzar esdeveniments. Molts en surten amb les seves pròpies pràctiques.",
          },
        ],
      },
      {
        kind: "list",
        id: "how",
        heading: "Com fer-se centre membre",
        style: "steps",
        items: [
          {
            title: "Sol·licitud",
            description:
              "Una carta a la Secretaria General d'IAESTE Espanya avalada per la secretaria acadèmica del centre, amb les especialitats que imparteix, el professor responsable i el delegat de centre.",
          },
          {
            title: "Aprovació i quota",
            description:
              "La Comissió Permanent aprova l'alta. El centre paga una quota anual, rep un codi de centre i les seves ofertes compten des d'aquell moment.",
          },
          {
            title: "Primera campanya",
            description:
              "El comitè aconsegueix les primeres ofertes abans de mitjan desembre i participa en la subhasta nacional de febrer.",
          },
        ],
      },
      {
        id: "details",
        heading: "Centres membres",
        body: rich(
          p(
            "Ser centre membre no obliga a acollir estudiants d'intercanvi. Les places per a qui ve a Espanya les ofereixen empreses i altres entitats, tot i que un departament universitari també pot oferir pràctiques.",
          ),
          p(
            "El centre té veu i vot a l'Assemblea General, que es reuneix cada novembre, i tria el seu delegat. Les pràctiques es reparteixen entre centres a la subhasta nacional segons les ofertes que aporta cadascun, i qualsevol estudiant del centre que compleixi els requisits hi pot optar.",
          ),
        ),
      },
    ],
  },
  "get-involved": {
    title: "Participa a IAESTE",
    lead: "Uneix-te al comitè de la teva universitat o funda'n un de nou. Aquí s'aprèn fent, i la feina que fas és el que et dona dret a una plaça.",
    heroImage: hero(4),
    sections: [
      {
        kind: "list",
        id: "join",
        heading: "Fes-te voluntari",
        intro:
          "Un comitè local és un grup d'estudiants que fa funcionar l'intercanvi a la seva ciutat. Hi ha feina per a tots els perfils.",
        style: "cards",
        items: [
          {
            title: "Empreses",
            description:
              "Busques empreses de la teva ciutat i les convences perquè acullin un estudiant estranger. Cada oferta que aconsegueixes és una plaça a fora per al teu comitè.",
          },
          {
            title: "Recepció",
            description:
              "Reps qui arriba, l'ajudes amb l'allotjament i l'acompanyes el primer dia de feina.",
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
      {
        kind: "list",
        id: "found",
        heading: "Funda un comitè",
        intro:
          "Si la teva escola o facultat no és centre membre, t'ajudem a posar-lo en marxa.",
        style: "steps",
        items: [
          {
            title: "Escriu-nos",
            description:
              "Deixa'ns les teves dades o escriu a office@iaeste.es. T'expliquem els terminis de la campanya en curs i la quota de centre.",
          },
          {
            title: "Parla amb la teva universitat",
            description:
              "El centre sol·licita l'alta a la Secretaria General amb una carta avalada per la seva secretaria acadèmica. Calen un professor responsable i un delegat de centre.",
          },
          {
            title: "Aconsegueix les primeres empreses",
            description:
              "Les ofertes es lliuren a mitjan desembre. Cada oferta de pràctiques que aconsegueixis a la teva ciutat és una plaça a l'estranger per al teu comitè.",
          },
        ],
      },
    ],
  },
  contact: {
    title: "Contacte",
    lead: "Si ets estudiant, el teu comitè local és el millor punt de partida. Per a tota la resta, escriu a la Secretaria General.",
    sections: [],
  },
  privacy: {
    title: "Privacitat",
    lead: "Com tracta IAESTE Espanya les dades personals.",
    heroImage: hero(3),
    sections: [
      {
        id: "controller",
        heading: "Responsable",
        body: rich(
          p(
            "El responsable del tractament és la Direcció d'IAESTE Espanya. Pots contactar-hi escrivint a ",
            { text: "office@iaeste.es", href: "mailto:office@iaeste.es" },
            ".",
          ),
        ),
      },
      {
        id: "basis",
        heading: "Base legal",
        body: rich(
          p(
            "Tractem les dades d'acord amb el Reglament (UE) 2016/679 (RGPD). Aquest text és provisional i se substituirà per la versió revisada de la política de privacitat.",
          ),
        ),
      },
    ],
  },
};
