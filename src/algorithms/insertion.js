export function insertionSteps(input) {
  const a = [...input];
  const steps = [];

  steps.push({ type: 'sorted', indices: [0] });
  for (let i = 1; i < a.length; i++) {
    let j = i;
    while (j > 0) {
      steps.push({ type: 'compare', indices: [j - 1, j] });
      if (a[j] < a[j - 1]) {
        steps.push({ type: 'swap', i: j, j: j - 1 });
        [a[j], a[j - 1]] = [a[j - 1], a[j]];
        j--;
      } else break;
    }
    steps.push({ type: 'sorted', indices: [i] });
  }
  return steps;
}