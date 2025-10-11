import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // ▼▼▼【修正点1】useStateの初期化方法を変更 ▼▼▼
  // コンポーネントの初回レンダリング時に一度だけlocalStorageからデータを読み込む
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    // 保存されたデータがあればそれをパースして初期値とし、なければ空配列を初期値とする
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  // 入力フィールドの状態を管理
  const [inputValue, setInputValue] = useState('');

  // ▼▼▼【修正点2】todosの状態が変更されたらlocalStorageに保存するuseEffectのみ残す ▼▼▼
  // このuseEffectは、todos配列に変化があった時（追加、更新、削除）に必ず実行される
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]); // 依存配列にtodosを指定

  // (以前の初回読み込み用useEffectは不要になったため削除)

  // 入力フィールドの変更をハンドルする関数
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  // Todoを追加する関数
  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  // Enterキーでタスクを追加できるようにする関数
  const handleInputKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  // チェックボックスの状態を切り替える関数
  const handleToggleComplete = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };
  
  // タスクを削除する関数
  const handleDeleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };


  return (
    <div className="todo-container">
      <h1>Todoアプリ</h1>

      <div className="input-form">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyPress={handleInputKeyPress}
          placeholder="新しいタスクを入力..."
        />
        <button className="add-button" onClick={handleAddTodo}>
          追加
        </button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggleComplete(todo.id)}
            />
            <span>{todo.text}</span>
            {/* <button className="delete-button" onClick={() => handleDeleteTodo(todo.id)}>
              削除
            </button> */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;