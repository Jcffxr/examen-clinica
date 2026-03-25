import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    ActivityIndicator, 
    TextInput, 
    TouchableOpacity, 
    Alert, 
    KeyboardAvoidingView, 
    Platform, 
    ScrollView 
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { usePatientDetail } from '../hooks/usePatientDetail';

// Tipado para recibir los parámetros (userId y userName) desde la navegación
type Props = NativeStackScreenProps<RootStackParamList, 'PatientDetail'>;

export default function PatientDetailScreen({ route }: Props) {
    const { userId } = route.params;
    
  // Usamos el hook que creamos para traer los datos del paciente y su nota guardada
    const { patient, note, isLoading, error, saveClinicalNote } = usePatientDetail(userId);
    
  // Estado local para manejar lo que el médico escribe en tiempo real en la caja de texto
    const [textInput, setTextInput] = useState('');

  // Efecto visual: Cuando el hook termina de cargar la nota desde AsyncStorage, 
  // la colocamos dentro de la caja de texto para que el médico la vea y la pueda editar.
    useEffect(() => {
    setTextInput(note);
    }, [note]);

  // Función que se ejecuta al presionar "Guardar"
    const handleSaveNote = async () => {
    try {
        await saveClinicalNote(textInput);
        Alert.alert('Éxito', 'Nota clínica guardada correctamente en el dispositivo.');
    } catch (err) {
        Alert.alert('Error', 'No se pudo guardar la nota.');
    }
    };

  // 1. Estado: Cargando
    if (isLoading) {
    return (
        <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Cargando expediente...</Text>
        </View>
    );
    }

  // 2. Estado: Error
    if (error || !patient) {
    return (
        <View style={styles.centered}>
        <Text style={styles.errorText}>{error || 'Paciente no encontrado'}</Text>
        </View>
    );
    }

  // 3. Estado: Pantalla principal
    return (
    // KeyboardAvoidingView evita que el teclado del celular tape la caja de texto al escribir
    <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
    >
        <ScrollView style={styles.container}>
        
        {/* Tarjeta de información del paciente */}
        <View style={styles.card}>
            <Text style={styles.sectionTitle}>Datos del Paciente</Text>
            <Text style={styles.info}>Nombre: <Text style={styles.bold}>{patient.name}</Text></Text>
            <Text style={styles.info}>Email: <Text style={styles.bold}>{patient.email}</Text></Text>
            <Text style={styles.info}>Especialidad: <Text style={styles.bold}>{patient.company.name}</Text></Text>
        </View>

        {/* Sección de la Nota Clínica */}
        <View style={styles.noteSection}>
            <Text style={styles.sectionTitle}>Nota Clínica Local</Text>
            <TextInput
            style={styles.textInput}
            multiline
            numberOfLines={6}
            placeholder="Escribe las observaciones médicas aquí..."
            value={textInput}
            onChangeText={setTextInput}
            textAlignVertical="top" // Hace que el texto empiece arriba en Android
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSaveNote}>
            <Text style={styles.saveButtonText}>Guardar Nota</Text>
            </TouchableOpacity>
        </View>

        </ScrollView>
    </KeyboardAvoidingView>
    );
}

// Estilos visuales
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    loadingText: { marginTop: 10, fontSize: 16, color: '#555' },
    errorText: { fontSize: 16, color: 'red' },
    card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    },
    noteSection: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#0066cc', marginBottom: 10 },
    info: { fontSize: 16, color: '#333', marginBottom: 6 },
    bold: { fontWeight: 'bold', color: '#000' },
    textInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 120,
    backgroundColor: '#fafafa',
    marginBottom: 16,
    },
    saveButton: {
    backgroundColor: '#28a745',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    },
    saveButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});