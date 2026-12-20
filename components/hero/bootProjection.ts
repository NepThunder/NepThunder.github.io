function projectPhonePoint(x: number, y: number, z: number, width: number, height: number) {
  const cz = Math.cos(-0.03);
  const sz = Math.sin(-0.03);
  const x1 = x * cz - y * sz;
  const y1 = x * sz + y * cz;
  const cy = Math.cos(-0.28);
  const sy = Math.sin(-0.28);
  const px = x1 * cy + z * sy;
  const py = y1;
  const pz = -x1 * sy + z * cy;
  const cam = { x: 0, y: 0.15, z: 7.4 };
  const fLen = Math.hypot(cam.x, cam.y, cam.z);
  const f = { x: -cam.x / fLen, y: -cam.y / fLen, z: -cam.z / fLen };
  const rLen = Math.hypot(f.z, f.x);
  const r = { x: -f.z / rLen, y: 0, z: f.x / rLen };
  const u = {
    x: r.y * f.z - r.z * f.y,
    y: r.z * f.x - r.x * f.z,
    z: r.x * f.y - r.y * f.x,
  };
  const d = { x: px - cam.x, y: py - cam.y, z: pz - cam.z };
  const viewX = d.x * r.x + d.y * r.y + d.z * r.z;
  const viewY = d.x * u.x + d.y * u.y + d.z * u.z;
  const viewZ = d.x * f.x + d.y * f.y + d.z * f.z;
  const tanHalfFov = Math.tan((42 * Math.PI) / 360);
  const ndcX = viewX / viewZ / (tanHalfFov * (width / height));
  const ndcY = viewY / viewZ / tanHalfFov;
  return { x: ((ndcX + 1) / 2) * width, y: ((1 - ndcY) / 2) * height };
}

export function bootOverlayTransform(width: number, height: number, elW: number, elH: number) {
  const corners: Array<[number, number, number]> = [
    [-1.09, 2.275, 0.12],
    [1.09, 2.275, 0.12],
    [1.09, -2.275, 0.12],
    [-1.09, -2.275, 0.12],
  ];
  const originX = (width - elW) / 2;
  const originY = (height - elH) / 2;
  const dst = corners.map(([x, y, z]) => {
    const p = projectPhonePoint(x, y, z, width, height);
    return { x: p.x - originX, y: p.y - originY };
  });
  const src = [
    { x: 0, y: 0 },
    { x: elW, y: 0 },
    { x: elW, y: elH },
    { x: 0, y: elH },
  ];
  const rows: number[][] = [];
  src.forEach((s, i) => {
    rows.push([s.x, s.y, 1, 0, 0, 0, -dst[i].x * s.x, -dst[i].x * s.y, dst[i].x]);
    rows.push([0, 0, 0, s.x, s.y, 1, -dst[i].y * s.x, -dst[i].y * s.y, dst[i].y]);
  });
  for (let col = 0; col < 8; col++) {
    let pivot = col;
    for (let row = col + 1; row < 8; row++) {
      if (Math.abs(rows[row][col]) > Math.abs(rows[pivot][col])) pivot = row;
    }
    [rows[col], rows[pivot]] = [rows[pivot], rows[col]];
    const div = rows[col][col];
    for (let j = col; j < 9; j++) rows[col][j] /= div;
    for (let row = 0; row < 8; row++) {
      if (row === col) continue;
      const factor = rows[row][col];
      for (let j = col; j < 9; j++) rows[row][j] -= factor * rows[col][j];
    }
  }
  const h = rows.map((row) => row[8]);
  return `matrix3d(${h[0]}, ${h[3]}, 0, ${h[6]}, ${h[1]}, ${h[4]}, 0, ${h[7]}, 0, 0, 1, 0, ${h[2]}, ${h[5]}, 0, 1)`;
}
