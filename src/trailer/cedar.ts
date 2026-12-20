import { type Brush, ease, glow, line, random, surface } from './drawing';

// Both halves come from the same plank. A single irregular line defines their
// matching edges and the grain runs around the same knots on both sides.
export function cedar() {
  const rand = random(901);
  const c = surface(920, 432);
  const light = c.createLinearGradient(0, 0, 900, 432);
  light.addColorStop(0, '#ffdf98');
  light.addColorStop(.57, '#e4ab67');
  light.addColorStop(1, '#af6536');
  c.fillStyle = light;
  c.fillRect(0, 0, 920, 432);
  for (let i = 0; i < 700; i++) {
    const y = rand() * 452 - 10;
    const phase = 10 * rand();
    c.beginPath();
    for (let x = 0; x <= 922; x += 5) {
      const dx = (x - 744) / 48;
      const dy = (y - 214) / 21;
      const warp = 34 * Math.sign(dy) * Math.exp(-dx * dx - dy * dy * .05);
      c.lineTo(x, y + 4 * Math.sin(x / 174 + y * .12) + Math.sin(x / 37 + phase) + warp + rand());
    }
    c.lineWidth = .3 + rand() * 2;
    c.strokeStyle = rand() > .5 ? '#76330920' : '#ffdf991c';
    c.stroke();
  }
  for (let r = 25; r > 0; r--) {
    c.beginPath();
    c.ellipse(744, 214, r * 1.9, r, -.05, 0, 2 * Math.PI);
    c.fillStyle = rand() > .33 ? '#67251428' : '#ffd9882a';
    c.fill();
  }
  for (let i = 0; i < 4800; i++) {
    const x = rand() * 920, y = rand() * 432;
    line(c, x, y, x + rand() * 16, y + rand() * 2, rand() * 2, '#7939122e');
  }
  const crack = new Path2D();
  crack.moveTo(0, 216);
  for (let x = 0; x <= 920; x += 4) {
    crack.lineTo(x, 216 + Math.sin(x / 52) * 12 + Math.sin(x / 27) * 4 + rand() * 5);
  }

  // The host keeps the blank half. Only the passenger's piece gives the
  // station and what the family can offer. No address on either half.
  const note = surface(920, 216);
  note.fillStyle = '#442617';
  note.font = 'italic 500 86px "Cormorant Garamond", Georgia, serif';
  note.fillText('Two adults. One bed.', 46, 87);
  note.fillText('We have stairs.', 82, 174);
  note.font = 'italic 500 48px "Cormorant Garamond", Georgia, serif';
  note.fillText('ALBANY', 694, 165);
  line(note, 681, 176, 886, 171, 2, '#4426179e');

  return (ctx: Brush, time: number) => {
    const slide = 1 - ease(time, 43.68, 43.91);
    const split = ease(time, 44.52, 44.89);
    const settle = ease(time, 44.86, 45.25);
    const space = 68 * split - 10 * settle;
    const take = ease(time, 46.7, 48.88);
    for (const side of [-1, 1]) {
      const half = new Path2D(crack);
      const edge = side < 0 ? 0 : 432;
      half.lineTo(920, edge);
      half.lineTo(0, edge);
      half.closePath();
      ctx.save();
      ctx.translate(960 - side * 76 * (split - take), 400 + side * space - 340 * slide + (side < 0 ? 166 : 540) * take);
      ctx.rotate(-.064 + side * split * .046 + slide * .05);
      ctx.translate(-460, -216);
      ctx.shadowColor = '#150502c4';
      ctx.shadowBlur = 15 + 25 * slide;
      ctx.shadowOffsetX = 20;
      ctx.shadowOffsetY = 23 + slide * 21;
      ctx.fillStyle = '#703218';
      ctx.fill(half);
      ctx.shadowColor = 'transparent';
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#873d1a';
      ctx.stroke(half);
      ctx.clip(half);
      ctx.drawImage(c.canvas, 0, 0);
      ctx.strokeStyle = '#ffeeb692';
      ctx.lineWidth = 6;
      ctx.stroke(half);
      if (side < 0) {
        ctx.beginPath();
        ctx.rect(0, 0, 776 * ease(time, 44.85, 45.54), 103);
        ctx.rect(0, 103, 907 * ease(time, 45.48, 46.19), 100);
        ctx.clip();
        ctx.drawImage(note.canvas, 0, 0);
      }
      ctx.restore();
    }
    glow(ctx, 183, 97, 700, '#ff8527', .18 + Math.sin(time * 7) * .04);
  };
}
