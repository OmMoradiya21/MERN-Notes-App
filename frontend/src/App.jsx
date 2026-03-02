import { Routes, Route } from 'react-router';
import { Homepage } from './pages/Homepage';
import { Createpage } from './pages/Createpage';
import { NoteDetailPage } from './pages/NoteDetailPage';

export default function App() {
  return (
    <div data-theme="forest" className="min-h-screen bg-black">
       
      <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/create' element={<Createpage />} />
          <Route path='/note/:id' element={<NoteDetailPage />} />
      </Routes>
    </div>
  );
};