import { $ } from '../ui.js';
import { sound } from '../world/sound.js';

/** The way in: huge type, and a crowd that can be pushed around. */
export function createHome({ stage }) {
  const crowd = stage.crowd;
  // These characters are decoration, not data.
  const cast = Array.from({ length: 150 }, (_, i) => ({
    key: `h${i}`, mood: [-1, 0, 1, 1, -1, 1][i % 6], lit: 1, r: i < 7 ? 0.62 + (i % 3) * 0.12 : 0.2 + ((i * 37) % 23) / 100
  }));

  function arrange() {
    const small = stage.width < 700 && !stage.short;
    stage.look({ x: 0, y: small ? 4 : 4.1, w: small ? 6 : 13.5, h: small ? 8 : 8.4, pitch: 3 }, { bottom: small ? 250 : stage.short ? 50 : 86 });
    const { left, right } = stage.visible();
    crowd.pit = { minX: left, maxX: right, minZ: -1.3, maxZ: 1.3, floor: 0, radius: 0 };
    const seats = cast.slice(0, small ? 56 : 128);
    crowd.arrange(seats, { mode: 'pit', spawn: i => [left + Math.random() * (right - left), 9 + i * 0.11, (Math.random() - 0.5) * 2] });
  }

  return {
    element: $('#home'),
    enter: arrange,
    resize: arrange,
    leave() {},
    click() {
      const { x, y } = stage.pointer;
      crowd.burst(x, y, 13);
      sound.pop();
    }
  };
}
