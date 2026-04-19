import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RoomListPage } from './pages/RoomList/RoomListPage';
import { RoomDetailPage } from './pages/RoomDetail/RoomDetailPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<Navigate to="/rooms" replace />} />
          <Route path="/rooms" element={<RoomListPage />} />
          <Route path="/rooms/:id" element={<RoomDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
