import { X } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';

type Props = {
  title: string;
  closeLabel: string;
  onDismiss: () => void;
  children: ReactNode;
};

export default function DetailDialog({ title, closeLabel, onDismiss, children }: Props) {
  const element = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  useEffect(() => {
    const dialog = element.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={element}
      className="detail-dialog"
      aria-labelledby={headingId}
      onCancel={event => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-heading">
          <h2 id={headingId}>{title}</h2>
          <button className="icon-button" type="button" aria-label={closeLabel} onClick={onDismiss}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
