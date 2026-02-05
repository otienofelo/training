import React from 'react'

const SymptomsChecker = ({symptoms, selectedAnimal,onSymptomChange}) => {
    //list of symptoms
    const symptomList =[
        {id:'fever', label:'Fever', description:'High Boody temperature'},
        {id:'lossOfAppitite', label:'loss of Appetite',description:'Reduced eating'},
        { id: 'reducedMilkProduction', label: 'Reduced Milk Production', description: 'Less milk yield' },
        { id: 'weakness', label: 'Weakness', description: 'Lethargy' },
        { id: 'coughing', label: 'Coughing', description: 'Persistent cough' },
    ];

//counts how nmany symptoms ar selected
const selectCount = Object.values(symptoms).filter(value=>value).length;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Step 2: Check Symptoms for {selectedAnimal}
      </h2>
      <p className="text-gray-600 mb-6">Select symptoms that apply:</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        {symptomList.map((symptom) => (
          <div
            key={symptom.id}
            onClick={() => onSymptomChange(symptom.id)}
            className={`
              p-3 rounded border-2 cursor-pointer flex items-start gap-3
              transition-colors
              ${symptoms[symptom.id]
                ? 'border-green-500 bg-green-50'
                : 'border-gray-200 hover:bg-gray-50'
              }
            `}
          >
             {/* Checkbox */}
            <div className={`
              w-5 h-5 rounded border flex items-center justify-center mt-1
              ${symptoms[symptom.id]
                ? 'bg-green-500 border-green-500'
                : 'bg-white border-gray-300'
              }
            `}>
              {symptoms[symptom.id] && (
                <span className="text-white text-xs">✓</span>
              )}
            </div>
            
            {/* Symptom details */}
            <div>
              <h3 className="font-medium">{symptom.label}</h3>
              <p className="text-sm text-gray-500">{symptom.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-blue-50 p-3 rounded border border-blue-100">
        <p className="text-blue-800">
          Symptoms selected: <span className="font-bold">{selectCount}</span>
        </p>
      </div>
    </div>
  );
};

export default SymptomsChecker
            