// Premium Snow Effect

(function () {

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

canvas.id = "snowCanvas";
document.body.appendChild(canvas);

let w, h, dpr;
let wind = 0;

function resize(){
dpr = Math.min(window.devicePixelRatio || 1, 2);

w = window.innerWidth * dpr;
h = window.innerHeight * dpr;

canvas.width = w;
canvas.height = h;
}

window.addEventListener("resize", resize);
resize();

const mobile = window.innerWidth < 768;

const COUNT = mobile ? 80 : 160;

const flakes = [];

for(let i=0;i<COUNT;i++){
flakes.push(makeFlake(true));
}

function makeFlake(randomY){

const size = Math.random()*3 + 0.5;

return{
x: Math.random()*w,
y: randomY ? Math.random()*h : -20,
r: size * dpr,
vx: (Math.random()*0.6 - 0.3) * dpr,
vy: (Math.random()*1.5 + 0.6) * dpr,
depth: Math.random(),
a: Math.random()*Math.PI*2
}

}

document.addEventListener("mousemove",(e)=>{
const percent = e.clientX / window.innerWidth;
wind = (percent - .5) * 1.5;
});

function drawFlake(f){

ctx.beginPath();
ctx.arc(f.x, f.y, f.r, 0, Math.PI*2);

ctx.shadowBlur = 8;
ctx.shadowColor = "white";

ctx.fillStyle = "rgba(255,255,255,0.9)";
ctx.fill();

}

function update(f){

f.a += .01;

f.x += f.vx + Math.sin(f.a)*0.4 + wind;
f.y += f.vy * (0.6 + f.depth);

if(f.y > h + 20){
Object.assign(f, makeFlake(false));
}

if(f.x > w+20) f.x = -20;
if(f.x < -20) f.x = w+20;

}

function tick(){

ctx.clearRect(0,0,w,h);

for(const f of flakes){

update(f);
drawFlake(f);

}

requestAnimationFrame(tick);

}

tick();

})();
