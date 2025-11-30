import React, {createContext, useContext, useState} from 'react';

const NavigationContext = createContext();

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
};

export const NavigationProvider = ({children}) => {
  const [currentScreen, setCurrentScreen] = useState('Map');
  const [screenParams, setScreenParams] = useState({});
  const [screenStack, setScreenStack] = useState(['Map']);

  const navigate = (screenName, params = {}) => {
    setCurrentScreen(screenName);
    setScreenParams(params);
    setScreenStack(prev => [...prev, screenName]);
  };

  const goBack = () => {
    if (screenStack.length > 1) {
      const newStack = [...screenStack];
      newStack.pop();
      const previousScreen = newStack[newStack.length - 1];
      setScreenStack(newStack);
      setCurrentScreen(previousScreen);
      setScreenParams({});
    }
  };

  const canGoBack = () => screenStack.length > 1;

  return (
    <NavigationContext.Provider
      value={{currentScreen, screenParams, navigate, goBack, canGoBack}}>
      {children}
    </NavigationContext.Provider>
  );
};