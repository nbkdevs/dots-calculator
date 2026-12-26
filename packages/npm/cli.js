#!/usr/bin/env node
"use strict";
const { calculateDots, totalForTargetDots } = require("./index");

const args = process.argv.slice(2);
const opts = {};
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith("--")) {
    const key = args[i].slice(2);
    opts[key] = args[i + 1] && !args[i + 1].startsWith("--") ? args[++i] : true;
  }
}

if (opts.help || !opts.bw || !opts.sex || (!opts.total && !opts.target && !opts.squat)) {
  console.log(`Usage:
  dots-calc --sex male|female --bw <weight> --total <total> [--unit kg|lb]
  dots-calc --sex male|female --bw <weight> --squat <s> --bench <b> --deadlift <d> [--unit kg|lb]
  dots-calc --sex male|female --bw <weight> --target <dots> [--unit kg|lb]`);
  process.exit(opts.help ? 0 : 1);
}

if (opts.target) {
  console.log(JSON.stringify(totalForTargetDots({
    bodyweight: opts.bw,
    targetDots: opts.target,
    sex: opts.sex,
    unit: opts.unit || "kg",
  }), null, 2));
} else {
  console.log(JSON.stringify(calculateDots({
    bodyweight: opts.bw,
    total: opts.total,
    squat: opts.squat,
    bench: opts.bench,
    deadlift: opts.deadlift,
    sex: opts.sex,
    unit: opts.unit || "kg",
  }), null, 2));
}
