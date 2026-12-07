# Lab 6 — Answers

### Question 1
Bcrypt uses a random salt when hashing a password. The salt is stored with the hash. `bcrypt.compare()` checks whether the entered password matches the stored hash.

### Question 2
Without `await`, `bcrypt.compare()` returns a Promise instead of the comparison result. A Promise is truthy, so the condition may not work correctly.

### Question 3
The server returns the same error for an unknown email and an incorrect password. This prevents attackers from discovering registered email addresses.

### Question 4
`httpOnly` prevents JavaScript from reading the cookie. `sameSite: "lax"` helps protect against CSRF attacks. `secure: false` is used locally with HTTP; in production with HTTPS, it should be `true`.

### Question 5
The session store is in memory. When the server restarts, all sessions are lost. A persistent store such as Redis or a database can keep sessions after a restart.

### Question 6
The server uses `req.user.id` to set `ownerId` because the user's identity comes from the authenticated session. Accepting `ownerId` from the request body would allow users to pretend to be someone else.

### Question 7
The server checks whether the user owns the event or is an admin. Otherwise, it returns `403 Forbidden`.

### Question 8
`requireRole("admin")` checks that the user is an admin before allowing access. `publicUser()` prevents password hashes from being sent to the client.

### Question 9
The browser does not allow a wildcard origin (`*`) when credentials are included. The server must specify the exact allowed origin.

### Question 10
The Vite proxy forwards requests from `localhost:5173` to the Express server. The browser sees them as same-origin requests, so cookies are sent without needing CORS for these proxied requests.

### Question 11
The first request returns `403` because Fatou does not own event `e1`. The second returns `403` because Fatou is not an admin.

Hiding buttons in React does not protect the server. Users can still send requests directly to the API. The server must enforce ownership and role checks.