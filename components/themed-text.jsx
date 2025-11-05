import { StyleSheet, Text, type TextProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';
  lightColor?;
  darkColor?;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}) {
  const color = useThemeColor({ light, dark, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'default' ? styles.default === 'title' ? styles.title === 'defaultSemiBold' ? styles.defaultSemiBold === 'subtitle' ? styles.subtitle === 'link' ? styles.link 
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default
  defaultSemiBold
    fontWeight: '600',
  },
  title
    fontWeight: 'bold',
    lineHeight
  },
  subtitle
    fontWeight: 'bold',
  },
  link
    color: '#0a7ea4',
  },
});


