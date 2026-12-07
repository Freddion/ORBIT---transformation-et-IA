/* Exercise the unchanged Foundation functions against the real JSON files.
 * Run: node scripts/test-public-content-sync.cjs
 * Network and DOM rendering are outside this integration test.
 */
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'), html=fs.readFileSync(path.join(root,'index.html'),'utf8');
function between(a,b){const i=html.indexOf(a);assert(i>=0,a);const j=html.indexOf(b,i+a.length);assert(j>i,b);return html.slice(i,j)}
function line(a){return html.split('\n').find(l=>l.startsWith(a))}
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];new vm.Script(script); // syntax check all application JS
const catalogue=JSON.parse(fs.readFileSync(path.join(root,'editions/index.json'),'utf8'));
const expectedRecords=catalogue.editions.reduce((n,e)=>n+JSON.parse(fs.readFileSync(path.join(root,'editions',e.path),'utf8')).records.length,0);
const expectedEditions=catalogue.editions.length;
const perspectiveCatalogue=JSON.parse(fs.readFileSync(path.join(root,'editorials/index.json'),'utf8'));
const expectedPerspectives=perspectiveCatalogue.editions.length;
const latestPerspective=perspectiveCatalogue.editions.slice().sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id))[0];
const expectedLatest=JSON.parse(fs.readFileSync(path.join(root,'editorials',latestPerspective.path),'utf8'));
const base='https://freddion.github.io/ORBIT---transformation-et-IA/';
let fail=false;
const context=vm.createContext({URL, console, assert, structuredClone, location:{href:base,protocol:'https:'},
 read:async url=>{const u=new URL(url);assert(u.href.startsWith(base));const rel=u.pathname.replace('/ORBIT---transformation-et-IA/','');const p=JSON.parse(fs.readFileSync(path.join(root,rel),'utf8'));if(fail&&rel.includes('knowledge-expansion-01-limites'))p.records[0].invalidObject={};return p;}});
vm.runInContext(`let data=[],editions=[],syncing=false,syncState={url:'',history:[]},tab='Horizon';
const axes=['Organisation','Technologie','Opérations','Capital humain','RADAR réglementaire'];
let saves=0;function save(){saves++;return true}function render(){}function logSync(message){syncState.history.unshift({message})}const fetchJSON=read;
${between('function norm(s)','function canonical(s)')}
${between('function canonical(s)',"$('file').onchange=")}
${line('const enrichKeys=')}
${line('const oldMerge=merge;')}
${line('const execFields=')}
${line('const impactFields=')}
${between('function applyExecutiveEnrichment(', 'const uxLegacyRender=render;')}
${between('async function synchronize()', 'const render14=render;')}
let perspectiveRows=[],perspectiveError='',perspectiveLoading=false;
${between('async function loadPerspective()', 'function perspectiveRefs(')}
`,context);
(async()=>{
 await vm.runInContext('synchronize()',context);
 assert.equal(vm.runInContext('data.length',context),expectedRecords);
 assert.equal(vm.runInContext('editions.length',context),expectedEditions);
 const first=vm.runInContext('JSON.stringify([data,editions])',context);
 await vm.runInContext('synchronize()',context);
 assert.equal(vm.runInContext('JSON.stringify([data,editions])',context),first);
 vm.runInContext(`data[0].title='Titre local conservé';data[0].status='Validé';data[0].executiveSummary='Analyse locale conservée';data.push({id:'LOCAL-PRIVATE-TEST',title:'Fiche locale de test',axis:'Organisation',status:'À approfondir',facts:'Conservée localement'});`,context);
 await vm.runInContext('synchronize()',context);
 assert.equal(vm.runInContext('data.length',context),expectedRecords+1);
 assert.equal(vm.runInContext('data[0].title',context),'Titre local conservé');
 assert.equal(vm.runInContext('data[0].status',context),'Validé');
 assert.equal(vm.runInContext('data[0].executiveSummary',context),'Analyse locale conservée');
 const before=vm.runInContext('JSON.stringify([data,editions])',context);fail=true;
 await vm.runInContext('synchronize()',context);fail=false;
 assert.equal(vm.runInContext('JSON.stringify([data,editions])',context),before);
 assert(vm.runInContext('syncState.history[0].message.startsWith("Échec")',context));
 await vm.runInContext('loadPerspective()',context);
 assert.equal(vm.runInContext('perspectiveError',context),'');
 assert.equal(vm.runInContext('perspectiveRows.length',context),expectedPerspectives);
 assert.equal(vm.runInContext('perspectiveRows[0].corpus.length',context),expectedLatest.corpus.length);
 assert.equal(vm.runInContext('perspectiveRows[0].id',context),expectedLatest.id);
 console.log(JSON.stringify({ok:true,runtime:'Current unchanged application functions',records:expectedRecords,editions:expectedEditions,perspectives:expectedPerspectives,idempotent:true,localEditsPreserved:true,rollbackOnInvalidPayload:true,allApplicationJavaScriptParses:true,domRenderingTested:false}));
})().catch(e=>{console.error(e);process.exitCode=1});
