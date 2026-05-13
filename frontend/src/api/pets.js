// Thin wrapper around the pets REST endpoints exposed by the backend.
// The Vite dev server proxies /api/* to http://localhost:4000.

export async function fetchPets() {
  const response = await fetch('/api/pets');
  if (!response.ok) {
    throw new Error(`Failed to load pets (status ${response.status})`);
  }
  return response.json();
}
