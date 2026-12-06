const USERS_KEY = "homevalue-demo-users";
const SESSION_KEY = "homevalue-demo-session";
const SESSION_STORAGE_KEY = "homevalue-demo-tab-session";
const PBKDF2_ITERATIONS = 120000;

function getStorage() {
  if (typeof window === "undefined") {
    throw new Error("Authentication is only available in a browser.");
  }
  return window.localStorage;
}

function encodeBytes(bytes) {
  return window.btoa(String.fromCharCode(...bytes));
}

function decodeBytes(value) {
  return Uint8Array.from(window.atob(value), (character) =>
    character.charCodeAt(0),
  );
}

function getCrypto() {
  if (!window.crypto?.subtle) {
    throw new Error(
      "Secure browser cryptography is unavailable. Open HomeValue on localhost or HTTPS and try again.",
    );
  }
  return window.crypto;
}

async function hashPassword(password, salt) {
  const crypto = getCrypto();
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt,
      iterations: PBKDF2_ITERATIONS,
    },
    key,
    256,
  );
  return new Uint8Array(bits);
}

function readUsers() {
  const stored = getStorage().getItem(USERS_KEY);
  if (!stored) return [];

  let users;
  try {
    users = JSON.parse(stored);
  } catch {
    throw new Error("Saved demo accounts are unreadable. Clear them and register again.");
  }
  if (
    !Array.isArray(users) ||
    users.some(
      (user) =>
        !user ||
        typeof user.id !== "string" ||
        typeof user.name !== "string" ||
        typeof user.email !== "string" ||
        typeof user.phone !== "string" ||
        typeof user.passwordHash !== "string" ||
        typeof user.passwordSalt !== "string",
    )
  ) {
    throw new Error("Saved demo accounts are invalid. Clear them and register again.");
  }
  return users;
}

function toSession(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
  };
}

function saveSession(user, rememberMe) {
  const session = JSON.stringify(toSession(user));
  const persistentStorage = getStorage();
  const tabStorage = window.sessionStorage;

  if (rememberMe) {
    persistentStorage.setItem(SESSION_KEY, session);
    tabStorage.removeItem(SESSION_STORAGE_KEY);
  } else {
    tabStorage.setItem(SESSION_STORAGE_KEY, session);
    persistentStorage.removeItem(SESSION_KEY);
  }
}

export function restoreSession() {
  const persistentStorage = getStorage();
  const stored =
    window.sessionStorage.getItem(SESSION_STORAGE_KEY) ||
    persistentStorage.getItem(SESSION_KEY);
  if (!stored) return null;

  const session = JSON.parse(stored);
  if (
    !session ||
    typeof session.id !== "string" ||
    typeof session.name !== "string" ||
    typeof session.email !== "string" ||
    typeof session.phone !== "string"
  ) {
    throw new Error("Your saved demo session is invalid. Please log in again.");
  }
  return session;
}

export async function registerDemoUser({ name, email, phone, password }) {
  const storage = getStorage();
  const users = readUsers();
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error("An account with this email already exists. Try logging in.");
  }

  const salt = getCrypto().getRandomValues(new Uint8Array(16));
  const passwordHash = await hashPassword(password, salt);
  const user = {
    id: getCrypto().randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    passwordSalt: encodeBytes(salt),
    passwordHash: encodeBytes(passwordHash),
  };
  storage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  try {
    saveSession(user, true);
  } catch (error) {
    try {
      if (users.length) storage.setItem(USERS_KEY, JSON.stringify(users));
      else storage.removeItem(USERS_KEY);
    } catch (rollbackError) {
      console.error("Could not roll back an incomplete demo registration.", rollbackError);
    }
    throw error;
  }
  return toSession(user);
}

export async function loginDemoUser({ email, password, rememberMe }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = readUsers().find((account) => account.email === normalizedEmail);
  if (!user) throw new Error("That email and password combination doesn’t match.");

  let matches = false;
  try {
    const candidate = await hashPassword(password, decodeBytes(user.passwordSalt));
    const expected = decodeBytes(user.passwordHash);
    matches =
      candidate.length === expected.length &&
      candidate.every((byte, index) => byte === expected[index]);
  } catch (error) {
    if (error instanceof DOMException && error.name === "OperationError") {
      throw new Error("That email and password combination doesn’t match.");
    }
    throw error;
  }

  if (!matches) {
    throw new Error("That email and password combination doesn’t match.");
  }
  saveSession(user, rememberMe);
  return toSession(user);
}

export function logoutDemoUser() {
  getStorage().removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
}

export function simulatePasswordReset() {
  return "This is a demo only—no email has been sent. A secure reset flow can be connected when the backend is added.";
}

export const demoAuthNotice =
  "Demo authentication only: PBKDF2-hashed credentials and minimal sessions live in this browser. This is not production-secure; use a backend before handling real accounts, and don’t enter a real password.";
