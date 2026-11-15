import test from 'node:test';
import assert from 'node:assert/strict';
import {bindGlassControls} from '../src/glass-controls.js';

function setup(){
 const events=new Map(), hostEvents=new Map(), classes=new Set();let capture=null;
 const stage={addEventListener:(n,f)=>events.set(n,f),getBoundingClientRect:()=>({width:1000,height:500}),classList:{add:n=>classes.add(n),remove:n=>classes.delete(n)},setPointerCapture:id=>capture=id,hasPointerCapture:id=>capture===id,releasePointerCapture:()=>capture=null};
 const target={x:0,y:0,set(x,y){this.x=x;this.y=y;}};
 bindGlassControls(stage,target,{addEventListener:(n,f)=>hostEvents.set(n,f)});
 return {target,classes,hostEvents,fire:(name,extra={})=>events.get(name)({pointerId:1,pointerType:'mouse',button:0,buttons:1,isPrimary:true,clientX:300,clientY:250,preventDefault(){},...extra}),captured:()=>capture};
}
test('hover never moves camera; press/drag persists after release and pointer leave',()=>{
 const s=setup();s.fire('pointermove',{clientX:800});assert.equal(s.target.x,0);
 s.fire('pointerdown');s.fire('pointermove',{clientX:500,clientY:200});assert.equal(s.target.x,.4);assert.equal(s.target.y,.2);
 s.fire('pointerup');s.fire('pointermove',{clientX:900});assert.equal(s.target.x,.4);assert.equal(s.captured(),null);
 s.fire('pointerdown',{clientX:600});s.fire('pointermove',{clientX:700});assert.ok(Math.abs(s.target.x-.6)<1e-10);
});
test('cancel, lost capture, scrolling and blur release gestures without resetting the view',()=>{
 for(const event of ['pointercancel','lostpointercapture','scroll','blur']){const s=setup();s.fire('pointerdown');s.fire('pointermove',{clientX:500});if(s.hostEvents.has(event))s.hostEvents.get(event)();else s.fire(event);s.fire('pointermove',{clientX:900});assert.equal(s.target.x,.4);assert.equal(s.captured(),null);assert.equal(s.classes.size,0);}
});
test('secondary buttons, other pointers and a released mouse cannot steal the view',()=>{
 const s=setup();s.fire('pointerdown',{button:2});s.fire('pointermove',{clientX:800});assert.equal(s.target.x,0);
 s.fire('pointerdown');s.fire('pointermove',{pointerId:2,clientX:900});assert.equal(s.target.x,0);
 s.fire('pointermove',{buttons:0,clientX:900});assert.equal(s.captured(),null);assert.equal(s.target.x,0);
});
test('keyboard clamps, resets and cancels without affecting browser gestures',()=>{
 const s=setup();for(let i=0;i<20;i++)s.fire('keydown',{key:'ArrowRight'});assert.equal(s.target.x,1);
 s.fire('pointerdown');s.fire('keydown',{key:'Escape'});assert.equal(s.target.x,1);assert.equal(s.captured(),null);
 s.fire('keydown',{key:'Home'});assert.equal(s.target.x,0);assert.equal(s.target.y,0);
});
