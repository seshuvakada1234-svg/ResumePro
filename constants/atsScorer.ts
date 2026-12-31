export interface ScoringResult {
 score: number;
 breakdown: { keywords: number; experience: number; formatting: number; completeness: number; readability: number };
 improvements: string[];
}
export function calculateATSScore(text: string): ScoringResult {
 const t = text.trim();
 const words = t.match(/[\p{L}\p{N}]+/gu) || [];
 const skills = /\b(skills|competencies|qualifications|expertise)\b/i.test(t);
 const work = /\b(experience|employment|internships?|projects?|volunteering|clinical placements?)\b/i.test(t);
 const education = /\b(education|degree|diploma|university|college|certifications?|training)\b/i.test(t);
 const contact = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(t) || /\+?\d[\d ()-]{8,}\d/.test(t);
 const verbs = new Set((t.toLowerCase().match(/\b(managed|supported|created|developed|prepared|reviewed|assisted|taught|treated|coordinated|maintained|analyzed|delivered|implemented|organized|reconciled|designed|built|led|improved)\b/gi)||[])).size;
 const breakdown = {keywords: skills ? 100 : 0, experience: work ? Math.min(100, 40 + verbs*15) : 0, formatting: words.length >= 100 ? 100 : Math.min(100,words.length), completeness: [skills,work,education,contact].filter(Boolean).length*25, readability: words.length ? Math.round(100*words.filter(w=>w.length<=25).length/words.length) : 0};
 const score = words.length ? Math.round(breakdown.keywords*.30+breakdown.experience*.25+breakdown.formatting*.15+breakdown.completeness*.15+breakdown.readability*.15) : 0;
 const improvements: string[] = [];
 if(!skills) improvements.push('Describe relevant skills and qualifications you actually possess.');
 if(!work) improvements.push('Describe relevant work, projects, placements or volunteering.');
 if(!education) improvements.push('Include relevant education or training.');
 if(!contact) improvements.push('Check that contact details are present.');
 if(words.length<100) improvements.push('Review whether the extracted text contains all relevant sections; short resumes are not automatically unsuitable.');
 if(verbs<3) improvements.push('Explain your own actions and outcomes using specific examples.');
 return {score,breakdown,improvements};
}