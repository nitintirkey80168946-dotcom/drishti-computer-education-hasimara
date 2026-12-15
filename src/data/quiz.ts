export interface McqQuestion {
  id: number;
  module: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export const COURSE_MCQ_QUESTIONS: McqQuestion[] = [
  {
    id: 1,
    module: "AI & Tools",
    question: "Which prompt structure gives the clearest and most accurate office output from AI tools like ChatGPT or Gemini?",
    options: [
      "Typing a single keyword without context",
      "Specifying Role, Task, Context, and Output Format",
      "Writing everything in ALL CAPS",
      "Repeating the same word five times",
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    module: "AI & Tools",
    question: "Before pasting confidential office or customer Aadhar/bank data into a public AI tool, what is the safest practice?",
    options: [
      "Share full unmasked details so AI remembers them",
      "Remove or mask personal identifiers (PII) and use placeholders",
      "Upload the entire password sheet",
      "Post the prompt on public social media first",
    ],
    correctIndex: 1,
  },
  {
    id: 3,
    module: "Word Docx",
    question: "Which Microsoft Word feature lets you generate 100 personalized offer letters or certificates from a single Excel list?",
    options: [
      "WordArt",
      "Track Changes",
      "Mail Merge",
      "Page Border",
    ],
    correctIndex: 2,
  },
  {
    id: 4,
    module: "Word Docx",
    question: "Why should you use built-in Heading Styles (Heading 1, Heading 2) instead of just making text bold and larger in Word Docx?",
    options: [
      "It enables an automatic Table of Contents and consistent document navigation",
      "It prevents the document from being saved as PDF",
      "It deletes headers and footers automatically",
      "It reduces font quality for printing",
    ],
    correctIndex: 0,
  },
  {
    id: 5,
    module: "Word Docx",
    question: "Which file format preserves your Word document's exact layout across any mobile phone or printer?",
    options: [
      ".txt",
      ".csv",
      ".pdf",
      ".bat",
    ],
    correctIndex: 2,
  },
  {
    id: 6,
    module: "Excel Sheets",
    question: "Which Excel formula adds values in a range only when multiple specified conditions are met?",
    options: [
      "=SUM()",
      "=SUMIFS()",
      "=LEN()",
      "=PROPER()",
    ],
    correctIndex: 1,
  },
  {
    id: 7,
    module: "Excel Sheets",
    question: "What is the primary purpose of a Pivot Table in Excel Sheets?",
    options: [
      "To change desktop wallpaper",
      "To summarize, group, and analyze large datasets quickly without manual formulas",
      "To convert images into MP3 files",
      "To lock your Windows PC",
    ],
    correctIndex: 1,
  },
  {
    id: 8,
    module: "Excel Sheets",
    question: "In Excel, which function looks up a value in a table and returns a matching value from another column (modern replacement for VLOOKUP)?",
    options: [
      "=XLOOKUP()",
      "=CONCAT()",
      "=TODAY()",
      "=TRIM()",
    ],
    correctIndex: 0,
  },
  {
    id: 9,
    module: "PowerPoint Slides",
    question: "Which PowerPoint feature lets you apply your institute logo, fonts, and brand colors consistently across every slide?",
    options: [
      "Slide Sorter",
      "Slide Master",
      "Spell Check",
      "Speaker Notes",
    ],
    correctIndex: 1,
  },
  {
    id: 10,
    module: "PowerPoint Slides",
    question: "What makes an executive PowerPoint slide clean and easy to read?",
    options: [
      "Pasting 300 words of small text on one slide",
      "Using 5 different neon fonts per slide",
      "Concise bullet points, strong visual hierarchy, and relevant charts/icons",
      "Removing all margins and padding",
    ],
    correctIndex: 2,
  },
  {
    id: 11,
    module: "Mailing",
    question: "When sending a bulk email to 50 external clients who should NOT see each other's email addresses, which field should you use?",
    options: [
      "To",
      "CC (Carbon Copy)",
      "BCC (Blind Carbon Copy)",
      "Subject",
    ],
    correctIndex: 2,
  },
  {
    id: 12,
    module: "Mailing",
    question: "What should a professional office email always include for clarity and faster response?",
    options: [
      "A clear, specific Subject line and polite closing signature",
      "An empty subject line",
      "Only emojis without message text",
      "Uncompressed 500MB video attachments",
    ],
    correctIndex: 0,
  },
  {
    id: 13,
    module: "Import & Export of Data",
    question: "What does CSV stand for when exporting tabular data between Excel, Tally, and web portals?",
    options: [
      "Central System Verification",
      "Comma-Separated Values",
      "Computer Slide Viewer",
      "Cloud Storage Vault",
    ],
    correctIndex: 1,
  },
  {
    id: 14,
    module: "Import & Export of Data",
    question: "When importing a CSV containing 12-digit Aadhar numbers or phone numbers with leading zeros into Excel, what prevents scientific notation (e.g., 1.23E+11) or lost zeros?",
    options: [
      "Importing the column as Text format using Power Query / Data > From Text/CSV",
      "Deleting the first digit manually",
      "Saving the file as .mp4",
      "Applying italic font",
    ],
    correctIndex: 0,
  },
  {
    id: 15,
    module: "Import & Export of Data",
    question: "Which encoding standard should you choose when exporting CSV files containing Hindi, Bengali, or special symbols so text doesn't turn into '???'?",
    options: [
      "ASCII 7-bit",
      "UTF-8",
      "Binary Raw",
      "BMP",
    ],
    correctIndex: 1,
  },
];

export const PASSING_SCORE = 9; // 60% of 15 MCQs
