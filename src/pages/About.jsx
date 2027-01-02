import React from 'react';

const About = () => {
  return (
    <div
      style={{
        backgroundColor: '#0f0f0f',
        color: '#f5f5f5',
        minHeight: '70vh',
        padding: '48px 20px',
      }}
    >
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1
          style={{
            color: '#ff5722',
            fontSize: '2.25rem',
            marginBottom: '8px',
          }}
        >
          About All India Ride Planner
        </h1>
        <div
          style={{
            width: '64px',
            height: '4px',
            backgroundColor: '#ff5722',
            borderRadius: '2px',
            marginBottom: '32px',
          }}
        />
        <p style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '24px' }}>
          Every rider knows the feeling — early morning, empty road, sunrise ahead. But finding the right route was always a struggle. That&apos;s why I built this.
        </p>
        <p style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '24px' }}>
          I&apos;m Poorna. I ride, and I built All India Ride Planner single-handedly with AI — no team, no company behind it. Just six months of nights spent mapping 60+ routes across Bangalore and Andhra Pradesh.
        </p>
        <p style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '24px' }}>
          Here you&apos;ll find sunrise rides, night rides, couple rides and long escapes — each with distance, best time, live weather, traffic guide, safety tips and fuel cost. Everything a rider needs, in one place.
        </p>
        <p style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '24px' }}>
          This is only the beginning. The dream is an All India Ride Planner — every state, every road, every rider. Starting with Bangalore and Andhra Pradesh.
        </p>
        <p style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '32px' }}>
          Free for every rider. No login, no payment. Just ride.
        </p>
        <p style={{ fontSize: '1.125rem', lineHeight: '1.8' }}>
          Contact:{' '}
          <a href="mailto:venkatpoorna081@gmail.com" style={{ color: '#ff5722' }}>
            venkatpoorna081@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
};

export default About;
