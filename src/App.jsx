import { BrowserRouter, Routes, Route } from 'react-router';
import { useAuth } from './context/AuthContext';

import './index.css';

import './fonts/ferry.otf';
import './fonts/InterRegular.ttf';
import './fonts/InterMedium.ttf';
import './fonts/InterBold.ttf';

import Header from './components/Header/Header';
import MainPage from './pages/MainPage/MainPage';
import Footer from './components/Footer/Footer';
import AuthPage from './pages/AuthPage/AuthPage';
import SearchPage from './pages/SearchPage/SearchPage';
import ResultsPage from './pages/ResultsPage/ResultsPage';

function App() {
    const { isAuthorized } = useAuth();

    return (
            <BrowserRouter>
                <div className="container">
                    <Header />
                    <Routes>
                        <Route path="/" element={<MainPage />} />
                        <Route path="/auth" element={<AuthPage />} />
                        <Route path="/search" element={isAuthorized ? <SearchPage /> : <AuthPage redirectBack="/search" />} />
                        <Route path="/results" element={isAuthorized ? <ResultsPage /> : <AuthPage redirectBack="/results" />} />
                    </Routes>
                    <Footer />
                </div>
            </BrowserRouter>
    );
}

export default App;

