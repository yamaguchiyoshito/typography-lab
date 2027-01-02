// What each page loads, in order. Only here: `npm run sync` writes the tags.
// Classic scripts share one global scope, so a file comes after those it uses
// while it loads. Names are enough: the folder is looked up, and the files of
// techniques/ are all picked up by themselves.
import {readdirSync} from 'node:fs';
const folders=new Map();
for(const d of readdirSync(new URL('../docs/js/',import.meta.url),{withFileTypes:true}))for(const f of d.isDirectory()?readdirSync(new URL('../docs/js/'+d.name+'/',import.meta.url)):[]){
 if(folders.has(f))throw Error('Two scripts are named '+f);folders.set(f,'js/'+d.name+'/'+f);
}
export const scripts=[...folders.values()].sort();
const js=names=>names.trim().split(/\s+/).map(n=>folders.get(n+'.js')??(()=>{throw Error('No script is named '+n)})());
export const techniques=scripts.filter(f=>f.startsWith('js/techniques/'));
// The parts of Art Direction: what there is to choose from, and the choice.
export const artDirection=js('art-looks art-compositions art-directions art-select art-direction');
// How they are drawn. The painter comes last, for it calls all the others.
const artDrawing=js(`art-construct art-optical art-glitch art-print-nature art-letterforms art-poster art-poetry
 art-manuscripts art-sleeves art-atlas art-readings art-impressions art-series art-signals
 art-field-time art-field-material art-field-print art-conditions-glyphs art-conditions-paper art-conditions-reading art-figures art-covers art-covers-words art-covers-type art-painter`);
const presets=js('format-presets layout-presets background-expansion music-backgrounds background-presets silhouette-assets silhouette-presets');
const composition=[...artDirection,...artDrawing,...js('renderer composition-engine composition-recipes composition-source')];
const base=[...js('registry'),...techniques];
export const pages={
 'index.html':[...base,...js('home')],
 'lab.html':[...base,...js('palettes gif windows-fonts local-font-family'),...artDrawing,
  ...js(`renderer format-presets layout-presets editorial-layouts editorial-typography advanced-typography layout-engine fullscreen-shuffle
   background-expansion music-backgrounds background-presets background-engine format-engine lyrics-core lyrics-render
   jacket-layouts jacket-grounds jacket-veils jacket-drops jacket-windows jacket-retouch jacket-ornaments jacket-render type-regions theater-render-bridge
   silhouette-assets silhouette-presets silhouette-composition silhouette-engine`),
  ...artDirection,...js('lab-art-direction lab-ui app')],
 'theater.html':[...js('share-code canvas-blur gif windows-fonts local-font-family music-backgrounds lyrics-core lyrics-find'),...artDirection,
  ...js('jacket-layouts theater theater-fonts theater-music-visuals theater-youtube theater-shelf theater-music-shares theater-music-works theater-music theater-audio-background theater-lyrics')],
 'catalog.html':[...base,...js('palettes'),...presets,...js('windows-fonts local-font-family'),...artDirection,...js('art-field-references art-references catalog')],
 'explore.html':[...base,...js('palettes'),...presets,...js('explore')],
 'composition.html':[...base,...js('palettes gif windows-fonts local-font-family'),...composition,...js('composition')],
 'composition-gallery.html':[...base,...js('palettes windows-fonts local-font-family'),...composition,...js('composition-gallery')],
 'formats.html':js('format-presets silhouette-assets silhouette-presets format-gallery'),
 'silhouettes.html':js('silhouette-assets silhouette-presets silhouette-gallery')
};
