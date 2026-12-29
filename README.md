# Plan B1 de Mafe

Aplicación personal para pasar del inglés B1 actual al **Cambridge B1 Preliminary (PET)** con meta de **170** en la Cambridge English Scale (Pass with Distinction) en junio de 2027. El mismo sistema se puede reutilizar después para B2 First.

La interfaz está en español. El contenido de aprendizaje está en inglés, con ayuda en español cuando hace falta.

## Qué incluye

- Calendario desde el 30 de diciembre de 2026 hasta la fecha del examen. El inicio y el examen se pueden cambiar en Ajustes.
- Clases lunes, miércoles y viernes, de 8:00 p. m. a 10:00 p. m.
- Tareas martes, jueves, sábado y domingo, en el mismo horario.
- Simulacros con recursos oficiales y registro de puntajes.
- Vocabulario semanal, lista personal y progreso guardado en el navegador.

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite.

## Cómo publicarlo en Netlify

1. Sube este repositorio a Netlify.
2. Comando de build: `npm run build`
3. Carpeta de publicación: `dist`

El archivo `netlify.toml` ya incluye la redirección SPA.

## Datos

El progreso se guarda en `localStorage` detrás de una capa de repositorio (`src/data`). Más adelante se puede conectar Supabase sin cambiar las pantallas.
