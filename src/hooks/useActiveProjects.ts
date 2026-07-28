import { useEffect, useState } from 'react';

const MIN_PROJECTS = 28;
const MAX_PROJECTS = 33;

function dailyActiveProjects(): number {
  const epochDay = Math.floor(Date.now() / 86_400_000);
  let seed = 20000 + epochDay;
  const rand = () => {
    seed = (Math.imul(seed, 9301) + 49297) % 233280;
    return seed / 233280;
  };
  let val = 30;
  const steps = ((epochDay % 365) + 365) % 365;
  for (let i = 0; i < steps; i++) {
    val += rand() < 0.5 ? -1 : 1;
    if (val < MIN_PROJECTS) val = MIN_PROJECTS;
    if (val > MAX_PROJECTS) val = MAX_PROJECTS;
  }
  return val;
}

export function useActiveProjects() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    setCount(dailyActiveProjects());
  }, []);

  return count;
}
