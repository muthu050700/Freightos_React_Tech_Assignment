import React from 'react';
import { Circle as CircleIcon } from 'lucide-react';

const Character = ({ character }) => {
  const { name, image, status, species, origin } = character;

  const statusColor =
    status === 'Alive' ? 'text-green-500' :
      status === 'Dead' ? 'text-red-500' : 'text-gray-400';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="h-56 overflow-hidden bg-gray-200">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500"//hover:scale-105
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 truncate mb-2" title={name}>
          {name}
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <CircleIcon className={`w-3 h-3 stroke-current fill-current ${statusColor}`} />
          <span className="text-sm font-medium text-gray-700 capitalize">
            {status} - {species}
          </span>
        </div>

        <div className="mt-auto text-sm text-gray-600">
          <p className="font-semibold text-gray-400 text-xs uppercase tracking-wider mb-1">Origin Location:</p>
          <p className="truncate" title={origin?.name || 'Unknown'}>{origin?.name || 'Unknown'}</p>
        </div>
      </div>
    </div>
  );
};

export default Character;
