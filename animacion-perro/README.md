# Animación: perro saltando 3 veces (Remotion)

```bash
npm install
npm run studio   # vista previa interactiva
npx remotion render src/index.ts PerroSaltando out/perro-saltando.mp4
```

- Composición `PerroSaltando`: 1280x720, 30 fps, 200 frames (~6,7 s).
- Código en `src/PerroSaltando.tsx`: cada salto tiene fase de agacharse, vuelo parabólico y aterrizaje con rebote.
- `perro-saltando.mp4` es el vídeo ya renderizado.
