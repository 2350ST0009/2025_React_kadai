// src/components/CountUpApp.js

import React, { useState } from 'react';
// import './CountUpApp.css'; // ← この行を削除

// MUIのインポート
import {
  Typography,
  Button,
  ButtonGroup,
  ThemeProvider,
  createTheme,
  Paper
} from '@mui/material';

// カウンターページ用のローカルテーマ（元のCSSの色を再現）
const counterTheme = createTheme({
  palette: {
    primary: {
      main: '#1a73e8', // Google Blue (カウント表示)
    },
    success: {
      main: '#4CAF50', // Green (カウントアップ)
    },
    error: {
      main: '#f44336', // Red (カウントダウン)
    },
  },
});

function CountUpApp() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <ThemeProvider theme={counterTheme}>
      {/* Paperコンポーネントでカード風のデザインに */}
      <Paper 
        elevation={3} 
        sx={{
          // .counter-container のスタイル
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: 4, // 内部の余白
          borderRadius: 2, // 角丸
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom>
          カウントアップアプリ
        </Typography>
        
        {/* .count-display のスタイル */}
        <Typography
          variant="h1"
          sx={{
            fontWeight: 'bold',
            color: 'primary.main', // テーマの 'primary.main' を使用
            my: 3,
            padding: '10px 20px',
            bgcolor: 'white',
            borderRadius: '10px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            minWidth: 150,
          }}
        >
          {count}
        </Typography>
        
        {/* .button-group の代わり */}
        <ButtonGroup variant="contained" size="large">
          <Button 
            color="error" // テーマの 'error.main' を使用
            onClick={decrement} 
            sx={{ padding: '12px 25px', fontSize: '1.1rem' }}
          >
            カウントダウン
          </Button>
          
          <Button 
            color="success" // テーマの 'success.main' を使用
            onClick={increment} 
            sx={{ padding: '12px 25px', fontSize: '1.1rem' }}
          >
            カウントアップ
          </Button>
        </ButtonGroup>
      </Paper>
    </ThemeProvider>
  );
}

export default CountUpApp;