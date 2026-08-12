import React from 'react';
import AboutUs from '../components/AboutUs';
import Agents from '../components/Agents';

export default function ContactPage() {
  return (
    <div className="pt-24 flex-grow bg-white">
      <AboutUs />
      <Agents />
    </div>
  );
}
