# Setup
Needs Python 3 and Node.js. Build and run: `python3 build.py && python3 -m http.server -d dist`, open http://localhost:8000
Deploy: upload an update zip on github.com; the workflow unpacks, checks and publishes it.
Troubleshooting: red run under Actions: open it and read the failed step. Old hero showing: browser console for "Hero failed to load".
