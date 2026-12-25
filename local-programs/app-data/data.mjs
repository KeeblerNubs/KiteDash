import { getApps, initializeApp } from "firebase/app";
import { doc, getDoc, getFirestore, setDoc } from "firebase/firestore";

export function createAppDataStore(config) {
  if (!config?.projectId || !config?.apiKey || !config?.appId) {
    throw new Error("Firebase projectId, apiKey and appId are required.");
  }
  const name = `kitedash-app-data-${config.projectId}`;
  const app = getApps().find((entry) => entry.name === name) ??
    initializeApp(config, name);
  const db = getFirestore(app);

  function reference(id) {
    if (typeof id !== "string" || !id || id.includes("/")) {
      throw new Error("A document ID without slashes is required.");
    }
    return doc(db, "kiteAppData", id);
  }

  return {
    async read(id) {
      const snapshot = await getDoc(reference(id));
      return snapshot.exists() ? snapshot.data() : null;
    },
    async write(id, data) {
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new Error("App data must be an object.");
      }
      await setDoc(reference(id), data);
    },
  };
}
