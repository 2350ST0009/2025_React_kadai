// src/components/TodoApp.js

import React, { useState, useEffect } from 'react';
// import './TodoApp.css'; // ← この行を削除

// MUIのインポート
import {
  Box,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  Checkbox,
  IconButton,
  createTheme,
  ThemeProvider,
  Paper
} from '@mui/material';
// アイコンのインポート
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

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
      {/* .todo-container の代わり */}
      <Box sx={{ maxWidth: 800, margin: 'auto' }}>
        
        <Typography variant="h4" component="h1" align="center" gutterBottom sx={{ fontWeight: 'bold' }}>
          Todoアプリ
        </Typography>
        
        {/* .input-form の代わり */}
        <Paper
          component="form"
          elevation={2}
          onSubmit={(e) => { e.preventDefault(); handleAddTodo(); }}
          sx={{
            display: 'flex',
            gap: 2,
            mb: 3,
            p: 2,
            borderRadius: 2
          }}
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
            InputLabelProps={{ shrink: true }} // ラベルが常に見えるように
            sx={{ minWidth: 150 }}
          />
          <Button type="submit" variant="contained" color="primary" sx={{ py: 1.5, px: 3 }}>
            追加
          </Button>
        </Paper>

        {/* .list-header の代わり */}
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
        <List sx={{ width: '100%' }}>
          {displayedTodos.map((todo) => (
            <Paper
              key={todo.id}
              elevation={1}
              component="li" // Listの子要素としてliの役割を持たせる
              sx={{
                flexDirection: 'column',
                alignItems: 'stretch',
                borderRadius: 2,
                mb: 1.5,
                p: 2,
                transition: 'background-color 0.3s',
                ...(todo.completed && {
                  bgcolor: '#f5f5f5', // 完了済みの色
                }),
              }}
            >
              {/* .todo-item-main の代わり */}
              <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                <Checkbox
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo.id)}
                />
                <Typography
                  sx={{
                    flexGrow: 1,
                    mx: 1.5,
                    fontSize: '1.1rem',
                    ...(todo.completed && {
                      textDecoration: 'line-through',
                      color: 'text.secondary',
                    }),
                  }}
                >
                  {todo.text}
                </Typography>
                <IconButton color="error" onClick={() => handleDeleteTodo(todo.id)}>
                  <DeleteIcon />
                </IconButton>
              </Box>
              
              {/* .todo-item-date の代わり */}
              {todo.date && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ pl: '42px', mb: 1 }} // チェックボックスの分インデント
                >
                  期日: {todo.date}
                </Typography>
              )}

              {/* .sub-todo-list の代わり */}
              <List dense sx={{ pl: '42px', width: '100%', pt: 0, pb: 0 }}>
                {todo.subTodos.map((subTodo) => (
                  <ListItem key={subTodo.id} disableGutters>
                    <Checkbox
                      size="small"
                      checked={subTodo.completed}
                      onChange={() => handleToggleComplete(todo.id, subTodo.id)}
                    />
                    <Typography
                      sx={{
                        flexGrow: 1,
                        fontSize: '0.95rem',
                        ...(subTodo.completed && {
                          textDecoration: 'line-through',
                          color: 'text.secondary',
                        }),
                      }}
                    >
                      {subTodo.text}
                    </Typography>
                    <IconButton size="small" color="error" onClick={() => handleDeleteTodo(todo.id, subTodo.id)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </ListItem>
                ))}
              </List>

              {/* .add-sub-todo-form の代わり */}
              <Box
                component="form"
                onSubmit={(e) => { e.preventDefault(); handleAddSubTodo(todo.id); }}
                sx={{ 
                  display: 'flex', 
                  gap: 1, 
                  pl: '42px', 
                  mt: 1.5
                }}
              >
                <TextField
                  label="サブタスクを追加..."
                  variant="standard" // シンプルな下線のみの入力欄
                  size="small"
                  value={subTaskInputs[todo.id] || ''}
                  onChange={(e) => handleSubTaskInputChange(todo.id, e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSubTodo(todo.id)}
                  sx={{ flexGrow: 1 }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="success"
                  size="small"
                  sx={{ minWidth: 'auto', px: 1, borderRadius: '50%' }}
                >
                  <AddIcon />
                </Button>
              </Box>
            </Paper>
          ))}
        </List>
      </Box>
    </ThemeProvider>
  );
}

export default TodoApp;