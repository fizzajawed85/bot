# Firebase Setup (Magic Kid Bot)

## Step 1: Firebase Console open karein

1. Browser me jao: https://console.firebase.google.com/
2. Project select karo: **kido-95aca**

## Step 2: Realtime Database rules update karein

1. Left sidebar → **Build** → **Realtime Database**
2. Top tab → **Rules**
3. Purane rules delete karke ye paste karo:

```json
{
  "rules": {
    "objects": {
      ".read": true,
      ".write": true
    },
    "stories": {
      ".read": true,
      ".write": true
    },
    "users": {
      "$uid": {
        ".read": "auth != null && auth.uid == $uid",
        ".write": "auth != null && auth.uid == $uid"
      }
    }
  }
}
```

4. **Publish** button dabao

> Ye rules `objects` aur `stories` ko read/write allow karte hain (data show + push ke liye).
> `users` node sirf logged-in user apna data access kar sakta hai.

## Step 3: Authentication enable karein

1. Left sidebar → **Build** → **Authentication**
2. **Get started** (agar pehli dafa ho)
3. **Sign-in method** tab
4. Enable karo:
   - **Email/Password**
   - **Google** (optional, lekin app me use ho raha hai)

## Step 4: Data push karein

Terminal me `kid-bot` folder se:

```bash
npm run push
```

Success message aana chahiye:
- `20 objects added successfully`
- `10 stories added successfully`

Agar `PERMISSION_DENIED` aaye → Step 2 dubara check karo (Rules publish hue ya nahi).

## Step 5: App run karein

```bash
npm run dev
```

Browser: http://localhost:5173/

1. Signup / Login karo
2. **Objects** ya **Stories** page kholo — data show hona chahiye
3. Chatbot (Magi) se bhi object/story search kar sakte ho

## Common errors

| Error | Fix |
|-------|-----|
| `ERR_INTERNET_DISCONNECTED` | Internet / Wi-Fi check karo, page refresh |
| `PERMISSION_DENIED` | Firebase Rules update karo (Step 2) |
| `No objects/stories` | `npm run push` chalao (Step 4) |
| Google login fail | Firebase Authentication me Google provider enable karo |

## Project files

- Rules reference: `database.rules.json`
- Seed data: `src/utils/addObjects.js`, `src/utils/addStories.js`
- Push script: `npm run push`
