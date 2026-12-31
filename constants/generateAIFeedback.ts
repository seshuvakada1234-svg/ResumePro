import { calculateATSScore } from './atsScorer';
export interface AIFeedback {
 summary: string; summaryTone: 'strong' | 'moderate' | 'weak';
 strengths: string[]; weaknesses: string[]; improvements: string[];
 missingKeywords: string[]; rewrittenPoints: {original:string; rewritten:string}[];
}
export function generateAIFeedback(text:string): AIFeedback {
 const result=calculateATSScore(text);
 const strengths:string[]=[];
 if(result.breakdown.keywords) strengths.push('Skills or qualifications heading detected.');
 if(result.breakdown.completeness===100) strengths.push('Contact, education, experience and skills indicators detected. Verify the actual extracted text.');
 if(result.breakdown.experience>=55) strengths.push('Experience and action language detected.');
 return {summary:'Rule-based resume text review. This is not an employer ATS score or a hiring prediction.',summaryTone:result.score>=75?'strong':result.score>=50?'moderate':'weak',strengths,weaknesses:result.improvements,improvements:[...result.improvements,'Tailor your resume to the job description using only truthful qualifications.','Copy text from the exported PDF and check reading order, dates and contact details.'],missingKeywords:[],rewrittenPoints:[]};
}