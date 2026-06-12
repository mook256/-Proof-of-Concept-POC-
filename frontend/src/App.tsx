import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from './theme';
import MainLayout from './layouts/MainLayout';
import RequestListPage from './pages/RequestListPage';
import RequestCreatePage from './pages/RequestCreatePage';
import RequestEditPage from './pages/RequestEditPage';

export default function App(): React.JSX.Element {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleToggleTheme = (): void => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <BrowserRouter>
        <MainLayout onToggleTheme={handleToggleTheme} isDarkMode={isDarkMode}>
          <Routes>
            <Route path="/" element={<RequestListPage />} />
            <Route path="/requests/new" element={<RequestCreatePage />} />
            <Route path="/requests/:id/edit" element={<RequestEditPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}
