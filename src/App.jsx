import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Game from './pages/Game';
import PlayerDevelopment from './pages/PlayerDevelopment';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/game" element={
            <>
              <Header />
              <main className="flex-grow">
                <Game />
              </main>
              <Footer />
            </>
          } />
          <Route path="/development" element={
            <>
              <Header />
              <main className="flex-grow">
                <PlayerDevelopment />
              </main>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;