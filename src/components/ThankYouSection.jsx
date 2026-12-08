import React from 'react';

const ThankYouSection = () => {
  return (
    <section className="thank-you" id="thank-you">
      <div className="container">
        <h2 className="section-title">សូមអរគុណ</h2>
        <p className="section-subtitle">អរគុណចំពោះការចូលរួម និងការគាំទ្រ</p>
        <div className="thank-you-content">
          <div className="thank-you-text">
            <p>
              យើងខ្ញុំសូមអរគុណយ៉ាងជ្រាលជ្រៅចំពោះវត្តមាន និងការជូនពររបស់លោកអ្នក
              ក្នុងឱកាសដ៏វិសេសវិសាលនេះ។
            </p>
            <p>
              សូមឱ្យលោកអ្នកទទួលបាននូវសុភមង្គល និងសំណាងល្អគ្រប់ប្រការ។
            </p>
            <div className="closing">
              <p>ដោយក្តីគោរព</p>
              <h3>ហុងលី & រីម៉ា</h3>
            </div>
          </div>
          <div className="thank-you-image">
            <div className="image-frame">
              <div className="heart-icon">❤️</div>
              <p>ស្នេហាដ៏អស់កល្ប</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThankYouSection;