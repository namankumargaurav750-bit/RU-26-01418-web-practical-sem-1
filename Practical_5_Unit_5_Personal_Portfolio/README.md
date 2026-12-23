# Personal Portfolio Website (Practical 5 – Unit 5)

- **Student Name:** Naman Kumar Gaurav
- **ERP No.:** RU-26-01418
- **University:** Rungta International Skills University, Bhilai
- **Course:** Web Development: HTML, CSS, and JavaScript (`RU-100-01-00002-V2`)

## Folder Structure

```text
Practical_5_Unit_5_Personal_Portfolio/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── profile.jpeg
├── output_screenshot.png
└── README.md
```

## Note Before Publishing

Open `index.html` and replace the placeholder Email (`naman.gaurav@example.com`) and GitHub profile URL (`https://github.com/naman-kumar-gaurav`) with your actual contact details if desired.

## Steps to Upload to GitHub and Deploy with GitHub Pages

1. **Create a GitHub Repository**
   - Sign in at [github.com](https://github.com) and click **New repository**.
   - Name it e.g. `naman-portfolio`, set visibility to **Public**, and click **Create repository**.

2. **Upload Website Files Using Git**
   ```bash
   git init
   git add .
   git commit -m "Add Practical 5 personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/naman-portfolio.git
   git push -u origin main
   ```

3. **Deploy Using GitHub Pages**
   - Open your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment**, select **Deploy from a branch**.
   - Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
   - Wait 1–2 minutes for the live URL: `https://<your-username>.github.io/naman-portfolio/`.

4. **Test and Verify**
   - Open the published URL in Chrome on desktop and mobile view.
   - Verify that the profile image loads, all navigation links (`About Me`, `Education`, `Skills`, `Contact`) scroll smoothly, and text contrast and responsiveness work properly.
