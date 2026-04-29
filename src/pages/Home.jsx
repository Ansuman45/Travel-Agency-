// pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Biswajit Ojha',
      location: 'Odisha, India',
      text: 'Amazing experience! TravelWise made our trip to Bali unforgettable. The attention to detail and customer service was exceptional.',
      rating: 5,
      image: 'assets/Biswajit img.jpeg',
    },
    {
      id: 2,
      name: 'Binitosh Mohakud',
      location: 'Mumbai',
      text: 'Best travel agency I have ever used. The package deals are incredible value and everything was perfectly organized.',
      rating: 5,
      image: 'assets/Binitosh.jpeg',
    },
    {
      id: 3,
      name: 'Arup kumar Barik',
      location: 'London, UK',
      text: 'From booking to returning home, everything was smooth. Highly recommend their European tour packages!',
      rating: 4,
      image: 'assets/Arup img.jpeg',
    },
  ];

  const destinations = [
    { name: 'Jagannath Temple, Odisha', price: '15099', image: 'https://www.tripsavvy.com/thmb/CqvMyrnnVy5fNLFYTr5zW13s-XE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/_DSC0713_Snapseed_Darkroom-819d0b229974460e8141622c4494e2ed.jpg', days: '7 Days' },
    { name: 'Kedarnath, Uttarkhand', price: '21999', image: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Kedarnath_Temple_in_Rainy_season.jpg', days: '15 Days' },
    { name: 'Ladakh, Kashmir', price: '119699', image: 'https://imgcld.yatra.com/ytimages/image/upload/v1517480778/AdvNation/ANN_DES95/ann_top_Ladakh_buV00Q.jpg', days: '8 Days' },
    { name: 'Rameswaram, TamilNadu', price: '4999', image: 'https://www.chardham-pilgrimage-tour.com/assets/images/rameshwaram-chardham-temple-02.webp', days: '6 Days' },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Discover Your Next Adventure</h1>
          <p className="hero-subtitle">Explore breathtaking destinations, create unforgettable memories, and experience the world like never before.</p>
          <div className="hero-buttons">
            <Link to="/packages" className="btn btn-primary">Explore Packages</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="featured-destinations">
        <div className="container">
          <h2 className="section-title">Popular Destinations</h2>
          <div className="destinations-grid">
            {destinations.map((dest, index) => (
              <div className="destination-card" key={index}>
                <div className="card-image">
                  <img src={dest.image} alt={dest.name} />
                  <div className="card-price">{dest.price}</div>
                </div>
                <div className="card-content">
                  <h3>{dest.name}</h3>
                  <p>{dest.days} Tour</p>
                  <Link to="/packages" className="btn-book">Book Now →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready for Your Dream Vacation?</h2>
          <p>Get exclusive deals and personalized travel packages tailored just for you.</p>
          <Link to="/contact" className="btn btn-primary">Get Quote Now</Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What Our Travelers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div className="testimonial-card" key={testimonial.id}>
                <div className="testimonial-image">
                  <img src={testimonial.image} alt={testimonial.name} />
                </div>
                  <div className="testimonial-rating">
                    {'★'.repeat(testimonial.rating)}{'☆'.repeat(5 - testimonial.rating)}
                  </div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <h4 className="testimonial-name">{testimonial.name}</h4>
                  <p className="testimonial-location">{testimonial.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;