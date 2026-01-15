let minuteStamp = 0;
let minuteTick = 0;
let tink, tink2, tink3;
let state = 0;
let timeState = 1;
let typedState = 1;
let pressStartTime = 0; // 長押し判定用
let clickCount = 0; // タップ/クリック回数
let lastClickTime = 0; // 最後のタップ/クリック時刻
let clickDelay = 400; // クリック判定の待機時間（ミリ秒）
// let myRadio;

function setup() {
	createCanvas(windowWidth, windowHeight);
	textAlign(CENTER,CENTER);
  fill(255);
  soundFormats('mp3');
  tink = loadSound('tink_norm_1.mp3')
  tink2 = loadSound('tink_norm_2.mp3')
  tink3 = loadSound('tink_norm_3.mp3')

//   myRadio = createRadio();
//   myRadio.position(0, 0);
//   myRadio.size(60);
  
//   myRadio.option('1限 or 3限');
//   myRadio.option('2限 or2 限');
}

function draw () {
//   let g = myRadio.value();

  background(0);
  textSize(20);
  text(year() + "年" + month() + "月" + day() + "日", width / 2, height / 8);
  textSize(25);
  text(nf(hour(),2)+"\t:\t"+nf(minute(),2)+"\t:\t"+nf(second(),2), width / 2, height * 3 / 16);

  // クリック/タップ回数に応じて音を鳴らす
  if (clickCount > 0 && millis() - lastClickTime > clickDelay) {
    if (clickCount == 1) {
      tink.play();
    } else if (clickCount == 2) {
      tink2.play();
    } else if (clickCount >= 3) {
      tink3.play();
    }
    clickCount = 0; // リセット
  }

  textSize(200);
  minuteTick = minute() - minuteStamp;
  
  let h, m;
  h = hour();
  m = minute();
  
  //時間に応じてタイマーをリセットする
  if (
    h == 9  || (h == 10 && m <= 30) 
    ||
    h == 13 || (h == 14 && m <= 30)
  ) {
    timeState = 1;
  }
  else if (
    (h == 10 && m >= 40 || h == 11 || (h == 12 && m <= 10)) 
    ||
    (h == 14 && m >= 40 || h == 15 || (h == 16 && m <= 10)) 
  ) {
    timeState = 2;
  }
  else {
    timeState = 3;
  }
  //timeState = 1;
  
  // 1限3限, 2限4限の場合分け
  if (timeState == 1) {
    textSize(20);
    text('1, 3限', 40, 20);
    if (minute() >= 15) {
      minuteStamp = 15;
    }
    if (minute() >= 30) {
      minuteStamp = 30;
    }
    if (minute() >= 45) {
      minuteStamp = 45;
    }    
  }
  else if (timeState == 2) {
    textSize(20);
    text('2, 4限', 40, 20);
    minuteStamp = -5;
    if (minute() >= 10) {
      minuteStamp = 10;
    }
    if (minute() >= 25) {
      minuteStamp = 25;
    }
    if (minute() >= 40) {
      minuteStamp = 40;
    }    
    if (minute() >= 55) {
      minuteStamp = 55;
    }    
  }
  
  //経過分数に応じてベルを鳴らす
  if (timeState <= 2) {
    textSize(200);
    text(nf(minuteTick,2)+"\t:\t"+nf(second(),2), width / 2, height / 2);
    if (state == 0 && minuteTick == 5 && second() == 0) {
      tink.play();
      state = 1;
    }
     if (state == 0 && minuteTick == 9 && second() == 0) {
      tink2.play();
      state = 1;
    }
    if (state == 0 && minuteTick == 10 && second() == 0) {
      tink3.play();
      state = 1;
    }

    if (state == 1 && second() >= 1) {
      state = 0;
    } 
  }
  else {
    text('時間外', width / 2, height / 2);
  }
}

// function keyPressed() {
//     if (key == '1' || key == '2' || key == '3') {
//     // ダミーで入力
//     typedState = int(key);
//   }
// }

//マウスが押されたときに実行
function mousePressed() {
  pressStartTime = millis(); // 押された時刻を記録
}

//マウスが離されたときに実行
function mouseReleased() {
  let pressDuration = millis() - pressStartTime; // 押されていた時間を計算
  if (pressDuration >= 1000) { // 1秒以上なら全画面切り替え
    let fs = fullscreen();
    fullscreen(!fs);
    clickCount = 0; // クリックカウントをリセット
  } else { // 短いクリックならカウント
    clickCount++;
    lastClickTime = millis();
  }
}

//タップされたときに実行（iPad対応）
function touchStarted() {
  pressStartTime = millis(); // 押された時刻を記録
  return false; // タッチイベントのデフォルト動作を防止
}

//タップが離されたときに実行（iPad対応）
function touchEnded() {
  let pressDuration = millis() - pressStartTime; // 押されていた時間を計算
  if (pressDuration >= 1000) { // 1秒以上なら全画面切り替え
    let fs = fullscreen();
    fullscreen(!fs);
    clickCount = 0; // クリックカウントをリセット
  } else { // 短いタップならカウント
    clickCount++;
    lastClickTime = millis();
  }
  return false; // タッチイベントのデフォルト動作を防止
}

//ウィンドウサイズが変更されたときに実行される関数
function windowResized() {
  // print("ウィンドウサイズの変更");
  resizeCanvas(windowWidth, windowHeight);
}
