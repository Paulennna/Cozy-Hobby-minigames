import { useEffect, useRef } from 'react';

// Only a transition into a win earns a star. Replays reset the win condition.
export function useWinStar(won: boolean, onWin: () => void) {
  const awarded = useRef(false);
  useEffect(() => {
    if (won && !awarded.current) onWin();
    awarded.current = won;
  }, [won, onWin]);
}
