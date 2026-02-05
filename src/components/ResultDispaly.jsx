import React from 'react';

const ResultDisplay = ({ result, animal, symptoms }) => {
  
  const getSeverityColor = (severity) => {
    if (severity === 'High') return 'bg-red-100 text-red-800 border-red-200';
    if (severity === 'Medium') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (severity === 'Low') return 'bg-green-100 text-green-800 border-green-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const selectedSymptoms = [];
  if (symptoms.fever) selectedSymptoms.push('Fever');
  if (symptoms.diarrhea) selectedSymptoms.push('Diarrhea');
  if (symptoms.weakness) selectedSymptoms.push('Weakness');
  if (symptoms.coughing) selectedSymptoms.push('Coughing');
  if (symptoms.reducedMilkProduction) selectedSymptoms.push('Reduced Milk');
  if (symptoms.lossOfAppetite) selectedSymptoms.push('Loss of Appetite');

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Step 3: Diagnosis Results
      </h2>

      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-bold mb-2">Summary</h3>
        <div className="flex flex-col gap-2">
          <p><span className="font-medium">Animal:</span> {animal}</p>
          <p><span className="font-medium">Symptoms:</span> {selectedSymptoms.join(', ') || 'None'}</p>
        </div>
      </div>

      <div className="mb-6 p-5 bg-blue-50 rounded-lg border border-blue-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg">Possible Disease</h3>
          <span
            className={`px-3 py-1 rounded-full border ${getSeverityColor(result?.severity)}`}
          >
            {result?.severity} Priority
          </span>
        </div>

        <div className="text-center my-4">
          <h2 className="text-3xl font-bold text-gray-900">
            {result?.disease}
          </h2>
        </div>

        <div className="mt-4 p-3 bg-white rounded border">
          <h4 className="font-bold mb-2">Recommended Actions</h4>
          <p>{result?.advice}</p>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;