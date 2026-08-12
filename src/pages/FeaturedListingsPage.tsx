import React from 'react';
import LatestProperties from '../components/LatestProperties';
import { useOutletContext } from 'react-router-dom';

export default function FeaturedListingsPage() {
  const { propertyFilter } = useOutletContext<{ propertyFilter: any }>();
  return (
    <div className="pt-24 flex-grow">
      <LatestProperties externalFilter={propertyFilter} />
    </div>
  );
}
