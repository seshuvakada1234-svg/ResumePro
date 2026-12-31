'use client';
import { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { toast } from 'sonner';

interface PDFDownloadButtonProps {
 className?: string;
 size?: 'sm' | 'md' | 'lg';
}

export default function PDFDownloadButton({className,size='lg'}: PDFDownloadButtonProps = {}) {
 const [loading,setLoading] = useState(false);
 const busy = useRef(false);
 const printResume = async () => {
  if (busy.current) return;
  const source = document.getElementById('resume-preview');
  if (!source) { toast.error('Resume preview not found.'); return; }
  busy.current = true;
  setLoading(true);
  const target = source.cloneNode(true) as HTMLElement;
  target.id = 'resume-print-root';
  target.removeAttribute('aria-hidden');
  target.removeAttribute('style');
  document.body.appendChild(target);
  document.body.classList.add('resume-printing');
  let fallback: ReturnType<typeof setTimeout> | undefined;
  let cleaned = false;
  const cleanup = () => {
   if (cleaned) return;
   cleaned = true;
   if (fallback) clearTimeout(fallback);
   target.remove();
   document.body.classList.remove('resume-printing');
   window.removeEventListener('afterprint', cleanup);
   busy.current = false;
   setLoading(false);
  };
  try {
   await Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,3000))]);
   await Promise.race([Promise.all(Array.from(target.querySelectorAll('img')).map(img=>img.decode().catch(()=>undefined))),new Promise(resolve=>setTimeout(resolve,3000))]);
   window.addEventListener('afterprint',cleanup,{once:true});
   toast.info('Choose Save as PDF in the print dialog.');
   fallback = setTimeout(cleanup, 300000);
   window.print();
  } catch {
   cleanup();
   toast.error('Could not open print dialog.');
  }
 };
 return <button type="button" onClick={printResume} disabled={loading} className={className || ('inline-flex items-center justify-center gap-2 rounded-xl font-bold text-white bg-gradient-to-r from-[#5B4DFF] to-[#A855F7] disabled:opacity-50 '+(size==='sm'?'px-4 py-2.5 text-xs':'px-8 py-4 text-base'))} aria-label="Save resume as PDF using print dialog"><Download size={16}/>{loading?'Preparing…':'Save as PDF'}</button>;
}
