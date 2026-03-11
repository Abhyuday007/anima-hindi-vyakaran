# Anima Hindi Vyakaran (अणिमा हिंदी व्याकरण)

![Anima Vyakaran](public/vite.svg)

Anima Hindi Vyakaran is a highly immersive, mobile-first web application designed to help Indian school students learn Hindi Grammar (Vyakaran). Built with a lush **Indian Maximalism** design system, the application provides comprehensive, official CBSE (Course B) grammar rules, examples, and textbook exercises in a beautiful, flowy interface.

## 📖 Features

- **CBSE Aligned Content:** Comprehensive grammar rules, examples, and textbook back-exercises extracted directly from official Class 9 & Class 10 NCERT Hindi textbooks (Sparsh, Sanchayan, Kshitij, Kritika).
- **Indian Maximalist Aesthetics:** Deep jewel-toned colors (maroon, saffron, emerald, gold), ornate borders, and CSS-based radial SVG mandala backgrounds that evoke the feel of classical Indian literature.
- **Fluid Animations:** Integrated with `framer-motion` for staggered, highly responsive page transitions and element reveals.
- **Mobile-First Design:** Optimized for mobile screens with a responsive `max-width` layout, perfect for students studying on the go.
- **React Router Navigation:** Seamless single-page application experience with structured Board → Course → Class → Topic navigation.

## 🚀 Tech Stack

- **Framework:** [React](https://reactjs.org/) (bootstrapped with [Vite](https://vitejs.dev/))
- **Routing:** [React Router v6](https://reactrouter.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Styling:** Vanilla CSS (Indian Maximalism theme utilizing custom properties and SVG backgrounds)
- **Typography:** Google Fonts (`Eczar` for serif headings, `Outfit` for readable body text)

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/anima-hindi-vyakaran.git
   cd anima-hindi-vyakaran
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📚 Content Management

The entirety of the grammar curriculum is maintained in `src/data/mockData.js`. 
The current database heavily indexes:
- **Class 9 (Course B):** Anusvaar, Anunasik, Upasarg, Pratyay, Shabd-Yugm
- **Class 10 (Course B):** Rachna ke aadhar par Vakya bhed, Samas, Muhavare, Padbandh

## 📄 License

This project is licensed under the MIT License.
