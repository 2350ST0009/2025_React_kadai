import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import TodoApp from './components/TodoApp.js';
import CountUpApp from './components/CountUpApp.js';
import './App.css';

// ホーム画面（トップページ）用のコンポーネント
function Home() {
  return (
    <div className="home-container">
      <h1>アプリケーション選択</h1>
      <nav className="app-nav">
        <Link to="/todo" className="app-link">
          Todoアプリ
        </Link>
        <Link to="/countup" className="app-link">
          カウントアップアプリ
        </Link>
      </nav>
    </div>
  );
}

// Appコンポーネントでルーティングを設定
function App() {
  return (
    <div className="App">
      <Routes>
        {/* URLが "/" の時は Home コンポーネントを表示 */}
        <Route path="/" element={<Home />} />
        
        {/* URLが "/todo" の時は TodoApp コンポーネントを表示 */}
        <Route path="/todo" element={<TodoApp />} />
        
        {/* URLが "/countup" の時は CountUpApp コンポーネントを表示 */}
        <Route path="/countup" element={<CountUpApp />} />
      </Routes>
    </div>
  );
}

export default App;