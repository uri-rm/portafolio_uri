# Portafolio

## Despliegue en GitHub Pages

1. Crea un repositorio **público** con el nombre exacto `TU-USUARIO.github.io`, sustituyendo `TU-USUARIO` por tu usuario de GitHub. La URL del sitio será `https://TU-USUARIO.github.io/`.
2. En el repositorio, abre **Settings → Pages → Build and deployment** y selecciona **Source: GitHub Actions**.
3. Cada push a `main` ejecuta el workflow y publica el sitio automáticamente. Puedes seguir el resultado en la pestaña **Actions**.

Para probar la compilación y la vista previa local:

```sh
npm run build && npm run preview
```

### Problemas habituales

- **Mayúsculas y minúsculas:** GitHub Actions compila en Linux, que distingue el uso de mayúsculas en imports y nombres de archivos. Asegúrate de que coincidan exactamente.
- **`npm ci` falla:** normalmente `package.json` y `package-lock.json` no están sincronizados. Ejecuta `npm install`, revisa los cambios del lockfile y vuelve a probar `npm ci`.
- **Archivos de más de 100 MB:** GitHub rechaza el push de archivos individuales por encima de ese límite; considera alojar videos grandes en YouTube y enlazarlos desde `video`.
- **Repositorio privado con GitHub Free:** GitHub Pages en el plan gratuito requiere que el repositorio sea público.
