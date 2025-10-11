import React, { useState } from 'react';
import './App.css'; // スタイルシートをインポート

function App() {
  // カウンターの状態 (初期値は0)
  const [count, setCount] = useState(0);

  // カウントアップ処理
  const increment = () => {
    setCount(count + 1);
  };

  // カウントダウン処理
  const decrement = () => {
    // 0未満にならないように制御することも可能ですが、ここではシンプルに1減らします
    setCount(count - 1);
  };

  return (
    <div className="counter-container">
      <h1>カウントアップ</h1>
      {/* 現在のカウント値を表示 */}
      <p className="count-display">{count}</p>
      
      <div className="button-group">
        {/* カウントダウンボタン */}
        <button onClick={decrement} className="counter-button decrement-button">
          カウントダウン
        </button>
        
        {/* カウントアップボタン */}
        <button onClick={increment} className="counter-button increment-button">
          カウントアップ
        </button>
      </div>
    </div>
  );
}

export default App;