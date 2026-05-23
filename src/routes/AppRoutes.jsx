import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Packages from '../pages/Packages';
import PackageDetails from '../pages/PackageDetails';
import Honeymoon from '../pages/Honeymoon';
import Family from '../pages/Family';
import Luxury from '../pages/Luxury';
import Budget from '../pages/Budget';
import Houseboats from '../pages/Houseboats';
import CarRental from '../pages/CarRental';
import Gallery from '../pages/Gallery';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';

const AppRoutes = () => (
  <Routes>
    <Route element={<MainLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/packages" element={<Packages />} />
      <Route path="/packages/:slug" element={<PackageDetails />} />
      <Route path="/honeymoon" element={<Honeymoon />} />
      <Route path="/family" element={<Family />} />
      <Route path="/luxury" element={<Luxury />} />
      <Route path="/budget" element={<Budget />} />
      <Route path="/houseboats" element={<Houseboats />} />
      <Route path="/car-rental" element={<CarRental />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export default AppRoutes;
