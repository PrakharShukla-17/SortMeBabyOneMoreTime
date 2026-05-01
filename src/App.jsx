import { useState, useEffect, useRef, useCallback } from 'react';
import ALGO_META_FALLBACK from './data/algoMeta';

import { bubbleSteps }    from './algorithms/bubble';
import { selectionSteps } from './algorithms/selection';
import { insertionSteps } from './algorithms/insertion';
import { mergeSteps }     from './algorithms/merge';
import { quickSteps }     from './algorithms/quick';
import { heapSteps }      from './algorithms/heap';
import { unsortSteps }    from './algorithms/unsort';

import AlgoPicker  from './components/AlgoPicker';
import ArrayInput  from './components/ArrayInput';
import Controls    from './components/Controls';
import Visualizer  from './components/Visualizer';
import StatsPanel  from './components/StatsPanel';
import Footer from './components/Footer';

const API = 'http://localhost:3001/api';

const STEP_GENERATORS = {
  bubble:    bubbleSteps,
  selection: selectionSteps,
  insertion: insertionSteps,
  merge:     mergeSteps,
  quick:     quickSteps,
  heap:      heapSteps,
  unsort:    unsortSteps,
};

function getDelay(speed) {
  return Math.max(10, 420 - speed * 38);
}

export default function App() {
  const [algos, setAlgos]           = useState(ALGO_META_FALLBACK);
  const [currentAlgo, setCurrentAlgo] = useState('bubble');
  const [rawInput, setRawInput]     = useState('');
  const [inputError, setInputError] = useState('');
  const [array, setArray]           = useState([]);
  const [colors, setColors]         = useState([]);
  const [speed, setSpeed]           = useState(5);
  const [running, setRunning]       = useState(false);
  const [status, setStatus]         = useState('');
  const [timeMs, setTimeMs]         = useState(null);
  const [comparisons, setComparisons] = useState(null);
  const [swaps, setSwaps]           = useState(null);

  const timerRef   = useRef(null);
  const stepsRef   = useRef([]);
  const stepIdxRef = useRef(0);
  const arrRef     = useRef([]);
  const cmpRef     = useRef(0);
  const swpRef     = useRef(0);
  const startRef   = useRef(0);

  // fetch algo list from backend
  useEffect(() => {
    fetch(`${API}/algos`)
      .then(r => r.json())
      .then(data => setAlgos(data))
      .catch(() => {}); // silently fall back to local data
  }, []);

  const currentMeta = algos.find(a => a.id === currentAlgo) ?? algos[0];

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  }, []);

  const applyStep = useCallback((step) => {
    const a = [...arrRef.current];
    const c = new Array(a.length).fill('default');

    if (step.type === 'compare') {
      cmpRef.current++;
      step.indices.forEach(i => { c[i] = 'compare'; });
    } else if (step.type === 'swap') {
      swpRef.current++;
      [a[step.i], a[step.j]] = [a[step.j], a[step.i]];
      c[step.i] = 'swap';
      c[step.j] = 'swap';
    } else if (step.type === 'set') {
      swpRef.current++;
      a[step.i] = step.v;
      c[step.i] = 'swap';
    } else if (step.type === 'pivot') {
      c[step.i] = 'pivot';
    } else if (step.type === 'sorted') {
      step.indices.forEach(i => { c[i] = 'sorted'; });
    }

    arrRef.current = a;
    setArray([...a]);
    setColors([...c]);
    setComparisons(cmpRef.current);
    setSwaps(swpRef.current);
  }, []);

  const playSteps = useCallback(() => {
    if (stepIdxRef.current >= stepsRef.current.length) {
      const elapsed = performance.now() - startRef.current;
      setRunning(false);
      setTimeMs(elapsed);
      setStatus(currentAlgo === 'unsort' ? 'unsorting complete.' : 'done.');
      setColors(new Array(arrRef.current.length).fill('sorted'));

      // post run to backend history
      fetch(`${API}/history`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          algo: currentAlgo,
          array: arrRef.current,
          comparisons: cmpRef.current,
          swaps: swpRef.current,
          elapsedMs: elapsed,
        }),
      }).catch(() => {});
      return;
    }
    applyStep(stepsRef.current[stepIdxRef.current++]);
    timerRef.current = setTimeout(playSteps, getDelay(speed));
  }, [applyStep, currentAlgo, speed]);

  const handleSort = useCallback(async () => {
    if (running) return;
    setInputError('');

    // validate via backend
    let parsed;
    try {
      const res  = await fetch(`${API}/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: rawInput }),
      });
      const data = await res.json();
      if (!data.ok) { setInputError(data.error); return; }
      parsed = data.parsed;
    } catch {
      // backend unreachable — validate locally
      const nums = rawInput.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
      if (nums.length < 2) { setInputError('need at least 2 numbers'); return; }
      if (nums.length > 80) { setInputError('max 80 elements for a readable viz'); return; }
      parsed = nums;
    }

    stopTimer();
    arrRef.current  = [...parsed];
    cmpRef.current  = 0;
    swpRef.current  = 0;
    stepIdxRef.current = 0;
    stepsRef.current   = STEP_GENERATORS[currentAlgo](parsed);

    setArray([...parsed]);
    setColors(new Array(parsed.length).fill('default'));
    setComparisons(0);
    setSwaps(0);
    setTimeMs(null);
    setStatus('sorting...');
    setRunning(true);
    startRef.current = performance.now();
    timerRef.current = setTimeout(playSteps, getDelay(speed));
  }, [rawInput, running, currentAlgo, speed, stopTimer, playSteps]);

  const handleReset = useCallback(() => {
    stopTimer();
    setRunning(false);
    setStatus('');
    setTimeMs(null);
    setComparisons(null);
    setSwaps(null);
    const nums = rawInput.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
    if (nums.length >= 2) {
      arrRef.current = [...nums];
      setArray([...nums]);
      setColors(new Array(nums.length).fill('default'));
    } else {
      setArray([]);
      setColors([]);
    }
  }, [rawInput, stopTimer]);

  const handleAlgoChange = useCallback((id) => {
    if (running) return;
    setCurrentAlgo(id);
  }, [running]);

  // cleanup on unmount
  useEffect(() => () => stopTimer(), [stopTimer]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-6">
      <div className="max-w-5xl mx-auto flex flex-col gap-4">

        {/* header */}
        <div>
          <h1 className="text-lg font-medium text-neutral-200 mt-5">Sort me baby one more time</h1>
          <p className="text-xs text-neutral-600 mt-2">pick an algorithm, enter your numbers, watch it go and sort or unosrt itself..whatever</p>
        </div>

        {/* main layout */}
        <div className="flex gap-6 flex-col lg:flex-row">

          {/* left: viz area */}
          <div className="flex-1 flex flex-col gap-4 min-w-0">
            <AlgoPicker
              algos={algos}
              current={currentAlgo}
              onChange={handleAlgoChange}
              disabled={running}
            />

            <ArrayInput
              value={rawInput}
              onChange={setRawInput}
              error={inputError}
            />

            <Controls
              onSort={handleSort}
              onReset={handleReset}
              speed={speed}
              onSpeedChange={setSpeed}
              running={running}
            />

            <Visualizer
              array={array}
              colors={colors}
              status={status}
            />
          </div>

          {/* right: stats */}
          <div className="lg:w-48 border-t lg:border-t-0 lg:border-l border-neutral-800 lg:pl-6 pt-4 lg:pt-0">
            <StatsPanel
              meta={currentMeta}
              timeMs={timeMs}
              comparisons={comparisons}
              swaps={swaps}
            />
          </div>
        </div>

      <Footer className="mt-64"></Footer>
      </div>
      
    </div>
  );
}