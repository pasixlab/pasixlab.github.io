export type Lang = "it" | "en";

export const languages: Record<Lang, { label: string; path: string }> = {
  it: { label: "IT", path: "/" },
  en: { label: "EN", path: "/en/" },
};

export const content = {
  it: {
    meta: {
      title: "pasixLab – Data integration, AI e sicurezza per le PMI della Brianza",
      description:
        "Siamo cresciuti tra i capannoni della Brianza e da anni costruiamo software per grandi volumi di dati. Collaboriamo con le PMI su data integration, AI, automazione e sicurezza.",
    },
    tagline: "Processi nuovi per le aziende di sempre.",
    subtagline: "Data integration, AI, automazione e sicurezza per le PMI.",
    story: {
      title: "Da dove veniamo",
      steps: ["Le radici", "L'esperienza", "Oggi"],
      paragraphs: [
        "Siamo cresciuti in Brianza, tra i capannoni delle piccole aziende.",
        "Ci siamo allenati per anni a costruire software per gestire grandi volumi di dati e database da milioni di record.",
        "Ora vorremmo collaborare con le PMI del territorio, per migliorare i processi, non solo per aggiungere altro software.",
      ],
    },
    services: {
      title: "Cosa facciamo",
      items: [
        {
          name: "Data integration",
          text: "Colleghiamo gestionale, ERP, macchine, fogli Excel ed e-commerce, perché i dati smettano di vivere in isole separate.",
        },
        {
          name: "Intelligenza artificiale applicata",
          text: "AI concreta sui problemi di tutti i giorni: lettura di documenti e ordini, preventivi più rapidi, assistenti interni sulla vostra conoscenza.",
        },
        {
          name: "Dati e analytics",
          text: "Dashboard, indicatori e analisi delle prestazioni del vostro sito, per decidere sulla base dei numeri e non delle sensazioni.",
        },
        {
          name: "Software su misura",
          text: "Siti, e-commerce e gestionali: quando nulla di pronto va bene, costruiamo lo strumento giusto, solido e testato.",
        },
        {
          name: "Security audit",
          text: "Le vulnerabilità scoperte crescono ogni anno e le PMI sono sempre più nel mirino. Analizziamo sistemi, reti e software, troviamo i punti deboli e vi aiutiamo a chiuderli, partendo da quelli più critici.",
        },
        {
          name: "Marketing e comunicazione",
          text: "Installazioni interattive, illuminazione e creative coding per fiere, showroom ed eventi: tecnologia che fa ricordare il vostro marchio.",
        },
      ],
    },
    approach: {
      title: "Come lavoriamo",
      items: [
        "Partiamo dal processo reale, non dalla tecnologia",
        "Piccoli passi, risultati misurabili da subito",
        "Soluzioni affidabili e facili da mantenere, pensate per durare",
        "Restiamo vicini: siamo in Brianza anche noi",
      ],
    },
    contact: {
      text: "C'è un processo in azienda che richiede troppo tempo o troppi passaggi manuali?",
      button: "Contattaci",
    },
    nav: { contact: "Contatti", scroll: "Scopri di più" },
    footer: "Monza e Brianza, Italia",
    photo: { by: "Foto di", on: "su" },
  },
  en: {
    meta: {
      title: "pasixLab – Data integration, AI and security for SMEs in Brianza",
      description:
        "We grew up among the small businesses of Brianza and have spent years building software for large volumes of data. We work with SMEs on data integration, AI, automation and security.",
    },
    tagline: "New processes for long-standing businesses.",
    subtagline: "Data integration, AI, automation and security for SMEs.",
    story: {
      title: "Where we come from",
      steps: ["Roots", "Experience", "Today"],
      paragraphs: [
        "We grew up in Brianza, north of Milan, among the workshops of small local businesses.",
        "We spent years honing our skills building software that handles large volumes of data and databases with millions of records.",
        "Now we'd like to work with local SMEs to improve their processes, not just add more software.",
      ],
    },
    services: {
      title: "What we do",
      items: [
        {
          name: "Data integration",
          text: "We connect management software, ERP, machines, spreadsheets and e-commerce, so your data stops living on separate islands.",
        },
        {
          name: "Applied AI",
          text: "Practical AI for everyday problems: reading documents and orders, faster quotes, internal assistants built on your own know-how.",
        },
        {
          name: "Data & analytics",
          text: "Dashboards, KPIs and website performance analysis, so decisions rest on numbers rather than gut feeling.",
        },
        {
          name: "Custom software",
          text: "Websites, e-commerce and management software: when nothing off the shelf fits, we build the right tool, solid and well tested.",
        },
        {
          name: "Security audit",
          text: "The number of known vulnerabilities grows every year, and SMEs are increasingly targeted. We review your systems, networks and software, find the weak spots and help you fix them, starting with the most critical.",
        },
        {
          name: "Marketing & communication",
          text: "Interactive installations, lighting and creative coding for trade fairs, showrooms and events: technology that makes your brand memorable.",
        },
      ],
    },
    approach: {
      title: "How we work",
      items: [
        "We start from the real process, not from the technology",
        "Small steps, measurable results from day one",
        "Reliable, easy-to-maintain solutions built to last",
        "We stay close: we're based in Brianza too",
      ],
    },
    contact: {
      text: "Is there a process in your company that takes too much time or too many manual steps?",
      button: "Get in touch",
    },
    nav: { contact: "Contact", scroll: "Find out more" },
    footer: "Monza and Brianza, Italy",
    photo: { by: "Photo by", on: "on" },
  },
} satisfies Record<Lang, unknown>;
