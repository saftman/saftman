<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/realtm-motion.png">
  <img src="assets/realtm-motion.gif" alt="realtm, tools for creators" width="1200" height="360">
</picture>

I’m **realtm**. I build software that runs on your own devices, from a dashboard for self-hosted streams to an offline Android fitness journal.

[Website](https://wappla.de/) · [StreamKit](#streamkit) · [REALFIT](#realfit) · [More projects](#more-projects) · [Open-source contributions](#open-source-contributions)

## StreamKit

I maintain [StreamKit](https://github.com/saftman/streamkit), a Python toolkit for IRL streamers. Its local dashboard helps you check an ingest URL, choose a bitrate, generate a MediaMTX relay configuration and test your OBS connection before going live.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/streamkit-flow.png">
  <img src="assets/streamkit-flow.gif" alt="A typical self-hosted stream goes from a phone encoder through a MediaMTX relay to OBS." width="1200" height="236">
</picture>

[Desktop and CLI builds](https://github.com/saftman/streamkit/releases) · [First-stream guide](https://github.com/saftman/streamkit/blob/main/docs/guides/first-stream.md) · [Good first issues](https://github.com/saftman/streamkit/labels/good%20first%20issue)

## REALFIT

I’m building [REALFIT](https://github.com/saftman/realfit) with Kotlin, Jetpack Compose and Room. It reads step totals from Health Connect and keeps workout history on the phone. Each discipline has a seven-day goal, so the dashboard shows which one needs attention this week.

<p align="center">
  <a href="https://github.com/saftman/realfit#inside-the-app"><img src="https://raw.githubusercontent.com/saftman/realfit/f7668b4780fdbfea4785a19a1e003575e2685b24/docs/screenshots/today.png" width="23%" alt="REALFIT dashboard with three weekly progress rings"></a>
  &nbsp;
  <a href="https://github.com/saftman/realfit#inside-the-app"><img src="https://raw.githubusercontent.com/saftman/realfit/f7668b4780fdbfea4785a19a1e003575e2685b24/docs/screenshots/training.png" width="23%" alt="Active cardio session and workout timer"></a>
  &nbsp;
  <a href="https://github.com/saftman/realfit#inside-the-app"><img src="https://raw.githubusercontent.com/saftman/realfit/f7668b4780fdbfea4785a19a1e003575e2685b24/docs/screenshots/devices.png" width="23%" alt="Bluetooth device setup with experimental Xiaomi S200 support"></a>
</p>

The app is in development. I’m looking for testers to verify heart rate, GPS distance and scale readings on physical devices.

[Android builds](https://github.com/saftman/realfit/actions/workflows/android.yml) · [Hardware checklist](https://github.com/saftman/realfit/blob/main/docs/HARDWARE.md) · [Contributors](https://github.com/saftman/realfit/blob/main/CONTRIBUTORS.md)

## More projects

- [**RealTM Render Studio**](https://github.com/saftman/mcrender) · Pose Minecraft characters, adjust lighting and render thumbnails locally in the browser. Built with TypeScript. [Studio preview](https://github.com/saftman/mcrender/blob/main/docs/screens/studio-uebersicht.png) · [Windows builds](https://github.com/saftman/mcrender/releases/latest)
- [**IRL Toolkit**](https://github.com/saftman/irl-toolkit) · A small command-line tool for offline text and link processing, built with the Python standard library.

## Open-source contributions

| Project | Merged contribution |
| --- | --- |
| [Retrocam #3](https://github.com/quangshuynh/retrocam/pull/3) | Released the previous video URL when returning to the file picker so large clips could be freed sooner. |
| [Occupancy Engine #3](https://github.com/takumi-dev/occupancy-engine/pull/3) | Added a regression test for late arrivals that change a previously recorded occupancy peak. |
| [SELLABLE #293](https://github.com/HarshDubey23/SELLABLE/pull/293) | Removed duplicate CLI options while preserving their original order. |
| [module-script-html #68](https://github.com/jeeem/module-script-html/pull/68) | Documented cross-origin module recovery and tested how Chromium handles CDN response headers. |
| [Musical Match Saga #702](https://github.com/hannahro15/Musical-Match-Saga/pull/702) | Fixed the First Match achievement so matches in Zen mode count too. |

[Browse all public merged pull requests](https://github.com/search?q=is%3Apr+is%3Amerged+author%3Asaftman+is%3Apublic&type=pullrequests)
