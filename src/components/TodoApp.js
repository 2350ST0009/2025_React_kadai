// src/components/TodoApp.js

import React, { useState, useEffect } from 'react';

// MUIのインポート
import {
  Box,
  Typography,
  TextField,
  Button,
  List,
  // Checkbox, IconButton, Paper (TodoItemに移動)
  createTheme,
  ThemeProvider,
  Paper
} from '@mui/material';
// アイコンのインポート (TodoItemに移動)
// import DeleteIcon from '@mui/icons-material/Delete';
// import AddIcon from '@mui/icons-material/Add';

// 新しく作成したTodoItemをインポート
import TodoItem from './TodoItem'; 

// Todoページ用のローカルテーマ（元のCSSの色を再現）
const todoTheme = createTheme({
  palette: {
    primary: {
      main: '#1a73e8', // Google Blue (追加ボタン)
    },
    secondary: {
      main: '#6c757d', // グレー (ソートボタン)
    },
    error: {
      main: '#f44336', // Red (削除ボタン)
    },
    success: {
      main: '#4CAF50', // Green (サブタスク追加)
    },
  },
});

function TodoApp() {
  // --- ▼▼ ロジック部分は変更なし ▼▼ ---
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        const parsedTodos = JSON.parse(savedTodos);
        // 念のため、古いデータでもsubTodosがundefinedにならないようにする
        return parsedTodos.map(todo => ({
          ...todo,
          subTodos: todo.subTodos || [],
        }));
      } catch (e) { return []; }
    }
    return [];
  });
  const [inputValue, setInputValue] = useState('');
  const [inputDate, setInputDate] = useState('');
  const [subTaskInputs, setSubTaskInputs] = useState({});
  const [completionSortActive, setCompletionSortActive] = useState(false);
  const [dateSortActive, setDateSortActive] = useState(false);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleInputChange = (e) => setInputValue(e.target.value);
  const handleDateChange = (e) => setInputDate(e.target.value);
  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;
    const newTodo = { id: Date.now(), text: inputValue, completed: false, date: inputDate, subTodos: [] };
    setTodos([...todos, newTodo]);
    setInputValue('');
    setInputDate('');
  };
  const handleSubTaskInputChange = (parentId, value) => setSubTaskInputs({ ...subTaskInputs, [parentId]: value });
  const handleAddSubTodo = (parentId) => {
    const subTaskText = subTaskInputs[parentId] || '';
    if (subTaskText.trim() === '') return;
    const newTodos = todos.map(todo => {
      if (todo.id === parentId) {
        const newSubTodo = { id: Date.now(), text: subTaskText, completed: false };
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
            if (sub.id === subTodoId) newSub.completed = !sub.completed;
            if (!newSub.completed) allSubTasksCompleted = false;
            return newSub;
          });
          newParentTodo.completed = newParentTodo.subTodos.length > 0 && allSubTasksCompleted;
        } else {
          const newCompletedState = !todo.completed;
          newParentTodo.completed = newCompletedState;
          newParentTodo.subTodos = todo.subTodos.map(sub => ({ ...sub, completed: newCompletedState }));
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
          return { ...todo, subTodos: todo.subTodos.filter(sub => sub.id !== subTodoId) };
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
  // --- ▲▲ ロジック部分は変更なし ▲▲ ---

  return (
    <ThemeProvider theme={todoTheme}>
      <Box sx={{ maxWidth: 800, margin: 'auto' }}>
        
        <Typography variant="h4" component="h1" align="center" gutterBottom sx={{ fontWeight: 'bold' }}>
          Todoアプリ
        </Typography>
        
        <Paper
          component="form"
          elevation={2}
          onSubmit={(e) => { e.preventDefault(); handleAddTodo(); }}
          sx={{ display: 'flex', gap: 2, mb: 3, p: 2, borderRadius: 2 }}
        >
          <TextField
            label="新しいタスク"
            variant="outlined"
            value={inputValue}
            onChange={handleInputChange}
            sx={{ flexGrow: 1 }}
          />
          <TextField
            type="date"
            value={inputDate}
            onChange={handleDateChange}
            InputLabelProps={{ shrink: true }}
            sx={{ minWidth: 150 }}
          />
          <Button type="submit" variant="contained" color="primary" sx={{ py: 1.5, px: 3 }}>
            追加
          </Button>
        </Paper>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mb: 2 }}>
          <Button
            variant={completionSortActive ? 'contained' : 'outlined'}
            color="secondary"
            onClick={handleToggleCompletionSort}
          >
            未完了を上に
          </Button>
          <Button
            variant={dateSortActive ? 'contained' : 'outlined'}
            color="secondary"
            onClick={handleToggleDateSort}
          >
            日付順に並べる
          </Button>
        </Box>

        {/* .todo-list の代わり */}
        {/* ulタグに変更し、デフォルトのスタイルをリセット */}
        <List component="ul" sx={{ width: '100%', p: 0 }}>
          {displayedTodos.map((todo) => (
            // ▼▼▼ ここを `TodoItem` コンポーネントに置き換える ▼▼▼
            <TodoItem
              key={todo.id}
              todo={todo}
              subTaskInput={subTaskInputs[todo.id] || ''}
              onToggleComplete={handleToggleComplete}
              onDeleteTodo={handleDeleteTodo}
              onSubTaskInputChange={handleSubTaskInputChange}
              onAddSubTodo={handleAddSubTodo}
            />
            // ▲▲▲ ここまでが `TodoItem` コンポーネント ▲▲▲
          ))}
        </List>
      </Box>
    </ThemeProvider>
  );
}

export default TodoApp;