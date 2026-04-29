// pages/Packages.jsx
import React, { useState } from 'react';
import './Packages.css';

const Packages = () => {
  const [filter, setFilter] = useState('all');

  const packages = [
    { id: 1, name: 'Jagannath Temple', duration: '7 Days', price: '15,099', destinations: 'Puri, Odisha', type: 'premium', image: 'https://www.tripsavvy.com/thmb/CqvMyrnnVy5fNLFYTr5zW13s-XE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/_DSC0713_Snapseed_Darkroom-819d0b229974460e8141622c4494e2ed.jpg', features: ['5-star hotels', 'Private tours', 'Gourmet meals', 'Airport transfers'] },
    { id: 2, name: 'Taj Mahal', duration: '8 Days', price: '11,299', destinations: 'Agra, Delhi', type: 'standard', image: 'https://www.thoughtco.com/thmb/mvzDYqXzP4T_D7JfMTsWm5GgDZA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/sunrise-at-taj-mahal--agra--uttar-pradash--india-583682538-5b91840bc9e77c0050bdc67b.jpg', features: ['Beach resorts', 'Spa treatment', 'Water sports', 'All meals'] },
    { id: 3, name: 'Kedarnath', duration: '15 Days', price: '21,199', destinations: 'Kedarnath, Uttarkhand', type: 'premium', image: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Kedarnath_Temple_in_Rainy_season.jpg', features: ['Cultural tours', 'Local guides', 'Street food tours', 'Temple visits'] },
    { id: 4, name: 'Ladakh', duration: '8 Days', price: '12,499', destinations: 'lay, Kashmir', type: 'luxury', image: 'https://imgcld.yatra.com/ytimages/image/upload/v1517480778/AdvNation/ANN_DES95/ann_top_Ladakh_buV00Q.jpg', features: ['Game drives', 'Luxury lodges', 'Wildlife experts', 'Sunset dinners'] },
    { id: 5, name: 'Rameswaram', duration: '14 Days', price: '12,899', destinations: 'TamilNadu', type: 'premium', image: 'https://www.chardham-pilgrimage-tour.com/assets/images/rameshwaram-chardham-temple-02.webp', features: ['City tours', 'Helicopter ride', 'Show tickets', 'Shopping guides'] },
    { id: 6, name: 'India gate', duration: '8 Days', price: '5,899', destinations: 'Delhi', type: 'budget', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEXpQ_htDK8I0ApCT30DTqLxwd50bjxSf4Nw&s', features: ['Hostel stays', 'Public transport', 'Local guides', 'Basic meals'] },
  ];

  const filteredPackages = filter === 'all' ? packages : packages.filter(pkg => pkg.type === filter);

  return (
    <div className="packages-page">
      <div className="packages-header">
        <h1>Our Travel Packages</h1>
        <p>Choose the perfect journey for your next adventure</p>
      </div>

      <div className="container">
        <div className="package-filters">
          <button className={`filter-pill ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All Packages</button>
          <button className={`filter-pill ${filter === 'budget' ? 'active' : ''}`} onClick={() => setFilter('budget')}>Budget</button>
          <button className={`filter-pill ${filter === 'standard' ? 'active' : ''}`} onClick={() => setFilter('standard')}>Standard</button>
          <button className={`filter-pill ${filter === 'premium' ? 'active' : ''}`} onClick={() => setFilter('premium')}>Premium</button>
          <button className={`filter-pill ${filter === 'luxury' ? 'active' : ''}`} onClick={() => setFilter('luxury')}>Luxury</button>
        </div>

        <div className="packages-grid">
          {filteredPackages.map(pkg => (
            <div className="package-card" key={pkg.id}>
              <div className="package-image">
                <img src={pkg.image} alt={pkg.name} />
                <div className="package-badge">{pkg.type.toUpperCase()}</div>
              </div>
              <div className="package-content">
                <h3>{pkg.name}</h3>
                <p className="package-duration">✈️ {pkg.duration}</p>
                <p className="package-destinations">📍 {pkg.destinations}</p>
                <div className="package-features">
                  {pkg.features.slice(0, 3).map((feature, idx) => (
                    <span key={idx} className="feature-tag">✓ {feature}</span>
                  ))}
                </div>
                <div className="package-footer">
                  <div className="package-price">{pkg.price}</div>
                  <button className="btn-book-now">Book Now →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;