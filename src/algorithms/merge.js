export function mergeSteps(input) {
  const a = [...input];
  const steps = [];

  function merge(arr, l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    merge(arr, l, m);
    merge(arr, m + 1, r);

    const left  = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;

    while (i < left.length && j < right.length) {
      steps.push({ type: 'compare', indices: [l + i, m + 1 + j] });
      if (left[i] <= right[j]) {
        steps.push({ type: 'set', i: k, v: left[i] });
        arr[k++] = left[i++];
      } else {
        steps.push({ type: 'set', i: k, v: right[j] });
        arr[k++] = right[j++];
      }
    }
    while (i < left.length)  { steps.push({ type: 'set', i: k, v: left[i] });  arr[k++] = left[i++]; }
    while (j < right.length) { steps.push({ type: 'set', i: k, v: right[j] }); arr[k++] = right[j++]; }
  }

  merge(a, 0, a.length - 1);
  return steps;
}