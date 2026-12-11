import type { PageCopy } from "./pages-es";
import {
  committeesLink,
  contactLink,
  figures,
  interestForm,
} from "./page-parts";
import { p, richText, ul } from "./rich-text";

/** Students, companies and universities pages, in Catalan. See `pages-ca.ts`. */
export const audiencesCa = {
  students: {
    seo: {
      title: "Pràctiques a l'estranger per a estudiants",
      description:
        "Pràctiques pagades de 4 a 52 setmanes en empreses i universitats d'altres països. T'expliquem què cal, quant costa i com aconseguir una plaça.",
    },
    hero: {
      heading: "Fes les pràctiques en un altre país",
      subheading:
        "Pràctiques remunerades en el teu camp, de 4 a 52 setmanes, en empreses, laboratoris i universitats de més de 100 països. La plaça te la guanyes treballant al teu comitè.",
      primaryCta: interestForm("Vull marxar de pràctiques"),
      secondaryCta: committeesLink("Troba el teu comitè"),
    },
    benefits: {
      heading: "Què t'emportes",
      intro:
        "Des del 1948, IAESTE completa els estudis tècnics amb feina a l'estranger. Més de 374 000 estudiants ja ho han fet.",
      items: [
        {
          title: "Feina real en el teu camp",
          description:
            "Un lloc tècnic relacionat amb els teus estudis, amb un supervisor assignat i unes tasques definides per endavant a l'oferta.",
        },
        {
          title: "Pràctiques pagades",
          description:
            "L'empresa et paga una ajuda que cobreix com a mínim l'allotjament, el menjar i el transport local. El primer pagament arriba com a màxim sis setmanes després de començar.",
        },
        {
          title: "Algú t'espera",
          description:
            "El comitè d'IAESTE del país de destinació et busca allotjament, et ve a buscar quan arribes i t'acompanya el primer dia.",
        },
        {
          title: "Una xarxa per sempre",
          description:
            "Estudiants de més de 160 nacionalitats, un programa social a la destinació i una xarxa d'antics alumnes arreu del món.",
        },
      ],
    },
    process: {
      heading: "Com funciona",
      intro:
        "És un intercanvi. Les pràctiques que aconsegueix el teu comitè a la teva ciutat es canvien una per una per places en altres països, i el calendari és el mateix cada curs.",
      steps: [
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
            "Prepares la teva nominació al març. L'empresa respon en unes setmanes i, si t'accepta, normalment marxes entre juny i desembre.",
        },
      ],
    },
    details: {
      heading: "Requisits i condicions",
      body: richText(
        ul([
          "Estar matriculat en un grau, màster o doctorat d'un centre membre d'IAESTE Espanya, o haver acabat fa menys d'un any. La majoria d'ofertes són d'enginyeria, ciències, arquitectura, informàtica i altres estudis tècnics.",
          "Complir el que demana cada oferta. Moltes exigeixen dos cursos aprovats, un nivell d'anglès i de vegades una altra llengua o una eina concreta.",
          "La quota d'estudiant és de 220 € i es paga en presentar la candidatura. Es retorna sencera si l'empresa cancel·la per motius aliens al teu perfil, i la meitat si hi renuncies amb almenys 45 dies d'antelació.",
          "Necessites una assegurança de viatge, salut i accidents per a tota l'estada. Recomanem Swisscare. El viatge, el visat i l'assegurança els pagues tu.",
          "No contactis amb l'empresa fins que t'accepti. La candidatura passa sempre pel teu comitè i per la plataforma d'intercanvi d'IAESTE.",
        ]),
        p(
          "Cada comitè fixa l'ordre en què els seus membres trien plaça segons la feina feta durant el curs. Pregunta al teu com es compten els punts.",
        ),
      ),
    },
    stats: figures.ca.students,
    faq: { heading: "Preguntes freqüents" },
    cta: {
      heading: "T'interessa?",
      body: "Deixa'ns les teves dades i et posem en contacte amb el teu comitè local.",
      button: interestForm("Vull més informació"),
    },
  },
  companies: {
    seo: {
      title: "Acull un estudiant estranger en pràctiques",
      description:
        "Ofereix unes pràctiques i rep un estudiant tècnic d'un altre país. Tu fixes el perfil i les dates, i nosaltres portem els tràmits sense cobrar-te res.",
    },
    hero: {
      heading: "Incorpora talent internacional",
      subheading:
        "Acull a la teva empresa un estudiant tècnic d'un altre país. Tu defineixes el perfil i les dates. IAESTE fa la preselecció, gestiona els tràmits i s'ocupa de l'arribada i l'allotjament.",
      primaryCta: contactLink("Oferir pràctiques"),
      secondaryCta: {
        label: "Escriure a office@iaeste.es",
        type: "external" as const,
        url: "mailto:office@iaeste.es",
      },
    },
    benefits: {
      heading: "Per què IAESTE",
      intro:
        "Més de 3000 organitzacions acullen estudiants d'IAESTE cada any. Per a l'empresa no hi ha cap cost de gestió.",
      items: [
        {
          title: "Perfil a mida",
          description:
            "Especialitat, nivell d'estudis, llengües, durada, dates i les eines o tècniques que necessites. Tot va a l'oferta.",
        },
        {
          title: "Candidats ja filtrats",
          description:
            "Els comitès d'IAESTE del país d'origen revisen l'expedient, les llengües i la motivació abans de presentar-te el candidat. Tu prens la decisió final.",
        },
        {
          title: "Sense tràmits d'arribada",
          description:
            "El comitè local de la teva ciutat va a buscar l'estudiant, li troba allotjament, l'ajuda amb el visat si cal i organitza el seu programa social.",
        },
        {
          title: "Pots contractar-lo després",
          description:
            "Si les pràctiques van bé, l'empresa li pot oferir un contracte quan acabin. És un acord entre vosaltres, fora del programa.",
        },
      ],
    },
    process: {
      heading: "Com participar",
      steps: [
        {
          title: "Escriu-nos",
          description:
            "Envia un correu a office@iaeste.es o al comitè local més proper. Les ofertes per a l'intercanvi de gener es lliuren a mitjan desembre, tot i que pots oferir pràctiques en qualsevol moment de l'any.",
        },
        {
          title: "Omple l'oferta",
          description:
            "Camp i nivell d'estudis, llengües, durada, dates, remuneració i tasques. És el document amb què els altres països presenten candidats.",
        },
        {
          title: "Tria el candidat",
          description:
            "Reps la candidatura entre març i abril, amb currículum, expedient i carta de motivació. Si no encaixa, en demanem una segona.",
        },
        {
          title: "Rep l'estudiant",
          description:
            "Nosaltres ens encarreguem de la seva arribada. Tu li assignes un supervisor i unes tasques d'acord amb la seva formació.",
        },
      ],
    },
    details: {
      heading: "Condicions per a l'empresa",
      body: richText(
        ul([
          "La gestió d'IAESTE no té cap cost per a l'empresa.",
          "L'empresa paga a l'estudiant com a mínim 800 € nets al mes, per cobrir la seva estada a Espanya, i es fa càrrec de la Seguretat Social i l'IRPF. El primer pagament es fa com a màxim sis setmanes després de començar.",
          "La durada va de 6 setmanes a 12 mesos i la fixa l'empresa. Els estudiants de fora de l'Espai Econòmic Europeu solen quedar-se fins a 12 setmanes.",
          "Les pràctiques poden començar entre l'1 de juny i el 31 de maig de l'any següent. La majoria es fan a l'estiu.",
          "Cada estudiant té un supervisor assignat, una jornada d'unes 8 hores i tasques d'acord amb la seva formació. No s'accepten tasques manuals ni restriccions per sexe.",
          "En acabar, l'empresa omple un breu informe sobre les pràctiques.",
        ]),
      ),
    },
    sponsorship: {
      heading: "Entitats patrocinadores",
      intro:
        "IAESTE Espanya és una associació sense ànim de lucre que funciona amb voluntaris. Si la teva empresa vol donar-li suport com a patrocinadora, escriu-nos a office@iaeste.es.",
    },
    stats: figures.ca.companies,
    faq: { heading: "Preguntes freqüents d'empreses" },
    cta: {
      heading: "Tens pràctiques per oferir?",
      body: "Explica'ns quin tipus de pràctiques tens en ment i t'enviem el formulari d'oferta.",
      button: contactLink("Contacta'ns"),
    },
  },
  universities: {
    seo: {
      title: "Pràctiques internacionals per al teu alumnat",
      description:
        "Fes de la teva escola o facultat un centre membre i els teus estudiants podran optar a pràctiques tècniques pagades a més de 100 països. Així és l'alta.",
    },
    hero: {
      heading: "Obre el món al teu alumnat",
      subheading:
        "Fes de la teva escola o facultat un centre membre d'IAESTE Espanya. Els teus estudiants podran optar a pràctiques tècniques remunerades en més de 100 països.",
      primaryCta: contactLink("Fer-se centre membre"),
      secondaryCta: committeesLink("Veure els comitès locals"),
    },
    benefits: {
      heading: "Per què ser centre membre",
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
            "Contacte directe amb institucions i empreses de més de 70 països que intercanvien estudiants des del 1948.",
        },
        {
          title: "Un comitè que forma",
          description:
            "Els estudiants del comitè aprenen a negociar amb empreses, gestionar tràmits i organitzar esdeveniments. Molts en surten amb les seves pròpies pràctiques.",
        },
      ],
    },
    process: {
      heading: "Com fer-se centre membre",
      steps: [
        {
          title: "Sol·licitud",
          description:
            "Una carta a la Secretaria General d'IAESTE Espanya avalada per la secretaria acadèmica del centre, amb les especialitats que s'hi imparteixen, el professor responsable i el delegat de centre.",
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
    details: {
      heading: "Centres membres",
      body: richText(
        p(
          "Ser centre membre no obliga a acollir estudiants d'intercanvi. Les places per a qui ve a Espanya les ofereixen empreses i altres entitats, tot i que un departament universitari també pot oferir pràctiques.",
        ),
        p(
          "El centre té veu i vot a l'Assemblea General, que es reuneix cada novembre, i tria el seu delegat. Les pràctiques es reparteixen entre els centres a la subhasta nacional segons les ofertes que aporta cadascun, i qualsevol estudiant del centre que compleixi els requisits hi pot optar.",
        ),
      ),
    },
    stats: figures.ca.universities,
    faq: { heading: "Preguntes freqüents d'universitats" },
    cta: {
      heading: "En parlem?",
      body: "Escriu-nos i t'expliquem els terminis de la campanya en curs. Si encara no teniu comitè, us ajudem a crear-ne un.",
      button: contactLink("Contacta'ns"),
    },
  },
} satisfies Pick<PageCopy, "students" | "companies" | "universities">;
