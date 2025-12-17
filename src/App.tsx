import { useState } from 'react';
import { HomePage } from './pages/HomePage';
import { GeometryPage } from './pages/GeometryPage';
import { VSEPRPage } from './pages/VSEPRPage';

export default function App() {
  const [page, setPage] = useState(1);

  const handleNavigate = (newPage: number) => {
    setPage(newPage);
  };

  if (page === 1) {
    return <HomePage onNavigate={handleNavigate} />;
  }

  if (page === 2) {
    return <GeometryPage onNavigate={handleNavigate} />;
  }

  return <VSEPRPage onNavigate={handleNavigate} />;
}
