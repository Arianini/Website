# Personal_Website

Static site for GitHub Pages: no build step and no server.

1. Copy your images into `images/` and your demo videos into `videos/` (same file names, same capitals).
   - images (the images/certs folder is already included): Image_Encryption.png, Caesar_Cypher.png, keylogger.png, Password_Complexity_Checker.png
   - videos: caesarcypher.mp4, keylogger.mp4
2. Preview: `python -m http.server 8000`, then open http://localhost:8000
3. Push these files to GitHub, then Settings > Pages > Deploy from a branch > main, / (root).
