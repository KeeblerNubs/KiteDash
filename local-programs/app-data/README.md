# Local app data tools

This standalone package provides a local JSON formatter and an optional Firestore data adapter. It is not connected to the Kite server or web interface yet.

## Format a JSON object

Run `node json-format.mjs path/to/data.json` from this directory. The formatted object is printed to standard output. Invalid input exits with a nonzero status.

## Firestore adapter

Run `npm install` in this directory. Import `createAppDataStore` from `./data.mjs` and pass the Firebase web app configuration containing `projectId`, `apiKey` and `appId`. The returned store exposes `read(id)` and `write(id, object)` for documents in `kiteAppData`. Writes replace the document.

Firestore access depends on the project's existing access controls. The adapter does not configure authentication or deploy a Firebase project. Use a configured Firebase client environment before integrating it into the application.
