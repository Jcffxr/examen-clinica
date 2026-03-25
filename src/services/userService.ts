import { User } from '../models/User';

const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

export const userService = {
  // 1. Obtener todos los pacientes [cite: 14, 15]
    getUsers: async (): Promise<User[]> => {
    const response = await fetch(BASE_URL);
    if (!response.ok) throw new Error('Error al obtener los pacientes');
    return await response.json();
    },

  // 2. Obtener un paciente específico [cite: 21]
    getUserById: async (id: number): Promise<User> => {
    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) throw new Error('Error al obtener el detalle del paciente');
    return await response.json();
    },

  // 3. Eliminar un paciente [cite: 29]
    deleteUser: async (id: number): Promise<void> => {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('No se pudo eliminar al paciente'); // [cite: 30]
    },
};