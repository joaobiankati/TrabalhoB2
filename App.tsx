import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import ProductForm from './screens/ProductForm';
import ProductList from './screens/ProductList';
import { RootStackParamList } from './types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator initialRouteName="ProductForm">
        <Stack.Screen 
          name="ProductForm" 
          component={ProductForm}
          options={{ title: 'Cadastro de Produto' }}
        />
        <Stack.Screen 
          name="ProductList" 
          component={ProductList}
          options={{ title: 'Lista de Produtos' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
