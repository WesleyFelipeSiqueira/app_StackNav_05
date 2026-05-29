import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Principal from './src/Telas/Principal';
import Tela01 from './src/Telas/Tela01';
import Tela02 from './src/Telas/Tela02';
import Tela03 from './src/Telas/Tela03';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Principal">
        <Stack.Screen 
          name="Principal" 
          component={Principal} 
          options={{ title: 'Guia IHC', headerStyle: { backgroundColor: '#4B0082' }, headerTintColor: '#fff' }} 
        />
        <Stack.Screen 
          name="Tela01" 
          component={Tela01} 
          options={{ title: 'Ergonomia Visual', headerStyle: { backgroundColor: '#4B0082' }, headerTintColor: '#fff' }} 
        />
        <Stack.Screen 
          name="Tela02" 
          component={Tela02} 
          options={{ title: 'Fatores Humanos', headerStyle: { backgroundColor: '#4B0082' }, headerTintColor: '#fff' }} 
        />
        <Stack.Screen 
          name="Tela03" 
          component={Tela03} 
          options={{ title: 'Conclusão', headerStyle: { backgroundColor: '#4B0082' }, headerTintColor: '#fff' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}