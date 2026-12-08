import React from 'react';

const memories = [
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    alt: 'រូបភាពអនុសាវរីនៃមហាពិធី',
  },
  {
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85',
    alt: 'រូបភាពកូនកំលោះ និងកូនក្រមុំ',
  },
  {
    src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
    alt: 'រូបភាពអបអរសាទរនិងការកោតសរសើរ',
  },
];

const ProgramSection = () => {
  return (
    <section className="program-section" id="memories" aria-labelledby="memories-title">
      <div className="container">
        <h2 className="section-title" id="memories-title">អនុសាវរី</h2>
        <p className="section-subtitle">គន្លឹះដ៏មានតម្លៃនៃថ្ងៃដ៏ពិសេស</p>
        <div className="memory-gallery">
          {memories.map((memory, index) => (
            <figure className="memory-card" key={memory.src}>
              <img
                src={memory.src}
                alt={memory.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramSection;