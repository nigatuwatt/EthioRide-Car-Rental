import { getInitials } from '@/utils/formatUtils';

export function Avatar({ src, name = 'User', size = 40 }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          borderRadius: '9999px',
          objectFit: 'cover',
          border: '2px solid var(--border-color)',
        }}
      />
    );
  }

  return (
    <div
      className="flex-center font-bold"
      style={{
        width: size,
        height: size,
        borderRadius: '9999px',
        backgroundColor: 'var(--color-primary-soft)',
        color: 'var(--color-primary)',
        fontSize: Math.max(12, Math.floor(size * 0.36)),
      }}
    >
      {getInitials(name)}
    </div>
  );
}

export default Avatar;
