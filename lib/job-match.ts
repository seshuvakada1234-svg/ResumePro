export function matchJobDescription(resume:string, description:string) {
 const stop = new Set('and the for with you your our are will have from that this role job work years experience required preferred skills must should ability team candidate candidates responsibilities qualifications'.split(' '));
 const tokens=(s:string)=>s.toLowerCase().match(/[\p{L}\p{N}]+(?:[+#]+)?/gu)||[];
 const terms=[...new Set(tokens(description).filter(t=>(t.length>=2||t==='c'||t==='r')&&!stop.has(t)))].slice(0,60);
 const phrases=['project management','financial reporting','data analysis','customer service','machine learning','quality control','patient care','lesson planning','software development','inventory management','communication skills','risk management','unit testing','supply chain','business analysis'];
 const jd=' '+tokens(description).join(' ')+' ';
 const rt=' '+tokens(resume).join(' ')+' ';
 for(const phrase of phrases) if(jd.includes(' '+phrase+' ')) terms.push(phrase);
 const present=new Set(tokens(resume));
 for(const phrase of phrases) if(rt.includes(' '+phrase+' ')) present.add(phrase);
 const matched=terms.filter(t=>present.has(t)), missing=terms.filter(t=>!present.has(t));
 return {matched,missing,score:terms.length?Math.round(100*matched.length/terms.length):null};
}