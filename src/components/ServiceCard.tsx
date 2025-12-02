import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}
export const ServiceCard = ({
  title,
  description,
  icon
}: ServiceCardProps) => {
  return <div className="bg-white rounded-xl shadow-custom p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="bg-[#F5F9F2] p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4 text-primary">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <Link to="/services" className="flex items-center text-primary font-medium hover:underline">
        Learn more <ArrowRight size={16} className="ml-1" />
      </Link>
    </div>;
};