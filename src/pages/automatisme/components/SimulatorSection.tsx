
import React, { useState, useEffect } from 'react';

export const SimulatorSection: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [producedItems, setProducedItems] = useState(0);
  const [efficiency, setEfficiency] = useState(0);

  const steps = [
    { name: 'Alimentation Matière', icon: 'ri-inbox-line', color: 'blue', duration: 1000 },
    { name: 'Détection Capteur', icon: 'ri-radar-line', color: 'green', duration: 500 },
    { name: 'Usinage CNC', icon: 'ri-settings-4-line', color: 'amber', duration: 2000 },
    { name: 'Contrôle Qualité', icon: 'ri-search-eye-line', color: 'purple', duration: 800 },
    { name: 'Évacuation Produit', icon: 'ri-archive-line', color: 'emerald', duration: 600 }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          const nextStep = (prev + 1) % steps.length;
          if (nextStep === 0) {
            setProducedItems(count => count + 1);
            setEfficiency(count => Math.min(98, count + Math.random() * 2));
          }
          return nextStep;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, steps.length]);

  const resetSimulation = () => {
    setIsRunning(false);
    setCurrentStep(0);
    setProducedItems(0);
    setEfficiency(0);
  };

  return (
    <section id="simulator" className="py-24 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-amber-300 mb-4">
            INNOVATION SOFIPAC
          </div>
          <h2 className="text-5xl font-black leading-tight mb-6">
            <div>Simulateur de Ligne</div>
            <div className="text-amber-300">Automatisée</div>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez en temps réel le fonctionnement d'une ligne de production automatisée 
            avec nos solutions d'automatisme industriel.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Simulator Visualization */}
          <div className="bg-stone-800 rounded-3xl p-8">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Ligne de Production Simulée</h3>
              <p className="text-gray-400">
                Cliquez sur "Démarrer" pour voir l'automatisation en action
              </p>
            </div>

            {/* Production Line Steps */}
            <div className="space-y-6 mb-8">
              {steps.map((step, index) => {
                const isActive = isRunning && currentStep === index;
                const isCompleted = isRunning && currentStep > index;
                
                return (
                  <div
                    key={index}
                    className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-500 ${
                      isActive 
                        ? 'bg-amber-900/50 border-2 border-amber-300' 
                        : isCompleted 
                          ? 'bg-green-900/30 border border-green-500' 
                          : 'bg-stone-700 border border-stone-600'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isActive 
                        ? 'bg-amber-300 text-stone-900 animate-pulse' 
                        : isCompleted 
                          ? 'bg-green-500 text-white' 
                          : 'bg-stone-600 text-gray-400'
                    }`}>
                      <i className={`${step.icon} text-xl`}></i>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{step.name}</span>
                        {isActive && (
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-amber-300 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-amber-300 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-amber-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        )}
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-stone-600 rounded-full h-2 mt-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            isActive ? 'bg-amber-300' : isCompleted ? 'bg-green-500' : 'bg-stone-600'
                          }`}
                          style={{ 
                            width: isActive ? '100%' : isCompleted ? '100%' : '0%',
                            animation: isActive ? 'pulse 1s infinite' : 'none'
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Controls */}
            <div className="flex gap-4">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`flex-1 font-bold py-3 px-6 rounded-xl transition-colors duration-300 whitespace-nowrap ${
                  isRunning 
                    ? 'bg-red-600 hover:bg-red-700 text-white' 
                    : 'bg-amber-300 hover:bg-amber-400 text-stone-900'
                }`}
              >
                <i className={`${isRunning ? 'ri-pause-line' : 'ri-play-line'} mr-2`}></i>
                {isRunning ? 'Arrêter' : 'Démarrer'}
              </button>
              
              <button
                onClick={resetSimulation}
                className="bg-stone-700 hover:bg-stone-600 text-white font-bold py-3 px-6 rounded-xl transition-colors duration-300 whitespace-nowrap"
              >
                <i className="ri-restart-line mr-2"></i>
                Reset
              </button>
            </div>
          </div>

          {/* Stats & Benefits */}
          <div className="space-y-8">
            {/* Real-time Stats */}
            <div className="bg-stone-800 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6">Statistiques en Temps Réel</h3>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-amber-900/30 rounded-xl p-6 border border-amber-700">
                  <div className="text-3xl font-black text-amber-300 mb-2">
                    {producedItems}
                  </div>
                  <div className="text-sm font-semibold text-amber-100">
                    Pièces Produites
                  </div>
                </div>
                
                <div className="bg-green-900/30 rounded-xl p-6 border border-green-700">
                  <div className="text-3xl font-black text-green-300 mb-2">
                    {efficiency.toFixed(1)}%
                  </div>
                  <div className="text-sm font-semibold text-green-100">
                    Efficacité Ligne
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-stone-800 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6">Avantages de l'Automatisation</h3>
              
              <div className="space-y-4">
                {[
                  { icon: 'ri-time-line', text: 'Cadence optimisée 24h/24', color: 'text-blue-400' },
                  { icon: 'ri-shield-check-line', text: 'Sécurité opérateurs renforcée', color: 'text-green-400' },
                  { icon: 'ri-line-chart-line', text: 'Qualité constante et traçable', color: 'text-purple-400' },
                  { icon: 'ri-money-dollar-circle-line', text: 'ROI rapide sur investissement', color: 'text-amber-400' }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-stone-700 transition-colors duration-200">
                    <i className={`${benefit.icon} text-xl ${benefit.color}`}></i>
                    <span className="font-medium">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-amber-900 to-amber-800 rounded-3xl p-8 text-center">
              <h4 className="text-xl font-bold mb-4">Intéressé par une Solution Similaire ?</h4>
              <p className="text-amber-100 mb-6">
                Nos ingénieurs conçoivent des lignes automatisées sur mesure pour votre activité.
              </p>
              <button className="bg-white text-amber-900 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap">
                <i className="ri-message-3-line mr-2"></i>
                Demander une étude personnalisée
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
