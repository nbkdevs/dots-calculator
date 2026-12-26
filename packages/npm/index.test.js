const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateDots, totalForTargetDots } = require("./index");

test("male 83kg lifter with 600kg total scores ~405.87 DOTS", () => {
  const res = calculateDots({ bodyweight: 83, total: 600, sex: "male" });
  assert.ok(res.dots > 405 && res.dots < 407, `Unexpected DOTS: ${res.dots}`);
});

test("female 63kg lifter with 400kg total scores ~432 DOTS", () => {
  const res = calculateDots({ bodyweight: 63, total: 400, sex: "female" });
  assert.ok(res.dots > 425 && res.dots < 445, `Unexpected DOTS: ${res.dots}`);
});

test("lb unit conversion and reverse target calculation", () => {
  const rev = totalForTargetDots({ bodyweight: 83, targetDots: 400, sex: "male" });
  const check = calculateDots({ bodyweight: 83, total: rev.requiredTotalKg, sex: "male" });
  assert.ok(Math.abs(check.dots - 400) < 0.05);
});
