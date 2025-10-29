import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';

export default function TabLayout() {
  const backgroundColor = '#1b1717ff';
  const borderColor = '#e5e5e5';
  const activeTintColor = '#40c4bdff';
  const inactiveTintColor = '#6ec5dfff';
  const iconSize = 32;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarActiveTintColor: activeTintColor,
        tabBarInactiveTintColor: inactiveTintColor,
        tabBarStyle: {
          position: 'absolute',
          top: 0, // Move tab bar to the top
          left: 10,
          right: 10,
          backgroundColor: backgroundColor,
          borderRadius: 30,
          height: 70,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: 5 },
          shadowRadius: 15,
          elevation: 6,
          borderBottomWidth: 1,
          borderBottomColor: borderColor,
          paddingHorizontal: 20,
          zIndex: 1000, // Ensure tab bar is above other content
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '600',
          marginTop: 6,
          fontFamily: 'System',
          textAlign: 'center',
          color: inactiveTintColor,
        },
        tabBarIconStyle: {
          marginBottom: 0, // Adjust spacing since labels are below icons at top
        },
        tabBarIndicatorStyle: {
          backgroundColor: activeTintColor,
          height: 3,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={iconSize} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={iconSize} name="paperplane.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="login"
        options={{
          title: 'Log In',
          tabBarIcon: ({ color }) => <IconSymbol size={iconSize} name="person.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
