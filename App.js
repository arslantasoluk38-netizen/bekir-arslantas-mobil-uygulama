import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar, Platform } from 'react-native';

const WebView =
  Platform.OS === 'web' ? null : require('react-native-webview').WebView;

const SUPABASE_URL = 'https://tbayzeguevkkwmxrsiln.supabase.co';
const SUPABASE_KEY = 'sb_publishable_YOPgJYI9PTrodr7BjyG0Aw_4s89TlTv';

const htmlContent = `
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Cyber Pulse</title>
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
    }
    body {
      background-color: #060b14;
      color: #e2f1ff;
      font-family: 'Courier New', Courier, monospace;
      padding: 14px;
      min-height: 100vh;
      max-width: 520px;
      margin: 0 auto;
    }
    .header {
      border: 1px solid #00f3ff44;
      background: linear-gradient(135deg, #0a1426 0%, #07101e 100%);
      border-radius: 10px;
      padding: 12px 14px;
      margin-bottom: 12px;
      box-shadow: 0 0 15px #00f3ff1a;
    }
    .title-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    h1 {
      font-size: 18px;
      color: #00f3ff;
      letter-spacing: 1px;
    }
    .badge {
      font-size: 11px;
      background: #00ff8822;
      color: #00ff88;
      border: 1px solid #00ff8866;
      padding: 3px 7px;
      border-radius: 4px;
    }
    .subtitle {
      font-size: 11px;
      color: #8ba8c7;
      margin-top: 6px;
      line-height: 1.4;
    }
    .status-bar {
      display: flex;
      justify-content: space-between;
      background: #0b1628;
      border: 1px solid #1c3152;
      border-radius: 8px;
      padding: 10px 12px;
      margin-bottom: 12px;
      font-size: 13px;
      font-weight: bold;
    }
    .score-box { color: #00ff88; }
    .hit-box { color: #ffcc00; }
    .timer-box { color: #00f3ff; }
    .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-bottom: 12px;
    }
    .cell {
      aspect-ratio: 1 / 1;
      background: #0b1628;
      border: 2px solid #1c3152;
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: bold;
      color: #466385;
      cursor: pointer;
    }
    .cell.node {
      background: #072b24;
      border-color: #00ff88;
      color: #00ff88;
      box-shadow: 0 0 14px #00ff8844;
    }
    .cell.core {
      background: #2b2207;
      border-color: #ffcc00;
      color: #ffcc00;
      box-shadow: 0 0 14px #ffcc0044;
    }
    .cell.virus {
      background: #2b0915;
      border-color: #ff2a5f;
      color: #ff2a5f;
      box-shadow: 0 0 14px #ff2a5f44;
    }
    .cell-icon {
      font-size: 22px;
      margin-bottom: 4px;
    }
    .start-btn {
      width: 100%;
      padding: 13px;
      border: none;
      border-radius: 8px;
      background: #00f3ff;
      color: #04101a;
      font-family: inherit;
      font-weight: bold;
      font-size: 15px;
      cursor: pointer;
      margin-bottom: 12px;
    }
    .msg-box {
      min-height: 20px;
      text-align: center;
      font-size: 12px;
      color: #ffcc00;
      margin-bottom: 12px;
    }
    .win-panel {
      display: none;
      background: #081c24;
      border: 1px solid #00ff88;
      border-radius: 10px;
      padding: 14px;
      margin-bottom: 14px;
      text-align: center;
    }
    .win-panel h2 {
      color: #00ff88;
      font-size: 16px;
      margin-bottom: 6px;
    }
    .win-stats {
      font-size: 12px;
      color: #b8d8f8;
      margin-bottom: 10px;
      line-height: 1.5;
    }
    .agent-input {
      width: 100%;
      padding: 10px;
      border-radius: 6px;
      border: 1px solid #00f3ff88;
      background: #040a12;
      color: #00f3ff;
      font-family: inherit;
      font-size: 14px;
      margin-bottom: 8px;
      text-align: center;
    }
    .btn-primary {
      width: 100%;
      padding: 11px;
      border: none;
      border-radius: 6px;
      background: #00ff88;
      color: #04120d;
      font-family: inherit;
      font-weight: bold;
      font-size: 13px;
      cursor: pointer;
      margin-bottom: 6px;
    }
    .btn-secondary {
      width: 100%;
      padding: 9px;
      border: 1px solid #00f3ff66;
      border-radius: 6px;
      background: transparent;
      color: #00f3ff;
      font-family: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    .leaderboard {
      background: #091322;
      border: 1px solid #1e3557;
      border-radius: 10px;
      padding: 12px;
    }
    .lb-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }
    .lb-header h3 {
      font-size: 14px;
      color: #00f3ff;
    }
    .refresh-btn {
      background: #10243e;
      border: 1px solid #00f3ff55;
      color: #00f3ff;
      font-family: inherit;
      font-size: 11px;
      padding: 4px 8px;
      border-radius: 4px;
      cursor: pointer;
    }
    .lb-row {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      padding: 6px 4px;
      border-bottom: 1px solid #13243d;
    }
    .lb-rank { color: #ffcc00; width: 24px; }
    .lb-name { flex: 1; color: #e2f1ff; font-weight: bold; }
    .lb-score { color: #00ff88; }
  </style>
</head>
<body>

  <div class="header">
    <div class="title-row">
      <h1>&gt;_ CYBER PULSE</h1>
      <span class="badge">15 SN REFLEKS</span>
    </div>
    <p class="subtitle">
      15 saniyede yanan hedeflere dokun!<br/>
      <strong>[VERİ +100]</strong> | <strong>[ÇEKİRDEK +250]</strong> | <strong>[VİRÜS -50]</strong>
    </p>
  </div>

  <div class="status-bar">
    <div class="score-box">PUAN: <span id="scoreText">0</span></div>
    <div class="hit-box">İSABET: <span id="hitText">0</span></div>
    <div class="timer-box">SÜRE: <span id="timerText">15</span>sn</div>
  </div>

  <button type="button" id="startBtn" class="start-btn">OPERASYONU BAŞLAT (15 SN)</button>

  <div class="grid" id="gridArea">
    <div class="cell" data-idx="0"><span class="cell-icon">·</span>BOŞ</div>
    <div class="cell" data-idx="1"><span class="cell-icon">·</span>BOŞ</div>
    <div class="cell" data-idx="2"><span class="cell-icon">·</span>BOŞ</div>
    <div class="cell" data-idx="3"><span class="cell-icon">·</span>BOŞ</div>
    <div class="cell" data-idx="4"><span class="cell-icon">·</span>BOŞ</div>
    <div class="cell" data-idx="5"><span class="cell-icon">·</span>BOŞ</div>
    <div class="cell" data-idx="6"><span class="cell-icon">·</span>BOŞ</div>
    <div class="cell" data-idx="7"><span class="cell-icon">·</span>BOŞ</div>
    <div class="cell" data-idx="8"><span class="cell-icon">·</span>BOŞ</div>
  </div>

  <div id="msgBox" class="msg-box">Başlat butonuna bas ve yanan kutulara dokun!</div>

  <div id="winPanel" class="win-panel">
    <h2>SÜRE DOLDU! VERİLER TOPLANDI</h2>
    <div id="endStats" class="win-stats"></div>
    <div id="saveSection">
      <input type="text" id="agentInput" class="agent-input" placeholder="Ajan Kod Adını Gir (Örn: BEKIR_01)" maxlength="16" />
      <button type="button" id="saveBtn" class="btn-primary">SKORU SUPABASE'E KAYDET</button>
    </div>
    <button type="button" id="replayBtn" class="btn-secondary">TEKRAR OYNA</button>
  </div>

  <div class="leaderboard">
    <div class="lb-header">
      <h3>CANLI SİBER AJAN SIRALAMASI</h3>
      <button type="button" id="refreshBtn" class="refresh-btn">YENİLE</button>
    </div>
    <div id="leaderboardList">
      <div style="font-size:12px; color:#6a89ab;">Veritabanına bağlanılıyor...</div>
    </div>
  </div>

  <script>
    var score = 0;
    var hits = 0;
    var timeLeft = 15;
    var isPlaying = false;
    var scoreSaved = false;
    var gameTimer = null;
    var spawnTimer = null;
    var cellStates = [null, null, null, null, null, null, null, null, null];
    var cells = document.querySelectorAll('.cell');

    function getSupabase() {
      try {
        if (window.supabase && window.supabase.createClient) {
          return window.supabase.createClient(
            'https://tbayzeguevkkwmxrsiln.supabase.co',
            'sb_publishable_YOPgJYI9PTrodr7BjyG0Aw_4s89TlTv'
          );
        }
      } catch (e) {}
      return null;
    }

    function setMessage(text, color) {
      var box = document.getElementById('msgBox');
      box.innerText = text;
      box.style.color = color || '#ffcc00';
    }

    function clearGrid() {
      for (var i = 0; i < 9; i++) {
        cellStates[i] = null;
        cells[i].className = 'cell';
        cells[i].innerHTML = '<span class="cell-icon">·</span>BOŞ';
      }
    }

    function spawnTargets() {
      if (!isPlaying) return;
      clearGrid();

      var count = Math.random() < 0.45 ? 2 : 1;
      var used = [];

      for (var i = 0; i < count; i++) {
        var idx = Math.floor(Math.random() * 9);
        while (used.indexOf(idx) !== -1) {
          idx = Math.floor(Math.random() * 9);
        }
        used.push(idx);

        var roll = Math.random();
        if (roll < 0.65) {
          cellStates[idx] = 'node';
          cells[idx].className = 'cell node';
          cells[idx].innerHTML = '<span class="cell-icon">◈</span>+100';
        } else if (roll < 0.88) {
          cellStates[idx] = 'core';
          cells[idx].className = 'cell core';
          cells[idx].innerHTML = '<span class="cell-icon">★</span>+250';
        } else {
          cellStates[idx] = 'virus';
          cells[idx].className = 'cell virus';
          cells[idx].innerHTML = '<span class="cell-icon">✖</span>-50';
        }
      }
    }

    function startGame() {
      score = 100;
      hits = 0;
      timeLeft = 15;
      isPlaying = true;
      scoreSaved = false;

      document.getElementById('scoreText').innerText = score;
      document.getElementById('hitText').innerText = hits;
      document.getElementById('timerText').innerText = timeLeft;
      document.getElementById('startBtn').style.display = 'none';
      document.getElementById('winPanel').style.display = 'none';
      document.getElementById('saveBtn').disabled = false;
      document.getElementById('saveBtn').innerText = "SKORU SUPABASE'E KAYDET";
      setMessage('Hızlı ol! Yeşil ve sarı hedeflere dokun!', '#00f3ff');

      spawnTargets();

      if (spawnTimer) clearInterval(spawnTimer);
      spawnTimer = setInterval(spawnTargets, 850);

      if (gameTimer) clearInterval(gameTimer);
      gameTimer = setInterval(function() {
        timeLeft--;
        document.getElementById('timerText').innerText = timeLeft;
        if (timeLeft <= 0) {
          finishGame();
        }
      }, 1000);
    }

    function handleCellTap(idx) {
      if (!isPlaying) return;
      var type = cellStates[idx];
      if (!type) return;

      cellStates[idx] = null;
      cells[idx].className = 'cell';
      cells[idx].innerHTML = '<span class="cell-icon">✓</span>ALINDI';

      if (type === 'node') {
        score += 100;
        hits++;
        setMessage('+100 Puan! Veri paketi yakalandı.', '#00ff88');
      } else if (type === 'core') {
        score += 250;
        hits++;
        setMessage('+250 Puan! Altın çekirdek yakalandı!', '#ffcc00');
      } else if (type === 'virus') {
        score = Math.max(50, score - 50);
        setMessage('-50 Puan! Virüse dokundun.', '#ff2a5f');
      }

      document.getElementById('scoreText').innerText = score;
      document.getElementById('hitText').innerText = hits;
    }

    function finishGame() {
      isPlaying = false;
      clearInterval(gameTimer);
      clearInterval(spawnTimer);
      clearGrid();

      document.getElementById('winPanel').style.display = 'block';
      document.getElementById('endStats').innerHTML =
        'Toplam İsabet: <strong>' + hits + '</strong> | Kazanılan Puan: <strong style="color:#00f3ff; font-size:15px;">' + score + '</strong>';
      setMessage('Oyun tamamlandı! Skorunu aşağıdan kaydedebilirsin.', '#00ff88');
    }

    async function saveScore() {
      if (scoreSaved) return;
      var client = getSupabase();
      if (!client) {
        setMessage('Veritabanı bağlantısı yükleniyor, tekrar bas.', '#ff2a5f');
        return;
      }

      var nameInput = document.getElementById('agentInput');
      var ajanAdi = nameInput.value.trim() || 'BEKIR_01';
      var saveBtn = document.getElementById('saveBtn');

      saveBtn.disabled = true;
      saveBtn.innerText = 'KAYDEDİLİYOR...';

      var res = await client
        .from('firewall_skorlar')
        .insert([
          {
            ajan_adi: ajanAdi,
            puan: score,
            deneme_sayisi: hits
          }
        ]);

      if (res.error) {
        saveBtn.disabled = false;
        saveBtn.innerText = "SKORU SUPABASE'E KAYDET";
        setMessage('Kayıt hatası: ' + res.error.message, '#ff2a5f');
      } else {
        scoreSaved = true;
        saveBtn.innerText = 'VERİTABANINA KAYDEDİLDİ ✓';
        setMessage('Skor başarıyla Supabase tablosuna kaydedildi!', '#00ff88');
        fetchLeaderboard();
      }
    }

    async function fetchLeaderboard() {
      var listEl = document.getElementById('leaderboardList');
      var client = getSupabase();
      if (!client) {
        listEl.innerHTML = '<div style="font-size:12px; color:#6a89ab;">Skor tablosu için YENİLE butonuna bas.</div>';
        return;
      }

      listEl.innerHTML = '<div style="font-size:12px; color:#6a89ab;">Yükleniyor...</div>';

      var res = await client
        .from('firewall_skorlar')
        .select('ajan_adi, puan, deneme_sayisi')
        .order('puan', { ascending: false })
        .limit(10);

      if (res.error) {
        listEl.innerHTML = '<div style="font-size:12px; color:#ff2a5f;">Okuma hatası: ' + res.error.message + '</div>';
        return;
      }

      if (!res.data || res.data.length === 0) {
        listEl.innerHTML = '<div style="font-size:12px; color:#6a89ab;">Henüz kayıtlı skor yok. İlk skoru sen kaydet!</div>';
        return;
      }

      var html = '';
      for (var i = 0; i < res.data.length; i++) {
        var item = res.data[i];
        html +=
          '<div class="lb-row">' +
            '<span class="lb-rank">#' + (i + 1) + '</span>' +
            '<span class="lb-name">' + escapeHtml(item.ajan_adi) + '</span>' +
            '<span class="lb-score">' + item.puan + ' P (' + item.deneme_sayisi + ' isabet)</span>' +
          '</div>';
      }
      listEl.innerHTML = html;
    }

    function escapeHtml(text) {
      return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    for (var j = 0; j < cells.length; j++) {
      (function(index) {
        cells[index].addEventListener('click', function() {
          handleCellTap(index);
        });
      })(j);
    }

    document.getElementById('startBtn').addEventListener('click', startGame);
    document.getElementById('replayBtn').addEventListener('click', startGame);
    document.getElementById('saveBtn').addEventListener('click', saveScore);
    document.getElementById('refreshBtn').addEventListener('click', fetchLeaderboard);

    setTimeout(fetchLeaderboard, 600);
  </script>
</body>
</html>
`;

export default function App() {
  if (Platform.OS === 'web') {
    return (
      <SafeAreaView style={styles.container}>
        <iframe
          srcDoc={htmlContent}
          style={{ width: '100%', height: '100vh', border: 'none', display: 'block' }}
          title="Cyber Pulse"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#060b14" />
      <WebView
        originWhitelist={['*']}
        source={{ html: htmlContent }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        style={styles.webview}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#060b14',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  webview: {
    flex: 1,
    backgroundColor: '#060b14',
  },
});