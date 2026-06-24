import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import UnidadesSaudeScreen from '../screens/UnidadesSaudeScreen';
import HistoricoScreen from '../screens/HistoricoScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1565C0' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          tabBarActiveTintColor: '#1565C0',
          tabBarInactiveTintColor: '#9E9E9E',
          tabBarStyle: { paddingBottom: 4, height: 58 },
        }}
      >
        <Tab.Screen
          name="Início"
          component={HomeScreen}
          options={{
            title: 'Recife Saúde',
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏠</Text>,
          }}
        />
        <Tab.Screen
          name="Unidades"
          component={UnidadesSaudeScreen}
          options={{
            title: 'Unidades de Saúde',
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏥</Text>,
          }}
        />
        <Tab.Screen
          name="Histórico"
          component={HistoricoScreen}
          options={{
            title: 'Histórico de Localização',
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📋</Text>,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
