export function selectionSteps(input) {
  const a = [...input];
  const steps = [];
  const n = a.length;

  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      steps.push({ type: 'compare', indices: [min, j] });
      if (a[j] < a[min]) min = j;
    }
    if (min !== i) {
      steps.push({ type: 'swap', i, j: min });
      [a[i], a[min]] = [a[min], a[i]];
    }
    steps.push({ type: 'sorted', indices: [i] });
  }
  steps.push({ type: 'sorted', indices: [n - 1] });
  return steps;
}