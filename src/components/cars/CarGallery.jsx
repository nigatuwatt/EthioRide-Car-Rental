import { useState } from 'react';

export function CarGallery({ images = [], title = 'Vehicle' }) {
  const list = images.length ? images : ['/images/placeholders/car-placeholder.svg'];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex" style={{ flexDirection: 'column', gap: '0.75rem' }}>
      <div
        className="card"
        style={{ overflow: 'hidden', aspectRatio: '16 / 9', backgroundColor: 'var(--bg-surface-muted)' }}
      >
        <img
          src={list[activeIndex] || list[0]}
          alt={`${title} view ${activeIndex + 1}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      {list.length > 1 && (
        <div className="flex gap-1" style={{ overflowX: 'auto' }}>
          {list.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              style={{
                width: 96,
                height: 62,
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
                border: idx === activeIndex ? '2px solid var(--color-primary)' : '1px solid var(--border-color)',
                opacity: idx === activeIndex ? 1 : 0.72,
                flexShrink: 0,
              }}
            >
              <img src={src} alt={`${title} thumbnail ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default CarGallery;
