import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importamos nuestras pantallas
import PatientListScreen from './src/app/PatientListScreen';
import PatientDetailScreen from './src/app/PatientDetailScreen';

// 1. Definimos las rutas y qué parámetros reciben (Obligatorio por usar TypeScript)
export type RootStackParamList = {
  PatientList: undefined; // La lista no necesita recibir ningún ID
  PatientDetail: { userId: number; userName: string }; // El detalle necesita saber qué paciente mostrar
};

// 2. Creamos el "Stack" (el mazo de cartas de navegación)
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="PatientList">
        {/* Pantalla 1: Lista */}
        <Stack.Screen 
          name="PatientList" 
          component={PatientListScreen} 
          options={{ title: 'Ronda Médica' }} // El texto de la barra superior
        />
        
        {/* Pantalla 2: Detalle */}
        <Stack.Screen 
          name="PatientDetail" 
          component={PatientDetailScreen} 
          // Hacemos que el título de la pantalla sea el nombre del paciente
          options={({ route }) => ({ title: route.params.userName })} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}