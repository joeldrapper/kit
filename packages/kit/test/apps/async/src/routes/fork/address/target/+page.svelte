<script>
	import { goto, refreshAll } from '$app/navigation';
	import { page } from '$app/state';

	console.log('rendered target');
</script>

<button onclick={() => refreshAll()}>refresh</button>
<button onclick={() => goto('/fork/address', { shallow: true, state: { message: 'old' } })}>
	shallow
</button>

<p id="hash">hash: {page.url.hash}</p>
<p id="state">state: {JSON.stringify(page.state)}</p>
<p id="status">status: {page.status}</p>
