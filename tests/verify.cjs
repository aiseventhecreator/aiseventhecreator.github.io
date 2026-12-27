// Run from any directory: node tests/verify.cjs
// No network, packages, paid runners or browser installation required.
const {spawnSync}=require('node:child_process');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const commands=[['--check','lab.js'],['tests/lab.test.cjs'],['--test','tests/walkthrough.test.cjs']];
for(const args of commands){
  console.log('\n> node '+args.join(' '));
  const result=spawnSync(process.execPath,args,{cwd:root,stdio:'inherit',timeout:60000});
  if(result.error||result.status!==0){
    console.error('Verification failed:',result.error?.message||result.signal||result.status);
    process.exit(1);
  }
}
console.log('PASS: local syntax, logic and walkthrough regression suites. Browser rendering and remote links not tested.');
