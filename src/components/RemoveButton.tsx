import { FC } from 'react';

interface RemoveButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export const RemoveButton: FC<RemoveButtonProps> = ({ onClick, disabled = false }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      aria-label="Remove background from image"
    >
      {disabled ? 'Processing...' : 'Remove Background'}
    </button>
  );
};
