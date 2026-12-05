import { useEffect, useRef } from 'react';
import { ROUTES_SECTION_CONTENT } from '@/constants';
import { getImageAsset } from '@/utils/assets.js';
import './RouteModal.css';

function RouteModal({ route, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!route) {
      return undefined;
    }

    const previousFocusedElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusedElement instanceof HTMLElement) {
        previousFocusedElement.focus();
      }
    };
  }, [route, onClose]);

  if (!route) {
    return null;
  }

  const mapSrc = getImageAsset(route.mapImageFile);

  return (
    <div
      className="route-modal__backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="route-modal-title"
      onClick={onClose}
    >
      <div
        className="route-modal__card"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="route-modal__close"
          onClick={onClose}
          aria-label="Close route details"
        >
          &times;
        </button>

        <div className="route-modal__media">
          {mapSrc && (
            <img
              src={mapSrc}
              alt={`${route.routeTitle} - ${route.distanceLabel} route map`}
              className="route-modal__img"
              decoding="async"
            />
          )}
        </div>

        <div className="route-modal__details">
          <div className="route-modal__col">
            <h3 id="route-modal-title" className="route-modal__heading">
              {route.routeTitle}
            </h3>
            <p className="route-modal__subtext">{route.distanceLabel}</p>
          </div>

          <div className="route-modal__col route-modal__col--right">
            <p className="route-modal__heading route-modal__heading--location">
              {ROUTES_SECTION_CONTENT.modalLocationLabel}
            </p>
            <p className="route-modal__subtext">
              {ROUTES_SECTION_CONTENT.modalLocationValue}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RouteModal;
