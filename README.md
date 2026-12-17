# NetOddity (React + Vite)

Pages: Home, About, Blogs, Blog post, Contact, Admin (open `/#/admin`).

1. `npm install`
2. Edit `src/config.js`: your contact email and your public GitHub repo (owner, repo, branch).
3. `npm run dev` to preview, `npm run build` to create `dist/`.
4. Upload everything inside `dist/` to MakeMySiteLive (or push the repo and let it deploy).
5. Open `/#/admin`, sign in, then use the GitHub tab to connect a fine-grained token (Contents: read and write on that one repo).

Routing uses hash URLs (`/#/blogs`), so it works on any static host without server rules.
