export interface LessonChapter {
  id: string;
  number: number;
  title: string;
  moduleTag: string;
  duration: string;
  durationSeconds: number;
  isFree: boolean;
  summary: string;
  keyTopics: string[];
  /** Optional external .mp4 / .webm URL if uploaded later */
  videoUrl?: string;
  /** Printable chapter PDF guide */
  pdfUrl?: string;
  /** Optional student practice sheet file */
  practiceUrl?: string;
  /** Interactive lesson slides rendered in the built-in course video player */
  slides: {
    heading: string;
    points: string[];
    accent: "blue" | "yellow" | "green";
    narration: string;
  }[];
}

export interface CourseItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  priceInr: number;
  originalPriceInr: number;
  status: "active" | "coming_soon";
  badge: string;
  image: string;
  instructor: string;
  durationLabel: string;
  chaptersCount: number;
  modulesCovered: string[];
  description: string;
  chapters: LessonChapter[];
}

export const BRAND_INFO = {
  name: "Drishti Computer Education Hasimara",
  shortName: "Drishti Computer Education",
  tagline: "Skill-First AI & Computer Training in Hasimara",
  address: "Old Hasimara, Near SBI Bank, 2nd Floor Global Online Cafe",
  city: "Hasimara, Alipurduar, West Bengal",
  officialSite: "https://drishticomputereducation.com",
  officialDomain: "drishticomputereducation.com",
  razorpayPaymentLink: "https://rzp.io/rzp/is0HuZY",
  whatsappDisplay: "+91 98000 00499",
  emailDisplay: "support@drishticomputereducation.com",
  instructor: {
    name: "Nitin Tirkey",
    popularName: "Nitin Sir",
    experience: "4 Years Of Experience IT Educator",
    bio: "Nitin Tirkey (Nitin Sir) brings 4 years of hands-on teaching and industry experience in Artificial Intelligence, Computer Applications, Graphic Design, Web Design & Development, and UI & UX Development — helping students and working professionals in Hasimara master practical digital skills.",
    expertise: [
      "Artificial Intelligence",
      "Computer Applications",
      "Graphic Designer",
      "Web Designer & Developer",
      "UI & UX Developer",
    ],
    image: "/images/nitin-sir.jpg",
    socials: {
      instagram: "https://www.instagram.com/the_nitin_tirkey/?__pwa=1",
      facebook: "https://www.facebook.com/TheNitinTirkey",
      youtube: "https://www.youtube.com/@TheNitinTirkey",
    },
  },
};

export const COURSES: CourseItem[] = [
  {
    id: "ai-for-office-work",
    slug: "ai-for-office-work",
    title: "AI for Office Work",
    subtitle: "Master AI Tools, Word Docx, Excel Sheets, PowerPoint, Mailing & Data Import/Export",
    priceInr: 499,
    originalPriceInr: 1999,
    status: "active",
    badge: "Flagship • Chapter-Wise",
    image: "/images/ai-office-course.jpg",
    instructor: "Nitin Tirkey (Nitin Sir)",
    durationLabel: "7 Chapters • Lifetime Access",
    chaptersCount: 7,
    modulesCovered: [
      "AI and Tools",
      "Word Docx",
      "Excel Sheets",
      "PowerPoint Slides",
      "Mailing",
      "Import & Export of Data",
    ],
    description:
      "A complete practical chapter-wise course designed for students, office staff, and job seekers. Start the Introduction lesson completely FREE, then unlock all chapters with a one-time ₹499 fee and earn a Govt. verified certificate from Drishti Computer Education (drishticomputereducation.com).",
    chapters: [
      {
        id: "ch-1-intro",
        number: 1,
        title: "Introduction to AI for Office Work & Course Roadmap",
        moduleTag: "Free Introduction",
        duration: "08:45",
        durationSeconds: 36,
        isFree: true,
        pdfUrl: "/curriculum/pdfs/01-Chapter-1-Introduction-to-AI-for-Office-Work.pdf",
        practiceUrl: "/curriculum/practice-sheets/01-AI-Prompt-Engineering-Practice-Sheet.md",
        summary:
          "Welcome to Drishti Computer Education Hasimara! Meet Nitin Sir and learn how AI transforms daily office work—saving 10+ hours every week across documents, spreadsheets, slides, and email.",
        keyTopics: [
          "What is AI for Office Productivity?",
          "How Indian offices use AI in 2026",
          "Course roadmap & Certification steps (15-MCQ + WhatsApp/Email Certificate)",
        ],
        slides: [
          {
            heading: "Welcome to AI for Office Work",
            points: [
              "Taught by Nitin Tirkey (Nitin Sir) — 4 Years IT Educator",
              "Drishti Computer Education Hasimara • Verified by drishticomputereducation.com",
              "Practical Hindi-English friendly workflow for real office tasks",
            ],
            accent: "blue",
            narration:
              "Welcome to Drishti Computer Education Hasimara. In this free introduction chapter, Nitin Sir introduces how Artificial Intelligence supercharges everyday office work.",
          },
          {
            heading: "6 Core Pillars You Will Master",
            points: [
              "AI & Prompt Tools • MS Word Docx • Excel Sheets",
              "PowerPoint Slides • Professional Mailing • Data Import & Export",
              "Complete all 7 chapters, pass the 15-question MCQ, and receive your verified certificate!",
            ],
            accent: "green",
            narration:
              "Across seven structured chapters, you will master AI tools, Word Docx, Excel Sheets, PowerPoint, Mailing, and Import and Export of Data.",
          },
          {
            heading: "Ready to Unlock the Full Course?",
            points: [
              "Chapter 1 Introduction is 100% Free for every learner",
              "Sign in with Google Account + Name and unlock all chapters for ₹499 one-time",
              "Instant Razorpay activation & lifetime chapter access",
            ],
            accent: "yellow",
            narration:
              "Sign in with your Google Account and unlock all remaining chapters for a one-time fee of just 499 rupees.",
          },
        ],
      },
      {
        id: "ch-2-ai-tools",
        number: 2,
        title: "AI & Smart Productivity Tools Mastery",
        moduleTag: "AI and Tools",
        duration: "18:20",
        durationSeconds: 42,
        isFree: false,
        pdfUrl: "/curriculum/pdfs/02-Chapter-2-AI-and-Smart-Productivity-Tools.pdf",
        practiceUrl: "/curriculum/practice-sheets/01-AI-Prompt-Engineering-Practice-Sheet.md",
        summary:
          "Learn prompt engineering frameworks for ChatGPT, Gemini, and Microsoft Copilot to draft notices, summarize long PDFs, translate regional letters, and automate repetitive desk work.",
        keyTopics: [
          "RTF & CRISPE Prompting Frameworks for Office Staff",
          "Summarizing 50-page reports & meeting notes in 10 seconds",
          "Safe data practices when using AI in government & private offices",
        ],
        slides: [
          {
            heading: "Modern AI Office Toolkit",
            points: [
              "ChatGPT, Google Gemini & Microsoft Copilot side-by-side",
              "Structuring Role + Task + Format + Tone prompts",
              "Turning rough bullet notes into formal English/Hindi correspondence",
            ],
            accent: "blue",
            narration:
              "In Chapter 2, we explore modern AI assistants and how the Role-Task-Format prompt formula produces ready-to-send office output.",
          },
          {
            heading: "Document & Meeting Summarization",
            points: [
              "Extract action items from long circulars & PDF notices",
              "Convert voice notes into clean meeting minutes",
              "Fact-checking and privacy rules for sensitive office files",
            ],
            accent: "green",
            narration:
              "You will learn to summarize lengthy PDFs, extract checklists, and protect confidential office information.",
          },
        ],
      },
      {
        id: "ch-3-word-docx",
        number: 3,
        title: "Word Docx: Smart Documents, Formatting & Mail Merge",
        moduleTag: "Word Docx",
        duration: "22:15",
        durationSeconds: 42,
        isFree: false,
        pdfUrl: "/curriculum/pdfs/03-Chapter-3-Word-Docx-and-Mail-Merge.pdf",
        practiceUrl: "/curriculum/practice-sheets/02-Word-MailMerge-Students-Data.csv",
        summary:
          "Create crisp official letters, resumes, invoices, and multi-page reports in Microsoft Word (.docx) using AI drafting, styles, headers/footers, tables, and Mail Merge.",
        keyTopics: [
          "Official letterheads, page layout, margins & typography",
          "Generating structured .docx drafts with AI & clean paste formatting",
          "Automated Mail Merge for 100+ offer letters & certificates",
        ],
        slides: [
          {
            heading: "Professional Word (.docx) Mastery",
            points: [
              "Heading Styles, Auto Table of Contents & Page Numbering",
              "Designing official circulars, Bio-Data, and Quotations",
              "Exporting print-ready PDFs without layout shifts",
            ],
            accent: "blue",
            narration:
              "Chapter 3 covers Microsoft Word formatting, styles, tables, and converting AI-generated text into clean print-ready Docx files.",
          },
          {
            heading: "Mail Merge Automation",
            points: [
              "Connect Excel contact lists directly into Word templates",
              "Generate 100+ personalized letters or admit cards in one click",
              "Common formatting mistakes and how to fix them fast",
            ],
            accent: "yellow",
            narration:
              "Master Mail Merge to personalize hundreds of letters, receipts, and notices directly from an Excel sheet.",
          },
        ],
      },
      {
        id: "ch-4-excel-sheets",
        number: 4,
        title: "Excel Sheets: Formulas, Pivot Tables & AI Data Cleaning",
        moduleTag: "Excel Sheets",
        duration: "28:40",
        durationSeconds: 45,
        isFree: false,
        pdfUrl: "/curriculum/pdfs/04-Chapter-4-Excel-Sheets-Formulas-and-Pivot.pdf",
        practiceUrl: "/curriculum/practice-sheets/03-Excel-Office-Billing-Attendance-Lab.csv",
        summary:
          "Become the go-to Excel expert in your office. Master XLOOKUP/VLOOKUP, IF/SUMIFS, Pivot Tables, Conditional Formatting, and AI formula generation.",
        keyTopics: [
          "Essential formulas: SUMIFS, COUNTIFS, IF, VLOOKUP & XLOOKUP",
          "Generating complex nested Excel formulas using AI prompts",
          "Building interactive Pivot Tables, GST billing & attendance sheets",
        ],
        slides: [
          {
            heading: "Excel Formulas Without Memorizing",
            points: [
              "Describe your calculation in plain language, get exact Excel formulas",
              "VLOOKUP, XLOOKUP, INDEX-MATCH & multi-condition SUMIFS",
              "Fixing #N/A, #VALUE!, and #REF! errors in seconds",
            ],
            accent: "green",
            narration:
              "In Chapter 4, Nitin Sir demonstrates how to pair AI formula generation with core Excel functions like XLOOKUP, SUMIFS, and IF.",
          },
          {
            heading: "Pivot Tables & Office Dashboards",
            points: [
              "Summarize 10,000 rows of sales or attendance in 30 seconds",
              "Conditional Formatting for due dates, low stock & pass/fail flags",
              "Clean messy phone numbers, dates, and duplicates automatically",
            ],
            accent: "blue",
            narration:
              "Learn Pivot Tables, Conditional Formatting, and automated data cleaning for real office spreadsheets.",
          },
        ],
      },
      {
        id: "ch-5-powerpoint",
        number: 5,
        title: "PowerPoint Slides: Executive Decks & Visual Design",
        moduleTag: "PowerPoint Slides",
        duration: "19:50",
        durationSeconds: 40,
        isFree: false,
        pdfUrl: "/curriculum/pdfs/05-Chapter-5-PowerPoint-Executive-Slides.pdf",
        practiceUrl: "/curriculum/practice-sheets/04-PowerPoint-Executive-Deck-Brief.md",
        summary:
          "Design modern, persuasive PowerPoint presentations in minutes using AI outline generation, Slide Master, SmartArt infographics, and clean UI/UX layout rules.",
        keyTopics: [
          "Turning a Word report into a 10-slide presentation with AI",
          "Slide Master, brand color palettes & visual hierarchy",
          "Charts, SmartArt, Morph transitions & presenter view",
        ],
        slides: [
          {
            heading: "AI-Powered Slide Storytelling",
            points: [
              "Convert raw reports into structured slide-by-slide outlines",
              "6x6 Rule: clean typography instead of crowded walls of text",
              "Adding icons, data charts, and Morph animations",
            ],
            accent: "yellow",
            narration:
              "In Chapter 5, apply Nitin Sir's UI and UX design principles to build clean PowerPoint presentations faster with AI.",
          },
        ],
      },
      {
        id: "ch-6-mailing",
        number: 6,
        title: "Professional Mailing & Automated Email Workflows",
        moduleTag: "Mailing",
        duration: "15:30",
        durationSeconds: 38,
        isFree: false,
        pdfUrl: "/curriculum/pdfs/06-Chapter-6-Professional-Mailing-Workflows.pdf",
        practiceUrl: "/curriculum/practice-sheets/05-Professional-Mailing-Templates-Lab.md",
        summary:
          "Write crisp, respectful, and high-response emails using AI. Master Gmail & Outlook productivity: CC/BCC etiquette, templates, scheduling, signatures, and bulk mail workflows.",
        keyTopics: [
          "Subject lines, CC vs BCC, attachments & follow-up etiquette",
          "Using AI to draft client proposals, leave requests & escalation mails",
          "Gmail labels, filters, canned responses & scheduled send",
        ],
        slides: [
          {
            heading: "Professional Email & Inbox Zero",
            points: [
              "When to use To, CC, and BCC safely in office communication",
              "AI-assisted tone adjustment: polite, urgent, or executive",
              "Custom signatures, scheduled sending & automated inbox filters",
            ],
            accent: "blue",
            narration:
              "Chapter 6 teaches professional email etiquette, Gmail and Outlook shortcuts, and AI-assisted drafting for error-free mailing.",
          },
        ],
      },
      {
        id: "ch-7-import-export",
        number: 7,
        title: "Import & Export of Data (CSV, Excel, PDF & Cloud Sync)",
        moduleTag: "Import & Export of Data",
        duration: "21:10",
        durationSeconds: 42,
        isFree: false,
        pdfUrl: "/curriculum/pdfs/07-Chapter-7-Data-Import-Export-and-Course-Ending.pdf",
        practiceUrl: "/curriculum/practice-sheets/06-Data-Import-Export-Messy-Raw.csv",
        summary:
          "Move data seamlessly between platforms without corruption. Handle CSV UTF-8 encoding, PDF-to-Excel table extraction, Google Sheets sync, and backup exports.",
        keyTopics: [
          "Importing CSV/TSV files into Excel without breaking leading zeros or dates",
          "Converting scanned PDF tables into editable Excel & Word files",
          "Exporting clean datasets for Tally, Govt. portals & CRM tools",
        ],
        slides: [
          {
            heading: "Data Import & Export Without Errors",
            points: [
              "Power Query & Text-to-Columns for CSV/TXT imports",
              "Preserving Aadhar, phone numbers & UTF-8 characters safely",
              "Exporting Excel to CSV, PDF, JSON & Google Sheets cleanly",
            ],
            accent: "green",
            narration:
              "In the final chapter, learn how to import and export CSV, Excel, and PDF data cleanly without losing formatting or numbers.",
          },
        ],
      },
    ],
  },
  {
    id: "ai-for-business",
    slug: "ai-for-business",
    title: "AI for Business",
    subtitle: "AI Marketing, Automated Customer Support, Financial Dashboards & Smart Operations",
    priceInr: 799,
    originalPriceInr: 2999,
    status: "coming_soon",
    badge: "Coming Soon • Join Waitlist",
    image: "/images/ai-business-course.svg",
    instructor: "Nitin Tirkey (Nitin Sir)",
    durationLabel: "Launching Soon • 10+ Chapters",
    chaptersCount: 10,
    modulesCovered: [
      "AI WhatsApp & Lead Bots",
      "Social Media & Ad Creatives",
      "Business Sales Analytics",
      "Automated Billing & CRM",
      "Local Business Growth",
    ],
    description:
      "Built for shop owners, entrepreneurs, freelancers, and managers who want to automate marketing, WhatsApp customer replies, inventory tracking, and sales insights using practical AI.",
    chapters: [],
  },
];

export const SHOWCASE_SLIDES = [
  {
    id: "slide-1",
    tag: "Flagship Course • ₹499 Only",
    title: "AI for Office Work — Complete 7-Chapter Program",
    description:
      "Watch Chapter 1 (Introduction) completely FREE. Unlock AI Tools, Word Docx, Excel Sheets, PowerPoint, Mailing & Data Import/Export for a one-time fee of ₹499.",
    image: "/images/ai-office-course.jpg",
    highlights: ["Free Intro Chapter", "Razorpay Instant Unlock", "Govt. Verified Certificate"],
    accentColor: "blue" as const,
  },
  {
    id: "slide-2",
    tag: "Learn from Nitin Sir • 4 Years Experience",
    title: "Guided by Nitin Tirkey — IT, AI, Web & UI/UX Educator",
    description:
      "Step-by-step practical training crafted at Drishti Computer Education Hasimara (Old Hasimara, Near SBI Bank, 2nd Floor Global Online Cafe).",
    image: "/images/nitin-sir.jpg",
    highlights: ["AI & Computer Apps", "Graphic & Web Design", "UI & UX Developer"],
    accentColor: "yellow" as const,
  },
  {
    id: "slide-3",
    tag: "Verified Certification • WhatsApp & Email",
    title: "15-Question MCQ Exam & Instant Digital Certificate",
    description:
      "After finishing all chapters, submit your student certification details, pass the short 15-MCQ test, and receive your verified certificate on WhatsApp & Email.",
    image: "/images/ai-business-course.svg",
    highlights: ["drishticomputereducation.com", "15-MCQ Assessment", "WhatsApp + Email Dispatch"],
    accentColor: "green" as const,
  },
];
