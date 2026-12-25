import { useSyncExternalStore } from 'react';

// Favorites and recently viewed products, kept in this browser.

function createList(key: string, limit: number) {
  const listeners = new Set<() => void>();
  const read = (): string[] => {
    try {
      const saved: unknown = JSON.parse(window.localStorage.getItem(key) ?? '[]');
      return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  };
  let ids = read();
  const save = (next: string[]) => {
    ids = next.slice(0, limit);
    try {
      window.localStorage.setItem(key, JSON.stringify(ids));
    } catch {
      // The list then lasts until the page is closed.
    }
    for (const listener of listeners) listener();
  };
  // Another tab may have changed the list.
  window.addEventListener('storage', (event) => {
    if (event.key !== key) return;
    ids = read();
    for (const listener of listeners) listener();
  });
  return {
    use: () =>
      useSyncExternalStore(
        (listener) => {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
        () => ids,
      ),
    addFirst: (id: string) => {
      if (ids[0] !== id) save([id, ...ids.filter((other) => other !== id)]);
    },
    toggle: (id: string) => save(ids.includes(id) ? ids.filter((other) => other !== id) : [id, ...ids]),
  };
}

export const favorites = createList('afropinas_favorites_v1', 200);
export const recentlyViewed = createList('afropinas_recent_v1', 13);
