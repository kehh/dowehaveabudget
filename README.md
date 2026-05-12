# Do We Have a Budget?

A minimalist, high-impact countdown to the 2026-27 Australian Federal Budget.

## 🚀 Deployment to Vercel (Free)

1. **Create a GitHub Repository**:
   - Go to [GitHub](https://github.com/new) and create a new repository.
   - Push this code to the repository:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
     git push -u origin main
     ```

2. **Connect to Vercel**:
   - Go to [Vercel](https://vercel.com/new).
   - Sign in with GitHub.
   - Import your new `dowehaveabudget` repository.
   - Vercel will automatically detect **Vite** and configure the build settings.
   - Click **Deploy**.

3. **Enjoy your site**:
   - Vercel will give you a free URL (e.g., `dowehaveabudget.vercel.app`).
   - Any changes you push to GitHub will automatically update the site.

## 🛠 Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 📝 Configuration

- **Target Date**: The budget release is currently set to `May 12, 2026, 7:30 PM AEST` in `src/App.tsx`.
- **Colors**: The "Budget Blue" theme is defined in `tailwind.config.js`.

---
*Created for the 2026 Australian Federal Budget.*
