# dots-score-calculator

Offline powerlifting **DOTS score** library and CLI using the official 2020 DOTS polynomial coefficients for male and female lifters.

Try the interactive web tool at [DOTS Calculator](https://dotscalculator.com/).

## Install
```bash
npm install dots-score-calculator
```

## Usage
```js
const { calculateDots, totalForTargetDots } = require("dots-score-calculator");

console.log(calculateDots({ bodyweight: 83, total: 600, sex: "male" }));
console.log(totalForTargetDots({ bodyweight: 83, targetDots: 450, sex: "male" }));
```

## CLI
```bash
npx dots-calc --sex male --bw 83 --total 600
npx dots-calc --sex female --bw 138 --squat 300 --bench 165 --deadlift 365 --unit lb
```

## Links
- Homepage: [DOTS Calculator](https://dotscalculator.com/)
- Source: https://github.com/nbkdevs/dots-calculator
