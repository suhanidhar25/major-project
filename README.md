# HomeValue

HomeValue is a React + Vite property discovery, comparison and price prediction
prototype.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run build` to create a production build and `npm run lint` to run
Oxlint.

## Demo authentication

Registration and login are frontend-only demos implemented in
`src/services/authService.js`. Demo account records are stored in browser
`localStorage`; passwords are PBKDF2/SHA-256 hashed with a per-user salt, and
sessions contain only the profile fields used by the interface. “Forgot
password” only shows a simulation confirmation—it does not send an email.

This approach is **not production authentication**. Do not enter real
credentials or use it to protect sensitive information. Replace the service
with a Node.js/Express API, MySQL persistence, bcrypt password hashing and
JWT-based authentication before deployment.
