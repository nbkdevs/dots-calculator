# DOTS Score Calculator

Offline, zero-dependency powerlifting **DOTS** score calculator library and CLI in JavaScript (npm) and Python (PyPI). Uses the official 2020 DOTS polynomial coefficients for male and female lifters, supporting both kilograms and pounds.

For the interactive web calculator, see the [DOTS Calculator](https://dotscalculator.com/).

## Features
- Official 2020 DOTS polynomial coefficients (male: 40–210 kg, female: 40–150 kg)
- Kilogram (`kg`) and pound (`lb`) unit support
- Total calculation from squat, bench press, and deadlift
- Reverse lookup: calculate the total needed to reach a target DOTS score

## Packages
- **npm:** [dots-score-calculator](https://www.npmjs.com/package/dots-score-calculator)
- **PyPI:** [dots-score-calculator](https://pypi.org/project/dots-score-calculator/)

## Quick Start

### JavaScript / Node.js
```bash
npm install dots-score-calculator
npx dots-calc --sex male --bw 83 --total 600
```

### Python
```bash
pip install dots-score-calculator
dots-calc --sex male --bw 83 --total 600
```

## Reference
- Online tool & guides: [DOTS Calculator](https://dotscalculator.com/)

## License
MIT

## Published Distributions

- **npm:** [dots-score-calculator](https://www.npmjs.com/package/dots-score-calculator) (mirrors: [PkgStats](https://www.pkgstats.com/pkg:dots-score-calculator), [UNPKG](https://app.unpkg.com/dots-score-calculator@1.0.0), [Socket.dev](https://socket.dev/npm/package/dots-score-calculator), [deps.dev](https://deps.dev/npm/dots-score-calculator))
- **PyPI:** [dots-score-calculator](https://pypi.org/project/dots-score-calculator/) ([PyPI Stats](https://pypistats.org/packages/dots-score-calculator), [Safety DB](https://getsafety.com/packages/pypi/dots-score-calculator))
- **AI & Docs:** [ClawHub Skill](https://clawhub.ai/nbkdevs/skills/dots-calculator) · [Context7 Library](https://context7.com/nbkdevs/dots-calculator)
- **Browser & Mobile:** [Chrome Web Store](https://chromewebstore.google.com/detail/dots-ipf-+-wilks-calculat/lpbgjmidhgjgiplioiekhbndafdcolje) · [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/dots-ipf-wilks-calculator/) · [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/dots-ipf-wilks-calculat/djfpjiabhfpfejomlbpobbbbdojfjead) · [Google Play](https://play.google.com/store/apps/details?id=com.dotscalculator.dotscalculator) · [Amazon Appstore](https://www.amazon.com/dp/B0G3BGHQG2)
- **Directory Profiles:** [Product Hunt](https://www.producthunt.com/products/dots-calculator) · [Peerlist](https://peerlist.io/nbkdevs/project/dots-calculator)

## Related Powerlifting Tools

- [1RM Calculator](https://github.com/nbkdevs/1rm-calculator)
- [Strength Standards](https://github.com/nbkdevs/strength-standards)
- [Wilks & IPF GL Calculator](https://github.com/nbkdevs/wilks-ipf-calculator)
