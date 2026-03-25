import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { usePatients } from '../hooks/usePatients';
import { User } from '../models/User';

// Esto le dice a TypeScript qué propiedades de navegación recibe esta pantalla
type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'PatientList'>;
};

export default function PatientListScreen({ navigation }: Props) {
  // Aquí usamos el Hook que creamos antes para traer toda la lógica
    const { patients, isLoading, error, deletePatient } = usePatients();

  // Función para confirmar y eliminar un paciente
    const handleDelete = (id: number, name: string) => {
    Alert.alert('Eliminar paciente', `¿Seguro que deseas eliminar a ${name}?`, [
        { text: 'Cancelar', style: 'cancel' },
        {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
            try {
            await deletePatient(id);
            } catch (err) {
            Alert.alert('Error', 'No se pudo eliminar al paciente.');
            }
        },
        },
    ]);
    };

  // 1. Estado: Cargando
    if (isLoading) {
    return (
        <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Cargando pacientes...</Text>
        </View>
    );
    }

  // 2. Estado: Error
    if (error) {
    return (
        <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        </View>
    );
    }

  // Cómo se dibuja cada "tarjeta" de paciente
    const renderItem = ({ item }: { item: User }) => (
    <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('PatientDetail', { userId: item.id, userName: item.name })}
    >
        <View style={styles.cardInfo}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.company}>Especialidad: {item.company.name}</Text>
        </View>

        <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDelete(item.id, item.name)}
        >
        <Text style={styles.deleteText}>Eliminar</Text>
        </TouchableOpacity>
    </TouchableOpacity>
    );

  // 3. Estado: Lista de pacientes (y vacía si borramos todos)
    return (
    <View style={styles.container}>
        <FlatList
        data={patients}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No hay pacientes en la lista.</Text>}
        />
    </View>
    );
}

// Estilos visuales
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    loadingText: { marginTop: 10, fontSize: 16, color: '#555' },
    errorText: { fontSize: 16, color: 'red', textAlign: 'center' },
    emptyText: { fontSize: 16, textAlign: 'center', marginTop: 50, color: '#777' },
    list: { padding: 16 },
    card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    },
    cardInfo: { flex: 1 },
    name: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    email: { fontSize: 14, color: '#666', marginTop: 4 },
    company: { fontSize: 14, color: '#0066cc', marginTop: 4, fontStyle: 'italic' },
    deleteButton: {
    backgroundColor: '#ff4d4d',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginLeft: 10,
    },
    deleteText: { color: '#fff', fontWeight: 'bold' },
});