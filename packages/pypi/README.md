# dots-score-calculator

Offline powerlifting **DOTS score** Python library and CLI using the official 2020 DOTS polynomial coefficients.

Try the interactive web calculator at [DOTS Calculator](https://dotscalculator.com/).

## Install
```bash
pip install dots-score-calculator
```

## Usage
```python
from dots_score_calculator import calculate_dots, total_for_target_dots

print(calculate_dots(bodyweight=83, total=600, sex="male"))
print(total_for_target_dots(bodyweight=83, target_dots=450, sex="male"))
```

## CLI
```bash
dots-calc --sex male --bw 83 --total 600
```

## Links
- Homepage: [DOTS Calculator](https://dotscalculator.com/)
- Source: https://github.com/nbkdevs/dots-calculator
