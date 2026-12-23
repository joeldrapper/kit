---
'@sveltejs/kit': patch
---

fix: only use a preloaded fork if the hash and state match and the page has not been updated since, and handle preloads that fail
