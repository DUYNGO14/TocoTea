export function stepTopping(body, seconds) {
  const { minX, maxX } = body;
  if (body.y < 0 || body.vy !== 0) {
    body.vy += 1850 * seconds;
    body.y += body.vy * seconds;
    if (body.y >= 0) {
      body.y = 0;
      body.vy = body.vy > 105 ? -Math.min(body.vy * 0.31, 345) : 0;
      body.vx *= 0.76;
      body.spin *= 0.69;
    }
  }
  body.x += body.vx * seconds;
  if (body.x < minX || body.x > maxX) {
    body.x = Math.min(maxX, Math.max(minX, body.x));
    body.vx *= -0.38;
  }
  const damping = Math.exp(-(body.y === 0 ? 6 : 0.8) * seconds);
  body.angle += body.spin * seconds;
  body.vx = Math.abs(body.vx * damping) < 2 ? 0 : body.vx * damping;
  body.spin = Math.abs(body.spin * damping) < 2 ? 0 : body.spin * damping;
  return Boolean(body.y || body.vy || body.vx || body.spin);
}
