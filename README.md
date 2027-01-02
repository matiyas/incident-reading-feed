# Cybersecurity daily

An RSS feed, updated every morning. The first word of each title says what the entry is:

- **Leak**: data leaks from Polish services and from services used worldwide: what leaked and what to do.
- **Attack**: major attacks on organisations that many people depend on.
- **CVE list**: one entry a day that links a page with every new CVE with a score of 7.0 or higher.
- **CVE report**: the few CVEs of the day that matter most.
- **News**: other things that change how people secure systems.
- **Learn**: articles that show how an attack worked.

Feed address: https://matiyas.github.io/incident-reading-feed/feed.xml

For a reader whose search does not find the address, import `incident-reading.opml`. It holds this one feed. `leak-alerts.opml` holds two live feeds by other publishers, for news about leaks during the day: Have I Been Pwned and the leak tag of Sekurak.

`feed.xml` and the files in `cve/` are generated. Changes made by hand are overwritten by the next daily update. The `gh-pages` branch mirrors `main` and is what GitHub Pages serves.

The CVE pages use the CVE List of the CVE Program (copyright The MITRE Corporation, see the licence note on each page) and CISA's catalogue of known exploited vulnerabilities.
