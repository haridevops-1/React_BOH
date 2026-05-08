import { useState } from 'react';
import { ChevronDown, Plus, Minus } from 'lucide-react';
import '../../styles/components/FaqAccordion.css';

// FaqAccordionItem is a single row in the accordion. 
// It takes 'props' like title, children (content inside), isOpen, and onClick.
function FAQItem({ title, isOpen, onClick, children }) {
  return (
    <div className={isOpen === true ? "accordion-item open" : "accordion-item"}>
      <button 
        type="button" 
        className="accordion-header" 
        onClick={onClick}
      >
        <span>{title}</span>
        {/* Toggle plus/minus based on if it's open */}
        {isOpen === true ? <Minus size={20} /> : <Plus size={20} />}
      </button>

      {/* This holds the hidden text that shows when you click the header */}
      <div className="accordion-content">
        <div className="accordion-content-inner">
          {children}
        </div>
      </div>
    </div>
  );
};

// FaqAccordion is the main container for multiple items.
function FAQ({ items }) {
  // We track which one is open using its Index (0, 1, 2, etc.)
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <FAQItem
          key={index} // React needs this unique key for each item in a list
          title={item.title}
          isOpen={openIndex === index}
          onClick={() => {
            // When clicked: If it's already open, close it (null). Else, open this one (index).
            if (openIndex === index) {
              setOpenIndex(null);
            } else {
              setOpenIndex(index);
            }
          }}
        >
          {item.content}
        </FAQItem>
      ))}
    </div>
  );
};

export default FAQ;
