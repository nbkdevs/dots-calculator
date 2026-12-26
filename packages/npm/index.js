"use strict";

const LB_TO_KG = 0.45359237;

const COEFFS = {
  male: {
    minBw: 40,
    maxBw: 210,
    a: -0.0000010930,
    b: 0.0007391293,
    c: -0.1918759221,
    d: 24.0900756,
    e: -307.75076,
  },
  female: {
    minBw: 40,
    maxBw: 150,
    a: -0.0000010706,
    b: 0.0005158568,
    c: -0.1126655495,
    d: 13.6175032,
    e: -57.96288,
  },
};

function normalizeSex(sex) {
  const s = String(sex || "").trim().toLowerCase();
  if (s === "m" || s === "male" || s === "men") return "male";
  if (s === "f" || s === "female" || s === "women") return "female";
  throw new Error(`Invalid sex "${sex}". Expected "male" or "female".`);
}

function toKg(value, unit = "kg") {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) throw new Error("Weight must be a positive number.");
  const u = String(unit || "kg").trim().toLowerCase();
  if (u === "kg" || u === "kgs") return n;
  if (u === "lb" || u === "lbs") return n * LB_TO_KG;
  throw new Error(`Invalid unit "${unit}". Expected "kg" or "lb".`);
}

function dotsCoefficient(bodyweight, sex, unit = "kg") {
  const s = normalizeSex(sex);
  const cfg = COEFFS[s];
  const bwKg = Math.min(cfg.maxBw, Math.max(cfg.minBw, toKg(bodyweight, unit)));
  const denom =
    cfg.a * bwKg ** 4 +
    cfg.b * bwKg ** 3 +
    cfg.c * bwKg ** 2 +
    cfg.d * bwKg +
    cfg.e;
  return 500 / denom;
}

function calculateDots({ bodyweight, total, squat, bench, deadlift, sex, unit = "kg" }) {
  const coeff = dotsCoefficient(bodyweight, sex, unit);
  let totalVal = total;
  if (totalVal == null && (squat != null || bench != null || deadlift != null)) {
    totalVal = (Number(squat) || 0) + (Number(bench) || 0) + (Number(deadlift) || 0);
  }
  const totalKg = toKg(totalVal, unit);
  const score = totalKg * coeff;
  return {
    sex: normalizeSex(sex),
    bodyweightKg: Number(toKg(bodyweight, unit).toFixed(2)),
    totalKg: Number(totalKg.toFixed(2)),
    coefficient: Number(coeff.toFixed(6)),
    dots: Number(score.toFixed(2)),
  };
}

function totalForTargetDots({ bodyweight, targetDots, sex, unit = "kg" }) {
  const target = Number(targetDots);
  if (!Number.isFinite(target) || target <= 0) throw new Error("targetDots must be positive.");
  const coeff = dotsCoefficient(bodyweight, sex, unit);
  const totalKg = target / coeff;
  return {
    targetDots: Number(target.toFixed(2)),
    requiredTotalKg: Number(totalKg.toFixed(2)),
    requiredTotalLb: Number((totalKg / LB_TO_KG).toFixed(2)),
    coefficient: Number(coeff.toFixed(6)),
  };
}

module.exports = { dotsCoefficient, calculateDots, totalForTargetDots, COEFFS, LB_TO_KG };
