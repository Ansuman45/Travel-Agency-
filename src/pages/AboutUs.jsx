// pages/AboutUs.jsx
import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  const stats = [
    { number: '10K+', label: 'Happy Travelers' },
    { number: '50+', label: 'Destinations' },
    { number: '8+', label: 'Years Experience' },
    { number: '1000+', label: 'Tours Completed' },
  ];

  const team = [
    { name: 'Nihar Sahoo', role: 'CEO & Founder', image: 'https://randomuser.me/api/portraits/men/11.jpg' },
    { name: 'Gangotri Panda', role: 'Head of Operations', image: 'https://randomuser.me/api/portraits/women/12.jpg' },
    { name: 'Biswajit Swain', role: 'Travel Expert', image: 'https://randomuser.me/api/portraits/men/13.jpg' },
    { name: 'Ipsita Swain', role: 'Customer Success', image: 'https://randomuser.me/api/portraits/women/14.jpg' },
  ];

  return (
    <div className="about-us">
      <div className="about-hero">
        <h1>About TravelWise</h1>
        <p>Your trusted partner in creating unforgettable journeys</p>
      </div>

      <div className="container">
        <div className="about-story">
          <div className="story-content">
            <h2>Our Story</h2>
            <p>Founded in 2016, TravelWise began with a simple mission: to make travel accessible, enjoyable, and memorable for everyone. What started as a small team of passionate travelers has grown into a global community of explorers who believe that travel has the power to transform lives.</p>
            <p>We curate unique experiences, partner with local experts, and ensure every detail is taken care of so you can focus on what matters most - creating memories that last a lifetime.</p>
          </div>
          <div className="story-image">
            <img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=600" alt="Travel team" />
          </div>
        </div>

        <div className="stats-section">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mission-vision">
          <div className="mission">
            <h3>Our Mission</h3>
            <p>To inspire and enable people to discover the world's wonders through thoughtfully crafted travel experiences that respect local cultures and environments.</p>
          </div>
          <div className="vision">
            <h3>Our Vision</h3>
            <p>To become the world's most loved travel platform, connecting millions of adventurers with authentic, sustainable, and life-changing journeys.</p>
          </div>
        </div>

        <div className="team-section">
          <h2 className="section-title">Meet Our Team</h2>
          <div className="team-grid">
            {team.map((member, index) => (
              <div className="team-card" key={index}>
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;