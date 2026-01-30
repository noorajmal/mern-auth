# Copilot Instructions for MERN Auth Project

## Architecture Overview

This is a **MERN (MongoDB, Express, React, Node.js) authentication system** with two independent services:
- **Server** (port 4000): Express API with JWT-based auth, email verification, and password reset
- **Client** (port 5173): Vite + React frontend with context-based state management

### Data Flow
1. User registers/logs in → Server validates and issues JWT cookie
2. Client calls `/api/auth/is-auth` on mount to check auth state via AppContext
3. Protected routes require `userAuth` middleware that extracts userId from JWT cookie
4. Email verification and password reset use OTP system (stored in MongoDB with expiry timestamps)

## Critical Setup & Configuration

### Environment Variables
**Server (.env):**
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret for signing JWTs (7-day expiry)
- `SMTP_USER`, `SMTP_PASS`: Brevo SMTP credentials for nodemailer
- `SENDER_EMAIL`: Email address that sends system emails
- `NODE_ENV`: "production" adjusts cookie security and CORS

**Client (.env.local):**
- `VITE_BACKEND_URL`: Server URL (e.g., http://localhost:4000)

### Startup Commands
```bash
# Server: npm run server (uses nodemon for auto-reload)
# Client: npm run dev (Vite dev server on 5173)
```

## Authentication Pattern

### Key Files
- [server/middleware/userauth.js](server/middleware/userauth.js): Extracts JWT from cookies, attaches `req.userId`
- [server/controllers/authController.js](server/controllers/authController.js): Handles register, login, verify, reset
- [client/src/context/AppContext.jsx](client/src/context/AppContext.jsx): Global auth state + API calls

### Protected Route Pattern
```javascript
// On protected routes, middleware adds req.userId from JWT
authRouter.post("/send-verify-otp", userAuth, sendVerifyOtp);

// Controller accesses req.userId (NOT req.body.userId)
const userId = req.userId;
```

### Cookie Security
- HTTPOnly, secure in production, SameSite-strict (or 'none' in prod for CORS)
- Client uses `axios.defaults.withCredentials = true` to send cookies

## API Response Pattern

All endpoints return consistent JSON:
```javascript
{ success: true/false, message: "...", data: {...} }
```
Errors are **never thrown** — always return `{ success: false, message: error.message }`

## User Model & OTP System

[server/models/userModel.js](server/models/userModel.js) tracks:
- `isAccountVerified`: Boolean (checked by `/api/user/data`)
- `verifyOtp`, `verifyOtpExpireAt`: For email verification workflow
- `resetOtp`, `resetOtpExpireAt`: For password reset workflow

**OTP Pattern**: OTPs expire via timestamp comparison (not TTL indexes), generate 6-digit random codes

## Client-Side Patterns

### Pages & Routing
- [src/pages/Home.jsx](src/pages/Home.jsx): Dashboard (protected if using verification)
- [src/pages/Login.jsx](src/pages/Login.jsx): Register + login flows
- [src/pages/EmailVerify.jsx](src/pages/EmailVerify.jsx): OTP verification
- [src/pages/ResetPassword.jsx](src/pages/ResetPassword.jsx): Forgot password + reset

### Toast Notifications
- Use `react-toastify` for all user feedback (imported globally in [App.jsx](src/App.jsx))
- Example: `toast.error(error.message)` or `toast.success("Verified!")`

### Context API Usage
```javascript
const { backendUrl, isLoggedin, userData, getUserData } = useContext(AppContext);
```

## Development Conventions

1. **No TypeScript** — Vanilla JS/JSX throughout
2. **Tailwind CSS** — Configured via `@tailwindcss/vite` on client
3. **Axios config** — Always set `withCredentials: true` for auth requests
4. **Error handling** — Catch all async errors, return via res.json (never throw to client)
5. **Email testing** — Uses Brevo (formerly Sendinblue) SMTP relay

## Common Workflows

### Adding a New Protected Route
1. Create controller in [server/controllers/](server/controllers/)
2. Add route with `userAuth` middleware in [server/routes/](server/routes/)
3. Controller accesses `req.userId` from middleware
4. Client calls via axios with credentials

### Debugging Auth Issues
- Check `.env` variables (especially `MONGO_URI`, `JWT_SECRET`)
- Verify CORS `allowedOrigins` includes client URL in [server.js](server/server.js)
- Test JWT expiry & cookie sameSite in [authController.js](server/controllers/authController.js) line ~20
