/* Node DOM integration. Install linkedom outside the repository, then:
 * NODE_PATH=/tmp/orbit-dom/node_modules node scripts/test-consultation.cjs */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {parseHTML}=require('linkedom'),root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),code=fs.readFileSync(path.join(root,'assets/consultation.js'),'utf8');new vm.Script(code);
const {document}=parseHTML('<html><body><header><div class="head-actions"><button id="add"></button><button id="menu"></button></div></header><main><nav id="nav"></nav><div id="uxbar"></div><form id="foundation-search"><input></form><section id="view"></section></main></body></html>');
// Linkedom omits the browser's HTMLSelectElement.value setter.
const create=document.createElement.bind(document);document.createElement=function(tag){let n=create(tag);if(tag==='select')Object.defineProperty(n,'value',{configurable:true,get(){return this._value??this.querySelector('option')?.value??''},set(v){this._value=v}});return n};
const records=JSON.parse(fs.readFileSync(path.join(root,'editions/index.json'))).editions.flatMap(e=>JSON.parse(fs.readFileSync(path.join(root,'editions',e.path))).records);
const perspectives=JSON.parse(fs.readFileSync(path.join(root,'editorials/index.json'))).editions.map(e=>JSON.parse(fs.readFileSync(path.join(root,'editorials',e.path)))).sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
let c=vm.createContext({document,console,URL,Date,data:structuredClone(records),perspectiveRows:perspectives,perspectiveSelected:'',perspectiveLoading:false,perspectiveError:'',signalEditions:[],tab:'Accueil',syncing:false,syncState:{history:[]},activeWorldMap:null,query:'',dynamicsSelected:'',axes:['Organisation','Technologie','Opérations','Capital humain','RADAR réglementaire'],navigator:{clipboard:{writeText:async()=>{}}},loadPerspective(){},synchronize(){},enginePrompt(){return 'Veille ORBIT'},show(v,rows){v.append(document.createTextNode('Fiche complète '+rows.map(x=>x.id).join(',')))},sourceLink(){return null},uxOpen(){},modelWatchView(v){v.replaceChildren(document.createTextNode('Modèles IA préservés'))},signalView(v){v.replaceChildren(document.createTextNode('Signal préservé'))},foundationIntelligence(v){v.replaceChildren(document.createTextNode('Analyses préservées'))},foundationLegacy(){document.getElementById('view').replaceChildren(document.createTextNode('Outil historique'))}});
function fn(prefix){let i=html.indexOf(prefix);assert(i>=0,prefix);let j=html.indexOf('\n',i);return html.slice(i,j)}
vm.runInContext(`const $=id=>document.getElementById(id);const el=(tag,text,cls)=>{let n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};function button(text,fn,cls){let b=el('button',text,cls);b.onclick=fn;return b}function panel(title,text){let p=el('div',undefined,'panel');p.append(el('h3',title),el('p',text,'muted'));return p}function foundationIcon(){return el('svg')}function foundationButton(label,fn,ico,cls){let b=button('',fn,cls);b.append(foundationIcon(ico),el('span',label));return b}function go(t){tab=t;query='';render()}
${fn('function norm(s)')}
${fn('function pubDate(')}
${fn('function fmt(')}
${fn('function sorted(')}
${fn('function foundationMatch(')}
${fn('const dynamicsHorizons=')}
${fn('function dynamicsMatches(')}
${fn('function dynamicsRows(')}
${fn('function dynamicsCards(')}
${fn('function dynamicsOpen(')}
${fn('function dynamicsRecent(')}
${fn('function dynamicsRank(')}
${fn('function dynamicsFeed(')}
${fn('function perspectiveRefs(')}
`,c);
vm.runInContext(code,c);
const $=id=>document.getElementById(id),run=s=>vm.runInContext(s,c),labels=id=>[...$(id).children].map(x=>x.textContent);
assert.deepEqual(labels('nav'),['L’essentiel','Horizons','Signal','Modèles IA','Bibliothèque']);assert.deepEqual(labels('uxbar'),labels('nav'));
const bilan=document.querySelector('.reading-editorial');assert.equal(bilan.tagName,'ARTICLE');assert.equal(bilan.firstElementChild.textContent,'Le bilan');assert(bilan.textContent.includes(perspectives[0].sections[0].text));if(perspectives[0].hrQuestions){assert.equal(document.querySelectorAll('.reading-hr-question').length,perspectives[0].hrQuestions.length);assert($('view').textContent.includes(perspectives[0].hrQuestions[0].why));}
assert($('view').textContent.includes('Questions pour les RH'));assert($('view').textContent.includes(perspectives[0].title));assert.equal($('reading-tools').hidden,true);
for(let route of ['Accueil','Perspective','Horizons','Models','Signal','Horizon','Attention','Intelligence','Studio ORBIT','Sauvegardes','Registre','Éditions','Synchronisation','RADAR','Échéances RADAR','Tendances','Carte mondiale','Prospective','Comparateur','Radar prospectif','Implications pour un régulateur','Matrice stratégique pour un régulateur']){run(`go(${JSON.stringify(route)})`);assert.equal($('nav').children.length,5,route);assert.equal($('uxbar').children.length,5,route);assert($('view').textContent.length>0,route)}
run("go('Horizons')");assert.equal(document.querySelectorAll('.dyn-card').length,8);assert(run("dynamicsHorizons.some(h=>h[0]==='quebec')"));
assert.equal(run("dynamicsHorizons[0][0]"),'regulateurs');assert.equal(run("dynamicsHorizons.some(h=>h[0]==='travailleur')"),false);const union=records.filter(r=>String(r.objects||'').split('|').some(t=>['travail augmenté','travailleur augmenté'].includes(t)));assert.equal(run("dynamicsRows().filter(x=>dynamicsMatches(x,dynamicsHorizons.find(h=>h[0]==='travail'))).length"),union.length);run("dynamicsOpen('travailleur')");assert($('view').textContent.includes('Travail & compétences'));
run("dynamicsOpen('quebec')");assert($('view').textContent.includes('Québec'));run("go('Horizon')");assert.equal(document.querySelectorAll('.reading-result').length,records.length);
assert.equal(run("financialRows(data,'assurances').length"),2);assert.equal(run("financialRows(data,'courtage hypothécaire').length"),1);assert.equal(run("financialRows(data,'marchés financiers').length"),3);assert(run("financialRows(data,'assurances').some(r=>r.id==='ORBIT-20261209-04')"));assert.equal(run("financialTags({id:'unknown',contexts:'services financiers'}).length"),0);run("dynamicsOpen('regulateurs')");assert($('view').textContent.includes('Régulateurs financiers'));assert.equal(document.querySelectorAll('select[aria-label=\"Domaine financier\"]').length,1);

const before=JSON.stringify(c.data);assert(run("readingLibraryRows(data,'','','','radar').every(x=>x.axis===axes[4]||x.reg&&x.reg!=='Sans objet')"));assert.equal(run("readingLibraryRows(data,'nom-inexistant-test','','','').length"),0);
run("readingLibraryScope='radar';go('Horizon')");assert.equal(document.querySelector('.reading-context').hidden,false);assert($('view').textContent.includes('Consulter les échéances'));
$('reading-tools-button').onclick();assert.equal($('reading-tools').hidden,false);assert($('reading-tools').textContent.includes('Sauvegardes et import'));assert.equal($('reading-tools-button').getAttribute('aria-expanded'),'true');
run("go('Accueil')");const archiveTitle=perspectives.at(-1).title;run(`perspectiveSelected=${JSON.stringify(perspectives.at(-1).id)};go('Accueil')`);assert($('view').textContent.includes(archiveTitle));
run("go('Studio ORBIT')");assert($('view').textContent.includes('Préparer un éditorial Perspective'));assert($('view').textContent.includes('Registre documentaire'));assert.equal(JSON.stringify(c.data),before);
console.log(JSON.stringify({ok:true,mainDestinations:5,horizons:8,historicalRoutes:22,recordsPreserved:records.length,editorialArchives:true,radarSelection:true,secondaryTools:true,domRendering:true}));
