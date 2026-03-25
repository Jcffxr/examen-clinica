# Examen Clínica

Aplicación móvil hecha con Expo + React Native para gestionar pacientes y notas clínicas.

## Requisitos

- Node.js 18+
- npm 9+

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm run start
```

También podés usar:

- `npm run android`
- `npm run ios`
- `npm run web`

## Estructura principal

- `src/app`: pantallas (`PatientListScreen`, `PatientDetailScreen`)
- `src/hooks`: hooks de datos (`usePatients`, `usePatientDetail`)
- `src/models`: modelos (`User`, `ClinicalNote`)
- `src/services`: servicios (`userService`)
- `src/storage`: persistencia local (`noteStorage`)

## Tecnologías

- Expo 54
- React Native 0.81
- TypeScript
- React Navigation
- AsyncStorage
