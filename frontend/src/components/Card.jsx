import { useState } from 'react';

// ==========================================
// New Enhanced Styling for the Card
// ==========================================
const cardTheme = {
  colors: {
    textPrimary: '#111827', // Dark Gray
    textSecondary: '#6b7280', // Medium Gray
    cardBg: '#ffffff',
    border: '#e5e7eb',
    primary: '#14b8a6', // Teal
    primaryRgba: '20, 184, 166', // Teal in RGB for shadows
    danger: '#ef4444',
    dangerHover: '#fee2e2'
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
  },
  borderRadius: '12px',
  // Enhanced layered shadow for depth
  shadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
  // Stronger shadow on hover
  shadowHover: '0 20px 25px -5px rgba(20, 184, 166, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' // Bouncy ease-out
};

const cardStyles = {
  card: {
    backgroundColor: cardTheme.colors.cardBg,
    // Gradient border effect on top
    border: `1px solid ${cardTheme.colors.border}`,
    borderTop: `4px solid ${cardTheme.colors.primary}`,
    borderRadius: cardTheme.borderRadius,
    padding: cardTheme.spacing.md,
    boxShadow: cardTheme.shadow,
    transition: cardTheme.transition,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
  },
  cardHover: {
    transform: 'translateY(-8px)', // Lift the card up
    boxShadow: cardTheme.shadowHover,
    borderColor: 'rgba(20, 184, 166, 0.5)' // Slight teal hue on border
  },
  title: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: cardTheme.colors.textPrimary,
    margin: `0 0 ${cardTheme.spacing.xs} 0`,
    letterSpacing: '-0.01em'
  },
  subtitle: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: cardTheme.colors.primary, // Use primary color for price
    margin: 0,
  },
  meta: {
    fontSize: '0.875rem',
    color: cardTheme.colors.textSecondary,
    marginTop: cardTheme.spacing.sm,
    fontWeight: '500',
    backgroundColor: '#f3f4f6',
    padding: '4px 8px',
    borderRadius: '4px',
    display: 'inline-block'
  },
  actionArea: {
    marginTop: cardTheme.spacing.md,
    display: 'flex',
    justifyContent: 'flex-end',
    paddingTop: cardTheme.spacing.sm,
    borderTop: `1px dashed ${cardTheme.colors.border}`
  },
  deleteButton: {
    padding: '8px 16px',
    backgroundColor: 'transparent',
    border: `1px solid ${cardTheme.colors.border}`,
    borderRadius: '6px',
    cursor: 'pointer',
    color: cardTheme.colors.textSecondary,
    transition: 'all 0.2s ease-in-out',
    fontSize: '0.875rem',
    fontWeight: '600'
  },
  deleteButtonHover: {
    backgroundColor: cardTheme.colors.dangerHover,
    borderColor: cardTheme.colors.danger,
    color: cardTheme.colors.danger,
  },
  // Click effect: scale down slightly
  deleteButtonActive: {
    transform: 'scale(0.97)'
  }
};

function Card({ title, subtitle, meta, onDelete }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const combinedCardStyle = {
    ...cardStyles.card,
    ...(isHovered ? cardStyles.cardHover : {})
  };

  const combinedButtonStyle = {
    ...cardStyles.deleteButton,
    ...(isHovered ? cardStyles.deleteButtonHover : {}),
    ...(isActive ? cardStyles.deleteButtonActive : {})
  };

  return (
    <div
      style={combinedCardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {setIsHovered(false); setIsActive(false);}}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
    >
      <div>
        <h3 style={cardStyles.title}>{title}</h3>
        <p style={cardStyles.subtitle}>{subtitle}</p>
        {meta && <span style={cardStyles.meta}>{meta}</span>}
      </div>

      <div style={cardStyles.actionArea}>
        <button
          type="button"
          onClick={onDelete}
          style={combinedButtonStyle}
        >
          Remove Item
        </button>
      </div>
    </div>
  );
}

export default Card;