import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RoomListPage } from './pages/RoomList/RoomListPage';
import { RoomDetailPage } from './pages/RoomDetail/RoomDetailPage';
import { BlogPage } from './pages/Blog/BlogPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoomListPage />} />
        <Route path="/room/:id" element={<RoomDetailPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
