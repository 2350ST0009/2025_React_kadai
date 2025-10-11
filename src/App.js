import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [inputValue, setInputValue] = useState('');
  const [inputDate, setInputDate] = useState('');
  // 各親タスクのサブタスク入力フィールドの状態を管理するstate
  const [subTaskInputs, setSubTaskInputs] = useState({});
  
  const [completionSortActive, setCompletionSortActive] = useState(false);
  const [dateSortActive, setDateSortActive] = useState(false);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  
  const handleDateChange = (e) => {
    setInputDate(e.target.value);
  };

  // 親タスクを追加する関数
  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      date: inputDate,
      // サブタスクを格納する配列を初期状態で追加
      subTodos: [], 
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
    setInputDate('');
  };

  // サブタスクの入力値をハンドルする関数
  const handleSubTaskInputChange = (parentId, value) => {
    setSubTaskInputs({
      ...subTaskInputs,
      [parentId]: value,
    });
  };

  // サブタスクを追加する関数
  const handleAddSubTodo = (parentId) => {
    const subTaskText = subTaskInputs[parentId] || '';
    if (subTaskText.trim() === '') return;

    const newTodos = todos.map(todo => {
      if (todo.id === parentId) {
        const newSubTodo = {
          id: Date.now(),
          text: subTaskText,
          completed: false,
        };
        // 既存のサブタスク配列に新しいサブタスクを追加
        return { ...todo, subTodos: [...todo.subTodos, newSubTodo] };
      }
      return todo;
    });
    setTodos(newTodos);
    // サブタスク入力欄をクリア
    handleSubTaskInputChange(parentId, '');
  };

  // 親タスクとサブタスクのチェック状態を切り替える関数
  const handleToggleComplete = (parentId, subTodoId = null) => {
    const newTodos = todos.map(todo => {
      if (todo.id === parentId) {
        // 操作対象の親タスクをコピー
        let newParentTodo = { ...todo };

        if (subTodoId) {
          // --- サブタスクのチェックボックスが操作された場合 ---
          let allSubTasksCompleted = true;
          newParentTodo.subTodos = todo.subTodos.map(sub => {
            let newSub = { ...sub };
            if (sub.id === subTodoId) {
              // 対象のサブタスクの完了状態を反転
              newSub.completed = !sub.completed;
            }
            // 1つでも未完了のサブタスクがあればフラグをfalseに
            if (!newSub.completed) {
              allSubTasksCompleted = false;
            }
            return newSub;
          });
          
          // 全てのサブタスクが完了していれば親タスクも完了状態にする
          newParentTodo.completed = newParentTodo.subTodos.length > 0 && allSubTasksCompleted;

        } else {
          // --- 親タスクのチェックボックスが操作された場合 ---
          const newCompletedState = !todo.completed;
          newParentTodo.completed = newCompletedState;
          // 親の変更に追従して、全てのサブタスクの状態を更新
          newParentTodo.subTodos = todo.subTodos.map(sub => ({
            ...sub,
            completed: newCompletedState,
          }));
        }
        return newParentTodo;
      }
      return todo;
    });
    setTodos(newTodos);
  };

  const handleDeleteTodo = (parentId, subTodoId = null) => {
    let newTodos;
    if (subTodoId) {
      // サブタスクを削除
      newTodos = todos.map(todo => {
        if (todo.id === parentId) {
          const filteredSubTodos = todo.subTodos.filter(sub => sub.id !== subTodoId);
          return { ...todo, subTodos: filteredSubTodos };
        }
        return todo;
      });
    } else {
      // 親タスク（とそれに含まれるサブタスク全て）を削除
      newTodos = todos.filter(todo => todo.id !== parentId);
    }
    setTodos(newTodos);
  };

  const handleToggleCompletionSort = () => {
    const newSortState = !completionSortActive;
    setCompletionSortActive(newSortState);
    if (newSortState) setDateSortActive(false);
  };

  const handleToggleDateSort = () => {
    const newSortState = !dateSortActive;
    setDateSortActive(newSortState);
    if (newSortState) setCompletionSortActive(false);
  };
  
  let displayedTodos = [...todos];
  if (completionSortActive) {
    displayedTodos.sort((a, b) => a.completed - b.completed);
  } else if (dateSortActive) {
    displayedTodos.sort((a, b) => {
      if (!a.date) return 1;
      if (!b.date) return -1;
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
          placeholder="新しいタスクを入力..."
          className="task-input"
        />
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
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <div className="todo-item-main">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleComplete(todo.id)}
              />
              <span className="todo-text">{todo.text}</span>
              <button className="delete-button" onClick={() => handleDeleteTodo(todo.id)}>
                削除
              </button>
            </div>
            {todo.date && (
              <div className="todo-item-date">
                期日: {todo.date}
              </div>
            )}

            {/* サブタスクリスト */}
            <ul className="sub-todo-list">
              {todo.subTodos.map(subTodo => (
                <li key={subTodo.id} className="sub-todo-item">
                  <input 
                    type="checkbox" 
                    checked={subTodo.completed}
                    onChange={() => handleToggleComplete(todo.id, subTodo.id)}
                  />
                  <span className="todo-text">{subTodo.text}</span>
                  <button className="delete-button sub-delete-button" onClick={() => handleDeleteTodo(todo.id, subTodo.id)}>
                    ×
                  </button>
                </li>
              ))}
            </ul>

            {/* サブタスク追加フォーム */}
            <div className="add-sub-todo-form">
              <input
                type="text"
                placeholder="サブタスクを追加..."
                value={subTaskInputs[todo.id] || ''}
                onChange={(e) => handleSubTaskInputChange(todo.id, e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddSubTodo(todo.id)}
              />
              <button onClick={() => handleAddSubTodo(todo.id)}>+</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;