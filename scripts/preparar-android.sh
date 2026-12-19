#!/bin/bash
# Retoca el proyecto Android que crea Capacitor: añade el permiso de ubicación «siempre»,
# para que en Ajustes del móvil aparezca la opción «Permitir siempre».
set -e
M=android/app/src/main/AndroidManifest.xml
if ! grep -q ACCESS_BACKGROUND_LOCATION "$M"; then
  sed -i 's#</manifest>#    <uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />\n</manifest>#' "$M"
fi
echo "Manifiesto listo:"; grep -n "uses-permission" "$M"
