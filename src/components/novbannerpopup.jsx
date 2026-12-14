

import { useState, useEffect } from 'react';
import './novbannerpopup.css';
import invitationBanner from '../assets/invitation25.webp';
function NovBannerPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="pastor-popup-overlay"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="pastor-popup-content"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="pastor-popup-close"
          onClick={() => setIsOpen(false)}
          aria-label="Close banner"
        >
          &times;
        </button>

        <img
          src={invitationBanner}
          alt="Christmas invitation - Jesus Family Church Australia"
          className="pastor-popup-image"
        />
      </div>
    </div>
  );
}

export default NovBannerPopup;
