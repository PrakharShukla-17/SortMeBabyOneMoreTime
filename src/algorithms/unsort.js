export function unsortSteps(input) {
  const a = [...input];
  const steps = [];

  // 4 passes of Fisher-Yates going the wrong direction
  for (let pass = 0; pass < 4; pass++) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      steps.push({ type: 'compare', indices: [i, j] });
      steps.push({ type: 'swap', i, j });
      [a[i], a[j]] = [a[j], a[i]];
    }
  }
  return steps;
}