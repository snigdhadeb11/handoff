# Handoff
[Open board](https://snigdhadeb11.github.io/handoff/) · [Product case study](https://snigdhadeb11.github.io/product-portfolio/handoff.html)

For small teams changing shifts. Add a task, flag urgency, assign an owner and explicitly accept responsibility. Completion is separate. Start the next shift to remove completed items and require a fresh acknowledgment for open items.

## Demo
Use the fictional café. Accept the espresso machine issue. Check the progress bar, then start the next shift without finishing it. Inspect its carry count. Share handover downloads a JSON snapshot for import on a second device. Imports replace the receiving board after confirmation.

## Boundaries
Browser-local storage and portable snapshots. No authentication, simultaneous edits, merge, or verified identity. The history retains up to 40 events. Anyone with the file can read and modify it. Use fictional information only, and avoid real operational or sensitive tasks.

## Engineering
Node 24, TypeScript workflow model, browser modules and CSS. Use node build.mjs to strip types, node --test test.mjs to run seven checks and python3 -m http.server 8000 to preview. Commit the generated model.js with changes. GitHub Pages publishes main at root.

[Product brief and evaluation](PRODUCT.md) · Independent project by Snigdha Deb with AI assistance.
