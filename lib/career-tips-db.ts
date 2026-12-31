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
    "date": "December 31, 2026",
    "intro": "Use the employer's requested file type. A searchable PDF is not proof of compatibility with every parser.",
    "section1Title": "Practical guidance",
    "section1Content": "Copy the exported PDF text into a plain text editor and check the order of names, dates and headings.",
    "section2Title": "Parser reading order",
    "section2Content": "Export a two-column sample and copy its text into a plain editor. If dates appear beside unrelated jobs, use a single column. Check email, phone and section headings separately.",
    "section3Title": "Before you apply",
    "section3Content": "If text is missing, export again using a simpler layout and compare the extracted text. Check whether your email and phone appear once and in the right order. A parser may extract text without preserving visual grouping.",
    "faqs": [
      {
        "q": "Can a scanned PDF work?",
        "a": "Some systems use OCR, but searchable text is safer when the employer accepts PDF."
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
    "date": "December 31, 2026",
    "intro": "Use consistent heading sizes and avoid shrinking text just to fit one page.",
    "section1Title": "Practical guidance",
    "section1Content": "Start with Arial, Calibri or Georgia at about 10–12 points for body text.",
    "section2Title": "Font comparison",
    "section2Content": "Print the same paragraph at 10, 11 and 12 points. Check lowercase letters and numbers at normal zoom; shorten redundant bullets instead of squeezing the font.",
    "section3Title": "Before you apply",
    "section3Content": "Export and inspect at normal zoom; copy text to check that characters survive. Compare the exported PDF on a phone and desktop; check whether numerals in dates are distinguishable.",
    "faqs": [
      {
        "q": "Should headings use another font?",
        "a": "One family with bold headings is sufficient."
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
    "date": "December 31, 2026",
    "intro": "Example: Built a Python inventory script that imports CSV files and flags duplicate product IDs.",
    "section1Title": "Practical guidance",
    "section1Content": "State the problem, your own contribution and the tools you actually used.",
    "section2Title": "Project evidence",
    "section2Content": "Example: Built a stock tracker in Excel; used lookup formulas and tested missing product codes. Describe your contribution, input and output, not just the project title.",
    "section3Title": "Before you apply",
    "section3Content": "Report measured results only; explain how you tested the project and link to permitted code. Include a test case, such as an invalid product code, and explain how you handled it. Link only work you may share.",
    "faqs": [
      {
        "q": "What if it was a group project?",
        "a": "Identify your own contribution and credit the team."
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
    "date": "December 31, 2026",
    "intro": "Select projects demonstrating the skills requested in that notice; explain your own code and tests.",
    "section1Title": "Practical guidance",
    "section1Content": "Read the current official recruitment notice for eligibility and assessment details.",
    "section2Title": "Compare actual job notices",
    "section2Content": "Create columns for eligibility, assessment, responsibilities and location. Copy requirements from the current official TCS notice; do not assume older Ninja or Digital criteria still apply.",
    "section3Title": "Before you apply",
    "section3Content": "Do not assume fixed CGPA thresholds or that a resume format guarantees selection. Check the official application deadline and save a copy of the vacancy reference. Never pay an unofficial recruiter.",
    "faqs": [
      {
        "q": "Are salary bands fixed?",
        "a": "Use the current offer or official notice, not historical figures."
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
    "date": "December 31, 2026",
    "intro": "Example: Reconciled a fictional ledger against bank entries in an academic exercise.",
    "section1Title": "Practical guidance",
    "section1Content": "List relevant accounting coursework and spreadsheet skills you can demonstrate.",
    "section2Title": "Accounting work sample",
    "section2Content": "Example: Reconciled a fictional bank statement against a ledger and documented three discrepancies. Include Excel functions only if you can demonstrate them.",
    "section3Title": "Before you apply",
    "section3Content": "Distinguish classroom simulations from employment and list actual qualifications. Distinguish classroom ledger exercises from paid accounting work. Explain how you checked debit and credit totals.",
    "faqs": [
      {
        "q": "Can coursework count?",
        "a": "Yes, label it as academic work rather than employment."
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
    "date": "December 31, 2026",
    "intro": "Map each requested skill to coursework, internships or projects; omit skills you cannot demonstrate.",
    "section1Title": "Practical guidance",
    "section1Content": "Check the current vacancy and eligibility on the official careers site.",
    "section2Title": "Prepare from the vacancy",
    "section2Content": "For an Accenture vacancy, map each listed requirement to a course, project or work example. Practice explaining one example in two minutes and verify eligibility on the official careers site.",
    "section3Title": "Before you apply",
    "section3Content": "Prepare a short explanation of your contribution to a team project. Check whether the vacancy is for a specific location or graduate cohort. Save the application confirmation.",
    "faqs": [
      {
        "q": "Is a particular test format guaranteed?",
        "a": "No, recruitment stages can vary by vacancy."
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
    "date": "December 31, 2026",
    "intro": "Instead of Helped with reports, write Prepared weekly inventory summaries from spreadsheet records, if accurate.",
    "section1Title": "Practical guidance",
    "section1Content": "Record your role, organization, dates and actual responsibilities.",
    "section2Title": "Internship bullet",
    "section2Content": "Example: Organized inventory records in a spreadsheet and flagged duplicate entries for supervisor review. State the dates, department and your actual contribution.",
    "section3Title": "Before you apply",
    "section3Content": "Do not disclose confidential client information or invent business outcomes. Separate observation from tasks you performed independently. Ask permission before sharing internal records.",
    "faqs": [
      {
        "q": "What if there are no metrics?",
        "a": "Describe the deliverable and scope without inventing numbers."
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
    "date": "December 31, 2026",
    "intro": "Example: B.Com graduate seeking an accounts assistant role, with coursework in financial accounting and Excel.",
    "section1Title": "Practical guidance",
    "section1Content": "Name the target role and one relevant qualification in one or two sentences.",
    "section2Title": "Targeted objective",
    "section2Content": "Example: B.Com graduate seeking an accounts assistant role, with coursework in bookkeeping and practical Excel ledger exercises. Replace the role and evidence for each application.",
    "section3Title": "Before you apply",
    "section3Content": "For engineering: Graduate seeking a junior testing role, with experience writing test cases for a college project. For a career change, name the transferable skill and its evidence rather than claiming experience in the new role.",
    "faqs": [
      {
        "q": "Is an objective mandatory?",
        "a": "No, omit it if it adds nothing beyond the rest of the resume."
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
    "date": "December 31, 2026",
    "intro": "Example: Languages: Python and SQL; Tools: Git and Excel; Methods: data cleaning.",
    "section1Title": "Practical guidance",
    "section1Content": "Group skills into languages, tools and domain methods relevant to the vacancy.",
    "section2Title": "Evidence-based skill grouping",
    "section2Content": "Group skills into languages, tools and domain knowledge. For each, identify a project or task you could demonstrate. Remove tools you only watched in a tutorial.",
    "section3Title": "Before you apply",
    "section3Content": "Remove skills you cannot explain and show evidence in a project or work bullet. Separate tools used independently from tools studied in class. Be ready to demonstrate a small task.",
    "faqs": [
      {
        "q": "Should I use percentage bars?",
        "a": "Avoid arbitrary proficiency percentages; describe actual experience."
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
    "date": "December 31, 2026",
    "intro": "Replace Worked on testing with Executed regression test cases and recorded defects, if true.",
    "section1Title": "Practical guidance",
    "section1Content": "Choose verbs that describe your actual contribution: prepared, reconciled, taught, tested, documented.",
    "section2Title": "Replace vague verbs",
    "section2Content": "Change 'responsible for reports' to 'compiled weekly inventory reports from dispatch records' if accurate. Choose verbs that describe your actual contribution.",
    "section3Title": "Before you apply",
    "section3Content": "Avoid using Led or Managed for work where you only assisted. Use reviewed, assembled or reconciled where appropriate; do not substitute impressive verbs for accurate ones.",
    "faqs": [
      {
        "q": "Must every bullet start with a different verb?",
        "a": "No, clarity matters more than variety."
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
    "date": "December 31, 2026",
    "intro": "Use one paragraph describing a relevant project or internship and your contribution.",
    "section1Title": "Practical guidance",
    "section1Content": "Open with the exact vacancy and why your background fits.",
    "section2Title": "Write a short letter",
    "section2Content": "Use three paragraphs: vacancy and interest, one relevant example, and availability. Address the hiring team if the name is unknown.",
    "section3Title": "Before you apply",
    "section3Content": "Close with availability and thanks; keep the letter concise and personalize it. Name the vacancy reference if available. Check the recipient and attachment before sending.",
    "faqs": [
      {
        "q": "Should I repeat my resume?",
        "a": "Select one or two relevant examples instead of copying it."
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
    "date": "December 31, 2026",
    "intro": "Prepare examples of problem solving and relevant coursework based on the published vacancy.",
    "section1Title": "Practical guidance",
    "section1Content": "Confirm whether the program is currently accepting applications through official channels.",
    "section2Title": "Check current Wipro eligibility",
    "section2Content": "Save the official vacancy notice and check degree, graduation year, location and assessment requirements. Prepare examples relevant to the role rather than relying on old test patterns.",
    "section3Title": "Before you apply",
    "section3Content": "Check eligibility and documents before submitting; requirements can change. Confirm the official application channel and deadline; do not share identity documents with unverified intermediaries.",
    "faqs": [
      {
        "q": "Is Elite NTH always open?",
        "a": "Availability and criteria change; verify the official listing."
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
    "date": "December 31, 2026",
    "intro": "Apply through official careers pages and tailor your resume to each genuine opening.",
    "section1Title": "Practical guidance",
    "section1Content": "Maintain a tracker with employer, vacancy URL, date, application status and follow-up.",
    "section2Title": "Track applications",
    "section2Content": "Use a spreadsheet with company, vacancy URL, application date, follow-up and outcome. Review which applications receive replies and adjust targeting.",
    "section3Title": "Before you apply",
    "section3Content": "Avoid recruiters demanding advance payment and never share banking credentials. Track replies by role and adjust applications toward vacancies whose mandatory requirements you meet.",
    "faqs": [
      {
        "q": "Should I pay a recruiter?",
        "a": "Be cautious of fees and verify recruitment through official channels."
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
    "date": "December 31, 2026",
    "intro": "Add a project or work example with context and your own contribution.",
    "section1Title": "Practical guidance",
    "section1Content": "Write a headline identifying your actual role or target specialty.",
    "section2Title": "Align public profile",
    "section2Content": "Use a headline naming your target role and genuine skills. Add a project link and check that employment dates match your resume.",
    "section3Title": "Before you apply",
    "section3Content": "Keep dates consistent with your resume and review public visibility settings. Review the public profile view and remove outdated links. Keep confidential employer information private.",
    "faqs": [
      {
        "q": "Should my phone be public?",
        "a": "Not necessary; use privacy settings and a suitable contact channel."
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
    "date": "December 31, 2026",
    "intro": "For each, include a README, setup instructions, screenshots and known limitations.",
    "section1Title": "Practical guidance",
    "section1Content": "Choose two projects that demonstrate different relevant abilities.",
    "section2Title": "Portfolio walkthrough",
    "section2Content": "Choose two projects with a README, setup steps, screenshots and known limitations. Test each link in a private browser window.",
    "section3Title": "Before you apply",
    "section3Content": "Remove credentials and private client code before publishing. Include a small reproducible example and explain known limitations. Avoid exposing credentials or private datasets.",
    "faqs": [
      {
        "q": "Can I include tutorial projects?",
        "a": "Yes, credit the tutorial and explain your own modifications."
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
    "date": "December 31, 2026",
    "intro": "Replace unsupported claims with concrete responsibilities and truthful outcomes.",
    "section1Title": "Practical guidance",
    "section1Content": "Check contact details, inconsistent dates, spelling and broken links.",
    "section2Title": "Proofread in passes",
    "section2Content": "Check dates first, then spelling, then links and file name. Compare each claim against your records and read the exported PDF.",
    "section3Title": "Before you apply",
    "section3Content": "Export the final file and verify its reading order and the employer's requested format. Check that the final PDF contains the intended version, not an older draft with outdated contact details.",
    "faqs": [
      {
        "q": "Should I include references?",
        "a": "Only if requested; protect other people's contact details."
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
    "date": "December 31, 2026",
    "intro": "For a search problem, compare a linear scan with a sorted-data approach and discuss complexity.",
    "section1Title": "Practical guidance",
    "section1Content": "Practice explaining a solution before writing code and state assumptions.",
    "section2Title": "Practice technical reasoning",
    "section2Content": "Solve a small task aloud, state assumptions, test an edge case and explain complexity where relevant. Review mistakes rather than memorizing solutions.",
    "section3Title": "Before you apply",
    "section3Content": "Test empty input, duplicates and boundary cases; explain tradeoffs rather than memorizing answers. For debugging practice, reproduce a failure, isolate its cause and describe how a regression test would catch it.",
    "faqs": [
      {
        "q": "What if I do not know an answer?",
        "a": "Explain what you know and how you would investigate."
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
    "date": "December 31, 2026",
    "intro": "Example: Organized a college event registration spreadsheet and checked duplicate entries.",
    "section1Title": "Practical guidance",
    "section1Content": "Use education, coursework, volunteering and personal projects as evidence.",
    "section2Title": "Use non-employment evidence",
    "section2Content": "List coursework, volunteering or a personal project under its accurate heading. Example: organized a college event registration spreadsheet.",
    "section3Title": "Before you apply",
    "section3Content": "Label unpaid or academic activities accurately instead of inventing employment. Use an education or projects heading rather than inventing an employer. Explain your contribution to group work.",
    "faqs": [
      {
        "q": "Can I call a project work experience?",
        "a": "Use a project heading unless it was genuine employment."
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
    "date": "December 31, 2026",
    "intro": "Convert to percentages only using an official institution rule when required.",
    "section1Title": "Practical guidance",
    "section1Content": "Use the scale shown on your transcript, such as 8.1/10.",
    "section2Title": "Report grades accurately",
    "section2Content": "Write 8.2/10 CGPA if that is the transcript value. Convert only using your institution's documented formula when requested.",
    "section3Title": "Before you apply",
    "section3Content": "Include school marks only when relevant or requested; do not round to meet eligibility. Keep the original grading scale alongside any officially requested conversion. Do not round to meet eligibility.",
    "faqs": [
      {
        "q": "Should I round grades?",
        "a": "Follow the employer's instructions and avoid overstating them."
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
    "date": "December 31, 2026",
    "intro": "Translate project planning, documentation and stakeholder communication into relevant evidence.",
    "section1Title": "Practical guidance",
    "section1Content": "Explore operations, procurement, sales support and business analysis based on your interests.",
    "section2Title": "Transferable engineering skills",
    "section2Content": "For operations roles, show scheduling, documentation or quality checks from genuine projects. For sales, show communication and customer-facing evidence.",
    "section3Title": "Before you apply",
    "section3Content": "Compare actual job descriptions and training requirements rather than assuming salary levels. Compare mandatory qualifications before changing your target role; transferable skills do not replace required licenses.",
    "faqs": [
      {
        "q": "Must I remove engineering education?",
        "a": "No, retain relevant qualifications and tailor the evidence."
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
    "date": "December 31, 2026",
    "intro": "Add a verification link only when public and appropriate.",
    "section1Title": "Practical guidance",
    "section1Content": "List credential title, issuer and completion date; include expiry where relevant.",
    "section2Title": "Verify credentials",
    "section2Content": "List certificate title, issuer, completion date and verification link if available. Separate completed certificates from ongoing study.",
    "section3Title": "Before you apply",
    "section3Content": "Distinguish completed credentials from courses in progress and avoid claiming certification from attendance alone. Do not call a course attendance certificate a professional license. Check expiration dates where applicable.",
    "faqs": [
      {
        "q": "Does a course certificate equal a license?",
        "a": "No, distinguish training from regulated professional credentials."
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
    "date": "December 31, 2026",
    "intro": "Describe examples of handling ambiguity, delivering work or learning a tool independently.",
    "section1Title": "Practical guidance",
    "section1Content": "Read the vacancy to identify the team's immediate needs.",
    "section2Title": "Startup role evidence",
    "section2Content": "Show a problem you owned, what you delivered and how you checked the result. Keep the layout readable even for creative roles.",
    "section3Title": "Before you apply",
    "section3Content": "Use a readable layout and avoid claiming ownership of team results you did not lead. Ask what the vacancy expects in the first months and select evidence of similar responsibilities.",
    "faqs": [
      {
        "q": "Should I claim founder experience?",
        "a": "Only if it accurately describes your role."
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
    "date": "December 31, 2026",
    "intro": "Example: Hello, I am applying for the junior analyst opening. My coursework includes SQL and spreadsheet analysis. May I share my resume?",
    "section1Title": "Practical guidance",
    "section1Content": "Use a public professional contact channel and a specific vacancy reference.",
    "section2Title": "Recruiter email example",
    "section2Content": "Subject: Application for accounts assistant — [name]. Mention the vacancy, one relevant skill example and attach the requested file. Follow up once politely.",
    "section3Title": "Before you apply",
    "section3Content": "Send one polite follow-up and respect opt-outs; avoid bulk unsolicited messages. Do not send bulk unsolicited messages. Use the advertised application channel where one exists.",
    "faqs": [
      {
        "q": "Should I send bulk emails?",
        "a": "Prefer relevant, individual messages and respect opt-outs."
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
    "date": "December 31, 2026",
    "intro": "Describe your contributions, tests and known limitations in the README.",
    "section1Title": "Practical guidance",
    "section1Content": "Pin relevant repositories and provide clear setup instructions.",
    "section2Title": "GitHub repository check",
    "section2Content": "Pin a relevant repository with setup instructions, a license where appropriate and no secrets. Test the public link before applying.",
    "section3Title": "Before you apply",
    "section3Content": "Check that links work and remove secrets, personal data and proprietary code. Check repository history for accidentally committed secrets; removing a file alone does not revoke a credential.",
    "faqs": [
      {
        "q": "Are contribution counts proof of skill?",
        "a": "No, explain the quality and relevance of your work."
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
    "date": "December 31, 2026",
    "intro": "Ask a partner to assess clarity, evidence and whether you answered the question.",
    "section1Title": "Practical guidance",
    "section1Content": "Choose questions from the target job description and record a practice answer.",
    "section2Title": "Mock interview review",
    "section2Content": "Record a practice answer with permission, then score clarity, evidence and relevance. Repeat the weakest answer with a concrete example.",
    "section3Title": "Before you apply",
    "section3Content": "Repeat weak answers using a specific situation, action and outcome without memorizing a script. Ask a partner to challenge vague claims with follow-up questions about your own actions.",
    "faqs": [
      {
        "q": "Should I memorize scripts?",
        "a": "Practice structure rather than memorizing exact wording."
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
    "date": "December 31, 2026",
    "intro": "Map coursework and internships to actual role requirements; build a relevant case study.",
    "section1Title": "Practical guidance",
    "section1Content": "Compare finance, marketing, operations and HR roles using current vacancies.",
    "section2Title": "MBA role selection",
    "section2Content": "Compare finance, operations and marketing vacancies using actual responsibilities. Map coursework and internships to two target roles before tailoring resumes.",
    "section3Title": "Before you apply",
    "section3Content": "Research compensation by location, experience and employer rather than relying on universal salary claims. Compare actual job descriptions and required qualifications rather than relying on specialization names.",
    "faqs": [
      {
        "q": "Does specialization guarantee a role?",
        "a": "No, employers assess requirements and evidence."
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
    "metaDesc": "Civil service examinations and corporate recruitment have different selection processes, duties and preparation costs.",
    "description": "Civil service examinations and corporate recruitment have different selection processes, duties and preparation costs.",
    "category": "Career Guidance",
    "readTime": "2 min read",
    "date": "December 31, 2026",
    "intro": "Civil service examinations and corporate recruitment have different selection processes, duties and preparation costs.",
    "section1Title": "Practical guidance",
    "section1Content": "Review the current official examination notification for eligibility, syllabus and dates. Compare these with actual private-sector vacancies.",
    "section2Title": "Compare public service and private employment",
    "section2Content": "Compare preparation time, examination eligibility, financial runway and the duties of public service versus private employment. Verify current exam notices through UPSC or the relevant state commission.",
    "section3Title": "Before you apply",
    "section3Content": "Make a realistic preparation budget and compare alternative employment options. Do not assume an examination attempt guarantees appointment.",
    "faqs": [
      {
        "q": "Can I apply for corporate roles while preparing for civil services?",
        "a": "Yes, subject to your availability and the requirements of each application. Plan study time around realistic work commitments."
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
    "date": "December 31, 2026",
    "intro": "Example: Used an AI assistant to draft test cases, then manually verified expected behavior.",
    "section1Title": "Practical guidance",
    "section1Content": "Explain the task, tool and how you checked its output.",
    "section2Title": "Demonstrate AI literacy",
    "section2Content": "Example: used an AI assistant to draft test cases, then independently checked outputs and corrected errors. Do not upload confidential data without permission.",
    "section3Title": "Before you apply",
    "section3Content": "Do not upload confidential information or claim AI-generated work as independently verified expertise. Describe how you verified AI output and what you changed. Do not present generated work as independently tested if it was not.",
    "faqs": [
      {
        "q": "Should I list every AI tool?",
        "a": "Only tools relevant to the vacancy that you can use responsibly."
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
    "date": "December 31, 2026",
    "intro": "Use consistent date formats and describe achievements under the correct role.",
    "section1Title": "Practical guidance",
    "section1Content": "List your latest relevant role first with employer, title and dates.",
    "section2Title": "Order experience clearly",
    "section2Content": "List most recent employment first with month and year, employer, role and evidence. Use a separate project section for unrelated work.",
    "section3Title": "Before you apply",
    "section3Content": "For career changes, add a concise relevant skills summary without hiding employment dates. For overlapping jobs, retain accurate dates and label part-time or contract work. Do not conceal gaps by altering dates.",
    "faqs": [
      {
        "q": "How do I handle a gap?",
        "a": "Keep dates accurate; explain relevant activities if useful."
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
    "date": "December 31, 2026",
    "intro": "Create separate resumes highlighting the genuine skills each vacancy requests.",
    "section1Title": "Practical guidance",
    "section1Content": "Compare current official job notices rather than assuming identical screening rules.",
    "section2Title": "Compare current employer offers",
    "section2Content": "Compare Wipro and Cognizant roles using official vacancies or written offers: duties, location, training, compensation and conditions. Avoid relying on old salary tables.",
    "section3Title": "Before you apply",
    "section3Content": "Check assessment instructions and eligibility directly with each employer. Check whether an offer is conditional and compare fixed pay, variable pay, location and joining requirements.",
    "faqs": [
      {
        "q": "Which employer is better?",
        "a": "It depends on the specific offer and your priorities."
      }
    ],
    "keyKeywords": [
      "Prepare for Wipro and Cognizant applications"
    ]
  }
};
