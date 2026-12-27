/* Dependency-free DOM simulation. This tests lab logic, not browser rendering. */
const assert = require("node:assert/strict"), vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const source=fs.readFileSync(path.join(__dirname,"../lab.js"),"utf8");
let checks=0;
function check(condition,message){assert.ok(condition,message);checks++;}
class Element{
 constructor(){this.children=[];this.textContent="";this.dataset={};this.hidden=false;this.disabled=false;this.value=0;this.events={};this.classNames=new Set();this.classList={add:x=>this.classNames.add(x)};}
 replaceChildren(...items){this.children=items;}
 append(...items){this.children.push(...items);}
 addEventListener(event,handler){this.events[event]=handler;}
 click(){if(!this.disabled)this.events.click?.();}
 focus(){}
}
function launch(storage=new Map(),failStorage=false){
 const elements=new Map();
 const document={getElementById:id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id);},createElement:()=>new Element()};
 const localStorage={getItem:key=>{if(failStorage)throw Error("blocked");return storage.get(key)||null},setItem:(key,val)=>{if(failStorage)throw Error("blocked");storage.set(key,val)}};
 const ctx=vm.createContext({document,localStorage});
 vm.runInContext(source,ctx);
 return {el:id=>document.getElementById(id),storage,run:code=>vm.runInContext(code,ctx)};
}
let app=launch();
check(app.el("position").textContent==="Challenge 1 of 10","initial position");
check(app.el("next").disabled,"must answer before moving forward");
check(app.el("choices").children.length===3,"three answer options");
app.el("choices").children[0].click();
check(app.el("feedback").dataset.correct==="false","wrong response");
check(app.el("points").textContent==="0 correct","no incorrect credit");
check(app.el("choices").children.every(x=>x.disabled),"answered controls disabled");
app.run("choose(1)");check(app.el("points").textContent==="0 correct","cannot double-score");
check(app.el("progress").value===1,"progress counts completed");
app=launch(app.storage);check(!app.el("feedback").hidden,"restores answered scenario");
app.el("next").click();check(app.el("position").textContent==="Challenge 2 of 10","next challenge");
app.el("reset").click();check(app.el("progress").value===0,"reset progress");
const expected=[1,0,2,1,0,2,1,0,2,1];
for(let i=0;i<expected.length;i++){
 check(app.el("position").textContent===("Challenge "+(i+1)+" of 10"),"question order");
 app.el("choices").children[expected[i]].click();
 check(app.el("feedback").dataset.correct==="true","correct response "+i);
 check(app.el("points").textContent===(i+1)+" correct","score increments");
 check(app.el("progress").value===i+1,"progress increments");
 check(app.el("feedback").children.length===2,"explanation displayed");
 app.el("next").click();
}
check(!app.el("summary").hidden,"summary opens");
check(app.el("score").textContent==="10 / 10","full score");
check(app.el("breakdown").children.length===10,"each scenario reviewed");
app=launch(app.storage);check(app.el("score").textContent==="10 / 10","completion persists");
app.el("again").click();check(app.el("position").textContent==="Challenge 1 of 10","replay");
app=launch(new Map([["hero-verification-lab-v1","{oops"]]));check(app.el("position").textContent==="Challenge 1 of 10","invalid storage recovery");
app=launch(new Map(),true);app.el("choices").children[1].click();check(app.el("points").textContent==="1 correct","blocked storage still works");
app=launch(new Map([["hero-verification-lab-v1",JSON.stringify({answers:[9],index:1})]]));check(app.el("position").textContent==="Challenge 1 of 10","invalid answer storage rejected");
console.log("PASS: "+checks+" simulated-DOM logic checks");
