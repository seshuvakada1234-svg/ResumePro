export interface CareerTip {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  description: string;
  category: 'ATS Optimization' | 'Formatting & Layout' | 'Career Guidance' | 'Indian MNC Preparation';
  readTime: string;
  date: string;
  intro: string;
  section1Title: string;
  section1Content: string;
  section2Title: string;
  section2Content: string;
  section3Title: string;
  section3Content: string;
  faqs: { q: string; a: string }[];
  keyKeywords: string[];
}

export const CAREER_TIPS_DB: Record<string, CareerTip> = {
  "ats-compatibility": {
    "slug": "ats-compatibility",
    "title": "ATS compatibility checklist",
    "metaTitle": "ATS compatibility checklist | FreeResume",
    "metaDesc": "Copy the exported PDF text into a plain text editor and check the order of names, dates and headings.",
    "description": "Use the employer's requested file type. A searchable PDF is not proof of compatibility with every parser.",
    "category": "ATS Optimization",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Copy the exported PDF text into a plain text editor and check the order of names, dates and headings.",
    "section1Title": "Start with the requirements",
    "section1Content": "Copy the exported PDF text into a plain text editor and check the order of names, dates and headings.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Use the employer's requested file type. A searchable PDF is not proof of compatibility with every parser.",
    "section3Title": "Check your work",
    "section3Content": "If text is missing, export again using a simpler layout and compare the extracted text.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "If text is missing, export again using a simpler layout and compare the extracted text."
      }
    ],
    "keyKeywords": [
      "ATS compatibility checklist"
    ]
  },
  "best-resume-fonts": {
    "slug": "best-resume-fonts",
    "title": "Readable resume fonts",
    "metaTitle": "Readable resume fonts | FreeResume",
    "metaDesc": "Start with Arial, Calibri or Georgia at about 10–12 points for body text.",
    "description": "Use consistent heading sizes and avoid shrinking text just to fit one page.",
    "category": "Formatting & Layout",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Start with Arial, Calibri or Georgia at about 10–12 points for body text.",
    "section1Title": "Start with the requirements",
    "section1Content": "Start with Arial, Calibri or Georgia at about 10–12 points for body text.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Use consistent heading sizes and avoid shrinking text just to fit one page.",
    "section3Title": "Check your work",
    "section3Content": "Export and inspect at normal zoom; copy text to check that characters survive.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Export and inspect at normal zoom; copy text to check that characters survive."
      }
    ],
    "keyKeywords": [
      "Readable resume fonts"
    ]
  },
  "describe-projects": {
    "slug": "describe-projects",
    "title": "Describe engineering projects",
    "metaTitle": "Describe engineering projects | FreeResume",
    "metaDesc": "State the problem, your own contribution and the tools you actually used.",
    "description": "Example: Built a Python inventory script that imports CSV files and flags duplicate product IDs.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "State the problem, your own contribution and the tools you actually used.",
    "section1Title": "Start with the requirements",
    "section1Content": "State the problem, your own contribution and the tools you actually used.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Example: Built a Python inventory script that imports CSV files and flags duplicate product IDs.",
    "section3Title": "Check your work",
    "section3Content": "Report measured results only; explain how you tested the project and link to permitted code.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Report measured results only; explain how you tested the project and link to permitted code."
      }
    ],
    "keyKeywords": [
      "Describe engineering projects"
    ]
  },
  "tcs-ninja-vs-digital": {
    "slug": "tcs-ninja-vs-digital",
    "title": "Prepare for TCS recruitment",
    "metaTitle": "Prepare for TCS recruitment | FreeResume",
    "metaDesc": "Read the current official recruitment notice for eligibility and assessment details.",
    "description": "Select projects demonstrating the skills requested in that notice; explain your own code and tests.",
    "category": "Indian MNC Preparation",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Read the current official recruitment notice for eligibility and assessment details.",
    "section1Title": "Start with the requirements",
    "section1Content": "Read the current official recruitment notice for eligibility and assessment details.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Select projects demonstrating the skills requested in that notice; explain your own code and tests.",
    "section3Title": "Check your work",
    "section3Content": "Do not assume fixed CGPA thresholds or that a resume format guarantees selection.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Do not assume fixed CGPA thresholds or that a resume format guarantees selection."
      }
    ],
    "keyKeywords": [
      "Prepare for TCS recruitment"
    ]
  },
  "bcom-resume-guide": {
    "slug": "bcom-resume-guide",
    "title": "B.Com resume for finance roles",
    "metaTitle": "B.Com resume for finance roles | FreeResume",
    "metaDesc": "List relevant accounting coursework and spreadsheet skills you can demonstrate.",
    "description": "Example: Reconciled a fictional ledger against bank entries in an academic exercise.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "List relevant accounting coursework and spreadsheet skills you can demonstrate.",
    "section1Title": "Start with the requirements",
    "section1Content": "List relevant accounting coursework and spreadsheet skills you can demonstrate.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Example: Reconciled a fictional ledger against bank entries in an academic exercise.",
    "section3Title": "Check your work",
    "section3Content": "Distinguish classroom simulations from employment and list actual qualifications.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Distinguish classroom simulations from employment and list actual qualifications."
      }
    ],
    "keyKeywords": [
      "B.Com resume for finance roles"
    ]
  },
  "accenture-fresher-sprint": {
    "slug": "accenture-fresher-sprint",
    "title": "Accenture fresher application preparation",
    "metaTitle": "Accenture fresher application preparation | FreeResume",
    "metaDesc": "Check the current vacancy and eligibility on the official careers site.",
    "description": "Map each requested skill to coursework, internships or projects; omit skills you cannot demonstrate.",
    "category": "Indian MNC Preparation",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Check the current vacancy and eligibility on the official careers site.",
    "section1Title": "Start with the requirements",
    "section1Content": "Check the current vacancy and eligibility on the official careers site.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Map each requested skill to coursework, internships or projects; omit skills you cannot demonstrate.",
    "section3Title": "Check your work",
    "section3Content": "Prepare a short explanation of your contribution to a team project.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Prepare a short explanation of your contribution to a team project."
      }
    ],
    "keyKeywords": [
      "Accenture fresher application preparation"
    ]
  },
  "internship-writing-guide": {
    "slug": "internship-writing-guide",
    "title": "Describe internships",
    "metaTitle": "Describe internships | FreeResume",
    "metaDesc": "Record your role, organization, dates and actual responsibilities.",
    "description": "Instead of Helped with reports, write Prepared weekly inventory summaries from spreadsheet records, if accurate.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Record your role, organization, dates and actual responsibilities.",
    "section1Title": "Start with the requirements",
    "section1Content": "Record your role, organization, dates and actual responsibilities.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Instead of Helped with reports, write Prepared weekly inventory summaries from spreadsheet records, if accurate.",
    "section3Title": "Check your work",
    "section3Content": "Do not disclose confidential client information or invent business outcomes.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Do not disclose confidential client information or invent business outcomes."
      }
    ],
    "keyKeywords": [
      "Describe internships"
    ]
  },
  "resume-objectives-freshers": {
    "slug": "resume-objectives-freshers",
    "title": "Resume objective examples for freshers",
    "metaTitle": "Resume objective examples for freshers | FreeResume",
    "metaDesc": "Name the target role and one relevant qualification in one or two sentences.",
    "description": "Example: B.Com graduate seeking an accounts assistant role, with coursework in financial accounting and Excel.",
    "category": "Formatting & Layout",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Name the target role and one relevant qualification in one or two sentences.",
    "section1Title": "Start with the requirements",
    "section1Content": "Name the target role and one relevant qualification in one or two sentences.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Example: B.Com graduate seeking an accounts assistant role, with coursework in financial accounting and Excel.",
    "section3Title": "Check your work",
    "section3Content": "For engineering: Graduate seeking a junior testing role, with experience writing test cases for a college project.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "For engineering: Graduate seeking a junior testing role, with experience writing test cases for a college project."
      }
    ],
    "keyKeywords": [
      "Resume objective examples for freshers"
    ]
  },
  "technical-skills-guide": {
    "slug": "technical-skills-guide",
    "title": "Organize technical skills",
    "metaTitle": "Organize technical skills | FreeResume",
    "metaDesc": "Group skills into languages, tools and domain methods relevant to the vacancy.",
    "description": "Example: Languages: Python and SQL; Tools: Git and Excel; Methods: data cleaning.",
    "category": "Formatting & Layout",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Group skills into languages, tools and domain methods relevant to the vacancy.",
    "section1Title": "Start with the requirements",
    "section1Content": "Group skills into languages, tools and domain methods relevant to the vacancy.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Example: Languages: Python and SQL; Tools: Git and Excel; Methods: data cleaning.",
    "section3Title": "Check your work",
    "section3Content": "Remove skills you cannot explain and show evidence in a project or work bullet.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Remove skills you cannot explain and show evidence in a project or work bullet."
      }
    ],
    "keyKeywords": [
      "Organize technical skills"
    ]
  },
  "action-verbs-list": {
    "slug": "action-verbs-list",
    "title": "Action verbs for resume bullets",
    "metaTitle": "Action verbs for resume bullets | FreeResume",
    "metaDesc": "Choose verbs that describe your actual contribution: prepared, reconciled, taught, tested, documented.",
    "description": "Replace Worked on testing with Executed regression test cases and recorded defects, if true.",
    "category": "Formatting & Layout",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Choose verbs that describe your actual contribution: prepared, reconciled, taught, tested, documented.",
    "section1Title": "Start with the requirements",
    "section1Content": "Choose verbs that describe your actual contribution: prepared, reconciled, taught, tested, documented.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Replace Worked on testing with Executed regression test cases and recorded defects, if true.",
    "section3Title": "Check your work",
    "section3Content": "Avoid using Led or Managed for work where you only assisted.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Avoid using Led or Managed for work where you only assisted."
      }
    ],
    "keyKeywords": [
      "Action verbs for resume bullets"
    ]
  },
  "cover-letter-freshers": {
    "slug": "cover-letter-freshers",
    "title": "Cover letter for graduates",
    "metaTitle": "Cover letter for graduates | FreeResume",
    "metaDesc": "Open with the exact vacancy and why your background fits.",
    "description": "Use one paragraph describing a relevant project or internship and your contribution.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Open with the exact vacancy and why your background fits.",
    "section1Title": "Start with the requirements",
    "section1Content": "Open with the exact vacancy and why your background fits.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Use one paragraph describing a relevant project or internship and your contribution.",
    "section3Title": "Check your work",
    "section3Content": "Close with availability and thanks; keep the letter concise and personalize it.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Close with availability and thanks; keep the letter concise and personalize it."
      }
    ],
    "keyKeywords": [
      "Cover letter for graduates"
    ]
  },
  "wipro-elite-nth": {
    "slug": "wipro-elite-nth",
    "title": "Wipro graduate recruitment preparation",
    "metaTitle": "Wipro graduate recruitment preparation | FreeResume",
    "metaDesc": "Confirm whether the program is currently accepting applications through official channels.",
    "description": "Prepare examples of problem solving and relevant coursework based on the published vacancy.",
    "category": "Indian MNC Preparation",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Confirm whether the program is currently accepting applications through official channels.",
    "section1Title": "Start with the requirements",
    "section1Content": "Confirm whether the program is currently accepting applications through official channels.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Prepare examples of problem solving and relevant coursework based on the published vacancy.",
    "section3Title": "Check your work",
    "section3Content": "Check eligibility and documents before submitting; requirements can change.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Check eligibility and documents before submitting; requirements can change."
      }
    ],
    "keyKeywords": [
      "Wipro graduate recruitment preparation"
    ]
  },
  "off-campus-placement-strategy": {
    "slug": "off-campus-placement-strategy",
    "title": "Off-campus job search",
    "metaTitle": "Off-campus job search | FreeResume",
    "metaDesc": "Maintain a tracker with employer, vacancy URL, date, application status and follow-up.",
    "description": "Apply through official careers pages and tailor your resume to each genuine opening.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Maintain a tracker with employer, vacancy URL, date, application status and follow-up.",
    "section1Title": "Start with the requirements",
    "section1Content": "Maintain a tracker with employer, vacancy URL, date, application status and follow-up.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Apply through official careers pages and tailor your resume to each genuine opening.",
    "section3Title": "Check your work",
    "section3Content": "Avoid recruiters demanding advance payment and never share banking credentials.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Avoid recruiters demanding advance payment and never share banking credentials."
      }
    ],
    "keyKeywords": [
      "Off-campus job search"
    ]
  },
  "linkedin-profile-optimization": {
    "slug": "linkedin-profile-optimization",
    "title": "Improve your LinkedIn profile",
    "metaTitle": "Improve your LinkedIn profile | FreeResume",
    "metaDesc": "Write a headline identifying your actual role or target specialty.",
    "description": "Add a project or work example with context and your own contribution.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Write a headline identifying your actual role or target specialty.",
    "section1Title": "Start with the requirements",
    "section1Content": "Write a headline identifying your actual role or target specialty.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Add a project or work example with context and your own contribution.",
    "section3Title": "Check your work",
    "section3Content": "Keep dates consistent with your resume and review public visibility settings.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Keep dates consistent with your resume and review public visibility settings."
      }
    ],
    "keyKeywords": [
      "Improve your LinkedIn profile"
    ]
  },
  "software-engineer-portfolio": {
    "slug": "software-engineer-portfolio",
    "title": "Build a developer portfolio",
    "metaTitle": "Build a developer portfolio | FreeResume",
    "metaDesc": "Choose two projects that demonstrate different relevant abilities.",
    "description": "For each, include a README, setup instructions, screenshots and known limitations.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Choose two projects that demonstrate different relevant abilities.",
    "section1Title": "Start with the requirements",
    "section1Content": "Choose two projects that demonstrate different relevant abilities.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "For each, include a README, setup instructions, screenshots and known limitations.",
    "section3Title": "Check your work",
    "section3Content": "Remove credentials and private client code before publishing.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Remove credentials and private client code before publishing."
      }
    ],
    "keyKeywords": [
      "Build a developer portfolio"
    ]
  },
  "resume-mistakes-to-avoid": {
    "slug": "resume-mistakes-to-avoid",
    "title": "Common resume mistakes",
    "metaTitle": "Common resume mistakes | FreeResume",
    "metaDesc": "Check contact details, inconsistent dates, spelling and broken links.",
    "description": "Replace unsupported claims with concrete responsibilities and truthful outcomes.",
    "category": "Formatting & Layout",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Check contact details, inconsistent dates, spelling and broken links.",
    "section1Title": "Start with the requirements",
    "section1Content": "Check contact details, inconsistent dates, spelling and broken links.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Replace unsupported claims with concrete responsibilities and truthful outcomes.",
    "section3Title": "Check your work",
    "section3Content": "Export the final file and verify its reading order and the employer's requested format.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Export the final file and verify its reading order and the employer's requested format."
      }
    ],
    "keyKeywords": [
      "Common resume mistakes"
    ]
  },
  "technical-interview-prep": {
    "slug": "technical-interview-prep",
    "title": "Technical interview preparation",
    "metaTitle": "Technical interview preparation | FreeResume",
    "metaDesc": "Practice explaining a solution before writing code and state assumptions.",
    "description": "For a search problem, compare a linear scan with a sorted-data approach and discuss complexity.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Practice explaining a solution before writing code and state assumptions.",
    "section1Title": "Start with the requirements",
    "section1Content": "Practice explaining a solution before writing code and state assumptions.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "For a search problem, compare a linear scan with a sorted-data approach and discuss complexity.",
    "section3Title": "Check your work",
    "section3Content": "Test empty input, duplicates and boundary cases; explain tradeoffs rather than memorizing answers.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Test empty input, duplicates and boundary cases; explain tradeoffs rather than memorizing answers."
      }
    ],
    "keyKeywords": [
      "Technical interview preparation"
    ]
  },
  "resume-with-no-experience": {
    "slug": "resume-with-no-experience",
    "title": "Resume without work experience",
    "metaTitle": "Resume without work experience | FreeResume",
    "metaDesc": "Use education, coursework, volunteering and personal projects as evidence.",
    "description": "Example: Organized a college event registration spreadsheet and checked duplicate entries.",
    "category": "Formatting & Layout",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Use education, coursework, volunteering and personal projects as evidence.",
    "section1Title": "Start with the requirements",
    "section1Content": "Use education, coursework, volunteering and personal projects as evidence.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Example: Organized a college event registration spreadsheet and checked duplicate entries.",
    "section3Title": "Check your work",
    "section3Content": "Label unpaid or academic activities accurately instead of inventing employment.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Label unpaid or academic activities accurately instead of inventing employment."
      }
    ],
    "keyKeywords": [
      "Resume without work experience"
    ]
  },
  "cgpa-formatting-guide": {
    "slug": "cgpa-formatting-guide",
    "title": "Present academic scores",
    "metaTitle": "Present academic scores | FreeResume",
    "metaDesc": "Use the scale shown on your transcript, such as 8.1/10.",
    "description": "Convert to percentages only using an official institution rule when required.",
    "category": "Formatting & Layout",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Use the scale shown on your transcript, such as 8.1/10.",
    "section1Title": "Start with the requirements",
    "section1Content": "Use the scale shown on your transcript, such as 8.1/10.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Convert to percentages only using an official institution rule when required.",
    "section3Title": "Check your work",
    "section3Content": "Include school marks only when relevant or requested; do not round to meet eligibility.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Include school marks only when relevant or requested; do not round to meet eligibility."
      }
    ],
    "keyKeywords": [
      "Present academic scores"
    ]
  },
  "non-tech-roles-engineers": {
    "slug": "non-tech-roles-engineers",
    "title": "Non-technical roles for engineers",
    "metaTitle": "Non-technical roles for engineers | FreeResume",
    "metaDesc": "Explore operations, procurement, sales support and business analysis based on your interests.",
    "description": "Translate project planning, documentation and stakeholder communication into relevant evidence.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Explore operations, procurement, sales support and business analysis based on your interests.",
    "section1Title": "Start with the requirements",
    "section1Content": "Explore operations, procurement, sales support and business analysis based on your interests.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Translate project planning, documentation and stakeholder communication into relevant evidence.",
    "section3Title": "Check your work",
    "section3Content": "Compare actual job descriptions and training requirements rather than assuming salary levels.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Compare actual job descriptions and training requirements rather than assuming salary levels."
      }
    ],
    "keyKeywords": [
      "Non-technical roles for engineers"
    ]
  },
  "certifications-indexing": {
    "slug": "certifications-indexing",
    "title": "Present professional certifications",
    "metaTitle": "Present professional certifications | FreeResume",
    "metaDesc": "List credential title, issuer and completion date; include expiry where relevant.",
    "description": "Add a verification link only when public and appropriate.",
    "category": "ATS Optimization",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "List credential title, issuer and completion date; include expiry where relevant.",
    "section1Title": "Start with the requirements",
    "section1Content": "List credential title, issuer and completion date; include expiry where relevant.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Add a verification link only when public and appropriate.",
    "section3Title": "Check your work",
    "section3Content": "Distinguish completed credentials from courses in progress and avoid claiming certification from attendance alone.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Distinguish completed credentials from courses in progress and avoid claiming certification from attendance alone."
      }
    ],
    "keyKeywords": [
      "Present professional certifications"
    ]
  },
  "startup-resume-styling": {
    "slug": "startup-resume-styling",
    "title": "Resume for startup roles",
    "metaTitle": "Resume for startup roles | FreeResume",
    "metaDesc": "Read the vacancy to identify the team's immediate needs.",
    "description": "Describe examples of handling ambiguity, delivering work or learning a tool independently.",
    "category": "Formatting & Layout",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Read the vacancy to identify the team's immediate needs.",
    "section1Title": "Start with the requirements",
    "section1Content": "Read the vacancy to identify the team's immediate needs.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Describe examples of handling ambiguity, delivering work or learning a tool independently.",
    "section3Title": "Check your work",
    "section3Content": "Use a readable layout and avoid claiming ownership of team results you did not lead.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Use a readable layout and avoid claiming ownership of team results you did not lead."
      }
    ],
    "keyKeywords": [
      "Resume for startup roles"
    ]
  },
  "cold-emailing-recruiters": {
    "slug": "cold-emailing-recruiters",
    "title": "Contact recruiters professionally",
    "metaTitle": "Contact recruiters professionally | FreeResume",
    "metaDesc": "Use a public professional contact channel and a specific vacancy reference.",
    "description": "Example: Hello, I am applying for the junior analyst opening. My coursework includes SQL and spreadsheet analysis. May I share my resume?",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Use a public professional contact channel and a specific vacancy reference.",
    "section1Title": "Start with the requirements",
    "section1Content": "Use a public professional contact channel and a specific vacancy reference.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Example: Hello, I am applying for the junior analyst opening. My coursework includes SQL and spreadsheet analysis. May I share my resume?",
    "section3Title": "Check your work",
    "section3Content": "Send one polite follow-up and respect opt-outs; avoid bulk unsolicited messages.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Send one polite follow-up and respect opt-outs; avoid bulk unsolicited messages."
      }
    ],
    "keyKeywords": [
      "Contact recruiters professionally"
    ]
  },
  "github-on-resumes": {
    "slug": "github-on-resumes",
    "title": "Show GitHub projects",
    "metaTitle": "Show GitHub projects | FreeResume",
    "metaDesc": "Pin relevant repositories and provide clear setup instructions.",
    "description": "Describe your contributions, tests and known limitations in the README.",
    "category": "ATS Optimization",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Pin relevant repositories and provide clear setup instructions.",
    "section1Title": "Start with the requirements",
    "section1Content": "Pin relevant repositories and provide clear setup instructions.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Describe your contributions, tests and known limitations in the README.",
    "section3Title": "Check your work",
    "section3Content": "Check that links work and remove secrets, personal data and proprietary code.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Check that links work and remove secrets, personal data and proprietary code."
      }
    ],
    "keyKeywords": [
      "Show GitHub projects"
    ]
  },
  "mock-interview-strategies": {
    "slug": "mock-interview-strategies",
    "title": "Practice mock interviews",
    "metaTitle": "Practice mock interviews | FreeResume",
    "metaDesc": "Choose questions from the target job description and record a practice answer.",
    "description": "Ask a partner to assess clarity, evidence and whether you answered the question.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Choose questions from the target job description and record a practice answer.",
    "section1Title": "Start with the requirements",
    "section1Content": "Choose questions from the target job description and record a practice answer.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Ask a partner to assess clarity, evidence and whether you answered the question.",
    "section3Title": "Check your work",
    "section3Content": "Repeat weak answers using a specific situation, action and outcome without memorizing a script.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Repeat weak answers using a specific situation, action and outcome without memorizing a script."
      }
    ],
    "keyKeywords": [
      "Practice mock interviews"
    ]
  },
  "career-options-mba": {
    "slug": "career-options-mba",
    "title": "Explore MBA career options",
    "metaTitle": "Explore MBA career options | FreeResume",
    "metaDesc": "Compare finance, marketing, operations and HR roles using current vacancies.",
    "description": "Map coursework and internships to actual role requirements; build a relevant case study.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Compare finance, marketing, operations and HR roles using current vacancies.",
    "section1Title": "Start with the requirements",
    "section1Content": "Compare finance, marketing, operations and HR roles using current vacancies.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Map coursework and internships to actual role requirements; build a relevant case study.",
    "section3Title": "Check your work",
    "section3Content": "Research compensation by location, experience and employer rather than relying on universal salary claims.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Research compensation by location, experience and employer rather than relying on universal salary claims."
      }
    ],
    "keyKeywords": [
      "Explore MBA career options"
    ]
  },
  "civil-vs-corporate": {
    "slug": "civil-vs-corporate",
    "title": "Civil services versus corporate careers",
    "metaTitle": "Civil services versus corporate careers | FreeResume",
    "metaDesc": "Compare exam eligibility, preparation time, finances and personal interests.",
    "description": "Create a realistic weekly study plan and a parallel employment plan if needed.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Compare exam eligibility, preparation time, finances and personal interests.",
    "section1Title": "Start with the requirements",
    "section1Content": "Compare exam eligibility, preparation time, finances and personal interests.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Create a realistic weekly study plan and a parallel employment plan if needed.",
    "section3Title": "Check your work",
    "section3Content": "Use official examination notices for deadlines and eligibility; neither path guarantees employment.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Use official examination notices for deadlines and eligibility; neither path guarantees employment."
      }
    ],
    "keyKeywords": [
      "Civil services versus corporate careers"
    ]
  },
  "ai-skills-influence": {
    "slug": "ai-skills-influence",
    "title": "Describe generative AI skills",
    "metaTitle": "Describe generative AI skills | FreeResume",
    "metaDesc": "Explain the task, tool and how you checked its output.",
    "description": "Example: Used an AI assistant to draft test cases, then manually verified expected behavior.",
    "category": "ATS Optimization",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Explain the task, tool and how you checked its output.",
    "section1Title": "Start with the requirements",
    "section1Content": "Explain the task, tool and how you checked its output.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Example: Used an AI assistant to draft test cases, then manually verified expected behavior.",
    "section3Title": "Check your work",
    "section3Content": "Do not upload confidential information or claim AI-generated work as independently verified expertise.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Do not upload confidential information or claim AI-generated work as independently verified expertise."
      }
    ],
    "keyKeywords": [
      "Describe generative AI skills"
    ]
  },
  "reverse-chronological-standard": {
    "slug": "reverse-chronological-standard",
    "title": "Reverse-chronological resumes",
    "metaTitle": "Reverse-chronological resumes | FreeResume",
    "metaDesc": "List your latest relevant role first with employer, title and dates.",
    "description": "Use consistent date formats and describe achievements under the correct role.",
    "category": "Formatting & Layout",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "List your latest relevant role first with employer, title and dates.",
    "section1Title": "Start with the requirements",
    "section1Content": "List your latest relevant role first with employer, title and dates.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Use consistent date formats and describe achievements under the correct role.",
    "section3Title": "Check your work",
    "section3Content": "For career changes, add a concise relevant skills summary without hiding employment dates.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "For career changes, add a concise relevant skills summary without hiding employment dates."
      }
    ],
    "keyKeywords": [
      "Reverse-chronological resumes"
    ]
  },
  "wipro-cognizant-comparison": {
    "slug": "wipro-cognizant-comparison",
    "title": "Prepare for Wipro and Cognizant applications",
    "metaTitle": "Prepare for Wipro and Cognizant applications | FreeResume",
    "metaDesc": "Compare current official job notices rather than assuming identical screening rules.",
    "description": "Create separate resumes highlighting the genuine skills each vacancy requests.",
    "category": "Indian MNC Preparation",
    "readTime": "2 min read",
    "date": "December 16, 2026",
    "intro": "Compare current official job notices rather than assuming identical screening rules.",
    "section1Title": "Start with the requirements",
    "section1Content": "Compare current official job notices rather than assuming identical screening rules.",
    "section2Title": "Apply it to your resume or preparation",
    "section2Content": "Create separate resumes highlighting the genuine skills each vacancy requests.",
    "section3Title": "Check your work",
    "section3Content": "Check assessment instructions and eligibility directly with each employer.",
    "faqs": [
      {
        "q": "What should I verify before applying?",
        "a": "Check assessment instructions and eligibility directly with each employer."
      }
    ],
    "keyKeywords": [
      "Prepare for Wipro and Cognizant applications"
    ]
  }
};
