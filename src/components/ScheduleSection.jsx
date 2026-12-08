import React from 'react';

const scheduleItems = [
  {
    time: '08:00 ព្រឹក',
    title: 'ពិធីសែនជ័យ',
    description: 'ពិធីសែនជ័យនៅផ្ទះកូនកំលោះ',
    icon: 'bi-sunrise',
  },
  {
    time: '10:00 ព្រឹក',
    title: 'ពិធីហែកូនកំលោះ',
    description: 'ហែជាក្បួនទៅផ្ទះកូនក្រមុំ',
    icon: 'bi-heart',
  },
  {
    time: '12:00 ថ្ងៃត្រង់',
    title: 'ពិធីជប់លៀង',
    description: 'អាហារស្រុកស្រែ និងការសំដែងសិល្បៈ',
    icon: 'bi-cup-straw',
  },
  {
    time: '18:00 ល្ងាច',
    title: 'ពិធីរាំកង់',
    description: 'ការរាំកង់ជុំវិញគូរស្វាមីភរិយា',
    icon: 'bi-music-note-beamed',
  },
];

const ScheduleSection = () => {
  return (
    <section className="schedule" id="schedule" aria-labelledby="schedule-title">
      <div className="container">
        <h2 className="section-title" id="schedule-title">កាលវិភាគពិធី</h2>
        <p className="section-subtitle">កាលវិភាគនៃពិធីមង្គលការ</p>
        <div className="schedule-container">
          <div className="schedule-timeline">
            {scheduleItems.map((item) => (
              <article className="schedule-item" key={`${item.time}-${item.title}`}>
                <div className="schedule-dot" aria-hidden="true">
                  <i className={`bi ${item.icon}`}></i>
                </div>
                <div className="schedule-card">
                  <time className="time">{item.time}</time>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;