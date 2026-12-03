import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function Polaroids({ photos }) {
  const [selected, setSelected] = useState(null);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);
  const dialogWasOpen = useRef(false);

  useEffect(() => {
    if (!selected) {
      if (dialogWasOpen.current) {
        dialogWasOpen.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      dialogWasOpen.current = true;
      closeButtonRef.current?.focus();
    }
  }, [selected]);

  const closeLightbox = () => {
    if (closing) return;
    setClosing(true);
  };

  const finishClosing = (event) => {
    if (event.target !== event.currentTarget || !closing) return;
    setSelected(null);
    setClosing(false);
  };

  return (
    <div className="polas">
      {photos.map((p, i) => (
        <figure key={p.cap} className="pola" style={{ "--rot": `${i % 2 ? 4 : -5}deg`, "--i": i }}>
          <img src={p.src} alt={p.cap} />
          <figcaption>{p.cap}</figcaption>
          <button
            type="button"
            className="pola-button"
            aria-label={`View ${p.cap} full size`}
            aria-haspopup="dialog"
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setClosing(false);
              setSelected(p);
            }}
          />
        </figure>
      ))}
      {selected && createPortal(
        <dialog
          ref={dialogRef}
          className={"photo-lightbox" + (closing ? " closing" : "")}
          aria-label={`Photo: ${selected.cap}`}
          onCancel={(event) => {
            event.preventDefault();
            closeLightbox();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <div className="photo-frame" onAnimationEnd={finishClosing}>
            <button
              ref={closeButtonRef}
              type="button"
              className="photo-close"
              aria-label="Close photo"
              onClick={closeLightbox}
            >
              <X size={20} aria-hidden="true" />
              <span>Close</span>
            </button>
            <img src={selected.src} alt={selected.cap} />
            <p>{selected.cap}</p>
          </div>
        </dialog>,
        document.body
      )}
    </div>
  );
}
