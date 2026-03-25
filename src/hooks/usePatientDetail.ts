import { useState, useEffect, useCallback } from 'react';
import { User } from '../models/User';
import { ClinicalNote } from '../models/ClinicalNote';
import { userService } from '../services/userService';
import { noteStorage } from '../storage/noteStorage';

export const usePatientDetail = (userId: number) => {
  // Estados para la UI
    const [patient, setPatient] = useState<User | null>(null);
    const [note, setNote] = useState<string>(''); // Aquí guardamos el texto de la nota
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

  // Función para cargar tanto el paciente de la API como su nota local
    const loadPatientData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // 1. Traemos el detalle del paciente desde la API
        const patientData = await userService.getUserById(userId);
        setPatient(patientData);

      // 2. Revisamos si ya existe una nota guardada localmente
        const existingNote = await noteStorage.getNote(userId);
        if (existingNote) {
        setNote(existingNote.content);
        }
    } catch (err) {
        setError('No se pudo cargar la información del paciente.');
    } finally {
        setIsLoading(false);
    }
    }, [userId]);

  // Ejecutamos la carga al abrir la pantalla de detalle
    useEffect(() => {
    loadPatientData();
    }, [loadPatientData]);

  // Función para guardar o actualizar la nota clínica localmente
    const saveClinicalNote = async (content: string) => {
    try {
        const newNote: ClinicalNote = { userId, content };
      await noteStorage.saveNote(newNote); // Lo guardamos en AsyncStorage
      setNote(content); // Actualizamos el estado visual para que el médico vea lo que escribió
    } catch (err) {
        throw new Error('Error al guardar la nota localmente.');
    }
    };

    return {
    patient,
    note,
    isLoading,
    error,
    saveClinicalNote,
    reload: loadPatientData
    };
};