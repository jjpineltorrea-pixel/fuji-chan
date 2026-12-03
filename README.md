# Fuji-chan 🗻

Fuji-chan: la app de Juan y Julia para preparar nuestra aventura en Japón.

_Fuji-chan: Juan and Julia's app to get ready for our adventure in Japan._

## Instalar en el móvil (Android)

1. Entra en **[Releases](https://github.com/jjpineltorrea-pixel/fuji-chan/releases/latest)** desde el móvil.
2. Descarga el archivo `Fuji-chan-1.0.X.apk`.
3. Ábrelo y, si el móvil lo pide, permite **instalar apps desconocidas** para el navegador.
4. Para la voz japonesa: Ajustes del móvil → Sistema → Idiomas → Salida de texto a voz → Google → instalar **japonés**.

Las versiones nuevas se instalan encima y conservan el progreso. La app avisa cuando hay una.

## Cómo está hecha

- App web empaquetada con **Capacitor 8** (`src/` → `www/` → `android/`).
- Temario en `src/content/` (frases, kana, unidades, mapa).
- GitHub Actions compila la APK en cada cambio y la publica en Releases.
