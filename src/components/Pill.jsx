import React from 'react';
export const Pill = ({
  children,
  tone = 'neutral'
}) => <span className={'pill ' + tone}>
    {children}
  </span>;
