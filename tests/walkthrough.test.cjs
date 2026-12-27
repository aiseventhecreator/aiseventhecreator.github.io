const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const pages=['index.html','showcase.html','lab.html','walkthrough.html'];
const links=html=>Array.from(html.matchAll(/\bhref="([^"]+)"/g),m=>m[1]);
const ids=html=>Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
const walk=read('walkthrough.html');
const repos=['aiseventhecreator.github.io','concierge-one-demo','ex1-revenue-intelligence-lab','ex1-command-center-demo','ex1-air-recovery-demo','consciousbot-review-lab'];
for(const page of pages)test(page+' local navigation resolves',()=>{
  const html=read(page);
  for(const href of links(html)){
    if(/^[a-z][a-z0-9+.-]*:/i.test(href))continue;
    const [file,anchor]=href.split('#');
    const target=file||page;
    assert.ok(fs.existsSync(path.resolve(root,target)),page+' -> '+href);
    if(anchor)assert.ok(ids(read(target)).includes(anchor),page+' missing '+href);
  }
});
test('six interactive demonstrations and source, tests, change history',()=>{
  for(const repo of repos){
    const base='https://github.com/aiseventhecreator/'+repo;
    assert.ok(links(walk).includes(base));
    const testPath=repo==='aiseventhecreator.github.io'?'tests/lab.test.cjs':(['ex1-air-recovery-demo','consciousbot-review-lab'].includes(repo)?'engine.test.js':'tests/engine.test.cjs');
    assert.ok(links(walk).includes(base+'/blob/main/'+testPath));
    assert.ok(links(walk).includes(base+'/pull/1'));
    const live=repo==='aiseventhecreator.github.io'?'https://aiseventhecreator.github.io/lab.html':'https://aiseventhecreator.github.io/'+repo+'/';
    assert.ok(links(walk).includes(live),live);
  }
  assert.equal((walk.match(/class="project"/g)||[]).length,6);
});
test('four reviewer paths and unique HTML IDs',()=>{
  for(const role of ['Employers & hiring teams','Fellowships & cohorts','Technical reviewers','Potential customers & collaborators'])assert.ok(walk.includes(role));
  assert.equal(new Set(ids(walk)).size,ids(walk).length);
  for(const id of ['hero','concierge','growth','command','air','agent'])assert.ok(ids(walk).includes(id));
});
test('entry links shown on home and showcase',()=>{for(const page of ['index.html','showcase.html'])assert.ok(links(read(page)).includes('walkthrough.html'))});
test('homepage links Concierge alongside other public demos',()=>assert.ok(links(read('index.html')).includes('https://aiseventhecreator.github.io/concierge-one-demo/')));
test('scope and limitations included',()=>{assert.equal((walk.match(/class="limit"/g)||[]).length,6);assert.match(walk,/AI-assisted development/);assert.match(walk,/full mobile and cross-browser validation is not claimed/);});
