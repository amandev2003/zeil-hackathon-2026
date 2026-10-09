const databaseName = "zeil-prototype-work-attachments-v1";
const storeName = "files";
const maxBytes = 5 * 1024 * 1024;

const allowedTypes: Record<string, string> = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  txt: "text/plain",
  csv: "text/csv",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) { reject(new Error("Local file storage is unavailable in this browser.")); return; }
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new Error("Could not open local file storage."));
  });
}

export async function validateWorkFile(file: File): Promise<{ name: string; type: string; size: number }> {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const type = allowedTypes[extension];
  if (!type) throw new Error("Choose a PDF, DOCX, PPTX, XLSX, TXT, CSV, PNG, JPG, or WEBP file.");
  if (!file.size || file.size > maxBytes) throw new Error("Choose a supporting file smaller than 5 MB.");
  const first = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const header = new TextDecoder().decode(first);
  const valid = extension === "pdf" ? header.startsWith("%PDF")
    : ["docx", "pptx", "xlsx"].includes(extension) ? first[0] === 0x50 && first[1] === 0x4b
      : extension === "png" ? first[0] === 0x89 && header.slice(1, 4) === "PNG"
        : extension === "jpg" || extension === "jpeg" ? first[0] === 0xff && first[1] === 0xd8 && first[2] === 0xff
          : extension === "webp" ? header.startsWith("RIFF") && header.slice(8, 12) === "WEBP"
            : true;
  if (!valid) throw new Error("The selected file does not match its file type.");
  if (extension === "txt" || extension === "csv") {
    try { new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer()); }
    catch { throw new Error("The text file must be UTF-8 encoded."); }
  }
  return { name: file.name.slice(0, 120), type, size: file.size };
}

function key(profileId: string, exampleId: string) { return `${profileId}:${exampleId}`; }

export async function saveWorkFile(profileId: string, exampleId: string, file: File): Promise<void> {
  const db = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(storeName, "readwrite");
      transaction.objectStore(storeName).put(file, key(profileId, exampleId));
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(new Error("The file could not be saved in this browser."));
      transaction.onabort = () => reject(new Error("The file could not be saved in this browser."));
    });
  } finally { db.close(); }
}

export async function getWorkFile(profileId: string, exampleId: string): Promise<File | null> {
  const db = await openDatabase();
  try {
    return await new Promise<File | null>((resolve, reject) => {
      const request = db.transaction(storeName, "readonly").objectStore(storeName).get(key(profileId, exampleId));
      request.onsuccess = () => resolve(request.result instanceof File ? request.result : null);
      request.onerror = () => reject(new Error("The file could not be read from this browser."));
    });
  } finally { db.close(); }
}

export async function deleteWorkFile(profileId: string, exampleId: string): Promise<void> {
  const db = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(storeName, "readwrite");
      transaction.objectStore(storeName).delete(key(profileId, exampleId));
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(new Error("The old file could not be removed from this browser."));
    });
  } finally { db.close(); }
}
