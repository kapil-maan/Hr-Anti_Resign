import React from 'react';

/** Accessible, controlled 1–5 rating input for voluntary check-ins. */
export function RatingScale({ label, value, onChange, low, high }) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="ratings">
        {[1, 2, 3, 4, 5].map(number => (
          <button
            key={number}
            type="button"
            className={value === number ? 'rating chosen' : 'rating'}
            aria-pressed={value === number}
            aria-label={label + ': ' + number + ' of 5'}
            onClick={() => onChange(number)}
          >
            {number}
          </button>
        ))}
      </div>
      <div className="range"><small>{low}</small><small>{high}</small></div>
    </fieldset>
  );
}
