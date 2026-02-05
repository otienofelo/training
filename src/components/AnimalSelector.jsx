import React from 'react';

const AnimalSelector = ({ animals, selectedAnimal, onSelect }) => {
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Step 1: Select Animal Type</h2>
      <p className="text-gray-600 mb-6">Choose the type of livestock:</p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {animals.map((animal) => (
          <button
            key={animal}
            onClick={() => onSelect(animal)}
            className={`
              p-4 rounded-lg border-2 flex flex-col items-center justify-center
              transition-all duration-200
              ${selectedAnimal === animal 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 hover:border-blue-300'
              }
            `}
          >
            <span className="font-medium">{animal}</span>
          </button>
        ))}
      </div>
      
      {selectedAnimal && (
        <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded">
          <p className="text-green-800">
            Selected: <span className="font-bold">{selectedAnimal}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default AnimalSelector;