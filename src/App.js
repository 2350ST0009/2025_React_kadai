// src/App.js

import React from 'react';
// Routes, Route はそのままに、Link を react-router-dom からインポートし直します
import { Routes, Route, Link as RouterLink } from 'react-router-dom';
import TodoApp from './components/TodoApp.js';
import CountUpApp from './components/CountUpApp.js';

// MUIのインポート
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
  ThemeProvider,
  createTheme,
  CssBaseline
} from '@mui/material';

// アプリ全体のベーステーマ
const theme = createTheme({
  palette: {
    // ヘッダーの色などを定義
    primary: {
      main: '#24292e', // GitHub風のダークな色
    },
    background: {
      default: '#f0f4f8', // 全体の背景色
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      {/* CssBaselineでブラウザのデフォルトスタイルをリセット＆背景色を適用 */}
      <CssBaseline />
      
      {/* MUIのヘッダー（ナビゲーションバー） */}
      <AppBar position="static">
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              React 課題アプリ
            </Typography>
            
            {/* ナビゲーションボタン */}
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button 
                component={RouterLink} 
                to="/todo" 
                color="inherit"
              >
                Todoアプリ
              </Button>
              <Button 
                component={RouterLink} 
                to="/countup" 
                color="inherit"
              >
                カウントアップ
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* ページコンテンツ表示領域 */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Routes>
          {/* デフォルト（"/"）はTodoアプリにリダイレクト */}
          <Route path="/" element={<TodoApp />} />
          <Route path="/todo" element={<TodoApp />} />
          <Route path="/countup" element={<CountUpApp />} />
        </Routes>
      </Container>
    </ThemeProvider>
  );
}

export default App;