export function heapSteps(input) {
  const a = [...input];
  const steps = [];
  const n = a.length;

  function heapify(arr, size, i) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    if (l < size) { steps.push({ type: 'compare', indices: [l, largest] }); if (arr[l] > arr[largest]) largest = l; }
    if (r < size) { steps.push({ type: 'compare', indices: [r, largest] }); if (arr[r] > arr[largest]) largest = r; }
    if (largest !== i) {
      steps.push({ type: 'swap', i, j: largest });
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      heapify(arr, size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(a, n, i);
  for (let i = n - 1; i > 0; i--) {
    steps.push({ type: 'swap', i: 0, j: i });
    [a[0], a[i]] = [a[i], a[0]];
    steps.push({ type: 'sorted', indices: [i] });
    heapify(a, i, 0);
  }
  steps.push({ type: 'sorted', indices: [0] });
  return steps;
}