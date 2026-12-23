import { browser } from '$app/env';

export async function load() {
	// (slow enough for another page to be preloaded during a refresh)
	if (browser) await new Promise((r) => setTimeout(r, 500));
}
