import meta from './subjectsMeta.js';
import sc0 from './chunks/subjects0.json';
import sc1 from './chunks/subjects1.json';
import sc2 from './chunks/subjects2.json';
import sc3 from './chunks/subjects3.json';
import sc4 from './chunks/subjects4.json';
import sc5 from './chunks/subjects5.json';
import sc6 from './chunks/subjects6.json';
import sc7 from './chunks/subjects7.json';
import sc8 from './chunks/subjects8.json';
import sc9 from './chunks/subjects9.json';
import sc10 from './chunks/subjects10.json';
import sc11 from './chunks/subjects11.json';
import sc12 from './chunks/subjects12.json';
import sc13 from './chunks/subjects13.json';
import sc14 from './chunks/subjects14.json';
import sc15 from './chunks/subjects15.json';
import sc16 from './chunks/subjects16.json';
import sc17 from './chunks/subjects17.json';
import sc18 from './chunks/subjects18.json';
import sc19 from './chunks/subjects19.json';
import sc20 from './chunks/subjects20.json';

const cmap = {};
for (const c of [sc0, sc1, sc2, sc3, sc4, sc5, sc6, sc7, sc8, sc9, sc10, sc11, sc12, sc13, sc14, sc15, sc16, sc17, sc18, sc19, sc20]) { for (const k of Object.keys(c)) { cmap[k] = (cmap[k] || []).concat(c[k]); } }
export default meta.map(m => ({...m, chapters: cmap[m.id] || []}));
