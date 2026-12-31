import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PDFParse } from 'pdf-parse';
const [path,...expected]=process.argv.slice(2);
assert.ok(path && expected.length,'Usage: npm run test:pdf -- file.pdf "Expected name" "Expected skill"');
const bytes=await readFile(path);
assert.equal(bytes.subarray(0,5).toString(),'%PDF-');
const parser=new PDFParse({data:new Uint8Array(bytes)});
try {
 const result=await parser.getText();
 const text=result.text.replace(/\s+/g,' ').trim();
 assert.ok(text.length>30,'PDF lacks searchable text');
 for(const phrase of expected) assert.ok(text.includes(phrase),'Missing text: '+phrase);
 console.log('PDF searchable text verified; visual layout requires inspection.');
}finally{await parser.destroy();}
