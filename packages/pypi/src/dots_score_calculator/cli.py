from __future__ import annotations
import argparse
import json
from .core import calculate_dots, total_for_target_dots


def main() -> None:
    parser = argparse.ArgumentParser(description="Powerlifting DOTS score calculator")
    parser.add_argument("--sex", required=True, choices=["male", "female", "m", "f"])
    parser.add_argument("--bw", required=True, type=float, help="Bodyweight")
    parser.add_argument("--total", type=float, help="Powerlifting total")
    parser.add_argument("--squat", type=float)
    parser.add_argument("--bench", type=float)
    parser.add_argument("--deadlift", type=float)
    parser.add_argument("--target", type=float, help="Target DOTS score for reverse lookup")
    parser.add_argument("--unit", default="kg", choices=["kg", "lb"])
    args = parser.parse_args()

    if args.target is not None:
        out = total_for_target_dots(args.bw, args.target, args.sex, args.unit)
    else:
        out = calculate_dots(
            bodyweight=args.bw,
            sex=args.sex,
            total=args.total,
            squat=args.squat,
            bench=args.bench,
            deadlift=args.deadlift,
            unit=args.unit,
        )
    print(json.dumps(out, indent=2))
