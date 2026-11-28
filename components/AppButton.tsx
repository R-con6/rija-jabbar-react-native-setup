import React from 'react';
import {Text, TouchableOpacity, View, StyleSheet} from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  icon?: string;
  iconColor?: string;
};

const AppButton = ({
  title,
  onPress,
  variant = 'primary',
  icon,
  iconColor = '#111827',
}: Props) => {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      style={[styles.button, isPrimary ? styles.primary : styles.outline]}
      onPress={onPress}
      activeOpacity={0.8}>
      <View style={styles.content}>
        {icon ? (
          <Text style={[styles.icon, {color: iconColor}]}>{icon}</Text>
        ) : null}
        <Text style={isPrimary ? styles.primaryText : styles.outlineText}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  primary: {backgroundColor: '#2F6BEA'},
  outline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  content: {flexDirection: 'row', alignItems: 'center'},
  icon: {fontSize: 16, fontWeight: 'bold', marginRight: 8},
  primaryText: {color: '#FFFFFF', fontSize: 14, fontWeight: '600'},
  outlineText: {color: '#111827', fontSize: 14, fontWeight: '500'},
});

export default AppButton;