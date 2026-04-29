// pages/Destinations.jsx
import React, { useState } from 'react';
import './Destinations.css';

const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('all');

  const destinations = [
    { id: 1, name: 'Jagannath Temple', country: 'India', continent: 'Asia', price: '15099', image: 'https://www.tripsavvy.com/thmb/CqvMyrnnVy5fNLFYTr5zW13s-XE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/_DSC0713_Snapseed_Darkroom-819d0b229974460e8141622c4494e2ed.jpg', rating: 4.8, description: 'City of Tample ' },
    { id: 2, name: 'Taj Mahal', country: 'India', continent: 'Asia', price: '8099', image: 'https://www.thoughtco.com/thmb/mvzDYqXzP4T_D7JfMTsWm5GgDZA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/sunrise-at-taj-mahal--agra--uttar-pradash--india-583682538-5b91840bc9e77c0050bdc67b.jpg', rating: 4.7, description: 'Island of Gods' },
    { id: 3, name: 'Kedarnath', country: 'India', continent: 'Asia', price: '21999', image: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Kedarnath_Temple_in_Rainy_season.jpg', rating: 4.6, description: 'The Big Apple' },
    { id: 4, name: 'Ladakh', country: 'India', continent: 'Asia', price: '11999', image: 'https://imgcld.yatra.com/ytimages/image/upload/v1517480778/AdvNation/ANN_DES95/ann_top_Ladakh_buV00Q.jpg', rating: 4.9, description: 'Modern Metropolis' },
    { id: 5, name: 'Rameswaram', country: 'India', continent: 'Asia', price: '4999', image: 'https://www.chardham-pilgrimage-tour.com/assets/images/rameshwaram-chardham-temple-02.webp', rating: 4.7, description: 'Eternal City' },
    { id: 6, name: 'India gate', country: 'India', continent: 'Asia', price: '5999', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEXpQ_htDK8I0ApCT30DTqLxwd50bjxSf4Nw&s', rating: 4.5, description: 'Where Oceans Meet' },
    { id: 7, name: 'Ram mandir', country: 'India', continent: 'Asia', price: '11499', image: 'https://akm-img-a-in.tosshub.com/aajtak/images/story/202312/untitled-design-2023-12-21t220329.403-_1-sixteen_nine.jpg?size=948:533', rating: 4.6, description: 'Harbour City' },
    { id: 8, name: 'Brundaban', country: 'India', continent: 'Asia', price: '9999', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9786bLOC4KkNGjLPV2n0uHFNzEnG4K4LdbA&s', rating: 4.4, description: 'Marvelous City' },
  ];

  const continents = [
    { value: 'all', label: 'All Continents' },
    { value: 'Europe', label: 'Europe' },
    { value: 'Asia', label: 'Asia' },
    { value: 'North America', label: 'North America' },
    { value: 'South America', label: 'South America' },
    { value: 'Africa', label: 'Africa' },
    { value: 'Oceania', label: 'Oceania' },
  ];

  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          dest.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesContinent = selectedContinent === 'all' || dest.continent === selectedContinent;
    return matchesSearch && matchesContinent;
  });

  return (
    <div className="destinations-page">
      <div className="destinations-header">
        <h1>Explore Our Destinations</h1>
        <p>Discover amazing places around the world</p>
      </div>

      <div className="container">
        <div className="filters-section">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="continent-filters">
            {continents.map(continent => (
              <button
                key={continent.value}
                className={`filter-btn ${selectedContinent === continent.value ? 'active' : ''}`}
                onClick={() => setSelectedContinent(continent.value)}
              >
                {continent.label}
              </button>
            ))}
          </div>
        </div>

        <div className="destinations-grid">
          {filteredDestinations.map(dest => (
            <div className="destination-card" key={dest.id}>
              <div className="card-image">
                <img src={dest.image} alt={dest.name} />
                <div className="card-rating">★ {dest.rating}</div>
              </div>
              <div className="card-info">
                <h3>{dest.name}</h3>
                <p className="country">{dest.country}</p>
                <p className="description">{dest.description}</p>
                <div className="card-footer">
                  <span className="price">{dest.price}</span>
                  <button className="btn-book">Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="no-results">
            <p>No destinations found. Try a different search!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;