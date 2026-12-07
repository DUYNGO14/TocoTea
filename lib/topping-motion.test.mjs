import assert from "node:assert/strict";
import test from "node:test";
import { stepTopping } from "./topping-motion.mjs";

test("fall accelerates before impact and settles after smaller bounces", () => {
  const body = { x: 0, y: -620, vx: 0, vy: 0, spin: 0, angle: 0, minX: -300, maxX: 300 };
  stepTopping(body, 0.1);
  const firstSpeed = body.vy;
  stepTopping(body, 0.1);
  assert.ok(body.vy > firstSpeed);
  let rebounds = 0;
  for (let frame = 0; frame < 240; frame++) {
    const previous = body.vy;
    stepTopping(body, 1 / 120);
    if (previous > 0 && body.vy < 0) rebounds++;
    assert.ok(body.y <= 0);
  }
  assert.ok(rebounds >= 2);
  assert.equal(body.y, 0);
  assert.equal(body.vy, 0);
});

test("a released topping carries horizontal momentum and stays inside the stage", () => {
  const body = { x: 0, y: -100, vx: 450, vy: -300, spin: 80, angle: 0, minX: -96, maxX: 96 };
  stepTopping(body, 1 / 60);
  assert.ok(body.x > 0 && body.y < -100);
  for (let frame = 0; frame < 180; frame++) {
    stepTopping(body, 1 / 60);
    assert.ok(body.x >= -96 && body.x <= 96);
  }
});
