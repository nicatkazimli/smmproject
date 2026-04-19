import React from 'react';

const AccordionContent = ({ content }) => {
  return (
    <div className="accordion-inner-wrapper">
      <p className="fade-in-text">{content}</p>
    </div>
  );
};

export default AccordionContent;