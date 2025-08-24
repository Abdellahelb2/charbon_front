import 'bootstrap/dist/css/bootstrap.min.css';
import MainPage from "./components/MainPage";
import CustomNavbar from './components/Navbar/CustomNavbar';
import Footer from './components/Footer/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from "./pages/Login/LoginPage";
import Register from "./pages/Register/Register";
import ResetPassword from "./pages/Password/ResetPassword";
import Profile from "./pages/Profile/Profile"
import About from "./pages/About/About"
import RegisterAcheteur from "./pages/RegisterAcheteur/RegisterAcheteur"
import ModifyProfile from "./pages/ModifyProfile/ModifyProfile";
import Annonces from "./pages/Annonces/Annonces";
import BuyerDashboard from "./pages/Buyer/BuyerDashboard";
import DownloadDocument from "./pages/Buyer/DownloadDocument";
import ReserveLot from "./pages/Buyer/ReserveLot";
import SalesList from "./pages/Buyer/SalesList";
import MyReservations from "./pages/Buyer/MyReservations";


function App() {
      return (
          <Router>
              <CustomNavbar />
              <Routes>
                  <Route path="/" element={<MainPage />} />
                  <Route path="/LoginPage" element={<LoginPage />} />
                  <Route path="/Register" element={<Register />} />
                  <Route path="/ResetPassword" element={<ResetPassword />} />
                  <Route path="/Profile" element={<Profile />} />
                  <Route path="/About" element={<About />} />
                  <Route path="/ModifyProfile" element={<ModifyProfile />} />
                  <Route path="/RegisterAcheteur" element={<RegisterAcheteur />} />
                  <Route path="/BuyerDashboard" element={<BuyerDashboard />} />
                  <Route path="/DownloadDocument" element={<DownloadDocument />} />
                  <Route path="/ReserveLot" element={<ReserveLot />} />
                  <Route path="/SalesList" element={<SalesList />} />
                  <Route path="/MyReservations" element={<MyReservations />} />
                  <Route path="/Annonces" element={<Annonces />} />

              </Routes>
              <Footer />
          </Router>
      );
    }

    export default App;
