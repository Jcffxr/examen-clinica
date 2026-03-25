import { useState, useEffect } from 'react';
import { User } from '../models/User';
import { userService } from '../services/userService';

export const usePatients = () => {
  // Aquí guardamos nuestros estados (datos, carga y errores)
    const [patients, setPatients] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

  // Función para traer los pacientes desde la API
    const loadPatients = async () => {
    setIsLoading(true);
    setError(null);
    try {
        const data = await userService.getUsers();
        setPatients(data);
    } catch (err) {
        setError('No se pudo cargar la lista de pacientes. Revisa tu conexión.');
    } finally {
        setIsLoading(false);
    }
    };

  // useEffect hace que loadPatients se ejecute automáticamente cuando la pantalla se abre
    useEffect(() => {
    loadPatients();
    }, []);

  // Función para eliminar un paciente
    const deletePatient = async (id: number) => {
    try {
        await userService.deleteUser(id);
      // Si la API lo eliminó con éxito, lo quitamos de nuestra lista visual
        setPatients((prevPatients) => prevPatients.filter(patient => patient.id !== id));
    } catch (err) {
      // Lanzamos el error para que la pantalla lo atrape y muestre un "Alert"
        throw new Error('No se pudo eliminar al paciente.');
    }
    };

  // Devolvemos todo lo que la pantalla va a necesitar usar
    return {
    patients,
    isLoading,
    error,
    deletePatient,
    reloadPatients: loadPatients // Por si queremos poner un botón de "Recargar"
    };
};