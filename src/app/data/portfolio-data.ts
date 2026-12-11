import { PortfolioData } from './portfolio.model';

/**
 * Tutti i contenuti del sito sono qui.
 * Per aggiungere un progetto basta aggiungere un oggetto all'array `projects`.
 *
 * Privacy: niente telefono, indirizzo, città o email personale; niente nomi,
 * siti o dati dei clienti. I progetti di lavoro sono descritti per settore e tipologia.
 */
export const PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Sara Minardi',
    role: 'Senior Software Developer',
    tagline: 'Full-stack developer · Angular & C# .NET · integrazioni e AI',
    about: [
      'Sviluppo applicazioni web complesse da oltre 8 anni, in contesti aziendali strutturati. Lavoro soprattutto con Angular sul frontend e C# .NET sul backend, con una solida esperienza su database e integrazione di API esterne.',
      'Mi piace seguire il software in tutto il suo ciclo di vita, dall\'analisi dei requisiti al rilascio in produzione, lavorando in team cross-funzionali con metodologia Agile/Scrum.',
      'Negli ultimi anni ho affiancato allo sviluppo la gestione di progetto, il mentoring e l\'onboarding di nuovi colleghi. Uso strumenti di AI generativa ogni giorno per lavorare meglio e più velocemente.',
    ],
    links: {
      github: '', // TODO: 'https://github.com/TUOUSERNAME'
      linkedin: '', // TODO: 'https://www.linkedin.com/in/...'
      email: '', // TODO facoltativo: un indirizzo dedicato, non quello personale
      cv: '', // TODO facoltativo: 'cv.pdf' dopo aver messo in /public un CV senza dati personali
    },
  },

  experience: [
    {
      role: 'Senior Software Developer',
      company: 'Gellify (ex Antreem)',
      period: 'Set 2021 – oggi',
      note: 'Antreem è stata acquisita e integrata in Gellify: dal dicembre 2026 faccio parte di Gellify.',
      highlights: [
        'Sviluppo full-stack di applicazioni web su progetti diversificati (Angular, C#, SQL).',
        'Integrazione di un e-commerce Shopify con API esterne.',
        'Uso di AI generativa nel ciclo di sviluppo: analisi, codice, revisione, test e documentazione.',
        'Debugging, testing, CI/CD e deployment in produzione su Azure DevOps.',
        'Mentoring e formazione di colleghi junior, gestione operativa di un team di sviluppo.',
      ],
    },
    {
      role: 'Software Developer',
      company: 'Iprel (part of Sacmi)',
      period: 'Mar 2018 – Set 2021',
      highlights: [
        'Sviluppo di applicazioni web per la supervisione di impianti industriali.',
        'Analisi e sviluppo frontend in Angular, backend in C#, database MySQL; debug, test e rilascio.',
      ],
    },
  ],

  projects: [
    // --- Progetti di lavoro (descritti senza dati dei clienti) ---
    {
      title: 'Integrazione e-commerce con sistemi esterni',
      kind: 'work',
      status: 'completed',
      summary: 'Collegamento di uno store Shopify con servizi e API di terze parti.',
      problem: 'TODO: quale processo andava automatizzato o sincronizzato?',
      solution: 'TODO: come hai progettato l\'integrazione (API, webhook, gestione errori)?',
      result: 'TODO: cosa è migliorato (tempi, errori, lavoro manuale)?',
      stack: ['Shopify', 'REST API'],
    },
    {
      title: 'Gestionale contabile',
      kind: 'work',
      status: 'completed',
      summary: 'Applicazione web full-stack per la gestione contabile aziendale.',
      problem: 'TODO',
      solution: 'TODO',
      result: 'TODO',
      stack: ['Angular', 'C# .NET', 'SQL'],
    },
    {
      title: 'Libreria di web component',
      kind: 'work',
      status: 'completed',
      summary: 'Componenti riutilizzabili in React integrati nel frontend di un e-commerce.',
      stack: ['React', 'Web Components'],
    },
    {
      title: 'Portale web per il settore immobiliare',
      kind: 'work',
      status: 'completed',
      summary: 'Sviluppo frontend di una piattaforma web consumer.',
      stack: ['Vue.js'],
    },
    {
      title: 'Web app per il settore finanziario',
      kind: 'work',
      status: 'completed',
      summary: 'Interfacce frontend per applicazioni web in ambito finanziario.',
      stack: ['Angular'],
    },
    {
      title: 'Sistema di gestione magazzino',
      kind: 'work',
      status: 'completed',
      summary: 'Progettazione di API REST e database per la gestione di un magazzino.',
      stack: ['C# .NET', 'REST API', 'SQL'],
    },

    // --- Progetti personali (pubblici su GitHub) ---
    {
      title: 'Questo portfolio',
      kind: 'personal',
      status: 'in-progress',
      summary: 'Sito personale in Angular, con contenuti guidati da dati e deploy automatico su GitHub Pages.',
      stack: ['Angular', 'TypeScript', 'SCSS', 'GitHub Actions'],
      repoUrl: '', // TODO: link al repository
    },
  ],

  skills: [
    { label: 'Avanzato', items: ['Angular', 'React', 'C# .NET', 'SQL / MySQL', 'HTML', 'CSS'] },
    {
      label: 'Altre tecnologie',
      items: ['Shopify', 'Vue.js', 'Blazor', '.NET MAUI', 'Flutter', 'Python', 'Java', 'PHP', 'Swift', 'Jasmine', 'Karma'],
    },
    { label: 'AI', items: ['Sviluppo assistito da AI generativa (Claude)'] },
    {
      label: 'Strumenti',
      items: ['Git', 'Azure DevOps', 'Azure', 'Docker', 'Jenkins', 'Jira', 'Figma', 'Zeplin', 'Visual Studio', 'VS Code', 'Rider'],
    },
    { label: 'Metodologie', items: ['Agile Scrum', 'CI/CD'] },
  ],

  education: [
    {
      title: 'Laurea Triennale in Informatica per il Management',
      institution: 'Università di Bologna',
      year: '2019',
      detail: 'Tesi: Processamento ed analisi di open data IoT mediante algoritmi di classificazione',
    },
    { title: 'Diploma di Istituto Tecnico Commerciale', institution: '' },
  ],

  languages: ['Italiano – madrelingua', 'Inglese – B2'],
};
