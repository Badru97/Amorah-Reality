import React, { useState } from 'react';
import Hero from '../components/Hero';
import BrandStrip from '../components/BrandStrip';
import IntroStats from '../components/IntroStats';
import LatestProperties from '../components/LatestProperties';
import Curations from '../components/Curations';
import ShortStays from '../components/ShortStays';
import NewDevelopments from '../components/NewDevelopments';
import Neighborhoods from '../components/Neighborhoods';
import AboutUs from '../components/AboutUs';
import Agents from '../components/Agents';
import Blog from '../components/Blog';
import Testimonials from '../components/Testimonials';
import { useOutletContext } from 'react-router-dom';

export default function HomePage() {
  const { propertyFilter } = useOutletContext<{ propertyFilter: any }>();

  return (
    <div className="flex-grow">
      {/* Section 1: Hero view */}
      <Hero />
      {/* Section 2: Horizon brand strip (continuous infinite auto-marquee left) */}
      <BrandStrip />
      {/* Section 3: Intro & counters (with count-up numbers visible in view) */}
      <IntroStats />
      {/* Section 4: Latest properties grids, filter parameters & double-row reverse marquees */}
      <LatestProperties externalFilter={propertyFilter} />
      {/* Section 5: Handcrafted visual curations */}
      <Curations />
      {/* Section 6: Short stay lets manual carousel */}
      <ShortStays />
      {/* Section 7: Immersive off-plan spotlight cards */}
      <NewDevelopments />
      {/* Section 8: Neighborhood listings grid */}
      <Neighborhoods />
      {/* Section 9: Story narrator & bespoke media video player */}
      <AboutUs />
      {/* Section 10: Neighborhood specialists and contact coordinates */}
      <Agents />
      {/* Section 11: Real estate market insight blogs */}
      <Blog />
      {/* Section 12: Asymmetric reviews masonry grid */}
      <Testimonials />
    </div>
  );
}
