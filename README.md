# 🍳👨‍🍳 CookTogether: Cook, Develop, and Finalize Recipes With Your Friends! 👩‍🍳🍳

CookTogether is a real-time collaborative cooking platform that allows users to join shared cooking rooms, communicating over text, audio, and camera.
Each cooking session is represented by a unique URL, allowing users to easily create and share rooms for a live cooking experience!

---

## Current Tech Stack:

- **Frontend:** Next.js (React, App Router), TypeScript  
- **Backend:** Node.js, Express  
- **Real-Time Communication:** Socket.io  
- **Video / Audio:** WebRTC (peer-to-peer)  
- **Language:** TypeScript (ES Modules)

## Current Features:

- Create and join cooking rooms using a shared URL
- See and hear other users in the same room in real time
- Live video and audio (WebRTC)
- Camera and microphone start when joining a room and stop when leaving
- Lightweight Node.js server used only for real-time coordination

---

## Running Locally:

### 1. Start the backend (Socket.io server)

```bash
npm run server
```

The backend runs on port `3001`.

---

### 2. Start the frontend (Next.js)

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5001
```

---

### 3. Test a room

Open the following URL in two separate browser tabs:

```
http://localhost:5001/room/test123
```

Allow camera and microphone access in both tabs to establish a peer-to-peer video connection.

---

## Current In Progress / Planned Features:

- Multi-user room support
- UI and UX polish
- Shared cooking steps and timers