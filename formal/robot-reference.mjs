// Independent bounded reference; not a compiled guest or runtime refinement proof.
function robot(){
  // Bounded 1-D virtual motion and sensor admission, no physical I/O.
  const actions=[];for(let v=-3;v<=3;v++)actions.push(["step",v,0]);for(let seq=-1;seq<=5;seq++)for(let obs=-1;obs<=5;obs++)actions.push(["sample",seq,obs]);
  function explore(mutant){
    const init={p:0,t:0,seq:0,obs:0},q=[{s:init,trace:[]}],seen=new Set([JSON.stringify(init)]);let edges=0;
    for(let i=0;i<q.length;i++)for(const a of actions){
      const {s,trace}=q[i],n={...s};const [op,x,y]=a;
      const allowed=op==="step"?s.t<4&&Math.abs(x)<=2&&s.p+x>=0&&s.p+x<=4:x>s.seq&&x<=s.t&&y>=0&&y<=4;
      const accept=op==="step"?s.t<4&&Math.abs(x)<=2&&(mutant||s.p+x>=0&&s.p+x<=4):x>s.seq&&x<=s.t&&y>=0&&y<=4;
      if(accept){if(op==="step"){n.p+=x;n.t++;}else{n.seq=x;n.obs=y;}}
      edges++;
      if(allowed!==accept||n.p<0||n.p>4||n.t<s.t||n.t>4||n.seq<s.seq||n.seq>n.t||n.obs<0||n.obs>4||!allowed&&JSON.stringify(n)!==JSON.stringify(s)||op==="sample"&&(n.p!==s.p||n.t!==s.t))return {counterexample:[...trace,a],edges};
      const k=JSON.stringify(n);if(!seen.has(k)){seen.add(k);q.push({s:n,trace:[...trace,a]});}
    }return {states:q.length,edges};
  }
  const good=explore(false),bad=explore(true);if(good.counterexample||!bad.counterexample||good.states<100)throw Error("coverage");return {good,bad};
}
console.log(JSON.stringify(robot()));
