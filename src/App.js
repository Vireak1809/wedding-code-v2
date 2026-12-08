import React, { useRef, useState } from 'react';
import './App.css';
import IntroOverlay from './components/IntroOverlay';
import HeroSection from './components/HeroSection';
import ScheduleSection from './components/ScheduleSection';
import ProgramSection from './components/ProgramSection';
import LocationSection from './components/LocationSection';
import GreetingsSection from './components/GreetingsSection';
import ThankYouSection from './components/ThankYouSection';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';

function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const audioPlayerRef = useRef(null);

  const openInvitation = () => {
    audioPlayerRef.current?.play();
    setIsInvitationOpen(true);
    // Scroll to top after opening
    window.scrollTo(0, 0);
  };

  return (
    <div className="app">
      {!isInvitationOpen && <IntroOverlay onOpen={openInvitation} />}

      {isInvitationOpen && (
        <>
          <HeroSection />
          <ScheduleSection />
          <ProgramSection />
          <LocationSection />
          <GreetingsSection />
          <ThankYouSection />
          <Footer />
        </>
      )}
      <AudioPlayer ref={audioPlayerRef} isVisible={isInvitationOpen} />
    </div>
  );
}

export default App;