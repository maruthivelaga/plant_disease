import React from 'react';
import { Link } from 'react-router-dom';

const DashboardCard = ({ 
  title, 
  description, 
  icon, 
  route, 
  color = 'emerald',
  stats = null,
  className = ''
}) => {
  const colorClasses = {
    emerald: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      hover: 'hover:border-emerald-300',
      text: 'text-emerald-700',
      button: 'bg-emerald-600 hover:bg-emerald-700'
    },
    amber: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      hover: 'hover:border-amber-300',
      text: 'text-amber-700',
      button: 'bg-amber-600 hover:bg-amber-700'
    },
    lime: {
      bg: 'bg-lime-50',
      border: 'border-lime-200',
      hover: 'hover:border-lime-300',
      text: 'text-lime-700',
      button: 'bg-lime-600 hover:bg-lime-700'
    },
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      hover: 'hover:border-blue-300',
      text: 'text-blue-700',
      button: 'bg-blue-600 hover:bg-blue-700'
    },
    purple: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      hover: 'hover:border-purple-300',
      text: 'text-purple-700',
      button: 'bg-purple-600 hover:bg-purple-700'
    }
  };

  const colors = colorClasses[color] || colorClasses.emerald;

  return (
    <div className={`${colors.bg} rounded-xl border-2 ${colors.border} ${colors.hover} p-6 card-hover transition-base ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className="text-4xl mr-4 animate-float" style={{animationDelay: '0.5s'}}>
            {icon}
          </div>
          <div>
            <h3 className={`text-xl font-bold ${colors.text} mb-1`}>
              {title}
            </h3>
            {stats && (
              <p className={`text-sm ${colors.text} opacity-80`}>
                {stats}
              </p>
            )}
          </div>
        </div>
      </div>

      <p className={`${colors.text} opacity-90 mb-6 text-sm leading-relaxed`}>
        {description}
      </p>

      <div className="flex justify-between items-center">
        <Link
          to={route}
          className={`${colors.button} text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white inline-flex items-center`}
        >
          <span className="mr-1">→</span>
          Open
        </Link>

        <div className={`text-xs ${colors.text} opacity-60`}>
          Click to explore
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
