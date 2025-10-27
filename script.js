// script.js
// 初始化 Howler 声音对象
const sounds = {
  flowing: new Howl({ src: ['music/flowing.mp3'], loop: true, volume: 0.7 }),
  cheerful: new Howl({ src: ['music/cheerful.mp3'], loop: true, volume: 0.7 }),
  relaxing: new Howl({ src: ['music/relaxing.mp3'], loop: true, volume: 0.7 })
};

let currentSound = null;

// 按钮绑定
document.getElementById('flowingBtn').onclick = () => playMusic('flowing');
document.getElementById('cheerfulBtn').onclick = () => playMusic('cheerful');
document.getElementById('relaxingBtn').onclick = () => playMusic('relaxing');
document.getElementById('stopBtn').onclick = stopMusic;

const volSlider = document.getElementById('volumeSlider');
volSlider.addEventListener('input', (e) => {
  const v = parseFloat(e.target.value);
  Howler.volume(v);
});

// 播放与停止函数
function playMusic(key){
  stopMusic();
  currentSound = sounds[key];
  currentSound.play();
  // 根据情绪启动不同动画强度
  const intensityMap = { flowing: 0.4, cheerful: 0.9, relaxing: 0.2 };
  setBubbleIntensity(intensityMap[key] || 0.5);
}

function stopMusic(){
  if(currentSound) currentSound.stop();
  currentSound = null;
  setBubbleIntensity(0.5);
}

/* -------- 简单 Canvas 背景动画（柔和气泡） -------- */
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let W = canvas.width = window.innerWidth;
let H = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  initBubbles();
});

let bubbles = [];
let intensity = 0.5; // 动画强度（0~1）
function setBubbleIntensity(i){ intensity = Math.max(0, Math.min(1, i)); }

function initBubbles(){
  bubbles = [];
  const count = Math.floor(30 + 70 * intensity);
  for(let i=0;i<count;i++){
    bubbles.push({
      x: Math.random()*W,
      y: Math.random()*H,
      r: Math.random()*18 + 6,
      s: Math.random()*0.6 + 0.2,
      alpha: Math.random()*0.35 + 0.15
    });
  }
}
initBubbles();

function draw(){
  ctx.clearRect(0,0,W,H);
  // 背景渐变
  const g = ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#eaf6ff');
  g.addColorStop(1,'#f7fbff');
  ctx.fillStyle = g;
  ctx.fillRect(0,0,W,H);

  // 画气泡
  for(let b of bubbles){
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(165,220,255,${b.alpha})`;
    ctx.fill();
    b.y -= b.s * (0.5 + intensity*2); // 强度影响上浮速度
    b.x += Math.sin(Date.now()/1000 + b.r)*0.2;
    b.alpha = Math.max(0.08, Math.min(0.5, b.alpha + Math.sin(Date.now()/1000 + b.r)/500));
    if(b.y < -50){
      b.y = H + 60;
      b.x = Math.random()*W;
    }
  }
  requestAnimationFrame(draw);
}
draw();