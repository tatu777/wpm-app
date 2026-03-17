import React, { useState, useRef, useEffect } from 'react';

function App() {
  const [text, setText] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [now, setNow] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [wpmResult, setWpmResult] = useState(null);
  
  const timerRef = useRef(null);

  useEffect(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    setWordCount(words);
  }, [text]);

  const handleStart = () => {
    if (isRunning) return;
    const start = Date.now();
    setStartTime(start);
    setNow(start);
    setIsRunning(true);
    setWpmResult(null); 
    timerRef.current = setInterval(() => setNow(Date.now()), 100);
  };

  const handleStop = () => {
    if (!isRunning) return;
    clearInterval(timerRef.current);
    setIsRunning(false);
    const durationMinutes = (Date.now() - startTime) / 60000;
    if (wordCount > 0 && durationMinutes > 0) {
      setWpmResult(Math.round(wordCount / durationMinutes));
    }
  };

  const handleReset = () => {
    clearInterval(timerRef.current);
    setText('');
    setIsRunning(false);
    setStartTime(null);
    setNow(null);
    setWpmResult(null);
  };

  const elapsed = startTime && now ? ((now - startTime) / 1000).toFixed(1) : "0.0";

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>WPM Calculator</h1>
        
        {/* 計測結果とタイマーを上部に固定し、見えなくならないようにしました */}
        <div style={styles.topDashboard}>
          <div style={styles.timerDisplay}>
            {isRunning ? `計測中: ${elapsed} 秒` : `停止中`}
          </div>
          
          {wpmResult !== null && (
            <div style={styles.resultCard}>
              <span style={styles.resultLabel}>計測結果: </span>
              <span style={styles.wpmValue}>{wpmResult}</span>
              <span style={styles.wpmUnit}> WPM</span>
            </div>
          )}
        </div>

        <textarea
          style={styles.textarea}
          placeholder="英文を貼り付けてください..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isRunning}
        />
        
        <div style={styles.info}>単語数: {wordCount} words</div>

        <div style={styles.btnRow}>
          <button onClick={handleStart} disabled={isRunning || wordCount === 0} style={{...styles.btn, backgroundColor: '#28a745'}}>開始</button>
          <button onClick={handleStop} disabled={!isRunning} style={{...styles.btn, backgroundColor: '#dc3545'}}>終了</button>
          <button onClick={handleReset} style={{...styles.btn, backgroundColor: '#6c757d'}}>リセット</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f2f5', padding: '10px', fontFamily: 'sans-serif' },
  container: { width: '100%', maxWidth: '700px', backgroundColor: '#fff', padding: '20px', borderRadius: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center' },
  title: { marginBottom: '15px', fontSize: '20px', color: '#333' },
  
  // ダッシュボードエリア：結果とタイマーを上に配置
  topDashboard: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: '10px',
    borderRadius: '10px',
    marginBottom: '15px',
    minHeight: '60px',
    border: '1px solid #eee'
  },
  timerDisplay: { fontSize: '18px', fontWeight: 'bold', color: '#333' },
  resultCard: { padding: '5px 15px', backgroundColor: '#eef6ff', borderRadius: '8px', border: '1px solid #007bff' },
  resultLabel: { fontSize: '12px', color: '#555' },
  wpmValue: { fontSize: '28px', fontWeight: 'bold', color: '#007bff' },
  wpmUnit: { fontSize: '14px', fontWeight: 'bold', color: '#007bff' },

  textarea: { 
    width: '100%', 
    height: '400px', // 十分な高さを確保
    padding: '15px', 
    borderRadius: '8px', 
    border: '1px solid #ccc', 
    fontSize: '16px', 
    boxSizing: 'border-box', 
    marginBottom: '10px', 
    outline: 'none',
    lineHeight: '1.6',
    resize: 'none'
  },
  info: { marginBottom: '15px', color: '#666', fontSize: '14px' },
  btnRow: { display: 'flex', gap: '10px' },
  btn: { flex: 1, padding: '15px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', color: '#fff' }
};

export default App;