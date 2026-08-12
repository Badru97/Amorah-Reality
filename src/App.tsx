import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { CurrencyProvider } from './context/CurrencyContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HomePage from './pages/HomePage';
import NeighborhoodPage from './pages/NeighborhoodPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import AboutPage from './pages/AboutPage';
import AgentsPage from './pages/AgentsPage';
import FeaturedListingsPage from './pages/FeaturedListingsPage';
import NeighborhoodsIndexPage from './pages/NeighborhoodsIndexPage';
import NewDevelopmentsPage from './pages/NewDevelopmentsPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';

function Layout() {
  const [propertyFilter, setPropertyFilter] = useState<{ status?: 'For Sale' | 'For Rent' | 'All' }>({});

  const handleFilterChange = (newFilters: { status?: 'For Sale' | 'For Rent' | 'All' }) => {
    setPropertyFilter(newFilters);
  };

  return (
    <div className="bg-white min-h-screen font-sans text-navy-950 flex flex-col antialiased">
      <Navbar onFilterChange={handleFilterChange} />
      <main className="flex-grow">
        <Outlet context={{ propertyFilter }} />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="featured-listings" element={<FeaturedListingsPage />} />
            <Route path="neighborhoods" element={<NeighborhoodsIndexPage />} />
            <Route path="neighborhoods/:slug" element={<NeighborhoodPage />} />
            <Route path="new-developments" element={<NewDevelopmentsPage />} />
            <Route path="property/:slug" element={<PropertyDetailPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="agents" element={<AgentsPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </Router>
    </CurrencyProvider>
  );
}
