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
