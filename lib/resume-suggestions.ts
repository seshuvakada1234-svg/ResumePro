export function summaryExample(role: string, skills: string[]): string {
 return 'Seeking a role as ' + (role.trim() || '[target role]') + '. Relevant skills: ' + (skills.filter(s=>s.trim()).join(', ') || '[your skills]') + '. [Add a truthful example of your experience, education or project.]';
}
export function suggestSkills(role: string): string[] {
 const groups: [RegExp,string[]][] = [
 [/software|developer|programmer|data/i,['Git','SQL','Testing','Debugging']],
 [/account|finance|audit/i,['Excel','Reconciliation','Financial reporting']],
 [/nurs|health|clinical/i,['Patient communication','Clinical documentation','Infection prevention']],
 [/teach|educat|tutor/i,['Lesson planning','Assessment','Classroom management']],
 [/market|sales/i,['Market research','Campaign planning','Customer communication']],
 [/manufactur|production|quality|mechanic/i,['Quality checks','Process documentation','Safety procedures']],
 [/logistics|warehouse|inventory/i,['Inventory records','Dispatch coordination','Stock reconciliation']],
 [/manager|operations|admin/i,['Planning','Process improvement','Reporting']]
 ];
 return [...new Set([...groups.filter(([p])=>p.test(role)).reduce<string[]>((a,[,v])=>a.concat(v),[]),'Communication','Problem solving','Time management'])];
}
export function writingPrompt(section: string): string {
 const prompts: Record<string,string> = {
 experience:'[Action verb] [actual task] using [method]. [Verified outcome, if available.]',
 projects:'[Objective]. [Your contribution and tools]. [Actual result or learning.]',
 internships:'[Responsibility]. [Skill practiced]. [Actual contribution.]',
 volunteerExperience:'[Activity]. [Your contribution]. [Observed impact, if known.]',
 achievements:'[Actual achievement]. [Issuer and date]. [Relevant context.]'
 };
 return prompts[section] || '[Describe your actual contribution.]';
}
