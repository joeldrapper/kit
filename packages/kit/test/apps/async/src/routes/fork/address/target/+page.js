let count = 0;

export function load() {
	// (new data for every run, so that a refresh updates the page)
	return { count: count++ };
}
