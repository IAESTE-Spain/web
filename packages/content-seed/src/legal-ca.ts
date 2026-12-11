import { h, p, richText, ul } from "./rich-text";

const REVIEW_NOTE =
  "Pendent de revisió legal. Una persona qualificada ha de revisar aquest text, completar els punts marcats amb [CONFIRMAR: …] i aprovar-lo abans de publicar-lo. Quan l'aprovi, ha d'esborrar aquest paràgraf.";

export const legalCa = {
  privacy: {
    title: "Política de privadesa",
    body: richText(
      p(REVIEW_NOTE),
      h("h2", "Política de protecció de dades"),
      p(
        "La Direcció / Òrgan de Govern d'IAESTE España (d'ara endavant, el responsable del tractament) assumeix la màxima responsabilitat i el màxim compromís amb l'establiment, la implementació i el manteniment d'aquesta Política de Protecció de Dades, garantint la millora contínua del responsable del tractament amb l'objectiu d'assolir l'excel·lència en relació amb el compliment del Reglament (UE) 2016/679 del Parlament Europeu i del Consell, de 27 d'abril de 2016, relatiu a la protecció de les persones físiques pel que fa al tractament de dades personals i a la lliure circulació d'aquestes dades i pel qual es deroga la Directiva 95/46/CE (Reglament general de protecció de dades) (DOUE L 119/1, 04-05-2016), i de la normativa espanyola de protecció de dades de caràcter personal (llei orgànica, legislació sectorial específica i les seves normes de desplegament).",
      ),
      p(
        "La Política de Protecció de Dades d'IAESTE España descansa en el principi de responsabilitat proactiva, segons el qual el responsable del tractament és responsable del compliment del marc normatiu i jurisprudencial que governa aquesta Política, i és capaç de demostrar-ho davant les autoritats de control competents.",
      ),
      p(
        "En aquest sentit, el responsable del tractament es regirà pels principis següents, que han de servir a tot el seu personal com a guia i marc de referència en el tractament de dades personals:",
      ),
      ul([
        "Protecció de dades des del disseny: el responsable del tractament aplicarà, tant en el moment de determinar els mitjans de tractament com en el moment del tractament mateix, mesures tècniques i organitzatives apropiades, com la pseudonimització, concebudes per aplicar de manera efectiva els principis de protecció de dades, com la minimització de dades, i integrar-hi les garanties necessàries.",
        "Protecció de dades per defecte: el responsable del tractament aplicarà les mesures tècniques i organitzatives apropiades per garantir que, per defecte, només siguin objecte de tractament les dades personals necessàries per a cadascuna de les finalitats específiques del tractament.",
        "Protecció de dades en el cicle de vida de la informació: les mesures que garanteixin la protecció de les dades personals seran aplicables durant tot el cicle de vida de la informació.",
        "Licitud, lleialtat i transparència: les dades personals seran tractades de manera lícita, lleial i transparent en relació amb la persona interessada.",
        "Limitació de la finalitat: les dades personals seran recollides amb finalitats determinades, explícites i legítimes, i no seran tractades posteriorment de manera incompatible amb aquestes finalitats.",
        "Minimització de dades: les dades personals seran adequades, pertinents i limitades al que és necessari en relació amb les finalitats per a les quals són tractades.",
        "Exactitud: les dades personals seran exactes i, si fos necessari, actualitzades; s'adoptaran totes les mesures raonables perquè se suprimeixin o es rectifiquin sense dilació les dades personals que siguin inexactes en relació amb les finalitats per a les quals es tracten.",
        "Limitació del termini de conservació: les dades personals seran mantingudes de manera que es permeti la identificació de les persones interessades durant no més temps del necessari per a les finalitats del tractament de les dades personals.",
        "Integritat i confidencialitat: les dades personals seran tractades de manera que es garanteixi una seguretat adequada de les dades personals, inclosa la protecció contra el tractament no autoritzat o il·lícit i contra la seva pèrdua, destrucció o dany accidental, mitjançant l'aplicació de mesures tècniques o organitzatives apropiades.",
        "Informació i formació: una de les claus per garantir la protecció de les dades personals és la formació i la informació que es faciliti al personal implicat en el seu tractament. Durant el cicle de vida de la informació, tot el personal amb accés a les dades serà convenientment format i informat sobre les seves obligacions en relació amb el compliment de la normativa de protecció de dades.",
      ]),
      p(
        "La Política de Protecció de Dades d'IAESTE España és comunicada a tot el personal del responsable del tractament i posada a disposició de totes les parts interessades.",
      ),
      p(
        "En conseqüència, aquesta Política de Protecció de Dades implica tot el personal del responsable del tractament, que l'ha de conèixer i assumir, considerant-la com a pròpia, i cada membre és responsable d'aplicar-la i de verificar les normes de protecció de dades aplicables a la seva activitat, així com d'identificar i aportar les oportunitats de millora que consideri oportunes amb l'objectiu d'assolir l'excel·lència en relació amb el seu compliment.",
      ),
      p(
        "Aquesta Política serà revisada per la Direcció / Òrgan de Govern d'IAESTE España, tantes vegades com es consideri necessari, per adequar-se, en tot moment, a les disposicions vigents en matèria de protecció de dades de caràcter personal.",
      ),
      h("h2", "Dades personals que tracta aquest web"),
      p(
        "Aquesta política explica quines dades personals tracta IAESTE España en aquest web, per a què les fa servir i quins drets tens. S'hi apliquen el Reglament (UE) 2016/679 del Parlament Europeu i del Consell, de 27 d'abril de 2016, conegut com a Reglament general de protecció de dades o RGPD, i la Llei orgànica 3/2018, de 5 de desembre, de protecció de dades personals i garantia dels drets digitals, coneguda com a LOPDGDD.",
      ),
      h("h2", "Qui n'és el responsable"),
      p(
        "El responsable del tractament de les teves dades és IAESTE España, amb CIF V78838323.",
      ),
      ul([
        "Adreça: Universitat Politècnica de València, Edificio 8K, planta baja, ala oeste, despachos 11-13, 46022 València",
        "Correu electrònic: office@iaeste.es",
        "Telèfon: 963 699 480",
        "Delegat de protecció de dades: [CONFIRMAR: delegado de protección de datos, si existe]",
      ]),
      h("h2", "Quines dades tractem i per a què"),
      h("h3", "Formularis"),
      p("Quan envies un formulari del web, desem aquestes dades:"),
      ul([
        "El teu nom, el teu correu electrònic i el teu missatge, si n'escrius un.",
        "Si ets estudiant, la teva universitat i, si els indiques, què estudies i el teu número de WhatsApp.",
        "Si ens escrius per un altre motiu, el nom de la teva empresa o universitat.",
        "L'idioma de la pàgina des de la qual envies el formulari.",
        "Les etiquetes de campanya utm_source, utm_medium i utm_campaign, quan hi arribes des d'un enllaç de campanya. Són les de la primera pàgina que visites si acceptes les galetes, i les de la pàgina del formulari si no.",
        "Si demanes el butlletí, la data, l'hora i l'adreça IP des de la qual dones el teu consentiment.",
      ]),
      p(
        "Fem servir aquestes dades per respondre la teva sol·licitud. Si ets estudiant, l'enviem al comitè local d'IAESTE de la universitat que tries. Si cap comitè no cobreix aquesta universitat, o ens escrius per un altre motiu, l'enviem a l'oficina nacional d'IAESTE España. Les etiquetes de campanya ens indiquen de quina campanya ve la sol·licitud. La data, l'hora i l'adreça IP ens permeten demostrar quan i des d'on vas donar el teu consentiment.",
      ),
      h("h3", "Butlletí"),
      p(
        "Si marques la casella per rebre el butlletí, t'enviem un correu amb un enllaç per confirmar la teva adreça. L'enllaç caduca al cap de 7 dies. Només t'apuntem al butlletí si hi fas clic. Cada correu del butlletí inclou un enllaç per donar-te de baixa i una capçalera que permet al teu programa de correu donar-te de baixa amb un clic. La baixa és gratuïta i s'aplica a l'instant.",
      ),
      h("h3", "Estadístiques d'ús"),
      p(
        "També comptem les visites al web per saber com es fa servir. L'apartat Estadístiques d'ús, més avall, explica què s'hi registra.",
      ),
      h("h2", "Base legal"),
      ul([
        "Respondre els formularis: atendre la sol·licitud que ens fas, com a mesura precontractual aplicada a petició teva, segons l'article 6.1.b del RGPD, i l'interès legítim d'IAESTE España a respondre qui s'interessa pels seus programes, segons l'article 6.1.f del RGPD.",
        "Enviar-te el butlletí: el teu consentiment, segons l'article 6.1.a del RGPD, que dones quan confirmes el teu correu. El pots retirar en qualsevol moment donant-te de baixa.",
        "Estadístiques d'ús: l'interès legítim d'IAESTE España a saber com es fa servir el web i millorar-lo, segons l'article 6.1.f del RGPD.",
      ]),
      h("h2", "Qui rep les teves dades"),
      p(
        "La teva sol·licitud la rep el comitè local d'IAESTE de la universitat que tries. Si cap comitè no cobreix aquesta universitat, la rep l'oficina nacional d'IAESTE España.",
      ),
      p(
        "Aquests proveïdors tracten dades per compte d'IAESTE España, com a encarregats del tractament:",
      ),
      ul([
        "Resend, que envia els correus electrònics.",
        "Hetzner Online GmbH, que allotja el web, la base de dades i el servidor d'estadístiques, en un centre de dades de Falkenstein (Alemanya).",
        "Joel Taylor, que gestiona per compte d'IAESTE España el servidor d'estadístiques Umami a analytics.joeltaylor.business.",
      ]),
      h("h3", "Transferències internacionals"),
      p(
        "Resend desa les dades als Estats Units: el contingut dels correus, els registres d'enviament i les adreces de destinació, durant 30 dies. La transferència es fa amb les clàusules contractuals tipus de la Comissió Europea, incloses en el contracte d'encarregat del tractament de Resend, i Resend està adherida al Marc de Privacitat de Dades UE-EUA. Els altres proveïdors tracten les dades dins de l'Espai Econòmic Europeu.",
      ),
      h("h2", "Quant de temps conservem les teves dades"),
      ul([
        "Contactes del formulari i del butlletí: fins que et donis de baixa o ens demanis que els esborrem. Revisem els contactes cada dos anys i esborrem els que ja no calen.",
        "Contactes que no confirmen el correu: els esborrem 30 dies després que caduqui l'enllaç de confirmació.",
        "Estadístiques d'ús: 25 mesos.",
      ]),
      h("h2", "Els teus drets"),
      p("Pots exercir aquests drets sobre les teves dades:"),
      ul([
        "Accés: saber quines dades teves tractem i rebre'n una còpia.",
        "Rectificació: corregir dades inexactes o incompletes.",
        "Supressió: demanar que esborrem les teves dades.",
        "Limitació: demanar que deixem de fer servir les teves dades i que només les conservem, en els casos que preveu el RGPD.",
        "Oposició: oposar-te que tractem les teves dades per interès legítim, com en les estadístiques d'ús.",
        "Portabilitat: rebre les dades que ens vas donar en un format estructurat i d'ús comú, o demanar que les enviem a una altra organització.",
      ]),
      p(
        "Per exercir-los, escriu a office@iaeste.es i indica quin dret vols exercir. Per donar-te de baixa del butlletí no cal que ens escriguis. N'hi ha prou de fer clic a l'enllaç de baixa de qualsevol correu.",
      ),
      p(
        "Si creus que el tractament de les teves dades no compleix la normativa, pots presentar una reclamació davant l'Agència Espanyola de Protecció de Dades, a www.aepd.es.",
      ),
      p(
        "IAESTE España no pren decisions sobre tu basades només en un tractament automatitzat de les teves dades.",
      ),
      h("h2", "Estadístiques d'ús"),
      p(
        "Per saber com es fa servir el web i millorar-lo, fem servir Umami, una eina d'analítica instal·lada en un servidor que es gestiona per compte d'IAESTE España.",
      ),
      p(
        "Umami no fa servir galetes ni desa res al teu dispositiu. Fa servir la teva adreça IP només per saber des de quin país visites el web, i no la desa.",
      ),
      p(
        "Per distingir les teves visites de les d'altres persones, Umami calcula un valor a partir de la teva adreça IP i del tipus de navegador, amb una clau que canvia cada cert temps. Mentre la clau no canvia, aquest valor permet relacionar les teves visites entre si. Per això són dades pseudonimitzades, i el RGPD les continua considerant dades personals.",
      ),
      p("Umami registra:"),
      ul([
        "La pàgina que visites i el web des del qual hi arribes.",
        "El tipus de dispositiu i l'idioma del navegador.",
        "El país.",
        "Dades de rendiment de la pàgina, com ara el temps que triga a carregar-se.",
        "Algunes accions: fer clic en un botó o un enllaç, obrir una pregunta, fer servir el cercador de comitès o el selector d'idioma i enviar el formulari.",
      ]),
      p(
        "No registra el que escrius al formulari ni el que cerques al cercador de comitès. IAESTE España no cedeix aquestes dades a tercers, no les fa servir per a publicitat i no les combina amb les dades del formulari.",
      ),
      h("h2", "Galetes i tecnologies similars"),
      p(
        "Aquest web no fa servir galetes de publicitat, i Umami, l'eina d'estadístiques, no fa servir galetes. El web fa servir aquestes:",
      ),
      ul([
        "iaeste_consent desa si has acceptat o rebutjat les galetes, per no tornar-te a preguntar. Dura un any. És necessària per recordar la teva decisió i no requereix consentiment.",
        "iaeste_utm desa les etiquetes de campanya (utm_source, utm_medium i utm_campaign) de la primera pàgina que visites, per saber des de quina campanya va arribar la teva sol·licitud si ens envies el formulari. S'esborra quan tanques el navegador. Només la desem si l'acceptes.",
      ]),
      p(
        "Pots canviar la teva decisió quan vulguis des de l'enllaç «Configurar galetes» del peu de pàgina. Si rebutges les galetes, el web funciona igual.",
      ),
      p(
        "Les persones que editen el web al gestor de continguts reben una galeta quan inicien la sessió. És estrictament necessària perquè puguin entrar.",
      ),
      p("Si afegim altres galetes, abans actualitzarem aquesta política."),
    ),
  },
  legalNotice: {
    title: "Avís legal",
    body: richText(
      p(REVIEW_NOTE),
      p(
        "En compliment de la Llei 34/2002, d'11 de juliol, de serveis de la societat de la informació i de comerç electrònic, coneguda com a LSSI, s'informa del següent:",
      ),
      ul([
        "Denominació social: IAESTE España",
        "CIF/NIF: V78838323",
        "Activitat: associació sense ànim de lucre de pràctiques a l'estranger per a estudiants",
        "Adreça: Universitat Politècnica de València, Edificio 8K, planta baja, ala oeste, despachos 11-13, 46022 València",
        "Telèfon: 963 699 480",
        "Correu electrònic: office@iaeste.es",
        "Web: www.iaeste.es",
      ]),
      p(
        "Queda prohibida la reproducció, la distribució, la comunicació pública o la transformació totals o parcials dels continguts d'aquest web sense el consentiment exprés d'IAESTE España.",
      ),
    ),
  },
};
