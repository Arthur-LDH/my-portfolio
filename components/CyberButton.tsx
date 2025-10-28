import React from 'react';

interface CyberButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  tag?: string;
  primaryHue?: number;
  primaryLightness?: number;
  shadowPrimaryHue?: number;
  shadowSecondaryHue?: number;
}

const CyberButton: React.FC<CyberButtonProps> = ({
  children,
  onClick,
  className = '',
  tag = 'R25',
  primaryHue = 0,
  primaryLightness = 50,
  shadowPrimaryHue = 180,
  shadowSecondaryHue = 60
}) => {
  return (
    <button
      onClick={onClick}
      className={`cyber-button ${className}`}
      style={{
        '--primary-hue': primaryHue,
        '--primary-lightness': primaryLightness,
        '--shadow-primary-hue': shadowPrimaryHue,
        '--shadow-secondary-hue': shadowSecondaryHue,
      } as React.CSSProperties}
    >
      {children}<span aria-hidden>_</span>
      <span aria-hidden className="cyber-button__glitch">
        {children}_
      </span>
      <span aria-hidden className="cyber-button__tag">{tag}</span>
    </button>
  );
};

export default CyberButton;