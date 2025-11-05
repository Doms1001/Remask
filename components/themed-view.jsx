import { View, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';
  lightColor?;
  darkColor?;
};

export function ThemedView({ style, lightColor, darkColor, ...otherProps }) {
  const backgroundColor = useThemeColor({ light, dark, 'background');

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}


