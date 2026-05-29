import { HashRouter, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from './state/ProgressContext';
import { HUD } from './components/HUD';
import { WorldMap } from './components/WorldMap';
import { RealmView } from './components/RealmView';
import { MissionView } from './components/MissionView';

// HashRouter (routes live under /#/...) so hard refreshes and shared deep links work on
// GitHub Pages / any static host with zero server configuration.
export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <HUD />
        <Routes>
          <Route path="/" element={<WorldMap />} />
          <Route path="/realm/:realmId" element={<RealmView />} />
          <Route path="/realm/:realmId/:missionId" element={<MissionView />} />
          <Route path="*" element={<WorldMap />} />
        </Routes>
        <footer className="mx-auto max-w-6xl px-4 py-8 text-center text-xs text-frontier-600">
          Learn Claude — The Open World · A gamified map of everything Claude can do · Exploration is
          open by default.
        </footer>
      </HashRouter>
    </ProgressProvider>
  );
}
