import React, { useState } from 'react';

const GreetingsSection = () => {
  const [formData, setFormData] = useState({ name: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`សូមអរគុណ ${formData.name}! សាររបស់អ្នកត្រូវបានផ្ញើ។`);
    setFormData({ name: '', message: '' });
  };

  return (
    <section className="greetings" id="greetings">
      <div className="container">
        <h2 className="section-title">ពាក្យជូនពរ</h2>
        <p className="section-subtitle">ផ្ញើសារជូនពរ និងចូលរួមអបអរ</p>
        <div className="greetings-content">
          <div className="qr-section">
            <div className="qr-container">
              <h3>ចូលរួមចំណែក</h3>
              <p>ស្កេន QR ដើម្បីផ្ញើកាដូ</p>
              <div className="qr-code">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=WeddingGift"
                  alt="QR Code"
                />
              </div>
              <div className="bank-details">
                <h4>ព័ត៌មានធនាគារ</h4>
                <p>ធនាគារ អេស៊ីលីដា</p>
                <p>គណនី: 000 123 456</p>
                <p>ឈ្មោះ: ហុងលី & រីម៉ា</p>
              </div>
            </div>
          </div>
          <div className="wishes-form">
            <h3>ផ្ញើសារជូនពរ</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="ឈ្មោះរបស់អ្នក"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  rows="5"
                  placeholder="សារជូនពរ..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="submit-btn">
                ផ្ញើសារ
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GreetingsSection;