import './App.css';
//
import CardInfoBox from './components/Card_info_box';
import Aboutus from './components/pages/Aboutus/Aboutus';
import Contact from './components/pages/Contact';
import FaQ from './components/pages/FaQ';
import Footer from './components/pages/Footer';
import Home from './components/pages/Home';
import Navbar from './components/pages/Navbar';
import Product from './components/pages/Product';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JoinTeam from './components/pages/Join our team/Join_team';

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products/:productName' element={<Product />} />
          <Route path='/products' element={<Product />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/aboutus' element={<Aboutus />} />
          <Route path='/FAQ' element={<FaQ />} />
          <Route path='/Join-our-team' element={<JoinTeam />} />

        </Routes>
        {/* <Card />   */}
        <CardInfoBox />
        <Footer />
      </Router>
    </div>
  );
}

export default App;
