import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Check } from 'lucide-react-native';
import { useTheme } from '@/components/ThemeProvider';
import { THEME_COLORS, ThemeKey } from '@/constants/colors';

export const ThemeSelector: React.FC = () => {
  const { themeKey, changeTheme, theme } = useTheme();
  
  const themeKeys = Object.keys(THEME_COLORS) as ThemeKey[];
  
  return (
    <View style={styles.container} testID="theme-selector">
      <Text style={[styles.title, { color: theme.text }]}>
        Choose Theme
      </Text>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.themesContainer}
      >
        {themeKeys.map((key) => {
          const themeColors = THEME_COLORS[key];
          const isSelected = key === themeKey;
          
          return (
            <TouchableOpacity
              key={key}
              style={[
                styles.themeItem,
                { borderColor: isSelected ? theme.primary : theme.border }
              ]}
              onPress={() => changeTheme(key)}
              testID={`theme-${key}`}
            >
              <View style={[styles.colorPreview, { backgroundColor: themeColors.primary }]} />
              <Text style={[styles.themeName, { color: theme.text }]}>
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Text>
              
              {isSelected && (
                <View style={[styles.checkmark, { backgroundColor: theme.primary }]}>
                  <Check size={16} color="#fff" />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  themesContainer: {
    paddingHorizontal: 12,
  },
  themeItem: {
    width: 100,
    height: 120,
    borderRadius: 8,
    borderWidth: 2,
    marginHorizontal: 4,
    padding: 8,
    position: 'relative',
  },
  colorPreview: {
    width: '100%',
    height: 60,
    borderRadius: 4,
    marginBottom: 8,
  },
  themeName: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
});