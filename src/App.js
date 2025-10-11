import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [inputValue, setInputValue] = useState('');
  // 日付入力フィールドの状態を管理するstateを追加
  const [inputDate, setInputDate] = useState('');
  
  // 2種類の並べ替えの状態を管理するstate
  const [completionSortActive, setCompletionSortActive] = useState(false);
  const [dateSortActive, setDateSortActive] = useState(false);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  
  // 日付入力フィールドの変更をハンドルする関数
  const handleDateChange = (e) => {
    setInputDate(e.target.value);
  };

  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      // 新しいTodoオブジェクトに日付を追加
      date: inputDate, 
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
    // 日付フィールドもクリア
    setInputDate('');
  };

  const handleInputKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  const handleToggleComplete = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  const handleDeleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  // チェック順の並べ替えを切り替える関数
  const handleToggleCompletionSort = () => {
    const newSortState = !completionSortActive;
    setCompletionSortActive(newSortState);
    // 日付ソートが有効な場合は無効にする
    if (newSortState) {
      setDateSortActive(false);
    }
  };

  // 日付順の並べ替えを切り替える関数
  const handleToggleDateSort = () => {
    const newSortState = !dateSortActive;
    setDateSortActive(newSortState);
    // チェック順ソートが有効な場合は無効にする
    if (newSortState) {
      setCompletionSortActive(false);
    }
  };
  
  // 表示用のタスクリストを準備
  let displayedTodos = [...todos];
  if (completionSortActive) {
    // チェックの有無でソート
    displayedTodos.sort((a, b) => a.completed - b.completed);
  } else if (dateSortActive) {
    // 日付でソート
    displayedTodos.sort((a, b) => {
      // 日付がないタスクは末尾に配置
      if (!a.date) return 1;
      if (!b.date) return -1;
      // 日付を比較
      return new Date(a.date) - new Date(b.date);
    });
  }
  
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
          className="task-input"
        />
        {/* 日付入力フィールドを追加 */}
        <input 
          type="date" 
          value={inputDate}
          onChange={handleDateChange}
          className="date-input"
        />
        <button className="add-button" onClick={handleAddTodo}>
          追加
        </button>
      </div>

      <div className="list-header">
        {/* ボタンのテキストとスタイルを状態に応じて変更 */}
        <button 
          className={`sort-button ${completionSortActive ? 'active' : ''}`} 
          onClick={handleToggleCompletionSort}
        >
          未完了を上に
        </button>
        <button 
          className={`sort-button ${dateSortActive ? 'active' : ''}`} 
          onClick={handleToggleDateSort}
        >
          日付順に並べる
        </button>
      </div>

      <ul className="todo-list">
        {displayedTodos.map((todo) => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <div className="todo-item-main">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleComplete(todo.id)}
              />
              <span>{todo.text}</span>
              <button className="delete-button" onClick={() => handleDeleteTodo(todo.id)}>
                削除
              </button>
            </div>
            {/* 日付が設定されていれば表示 */}
            {todo.date && (
              <div className="todo-item-date">
                期日: {todo.date}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;