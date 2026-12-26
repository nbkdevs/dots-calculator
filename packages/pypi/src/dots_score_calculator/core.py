from __future__ import annotations

LB_TO_KG = 0.45359237

COEFFS = {
    "male": {
        "min_bw": 40.0,
        "max_bw": 210.0,
        "a": -0.0000010930,
        "b": 0.0007391293,
        "c": -0.1918759221,
        "d": 24.0900756,
        "e": -307.75076,
    },
    "female": {
        "min_bw": 40.0,
        "max_bw": 150.0,
        "a": -0.0000010706,
        "b": 0.0005158568,
        "c": -0.1126655495,
        "d": 13.6175032,
        "e": -57.96288,
    },
}


def _normalize_sex(sex: str) -> str:
    s = str(sex).strip().lower()
    if s in ("m", "male", "men"):
        return "male"
    if s in ("f", "female", "women"):
        return "female"
    raise ValueError(f"Invalid sex {sex!r}. Expected 'male' or 'female'.")


def _to_kg(value: float, unit: str = "kg") -> float:
    n = float(value)
    if n <= 0:
        raise ValueError("Weight must be positive.")
    u = str(unit).strip().lower()
    if u in ("kg", "kgs"):
        return n
    if u in ("lb", "lbs"):
        return n * LB_TO_KG
    raise ValueError(f"Invalid unit {unit!r}. Expected 'kg' or 'lb'.")


def dots_coefficient(bodyweight: float, sex: str, unit: str = "kg") -> float:
    cfg = COEFFS[_normalize_sex(sex)]
    bw = min(cfg["max_bw"], max(cfg["min_bw"], _to_kg(bodyweight, unit)))
    denom = (
        cfg["a"] * bw**4
        + cfg["b"] * bw**3
        + cfg["c"] * bw**2
        + cfg["d"] * bw
        + cfg["e"]
    )
    return 500.0 / denom


def calculate_dots(
    bodyweight: float,
    sex: str,
    total: float | None = None,
    squat: float | None = None,
    bench: float | None = None,
    deadlift: float | None = None,
    unit: str = "kg",
) -> dict[str, float | str]:
    if total is None:
        parts = [v for v in (squat, bench, deadlift) if v is not None]
        if not parts:
            raise ValueError("Provide total or individual lift weights.")
        total = sum(parts)
    coeff = dots_coefficient(bodyweight, sex, unit)
    total_kg = _to_kg(total, unit)
    return {
        "sex": _normalize_sex(sex),
        "bodyweight_kg": round(_to_kg(bodyweight, unit), 2),
        "total_kg": round(total_kg, 2),
        "coefficient": round(coeff, 6),
        "dots": round(total_kg * coeff, 2),
    }


def total_for_target_dots(
    bodyweight: float, target_dots: float, sex: str, unit: str = "kg"
) -> dict[str, float]:
    if target_dots <= 0:
        raise ValueError("target_dots must be positive.")
    coeff = dots_coefficient(bodyweight, sex, unit)
    req_kg = target_dots / coeff
    return {
        "target_dots": round(float(target_dots), 2),
        "required_total_kg": round(req_kg, 2),
        "required_total_lb": round(req_kg / LB_TO_KG, 2),
        "coefficient": round(coeff, 6),
    }
