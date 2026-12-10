import React from 'react';

interface DeveloperCreditProps {
  className?: string;
}

export const DeveloperCredit: React.FC<DeveloperCreditProps> = ({ className = '' }) => {
  return (
    <div className={`pt-2 pb-1 text-center ${className}`}>
      <p className="text-xs sm:text-sm font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]">
        MADE BY ❤️ DIPANSHU
      </p>
    </div>
  );
};
