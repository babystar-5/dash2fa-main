import React, { createContext, useContext, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { THEME_COLORS, ThemeKey } from '@/constants/colors';
import { useAuth } from '@/hooks/auth-store';

interface ThemeContextType {
  theme: typeof THEME_COLORS[ThemeKey];
  colors: typeof THEME_COLORS[ThemeKey];
  themeKey: ThemeKey;
  changeTheme: (newTheme: ThemeKey) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const { user, updateUserTheme } = useAuth();
  const colorScheme = useColorScheme();
  
  const themeKey = user?.colorScheme as ThemeKey || 'wordpress';
  const theme = THEME_COLORS[themeKey];
  
  const changeTheme = (newTheme: ThemeKey) => {
    updateUserTheme(newTheme);
  };
  
  return (
    <ThemeContext.Provider value={{ theme, colors: theme, themeKey, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};