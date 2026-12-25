/**
 * Where the bird is in the hero video, measured from the clip itself:
 * [video time in seconds, x, y], with x and y as fractions of the
 * 1172×784 frame. It flies in from the top left (0.3 s), lands on the
 * shoulder (~1.7 s), takes off (~6.7 s) and leaves on the right (~7.9 s).
 */
export const BIRD_PATH: ReadonlyArray<readonly [number, number, number]> = [
  [0.3, 0.021, 0.011],
  [0.5, 0.035, 0.036],
  [0.7, 0.043, 0.063],
  [0.9, 0.055, 0.094],
  [1.1, 0.067, 0.118],
  [1.3, 0.079, 0.134],
  [1.5, 0.085, 0.145],
  [1.7, 0.089, 0.152],
  [1.9, 0.092, 0.152],
  [2.1, 0.091, 0.155],
  [2.3, 0.092, 0.153],
  [2.5, 0.093, 0.149],
  [2.7, 0.095, 0.146],
  [2.9, 0.1, 0.137],
  [3.1, 0.106, 0.126],
  [3.3, 0.115, 0.117],
  [3.5, 0.122, 0.112],
  [3.7, 0.126, 0.109],
  [3.9, 0.127, 0.11],
  [4.1, 0.129, 0.108],
  [4.3, 0.13, 0.109],
  [4.5, 0.131, 0.109],
  [4.7, 0.132, 0.108],
  [4.9, 0.133, 0.107],
  [5.1, 0.134, 0.106],
  [5.3, 0.134, 0.105],
  [5.5, 0.136, 0.104],
  [5.7, 0.136, 0.104],
  [5.9, 0.136, 0.104],
  [6.1, 0.137, 0.102],
  [6.3, 0.137, 0.102],
  [6.5, 0.136, 0.103],
  [6.6, 0.135, 0.104],
  [6.7, 0.115, 0.114],
  [6.8, 0.127, 0.153],
  [6.9, 0.145, 0.128],
  [7.0, 0.193, 0.11],
  [7.1, 0.241, 0.152],
  [7.2, 0.285, 0.098],
  [7.3, 0.373, 0.076],
  [7.4, 0.449, 0.111],
  [7.5, 0.57, 0.082],
  [7.6, 0.644, 0.095],
  [7.7, 0.724, 0.068],
  [7.8, 0.85, 0.062],
  [7.9, 1.02, 0.06],
];

export const BIRD_FRAME = { width: 1172, height: 784 } as const;

/** The bird's position at video time `t`, or null when it is off screen. */
export function birdAt(t: number): { x: number; y: number } | null {
  const first = BIRD_PATH[0];
  const last = BIRD_PATH[BIRD_PATH.length - 1];
  if (t < first[0] || t > last[0]) return null;
  for (let i = 1; i < BIRD_PATH.length; i++) {
    const [t1, x1, y1] = BIRD_PATH[i];
    if (t <= t1) {
      const [t0, x0, y0] = BIRD_PATH[i - 1];
      const k = (t - t0) / (t1 - t0);
      return { x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k };
    }
  }
  return null;
}
