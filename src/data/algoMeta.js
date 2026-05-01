// fallback if backend is unreachable
const ALGO_META = [
  { id: 'bubble',    label: 'bubble sort',   tc: 'O(n²)',       sc: 'O(1)',      pun: "c'mon, you can do better than that." },
  { id: 'selection', label: 'selection sort', tc: 'O(n²)',       sc: 'O(1)',      pun: "c'mon, you can do better than that." },
  { id: 'insertion', label: 'insertion sort', tc: 'O(n²) worst', sc: 'O(1)',      pun: "c'mon, you can do better than that." },
  { id: 'merge',     label: 'merge sort',     tc: 'O(n log n)',  sc: 'O(n)',      pun: "this was quick--that's what she said" },
  { id: 'quick',     label: 'quicksort',      tc: 'O(n log n)',  sc: 'O(log n)', pun:  "this was quick--that's what she said"},
  { id: 'heap',      label: 'heap sort',      tc: 'O(n log n)',  sc: 'O(1)',      pun: "this was quick--that's what she said" },
  {
    id: 'unsort', label: 'unsort', tc: null, sc: null,
    pun: '"to sort things, you need unsorted input"\n— archimedes, 453 BCE',
  },
];

export default ALGO_META;