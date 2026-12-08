import React from 'react';

const LocationSection = () => {
  return (
    <section className="location" id="location">
      <div className="container">
        <h2 className="section-title">ទីតាំង</h2>
        <p className="section-subtitle">ទីតាំងនៃពិធីមង្គលការ</p>
        <div className="location-details">
          <div className="venue-info">
            <h3>មជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ</h3>
            <p>អគារ A, មជ្ឈមណ្ឌលសន្និបាត និងពិព័រណ៍កោះពេជ្រ, ភ្នំពេញ</p>
            <p>ចាប់ផ្ដើមពីម៉ោង ០៨:០០ ព្រឹក</p>
            <div className="transportation">
              <h4>ការធ្វើដំណើរ</h4>
              <ul>
                <li>រថយន្តឈ្នួល ឬ តុកតុក អាចឈប់នៅមុខអគារ</li>
                <li>មានចំណតរថយន្តឥតគិតថ្លៃ</li>
                <li>សម្រាប់ភ្ញៀវដែលមកពីឆ្ងាយ សូមទាក់ទង 012 345 678</li>
              </ul>
            </div>
          </div>
          <div className="map-container">
            <div className="map-wrapper">
              <iframe
                title="Wedding Venue"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.932324944063!2d104.9282093153388!3d11.556013791179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109519f7f6f7f7f%3A0x7f6f7f6f7f6f7f7f!2sDiamond%20Island%20Convention%20Center!5e0!3m2!1sen!2skh!4v1620000000000!5m2!1sen!2skh"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;