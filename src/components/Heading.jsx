import React from 'react';
export const Heading = ({
  title,
  subtitle,
  children
}) => <div className="heading">
    <div>
      <h1>
        {title}
      </h1>
      <p>
        {subtitle}
      </p>
    </div>
    {children}
  </div>;
