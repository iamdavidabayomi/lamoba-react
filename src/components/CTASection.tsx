import React from 'react';
import { Link } from 'react-router-dom';
interface CTASectionProps {
  title: string;
  description: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  bgColor?: string;
}
export const CTASection = ({
  title,
  description,
  primaryButtonText,
  primaryButtonLink,
  secondaryButtonText,
  secondaryButtonLink,
  bgColor = 'bg-[#F5F9F2]'
}: CTASectionProps) => {
  return <section className={`${bgColor} py-20`}>
      <div className="container mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to={primaryButtonLink} className="btn-primary">
            {primaryButtonText}
          </Link>
          {secondaryButtonText && secondaryButtonLink && <Link to={secondaryButtonLink} className="btn-secondary">
              {secondaryButtonText}
            </Link>}
        </div>
      </div>
    </section>;
};