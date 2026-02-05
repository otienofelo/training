// available animals and prediction function
export const animals = ['cow', 'goat', 'sheep', 'chicken'];

export const predictDisease = (symptoms) => {
  // Pneumonia
  if (symptoms.fever && symptoms.coughing && symptoms.lossOfAppetite) {
    return {
      disease: 'Pneumonia',
      advice:
        'Isolate the animal, Provide warm shelter, Ensure proper ventilation, and consult a veterinarian for antibiotics.',
      severity: 'High',
    };
  }

  // Mastitis
  if (symptoms.fever && symptoms.lossOfAppetite && symptoms.reducedMilkProduction) {
    return {
      disease: 'Mastitis',
      advice:
        'Milk affected quarters regularly, Apply warm compresses, Maintain clean bedding, and consult vet for anti-inflammatory medication.',
      severity: 'Medium',
    };
  }

  // Foot and Mouth Disease
  if (symptoms.fever && symptoms.diarrhea && symptoms.weakness) {
    return {
      disease: 'Foot and Mouth Disease',
      advice:
        'Immediately isolate the animal, Disinfect premises, Report to veterinary authorities, and provide soft feed.',
      severity: 'High',
    };
  }

  // Parasitic Infection
  if (symptoms.diarrhea && symptoms.weakness && !symptoms.fever) {
    return {
      disease: 'Parasitic Infection',
      advice:
        'Deworm the animal, Provide clean water, Practice rotational grazing, and maintain clean housing.',
      severity: 'Low',
    };
  }
}
