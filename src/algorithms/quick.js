export function quickSteps(input) {
  const a = [...input];
  const steps = [];

  function partition(arr, low, high) {
    const pivotVal = arr[high];
    steps.push({ type: 'pivot', i: high });
    let pi = low;
    for (let j = low; j < high; j++) {
      steps.push({ type: 'compare', indices: [j, high] });
      if (arr[j] <= pivotVal) {
        if (pi !== j) {
          steps.push({ type: 'swap', i: pi, j });
          [arr[pi], arr[j]] = [arr[j], arr[pi]];
        }
        pi++;
      }
    }
    steps.push({ type: 'swap', i: pi, j: high });
    [arr[pi], arr[high]] = [arr[high], arr[pi]];
    steps.push({ type: 'sorted', indices: [pi] });
    return pi;
  }

  function qs(arr, low, high) {
    if (low >= high) return;
    const p = partition(arr, low, high);
    qs(arr, low, p - 1);
    qs(arr, p + 1, high);
  }

  qs(a, 0, a.length - 1);
  return steps;
}