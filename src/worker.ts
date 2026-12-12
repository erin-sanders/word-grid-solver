import { createTrie, solveGrid } from './solver';
import { loadDictionary } from './dictionary';
import type { SolveRequest, SolveResponse } from './protocol';

const scope = self as DedicatedWorkerGlobalScope;
let dictionary: Promise<ReturnType<typeof createTrie>> | undefined;

scope.onmessage = async (event: MessageEvent<SolveRequest>) => {
  const { id, cells, size, minimum } = event.data;
  try {
    dictionary ??= loadDictionary(new URL('../words.txt', scope.location.href)).then(createTrie);
    const root = await dictionary;
    const response: SolveResponse = { id, solutions: solveGrid(root, cells, size, minimum) };
    scope.postMessage(response);
  } catch (error) {
    dictionary = undefined;
    const response: SolveResponse = {
      id,
      error: error instanceof Error ? error.message : 'An unexpected solver error occurred.',
    };
    scope.postMessage(response);
  }
};
