import React from 'react';

const VlogHighlights = () => {
  const vlogs = [
    { id: 1, title: "Ella Train Journey", img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 2, title: "Yala Safari", img: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 3, title: "Mirissa Surfing", img: "https://images.unsplash.com/photo-1574972412709-a1d2e11894d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
    { id: 4, title: "Sigiriya Climb", img: "https://images.unsplash.com/photo-1580196860081-4a11f26eec26?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
  ];

  return (
    <section className="section-padding bg-[#0f0f12]">
      <div className="container">
        <div className="text-center mb-12">
          <h2>Traveler Experiences</h2>
          <p className="max-w-2xl mx-auto">Real memories from our incredible journeys across the island.</p>
        </div>
        
        <div className="vlog-grid">
          {vlogs.map(vlog => (
            <div key={vlog.id} className="vlog-item">
              <img src={vlog.img} alt={vlog.title} className="vlog-img" />
              <div className="play-button">
                <div style={{ width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: '14px solid white', marginLeft: '4px' }}></div>
              </div>
              <h4 className="vlog-title text-white">{vlog.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VlogHighlights;
