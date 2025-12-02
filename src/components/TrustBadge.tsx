import React from 'react';
import { CheckCircle } from 'lucide-react';
interface TrustBadgeProps {
  text: string;
}
export const TrustBadge = ({
  text
}: TrustBadgeProps) => {
  return <div className="flex items-center bg-white rounded-lg shadow-sm px-3 md:px-4 py-2 md:py-3">
      <CheckCircle className="text-primary mr-2 flex-shrink-0" size={18} />
      <span className="font-medium text-gray-900 text-sm md:text-base">
        {text}
      </span>
    </div>;
};