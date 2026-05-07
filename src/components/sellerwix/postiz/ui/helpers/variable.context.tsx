'use client';

import React, { createContext, useContext } from 'react';

interface Variables {
  billingEnabled?: boolean;
  analyticsEnabled?: boolean;
  userTier?: string;
  disableXAnalytics?: boolean;
  [key: string]: any;
}

interface VariableContextType extends Variables {
  setVariables?: (variables: Variables) => void;
}

const VariableContext = createContext<VariableContextType | undefined>(undefined);

export const VariableProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [variables, setVariables] = React.useState<Variables>({
    billingEnabled: true,
    analyticsEnabled: true,
    userTier: 'free',
    disableXAnalytics: false,
  });

  return (
    <VariableContext.Provider value={{ ...variables, setVariables }}>
      {children}
    </VariableContext.Provider>
  );
};

export const useVariables = (): VariableContextType => {
  const context = useContext(VariableContext);
  if (!context) {
    throw new Error('useVariables must be used within a VariableProvider');
  }
  return context;
};
