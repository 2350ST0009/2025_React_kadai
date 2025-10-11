import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [inputValue, setInputValue] = useState('');
  // 並べ替え機能の状態を管理するステート
  const [isSortingActive, setIsSortingActive] = useState(false);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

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

  // 並べ替えボタンの状態を切り替える関数
  const handleToggleSort = () => {
    setIsSortingActive(!isSortingActive);
  };

  // 表示用のタスクリストを準備
  // isSortingActiveがtrueならソートし、falseなら元の順番のまま
  const displayedTodos = isSortingActive
    ? [...todos].sort((a, b) => a.completed - b.completed)
    : todos;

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

      {/* 並べ替えボタンとリストのヘッダー */}
      <div className="list-header">
        <button className="sort-button" onClick={handleToggleSort}>
          {isSortingActive ? '標準の並び順にする' : 'チェックありを後ろにする'}
        </button>
      </div>

      <ul className="todo-list">
        {/* 表示用のリスト(displayedTodos)をmapで展開 */}
        {displayedTodos.map((todo) => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggleComplete(todo.id)}
            />
            <span>{todo.text}</span>
            <button className="delete-button" onClick={() => handleDeleteTodo(todo.id)}>
              削除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;