import React, { useState, useEffect } from 'react';
import './TodoApp.css'; // CSSのインポートパスを修正

// 関数名を App から TodoApp に変更
function TodoApp() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [inputValue, setInputValue] = useState('');
  const [inputDate, setInputDate] = useState('');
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

  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      date: inputDate,
      subTodos: [], 
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
    setInputDate('');
  };

  const handleSubTaskInputChange = (parentId, value) => {
    setSubTaskInputs({
      ...subTaskInputs,
      [parentId]: value,
    });
  };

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
        return { ...todo, subTodos: [...todo.subTodos, newSubTodo] };
      }
      return todo;
    });
    setTodos(newTodos);
    handleSubTaskInputChange(parentId, '');
  };

  const handleToggleComplete = (parentId, subTodoId = null) => {
    const newTodos = todos.map(todo => {
      if (todo.id === parentId) {
        let newParentTodo = { ...todo };

        if (subTodoId) {
          let allSubTasksCompleted = true;
          newParentTodo.subTodos = todo.subTodos.map(sub => {
            let newSub = { ...sub };
            if (sub.id === subTodoId) {
              newSub.completed = !sub.completed;
            }
            if (!newSub.completed) {
              allSubTasksCompleted = false;
            }
            return newSub;
          });
          
          newParentTodo.completed = newParentTodo.subTodos.length > 0 && allSubTasksCompleted;

        } else {
          const newCompletedState = !todo.completed;
          newParentTodo.completed = newCompletedState;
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
      newTodos = todos.map(todo => {
        if (todo.id === parentId) {
          const filteredSubTodos = todo.subTodos.filter(sub => sub.id !== subTodoId);
          return { ...todo, subTodos: filteredSubTodos };
        }
        return todo;
      });
    } else {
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

// export default の名前も変更
export default TodoApp;