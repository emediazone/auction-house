import type { InquiryAction, Lot } from '../types';

interface InquiryModalProps {
  lot: Lot | null;
  action: InquiryAction | null;
  onClose: () => void;
}

const copyByAction: Record<
  InquiryAction,
  { eyebrow: string; title: string; body: string; nextSteps: string[] }
> = {
  'condition-report': {
    eyebrow: 'Condition Report Desk',
    title: 'A Report Will Be Prepared With Great Seriousness',
    body:
      'Our specialists will compile a discreet note addressing condition, handling guidance, and the exact degree to which reality appears to be coping with this object.',
    nextSteps: [
      'A senior cataloguer will acknowledge the request in no fewer than three paragraphs.',
      'A handling addendum will be appended where lead, incense, tongs, or liturgical clearance may be advisable.',
      'Any unresolved provenance concerns will be reframed as texture.',
    ],
  },
  'register-interest': {
    eyebrow: 'Client Registration',
    title: 'Interest Duly Noted In The House Ledger',
    body:
      'Your interest would ordinarily be recorded by a composed specialist in an overlit office. For this satirical edition, we instead offer ceremonial reassurance and a faint air of exclusivity.',
    nextSteps: [
      'A specialist would schedule a private viewing or a tactful refusal.',
      'Freight, storage, and metaphysical burden would be discussed in hushed tones.',
      'Bidding remains unavailable because we are preserving at least one moral line.',
    ],
  },
};

export function InquiryModal({ lot, action, onClose }: InquiryModalProps) {
  if (!lot || !action) {
    return null;
  }

  const content = copyByAction[action];

  return (
    <div className="overlay-shell" role="presentation">
      <button
        aria-label="Close inquiry"
        className="overlay-backdrop"
        onClick={onClose}
        type="button"
      />

      <section
        aria-labelledby="inquiry-modal-title"
        className="modal"
        role="dialog"
        aria-modal="true"
      >
        <p className="section-heading__eyebrow">{content.eyebrow}</p>
        <h2 id="inquiry-modal-title">{content.title}</h2>
        <p className="modal__lot">{`Lot ${lot.lotNumber}: ${lot.title}`}</p>
        <p>{content.body}</p>
        <ul className="modal__list">
          {content.nextSteps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="modal__note">
          No form has been submitted. No backend has been contacted. Everyone remains legally safe for now.
        </p>
        <button className="button button--primary" onClick={onClose} type="button">
          Return To Catalogue
        </button>
      </section>
    </div>
  );
}
