// src/components/TodoItem.js

import React from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  Checkbox,
  IconButton,
  Paper
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

// TodoAppから必要な props をすべて受け取る
function TodoItem({
  todo,
  subTaskInput,
  onToggleComplete,
  onDeleteTodo,
  onSubTaskInputChange,
  onAddSubTodo
}) {

  // サブタスク追加のEnterキー対応
  const handleSubTaskKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // フォーム全体の送信を防ぐ
      onAddSubTodo(todo.id);
    }
  };

  return (
    <Paper
      elevation={1}
      component="li" // Listの子要素としてliの役割を持たせる
      sx={{
        flexDirection: 'column',
        alignItems: 'stretch',
        borderRadius: 2,
        mb: 1.5,
        p: 2,
        listStyle: 'none', // ul/liのデフォルトスタイルを無効化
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
          onChange={() => onToggleComplete(todo.id)}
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
        <IconButton color="error" onClick={() => onDeleteTodo(todo.id)}>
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
        {todo.subTodos && todo.subTodos.map((subTodo) => (
          <ListItem key={subTodo.id} disableGutters>
            <Checkbox
              size="small"
              checked={subTodo.completed}
              onChange={() => onToggleComplete(todo.id, subTodo.id)}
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
            <IconButton size="small" color="error" onClick={() => onDeleteTodo(todo.id, subTodo.id)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </ListItem>
        ))}
      </List>

      {/* .add-sub-todo-form の代わり */}
      <Box
        component="form"
        onSubmit={(e) => { e.preventDefault(); onAddSubTodo(todo.id); }}
        sx={{ 
          display: 'flex', 
          gap: 1, 
          pl: '42px', 
          mt: 1.5
        }}
      >
        <TextField
          label="サブタスクを追加..."
          variant="standard"
          size="small"
          value={subTaskInput} // 親から渡された入力値を使用
          onChange={(e) => onSubTaskInputChange(todo.id, e.target.value)}
          onKeyPress={handleSubTaskKeyPress}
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
  );
}

export default TodoItem;