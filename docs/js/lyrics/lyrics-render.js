'use strict';
// Applied to the final Theater frame, including PNG/GIF export. No external images or audio.
function renderLyricFrame(source,s){
 const l=s.lyricVisual;if(!l||!TheaterLyrics.modeIds.includes(l.mode))return source;
 const out=document.createElement('canvas');out.width=source.width;out.height=source.height;
 const c=out.getContext('2d'),W=out.width,H=out.height,u=Math.min(W,H),ink=/^#[\da-f]{6}$/i.test(s.ink)?s.ink:'#eee',bg=/^#[\da-f]{6}$/i.test(s.bg)?s.bg:'#222';
 c.drawImage(source,0,0);c.textBaseline='middle';c.textAlign='center';
 const family=localFontName(s.font)||(/^[\w ,"'\-]+$/.test(s.font||'')?s.font:'sans-serif'),phase=Number(s.time)||0;
 const txt=(str,x,y,size,alpha=1,align='center',max=W*.82,weight=500)=>{if(!str)return;c.save();c.globalAlpha=alpha;c.textAlign=align;c.font=weight+' '+Math.max(6,size)+'px '+family+', sans-serif';c.fillStyle=ink;c.fillText(String(str),x,y,max);c.restore()};
 const veil=(a)=>{c.save();c.globalAlpha=a;c.fillStyle=bg;c.fillRect(W*.04,H*.04,W*.92,H*.92);c.restore()};
 const line=(x,y,X,Y,alpha=.25)=>{c.save();c.globalAlpha=alpha;c.strokeStyle=ink;c.lineWidth=Math.max(1,u*.001);c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.restore()};
 const previous=Array.isArray(l.previous)?l.previous.slice(-5):[],last=previous.at(-1)||'',phrase=l.line||'',words=TheaterLyrics.words(phrase);
 if(l.empty&&l.subject!=='track'){veil(1);return out}
 switch(l.mode){
 case 'focus':if(Array.from(s.text||'').length>32){veil(.88);txt(s.text,W*.5,H*.5,u*.095,1,'center',W*.83,700)}break;
 case 'timeline':txt(last,W*.5,H*.16,u*.032,.52);txt(l.next,W*.5,H*.84,u*.032,.52);line(W*.18,H*.23,W*.82,H*.23,.16);line(W*.18,H*.77,W*.82,H*.77,.16);break;
 case 'composition':veil(.83);(words.length?words:[phrase]).slice(0,9).forEach((w,i,a)=>{const cols=Math.min(3,a.length),row=Math.floor(i/cols),rows=Math.ceil(a.length/cols);txt(w,W*(.15+(i%cols+.5)*.7/cols),H*(.23+(row+.5)*.54/rows),u*(i%3===0?.105:.067),1,'center',W*.65/cols,700)});break;
 case 'echo':previous.forEach((w,i)=>{const y=H*(.12+i*.071);line(W*.12,y+u*.035,W*.88,y+u*.035,.22);txt(w,W*(.48+i*.012),y,u*.052,.32+i*.07)});break;
 case 'keyword':txt(phrase,W*.5,H*.84,u*.035,.84);break;
 case 'texture':for(let i=0;i<9;i++)txt(phrase,W*.5,H*(.075+i*.106),u*.027,.16);break;
 case 'fragment':veil(.48);(words.length?words:Array.from(phrase)).slice(0,10).forEach((w,i)=>{if((i+Math.floor(phase*3))%3!==0)txt(w,W*(.14+((i*37)%71)/100),H*(.14+((i*23)%69)/100),u*.04,.52,'left',W*.27)});break;
 case 'accumulation':previous.forEach((w,i)=>txt(w,W*.09,H*(.10+i*.055),u*.029,.28+i*.08,'left',W*.8));break;
 case 'dissolve':{const chars=Array.from(last||phrase).slice(0,60);chars.forEach((ch,i)=>{const q=(i*37%101)/101,dx=Math.sin(i*11)*(.08+.04*Math.sin(phase));txt(ch,W*(.19+q*.62+dx),H*(.12+(i*19%21)/100),u*(.014+q*.02),.18+.18*(1-q))});break}
 case 'contrast':veil(.76);txt(l.word,W*.5,H*.41,u*.27,.92,'center',W*.85,900);line(W*.12,H*.65,W*.88,H*.65,.35);txt(phrase,W*.5,H*.72,u*.045,.88);break;
 case 'typography':line(W*.13,H*.16,W*.13,H*.84,.2);break;
 case 'resonance':{const f=typeof musicSignalDecode==='function'?musicSignalDecode(s.bgSignal):null,e=f?.energy??.2;c.save();c.strokeStyle=ink;c.globalAlpha=.14+e*.1;c.lineWidth=Math.max(1,u*.0015);for(let i=0;i<6;i++){c.beginPath();c.ellipse(W*.5,H*.5,u*(.10+i*.07+e*.04),u*(.075+i*.066+e*.03),0,0,Math.PI*2);c.stroke()}c.restore();break}
 case 'silence':veil(.62);txt(phrase,W*.23,H*.73,u*.043,.86,'left',W*.68);break;
 case 'memory':previous.forEach((w,i)=>{const x=W*(i%2?.77:.23),y=H*(.13+i*.16);line(x-W*.16,y+u*.023,x+W*.16,y+u*.023,.45);txt(w,x,y,u*.04,.4+i*.066,'center',W*.39)});break;
 }
 return out;
}
