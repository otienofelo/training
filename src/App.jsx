import React, { useState } from "react";
import AnimalSelector from "./components/AnimalSelector";
import SymptomsChecker from "./components/SymptomsChecker";
import ResultDisplay from'./components/ResultDispaly'
import { animals, predictDisease } from "./data/PredictDisease";

function App(){
//state variable
const [step,setStep] = useState(1)
const[selectedAnimal,setSelectedAnimal]=useState('');
const [symptoms,setSymptoms] = useState({
    fever: false,
    lossOfAppetite: false,
    diarrhea: false,
    coughing: false,
    weakness: false,
    reducedMilkProduction: false});


const [result, setResult]=useState(null)
//handler function
const handleAnimalSelect = (animal)=>{
  setSelectedAnimal(animal)
};

const handleSymptomToggle = (symptomId)=>{

  const updateSymptoms={ ...symptoms};

  updateSymptoms[symptomId]= !updateSymptoms[symptomId];

setSymptoms(updateSymptoms);
};


  const handleNext = () => {
    if (step === 1 && selectedAnimal) {
    
      setStep(2);
    } else if (step === 2) {
      
      const prediction = predictDisease(symptoms); 
      setResult(prediction);
      setStep(3);
    }
  };

  const handleBack = ()=>{
    if (step>1){
      setStep(step -1);
    }
  };
  const HandleReset=()=>{
    setStep(1);
    setSelectedAnimal('');
    setSymptoms({
        fever: false,
      lossOfAppetite: false,
      diarrhea: false,
      coughing: false,
      weakness: false,
      reducedMilkProduction: false
    });
    setResult(null);
  }
    const handleExit=()=>{
      if (window.confirm('Exit the System')){
         HandleReset();
         alert ('Remember this is for educational purpose only,consult vetenary doctor near you');
      }
    };
  

  const renderStep = ()=>{
    switch (step) {
      case 1:
        return(
          <AnimalSelector
          animals={animals}
          selectedAnimal={selectedAnimal}
          onSelect={handleAnimalSelect}
          />
        );
          case 2:
            return(
            <SymptomsChecker
            symptoms={symptoms}
            selectedAnimal={selectedAnimal}
            onSymptomChange={handleSymptomToggle}
            />
            );
          case 3:
            return(
                 <ResultDisplay
            result={result}
            animal={selectedAnimal}
            symptoms={symptoms}
          />
            );
            
          
           default:
        return null;
    }
  };

  return(
   <div className="min-h-screen bg-gray-50 p-4">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mt-4">
          Livestock Disease Predictor
        </h1>
        <p className="text-gray-600 mt-2">
          Educational Tool Not for real diagnosis
        </p>
      </header>

      {/* Progress Bar */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          {[1, 2, 3].map((stepNumber) => (
            <div key={stepNumber} className="flex flex-col items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center
                ${step >= stepNumber 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-300 text-gray-500'
                }
              `}>
                {stepNumber}
              </div>
              <span className="text-xs mt-1">
                {stepNumber === 1 && 'Select Animal'}
                {stepNumber === 2 && 'Symptoms'}
                {stepNumber === 3 && 'Results'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto mb-8">
        {renderStep()}
      </main>

      {/* Navigation Buttons */}
      <div className="max-w-4xl mx-auto flex flex-wrap gap-3 justify-center">
        {/* Button showing on steps 2 and 3 */}
        {step > 1 && (
          <button
            onClick={handleBack}
            className="px-5 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            Back
          </button>
        )}
        
        {/* Next/Predict Button */}
        {step < 3 && (
          <button
            onClick={handleNext}
            disabled={step === 1 && !selectedAnimal}
            className={`
              px-5 py-2 rounded
              ${step === 1 && !selectedAnimal
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-500 text-white hover:bg-blue-600'
              }
            `}
          >
            {step === 1 ? 'Next' : 'Predict'}
          </button>
        )}
        
        {/* Reset Button */}
        {step === 3 && (
          <button
            onClick={HandleReset}
            className="px-5 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Start New Diagnosis
          </button>
        )}
        
        {/* Exit Button */}
        <button
          onClick={handleExit}
          className="px-5 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Exit System
        </button>
      </div>

      {/* Footer*/}
      <footer className="max-w-4xl mx-auto mt-10 p-4 bg-red-50 border border-red-200 rounded">
        <p className="text-red-800 text-sm text-center">
           This is for educational purposes only. 
          Always consult a qualified veterinarian for real animal health issues.
        </p>
      </footer>
    </div>
  );
}

export default App ;
