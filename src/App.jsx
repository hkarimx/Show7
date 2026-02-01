import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Tv from './pages/Tv';
import Search from './pages/Search';
import Detail from './pages/Detail';
import Favorites from './pages/Favorites';
import TopRated from './pages/TopRated';
import Footer from './components/Footer';

const App = () => {
    return (
        <div className="app">
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/movies" element={<Movies />} />
                    <Route path="/tv" element={<Tv />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/title/:type/:id" element={<Detail />} />
                    <Route path="/favorites" element={<Favorites />} />
                    <Route path="/top-rated" element={<TopRated />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
};

export default App;
