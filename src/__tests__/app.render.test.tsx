// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { REALMS } from '../data';

afterEach(() => {
  cleanup();
  localStorage.clear();
  // HashRouter reads window.location.hash, which jsdom shares across tests — reset it so
  // each test starts on the map rather than wherever the previous test navigated.
  window.location.hash = '';
});

// Realm/mission nodes are buttons whose label is composite (emoji + stars + counts).
// Clicking the text's closest button is more robust than matching the full accessible name.
async function clickText(user: ReturnType<typeof userEvent.setup>, text: string | RegExp) {
  const el = screen.getByText(text);
  const btn = el.closest('button');
  if (!btn) throw new Error(`No button ancestor for "${text}"`);
  await user.click(btn);
}

describe('app renders and the core flow works', () => {
  it('mounts the world map with every realm and the HUD', () => {
    render(<App />);
    expect(screen.getByText('The Open World')).toBeTruthy();
    for (const realm of REALMS) {
      expect(screen.getAllByText(realm.name).length).toBeGreaterThan(0);
    }
    expect(screen.getByText(/Level 1/)).toBeTruthy();
  });

  it('lets a player enter a realm, complete a mission, and earn XP', async () => {
    const user = userEvent.setup();
    render(<App />);

    await clickText(user, 'Chat Village');
    await clickText(user, 'Your First Prompt');

    expect(screen.getByText('What it is')).toBeTruthy();
    expect(screen.getByText(/Last verified 2026-/)).toBeTruthy();

    await user.click(screen.getByRole('button', { name: /Mark complete/i }));
    // Completing navigates back to the realm; progress should now read 1 complete.
    expect(await screen.findByText('1 of 4 missions complete')).toBeTruthy();
  });

  it('every realm is enterable regardless of XP (no gating)', async () => {
    const user = userEvent.setup();
    render(<App />);
    // Jump straight to the hardest, last realm with zero XP.
    await clickText(user, 'Hidden Grottoes');
    expect(screen.getAllByText('Hidden Grottoes').length).toBeGreaterThan(0);
    expect(screen.getByText(/Build Your Custom Rig/)).toBeTruthy();
  });

  it('shows the limit-push challenge tracker and logs a personal best', async () => {
    const user = userEvent.setup();
    render(<App />);
    await clickText(user, 'Code Citadel');
    await clickText(user, 'The Longest Unattended Run');

    expect(screen.getByText(/Limit-Push Challenge/i)).toBeTruthy();
    await user.type(screen.getByPlaceholderText('0'), '42');
    await user.click(screen.getByRole('button', { name: /Log best/i }));

    expect(await screen.findByText(/🏆/)).toBeTruthy();
    expect(screen.getByText('42')).toBeTruthy();
  });
});
