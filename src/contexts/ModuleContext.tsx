// SmartGain Frontend - Module Context
// Controls active application mode: Weight Gain vs Weight Loss

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type AppModule = 'weight-gain' | 'weight-loss';

export interface ModuleContextValue {
  module: AppModule;
  setModule: (module: AppModule) => void;
  toggleModule: () => void;
  isWeightLoss: boolean;
  isWeightGain: boolean;
  accentClass: string;
}

const MODULE_STORAGE_KEY = 'smartgain_active_module';

const ModuleContext = createContext<ModuleContextValue | undefined>(undefined);

export const ModuleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [module, setModuleState] = useState<AppModule>(() => {
    const saved = localStorage.getItem(MODULE_STORAGE_KEY);
    if (saved === 'weight-loss' || saved === 'weight-gain') {
      return saved;
    }
    // Default based on URL pathname
    if (typeof window !== 'undefined' && window.location.pathname.includes('weight-loss')) {
      return 'weight-loss';
    }
    return 'weight-gain';
  });

  const setModule = (newModule: AppModule) => {
    setModuleState(newModule);
    localStorage.setItem(MODULE_STORAGE_KEY, newModule);
  };

  const toggleModule = () => {
    const next = module === 'weight-gain' ? 'weight-loss' : 'weight-gain';
    setModule(next);
  };

  const isWeightLoss = module === 'weight-loss';
  const isWeightGain = module === 'weight-gain';
  const accentClass = isWeightLoss 
    ? 'from-teal-500 to-cyan-500 text-teal-400' 
    : 'from-orange-500 to-amber-500 text-orange-400';

  return (
    <ModuleContext.Provider
      value={{
        module,
        setModule,
        toggleModule,
        isWeightLoss,
        isWeightGain,
        accentClass,
      }}
    >
      {children}
    </ModuleContext.Provider>
  );
};

const defaultModuleContext: ModuleContextValue = {
  module: 'weight-gain',
  setModule: () => {},
  toggleModule: () => {},
  isWeightLoss: false,
  isWeightGain: true,
  accentClass: 'from-orange-500 to-amber-500 text-orange-400',
};

export const useModule = (): ModuleContextValue => {
  const context = useContext(ModuleContext);
  return context || defaultModuleContext;
};
