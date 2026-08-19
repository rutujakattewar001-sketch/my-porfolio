# Personal Portfolio Website

This is a modern, highly animated personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Responsive Design**: Mobile-first approach ensuring the site looks great on all devices.
- **Animations**: Scroll-triggered reveals, micro-interactions, and page transitions using Framer Motion.
- **Dark Mode First**: Sleek Midnight Navy and Neon Cyan color palette.
- **Modern Stack**: React + Vite for fast development and optimized builds. Tailwind CSS for utility-first styling.

## 🛠️ Setup Instructions

1. **Install dependencies**:
   Ensure you have Node.js installed, then run:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

## 🎨 Customizing Content

To update the portfolio with your own information:

1. **Personal Info (Name, Bio, Tagline)**:
   - Edit `src/components/Hero.jsx` for your introduction.
   - Edit `src/components/About.jsx` for your detailed bio and photo.

2. **Skills & Tech Stack**:
   - Edit the `skills` array in `src/components/Skills.jsx`.

3. **Projects**:
   - Update the `projects` array in `src/components/Projects.jsx`. Add screenshots or external links.

4. **Experience / Timeline**:
   - Update the `experiences` array in `src/components/Experience.jsx`.

5. **Contact**:
   - The form in `src/components/Contact.jsx` currently uses a mock submit. Connect it to a service like Formspree or EmailJS.
   - Update social links in `src/components/Footer.jsx`.

6. **Colors & Fonts**:
   - Open `tailwind.config.js` to modify the color palette or font families. The current fonts (Inter and Outfit) are imported in `src/index.css`.

## 📦 Deployment

The project is deployment-ready for Vercel, Netlify, or similar platforms. Simply link your GitHub repository and set the build command to `npm run build` and output directory to `dist`.
