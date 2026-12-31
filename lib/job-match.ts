export function matchJobDescription(resume:string, description:string) {
 const stop = new Set('and the for with you your our are will have from that this role job work years experience required preferred skills must should ability team candidate candidates responsibilities qualifications'.split(' '));
 const tokens=(s:string)=>s.toLowerCase().match(/[\p{L}\p{N}]+(?:[+#]+)?/gu)||[];
 const terms=[...new Set(tokens(description).filter(t=>(t.length>=2||t==='c'||t==='r')&&!stop.has(t)))].slice(0,60);
 const present=new Set(tokens(resume));
 const matched=terms.filter(t=>present.has(t)), missing=terms.filter(t=>!present.has(t));
 return {matched,missing,score:terms.length?Math.round(100*matched.length/terms.length):null};
}