'use strict';
const GameAudio=(()=>{
  const base='assets/audio/';let bgm=null,enabled=true,se=true,wanted=false,failed=false,volume=.45;const effects=new Map(),missing=new Set();
  function configure(b,s){enabled=b;se=s;if(!enabled)setRunning(false)}
  function setRunning(on){wanted=on&&enabled;if(!wanted){bgm?.pause();return}if(failed)return;if(!bgm){bgm=new Audio(base+'bgm.mp3');bgm.loop=true;bgm.volume=volume;bgm.addEventListener('error',()=>{failed=true;bgm.pause()})}if(bgm.paused)bgm.play().then(()=>{if(!wanted)bgm.pause()}).catch(()=>{});}
  function stop(){wanted=false;if(bgm){bgm.pause();try{bgm.currentTime=0}catch{}}}
  function effect(name){if(!se||missing.has(name))return;let a=effects.get(name);if(!a){a=new Audio(base+name+'.mp3');a.volume=.75;a.addEventListener('error',()=>missing.add(name));effects.set(name,a)}try{a.currentTime=0;a.play().catch(()=>{})}catch{}}
  function setVolume(v){volume=Math.max(0,Math.min(1,v));if(bgm)bgm.volume=volume}
  return {configure,setRunning,stop,effect,setVolume};
})();
