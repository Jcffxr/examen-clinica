
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ClinicalNote } from '../models/ClinicalNote';

// Usamos un prefijo para no mezclar estas notas con otras cosas que la app pueda guardar en el futuro
const NOTE_KEY_PREFIX = '@clinical_note_';

export const noteStorage = {
  // 1. Guardar la nota de un paciente
    saveNote: async (note: ClinicalNote): Promise<void> => {
    try {
        const jsonValue = JSON.stringify(note);
      // Guardamos la nota usando el ID del paciente como parte de la "llave"
        await AsyncStorage.setItem(`${NOTE_KEY_PREFIX}${note.userId}`, jsonValue);
    } catch (error) {
        console.error('Error guardando la nota', error);
        throw new Error('No se pudo guardar la nota localmente');
    }
    },

  // 2. Obtener la nota de un paciente por su ID
    getNote: async (userId: number): Promise<ClinicalNote | null> => {
    try {
        const jsonValue = await AsyncStorage.getItem(`${NOTE_KEY_PREFIX}${userId}`);
      // Si existe, la parseamos de vuelta a objeto. Si no, devolvemos null.
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
        console.error('Error leyendo la nota', error);
        return null;
    }
    }
};