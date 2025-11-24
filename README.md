# Bienvenido a tu app de Expo 👋

Esta es un proyecto de [Expo](https://expo.dev) creado con [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Comenzar

1. Instala dependencias

   ```bash
   npm install
   ```

2. Inicia la app

   ```bash
   npx expo start
   ```

En la salida encontrarás opciones para abrir la app en un

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), un sandbox limitado para probar desarrollo con Expo

Puedes comenzar a desarrollar editando los archivos dentro del directorio **app**. Este proyecto usa [enrutamiento basado en archivos](https://docs.expo.dev/router/introduction).

## Obtener un proyecto limpio

Cuando estés listo, ejecuta:

```bash
npm run reset-project
```

Este comando moverá el código inicial a **app-example** y creará un directorio **app** vacío donde puedes comenzar a desarrollar.

## Aprende más

Para aprender más sobre cómo desarrollar tu proyecto con Expo, revisa los siguientes recursos:

- [Documentación de Expo](https://docs.expo.dev/): Aprende fundamentos o profundiza en temas avanzados con nuestras [guías](https://docs.expo.dev/guides).
- [Tutorial Learn Expo](https://docs.expo.dev/tutorial/introduction/): Sigue un tutorial paso a paso donde crearás un proyecto que se ejecuta en Android, iOS y la web.

## Únete a la comunidad

Únete a nuestra comunidad de desarrolladores creando apps universales.

- [Expo en GitHub](https://github.com/expo/expo): Ve la plataforma de código abierto y contribuye.
- [Comunidad en Discord](https://chat.expo.dev): Chatea con usuarios de Expo y pregunta dudas.

## Demo (video)

Incluye un video corto (≤ 2 min) que muestre el flujo: Login → Tabs → Perfil. Sube el video a Loom o YouTube y pega el enlace aquí:

Video: [Ejemplo](https://youtu.be/ENLACE_DE_EJEMPLO)

## Entrega para EVA

Crea un archivo `entrega.txt` con el siguiente contenido y súbelo a EVA:

```text
Nombre: [Tu Nombre Completo]
Repositorio: https://github.com/usuario/mi-app-evaluacion1
Fecha: 02/11/2025
```

Reemplaza los valores por los reales antes de entregar.

## Cambios recientes: Estructura de rutas

He reorganizado el layout raíz para usar `<Slot />` y movido la estructura de `Stack` a una carpeta de layout separada:

- `app/_layout.tsx` ahora solo maneja la comprobación de autenticación (spinner/redirect) y devuelve `<Slot />`.
- El `Stack` principal está en `app/(main)/_layout.tsx`.
- Para mantener compatibilidad, `app/(main)/index.tsx`, `app/(main)/login.tsx` y `app/(main)/modal.tsx` re-exportan los componentes originales en la raíz.
- El grupo de pestañas está en `app/(tabs)/_layout.tsx` y sus pantallas en `app/(tabs)/*`.

Qué significa para ti:

- No es necesario cambiar imports en componentes; las rutas basadas en archivos siguen funcionando.
- Si quieres editar la navegación (Stacks o Tabs) modifica los archivos en `app/(main)` o `app/(tabs)` según corresponda.

Probar localmente

- Inicia el servidor con `npx expo start`.
- Abre la app en Expo Go (QR) o en un emulador. La pantalla `app/index.tsx` redirige automáticamente a `/(tabs)/tasks` si el usuario está autenticado, o a `/login` si no lo está.

Notas

- Dejé re-exportadores en `app/(main)` para evitar romper rutas mientras se migra la estructura. Si prefieres que mueva físicamente los archivos (eliminando los originales), lo puedo hacer.
