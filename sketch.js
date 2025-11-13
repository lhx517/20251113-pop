// 全部程式放在此檔案：sketch.js
// 全螢幕畫布，淡紫色背景，中間有一個小圓（直徑20），淡粉填色、淡藍描邊，描邊寬5。
// 產生30個圓（大小 50~200, 顏色從四種 hex 中挑選, 無框線, 透明度不同），自下往上飄動，速度各異，飄到頂端會從底部再飄上來。
// 在每個圓的右上方產生一個方形（尺寸為圓大小的 1/6），方形的中心點位於圓中心向右上偏移 (d/4, -d/4)。

const COLORS = ['#f9908d', '#d0f4de', '#a9def9', '#e4c1f9'];
const NUM_BUBBLES = 30;
let bubbles = [];
let bgColor;

// 產生柔和的隨機顏色（pastel），回傳 p5 Color，alpha 可選
function randomPastel(alpha = 255) {
  // 使用 HSB 來產生柔和顏色
  colorMode(HSB, 360, 100, 100, 255);
  const h = random(0, 360);
  const s = random(20, 55);
  const b = random(80, 98);
  return color(h, s, b, alpha);
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();

  // 隨機背景色
  bgColor = randomPastel(255);

  for (let i = 0; i < NUM_BUBBLES; i++) {
    const d = random(50, 200);
    const x = random(d / 2, width - d / 2);
    const y = random(0, height);
    const alphaVal = random(80, 220);
    // 泡泡顏色改為隨機 pastel
    const col = randomPastel(alphaVal);
    const speed = random(0.3, 2.0);
    bubbles.push({ x, y, d, col, speed });
  }
}

function draw() {
  // 使用之前產生的 bgColor
  background(bgColor);

  // 中間小圓（直徑20）
  push();
  // 使用 hex 字串建立顏色（不受 colorMode 影響）
  stroke('#d0f4ff');
  strokeWeight(5);
  fill('#ffd0e6');
  circle(width / 2, height / 2, 20);
  pop();

  // 畫並更新每個泡泡與其右上方的小方形
  rectMode(CENTER);
  for (let i = 0; i < bubbles.length; i++) {
    const b = bubbles[i];
    // 圓：無框線
    noStroke();
    fill(b.col);
    ellipse(b.x, b.y, b.d);

    // 方形：大小為圓的 1/6，中心點在圓中心向右上偏移 (d/4, -d/4)
    const sqSize = b.d / 6;
    const sqX = b.x + b.d / 4;
    const sqY = b.y - b.d / 4;
    // 方形為白色半透明，建立 color 物件並設定 alpha
    let sqCol = color('#FFFFFF');
    sqCol.setAlpha(200);
    fill(sqCol);
    noStroke();
    rect(sqX, sqY, sqSize, sqSize);

    // 更新位置：向上飄
    b.y -= b.speed;
    // 飄出頂端後從底部再出現
    if (b.y < -b.d / 2) {
      b.y = height + b.d / 2;
      // 可選：重置 x 以增加變化
      b.x = random(b.d / 2, width - b.d / 2);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// 點擊圓圈會移除該圓（從後往前找，移除第一個 hit 的）
function mousePressed() {
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    const d = dist(mouseX, mouseY, b.x, b.y);
    if (d <= b.d / 2) {
      bubbles.splice(i, 1);
      break; // 每次點擊移除一個
    }
  }
}

// 按 R 可以重新隨機化背景與泡泡顏色
function keyPressed() {
  if (key === 'r' || key === 'R') {
    bgColor = randomPastel(255);
    for (let b of bubbles) {
      b.col = randomPastel(random(80, 220));
    }
  }
}
