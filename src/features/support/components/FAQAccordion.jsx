import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function FAQAccordion({ items = [] }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="flex" style={{ flexDirection: 'column', gap: '0.75rem' }}>
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="card card-body" style={{ padding: '1rem 1.25rem' }}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="flex-between"
              style={{ width: '100%', textAlign: 'left' }}
            >
              <span className="font-semibold">{item.q}</span>
              {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {isOpen && (
              <p className="text-sm" style={{ marginTop: '0.75rem' }}>
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default FAQAccordion;
