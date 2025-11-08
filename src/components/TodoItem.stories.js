// src/components/TodoItem.stories.js

import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material';
import TodoItem from './TodoItem';

// MUIのテーマをStorybookでも適用するためにインポート
// (TodoApp.jsからテーマ定義をコピー)
const todoTheme = createTheme({
  palette: {
    primary: { main: '#1a73e8' },
    secondary: { main: '#6c757d' },
    error: { main: '#f44336' },
    success: { main: '#4CAF50' },
  },
});

// Storybookの基本設定
export default {
  title: 'TodoApp/TodoItem', // Storybookのサイドバーでの表示名
  component: TodoItem,
  // Storybookの画面全体をMUIテーマで囲む
  decorators: [
    (Story) => (
      <ThemeProvider theme={todoTheme}>
        <ul style={{ listStyle: 'none', padding: 0, width: '100%', maxWidth: 700 }}>
          <Story />
        </ul>
      </ThemeProvider>
    ),
  ],
  // コンポーネントが受け取る関数(props)をStorybookのActionsタブに連携
  argTypes: {
    onToggleComplete: { action: 'toggled' },
    onDeleteTodo: { action: 'deleted' },
    onSubTaskInputChange: { action: 'subtask input changed' },
    onAddSubTodo: { action: 'subtask added' },
  },
};

// --- 以下、コンポーネントの様々な「状態」を定義 ---

// 1. デフォルト（未完了）の状態
const Template = (args) => <TodoItem {...args} />;

export const Default = Template.bind({});
Default.args = {
  todo: {
    id: 1,
    text: 'デフォルトのタスク',
    completed: false,
    date: null,
    subTodos: [],
  },
  subTaskInput: '',
};

// 2. 完了済みの状態
export const Completed = Template.bind({});
Completed.args = {
  todo: {
    id: 2,
    text: '完了済みのタスク',
    completed: true,
    date: null,
    subTodos: [],
  },
  subTaskInput: '',
};

// 3. 日付とサブタスクがある状態
export const WithDateAndSubtasks = Template.bind({});
WithDateAndSubtasks.args = {
  todo: {
    id: 3,
    text: '金曜日に買い出し',
    completed: false,
    date: '2025-11-10',
    subTodos: [
      { id: 301, text: '牛乳', completed: true },
      { id: 302, text: '卵', completed: false },
    ],
  },
  subTaskInput: 'パン', // サブタスク入力欄に文字が入っている状態
};