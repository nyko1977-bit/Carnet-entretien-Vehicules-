# Générer l'APK Android d'Autocarnet

Ce projet est configuré pour être converti en APK Android avec **Capacitor** (ou en TWA via **PWABuilder**).

## Option 1 — Générer l'APK automatiquement dans le cloud (sans Android Studio)

1. Poussez ce dépôt sur GitHub (`main` ou `master`).
2. Ouvrez l'onglet **Actions** → workflow **Build Android APK**.
3. Attendez la fin du build (ou lancez-le manuellement avec **Run workflow**).
4. Téléchargez l'artefact **`autocarnet-android-apk`** contenant le fichier `app-debug.apk`.
5. Installez le fichier sur votre téléphone Android (autorisez l'installation depuis une source inconnue si demandé).

## Option 2 — Générer l'APK localement avec Android Studio

Prérequis : Node.js 24+, Java 21 (JDK), Android Studio + Android SDK.

```bash
npm install --legacy-peer-deps
npm run build
npm run cap:add
npx @capacitor/assets generate --android --iconBackgroundColor '#0F172A' --splashBackgroundColor '#0F172A'
npm run cap:sync
npm run cap:open
```

Dans Android Studio : **Build → Build Bundle(s) / APK(s) → Build APK(s)** (ou **Generate Signed Bundle / APK** pour une version de production signée).

## Option 3 — Wrapper PWA/TWA (PWABuilder)

Le manifeste Web App (`manifest.webmanifest`), le Service Worker hors ligne (précache léger < 2 Mo + cache dynamique des visuels studio) et les icônes PNG `192x192`, `512x512` et `maskable` sont déjà conformes pour **PWABuilder** / **Bubblewrap**.

1. Déployez l'application en HTTPS.
2. Renseignez l'URL dans [pwabuilder.com](https://www.pwabuilder.com/).
3. Cliquez sur **Package for stores → Android → Download APK**.

## Ce qui est déjà configuré pour Android

- Identifiant d'application : `com.autocarnet.app` (`Autocarnet`)
- Pont natif Capacitor (`@capacitor/core`, `@capacitor/android`, `@capacitor/app`, `@capacitor/status-bar`)
- Gestion du bouton **Retour** matériel Android (ferme modales/tiroirs, revient sur Parc avant de quitter)
- Synchronisation automatique de la **barre d'état Android** avec le thème clair/sombre
- Masquage automatique du bandeau « Installer sur Android » à l'intérieur de l'APK
- Partage natif (`Web Share API`) pour les exports **JSON** et **CSV** dans la WebView Android
- Protection contre le rebond vertical (`overscroll-behavior-y: contain`) et gestion des encoches (`safe-area`)
- Ressources d'icônes Android prêtes dans `resources/` (`icon-only.png`, `icon-foreground.png`, `splash.png`)
- Cache hors ligne optimisé : seules les ressources critiques sont précachées (~1,4 Mo), les 118 visuels studio sont mis en cache au fur et à mesure (`CacheFirst`).
