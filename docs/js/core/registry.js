// IDs are stable and never reused.
const modes=[], renderers=[];
// No longer offered anywhere, still drawn for the links which carry them.
const retiredTechniques=new Set([1118,634,143,1169,632]); // redrawn as 1537, 1541, 1542, 1543, 1544
function registerTechniques(rows,draw){
 for(const [id,...details] of rows){
  if(!Number.isInteger(id)||id<0||modes[id])throw new Error('Invalid/duplicate technique ID: '+id);
  if(details.length!==6)throw new Error('Invalid technique metadata: '+id);
  modes[id]=details;renderers[id]=draw;
 }
}
function validateRegistry(){
 for(let i=0;i<modes.length;i++)if(!modes[i]||!renderers[i])throw new Error('Missing technique: '+i);
}
