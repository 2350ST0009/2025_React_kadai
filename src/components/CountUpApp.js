import React, { useState } from 'react';
import './CountUpApp.css'; // CSSのインポートパスを修正

// 関数名を App から CountUpApp に変更
function CountUpApp() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div className="counter-container">
      <h1>カウントアップアプリ</h1>
      <p className="count-display">{count}</p>
      
      <div className="button-group">
        <button onClick={decrement} className="counter-button decrement-button">
          カウントダウン
        </button>
        
        <button onClick={increment} className="counter-button increment-button">
          カウントアップ
        </button>
      </div>
    </div>
  );
}

// export default の名前も変更
export default CountUpApp;