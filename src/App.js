import './App.css';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import React, { useEffect } from 'react';
import { GameProvider } from './context/GameContext';
import Home from './pages/Home';
import RoomOne from './pages/RoomOne';
import NotFound from './pages/NotFound';
import Systems from './pages/Systems';
import RoomTwo from './pages/RoomTwo';
import RoomThree from './pages/RoomThree';
import RoomFour from './pages/RoomFour';
import RoomFive from './pages/RoomFive';
import Policy from './pages/Policy';
import { useGame } from './context/GameContext';
import AmbientAudio from './components/AmbientAudio';

function Layout({ children }) {
  useEffect(() => {
    try {
      if (localStorage.getItem('room2_completed') === '1') {
        document.body.classList.add('room3');
      } else {
        document.body.classList.remove('room3');
      }
    } catch {}
  }, []);

  return (
    <div className="App">
      <nav className="TopNav">
        <NavContent />
      </nav>
      <AmbientAudio />
      <div className="ContentWithSidebar">
        <main className="MainContent">
          {children}
        </main>
      </div>
    </div>
  );
}

function NavContent() {
  const { timerStarted } = useGame();
  return (
    <>
      <Link to="/">Escape</Link>
      <div className="RightNav">
        {!timerStarted ? (
          <>
            <Link to="/policy">Policy</Link>
            <Link to="/systems">Systems</Link>
          </>
        ) : (
          <>
            <Link to="/room-1">Room 1</Link>
            {localStorage.getItem('room1_completed') === '1' && <Link to="/room-2">Room 2</Link>}
            {localStorage.getItem('room2_completed') === '1' && <Link to="/room-3">Room 3</Link>}
            {localStorage.getItem('room3_completed') === '1' && <Link to="/room-4">Room 4</Link>}
            {localStorage.getItem('room4_opened') === '1' && <Link to="/room-5">Hidden Room</Link>}
          </>
        )}
      </div>
    </>
  );
}

function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/policy" element={<Policy />} />
            <Route path="/room-1" element={<Guarded><RoomOne /></Guarded>} />
            <Route path="/room-2" element={<Guarded><RoomTwo /></Guarded>} />
            <Route path="/room-3" element={<Guarded><RoomThree /></Guarded>} />
            <Route path="/room-4" element={<Guarded><RoomFour /></Guarded>} />
            <Route path="/room-5" element={<Guarded><RoomFive /></Guarded>} />
            {/* Hidden/undocumented systems route */}
            <Route path="/systems" element={<Systems />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </GameProvider>
  );
}

function Guarded({ children }) {
  const { timerStarted } = useGame();
  if (!timerStarted) {
    return <Navigate to="/policy" replace />;
  }
  return children;
}

export default App;
