<script>
	import { applyAction } from '$app/forms';
	import { goto, onNavigate, refreshAll } from '$app/navigation';
	import { page } from '$app/state';

	let refreshed = $state(false);

	onNavigate(() => {
		if (page.url.search === '?apply') {
			return applyAction({ type: 'failure', status: 422, data: {}, location: '' });
		}
	});
</script>

<a href="/fork/address/target">target</a>
<a href="/fork/address/target#hash">target with hash</a>

<button onclick={() => goto('/fork/address/target', { state: { message: 'hello' } })}>
	target with state
</button>

<button onclick={() => goto('/fork/address/target', { shallow: true, state: { message: 'old' } })}>
	shallow
</button>
<button onclick={() => goto('/fork/address/target')}>target without state</button>
<button onclick={() => refreshAll().then(() => (refreshed = true))}>slow refresh</button>
<a href="#here">here</a>

<p id="here">{page.url.pathname}</p>
<p id="refreshed">{refreshed ? 'refreshed' : ''}</p>
