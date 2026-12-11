import { useState } from 'react';
import { CoverOverlay } from './components/CoverOverlay';
import { Closing } from './components/sections/Closing';
import { Countdown } from './components/sections/Countdown';
import { Hero } from './components/sections/Hero';
import { Location } from './components/sections/Location';
import { Welcome } from './components/sections/Welcome';
import { useScrollReveal } from './hooks/useScrollReveal';

export function App() {
  const [opened, setOpened] = useState(false);

  useScrollReveal();

  return (
    <>
      <CoverOverlay onOpen={() => setOpened(true)} />

      <main className="overflow-x-clip bg-background text-foreground">
        <Hero revealed={opened} />
        <Welcome />
        <Countdown />
        <Location />
        <Closing />
      </main>
    </>
  );
}
