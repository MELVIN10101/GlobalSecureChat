# Global Secure Chat

A secure chat application with end-to-end encryption built with React, TypeScript, and client-side encryption.

## Features

- 🔐 **End-to-End Encryption**: Messages encrypted with AES-256 (CBC mode)
- 📝 **Encryption Logging**: Detailed logs showing plain text, cipher text, IV, and encryption process
- 👤 **Simple Authentication**: Username-based login (no backend required)
- 💬 **Local Chat**: Messages stored in browser localStorage
- 🎨 **Modern UI**: Clean, responsive interface with dark mode support
- 📊 **Real-time Logs**: Visual encryption/decryption log panel

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Encryption**: AES-256 (CBC mode) using crypto-js
- **Storage**: Browser localStorage

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:8080](http://localhost:8080)

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project" and import your repository
4. Vercel will automatically detect Vite and configure the build
5. Click "Deploy"

The `vercel.json` file is already configured for optimal deployment.

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

The `netlify.toml` file is already configured.

### Manual Build

```bash
npm run build
```

The `dist` folder contains the production build that can be deployed to any static hosting service.

## How It Works

1. **Authentication**: Users enter a username to start chatting (stored in localStorage)
2. **Encryption**: 
   - AES-256 key is generated and stored in localStorage
   - Messages can be encrypted before storage
   - Encryption/decryption operations are logged to console and displayed in the log panel
3. **Storage**: All messages are stored in browser localStorage
4. **Logging**: 
   - Console shows detailed encryption/decryption steps
   - Right panel displays visual log of all operations
   - Shows plain text, cipher text (Base64), IV, algorithm, and success status

## Encryption Details

- **Algorithm**: AES (Advanced Encryption Standard)
- **Key Size**: 256 bits
- **Mode**: CBC (Cipher Block Chaining)
- **Padding**: PKCS7
- **IV**: Random 128-bit initialization vector (prepended to ciphertext)

## Important Notes

⚠️ **Current Limitation**: This app uses localStorage, which means:
- Each browser has its own isolated chat
- Messages are not shared between users
- Data is stored locally on the user's device

For a shared chat experience, you would need to add a backend service (like Supabase, Firebase, or a custom API).

## Security

- Messages are encrypted client-side using AES-256
- Encryption keys are stored in localStorage (per browser)
- All encryption operations are logged for transparency
- No data is sent to external servers

## License

MIT

