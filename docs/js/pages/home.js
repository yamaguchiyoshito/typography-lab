// Homepage artwork is embedded at build time, not regenerated in the browser.
validateRegistry();
document.getElementById('techCount').textContent=(modes.length-retiredTechniques.size).toLocaleString('ja-JP');
document.getElementById('categoryCount').textContent=new Set(modes.map(m=>m[1])).size;
