# Znünipause

Ein kleines Aufbau- und Lebensspiel aus der Schweiz: Schule und Ort bauen, den Menschen im Alltag zuschauen oder selber als Person mitspielen. Läuft im Browser, auch auf dem Handy.

## Spielen

**https://velo78.github.io/znuenipause/**

Es braucht keine Installation und kein Konto. Über «Zum Home-Bildschirm» im Browser lässt sich das Spiel wie eine App ablegen, danach läuft es auch ohne Internet.

Gespeichert wird im Browser. Unter **Menü → Spielstände** lässt sich ein Ort als Datei sichern und auf einem anderen Gerät laden.

## Ändern

Der lesbare Code liegt in `quelle/`. Die Reihenfolge der Dateien steht in `quelle/reihenfolge.txt`. `index.html` nicht von Hand ändern, sondern neu bauen:

```
npm install
npm run bau
```

## Fremde Bestandteile

- [three.js](https://threejs.org) r128, MIT-Lizenz (`lib/three-LICENSE.txt`)
- Schrift Rubik, SIL Open Font License (`lib/rubik-LICENSE.txt`)
