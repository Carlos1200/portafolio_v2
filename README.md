# 🎮 2D Game Portfolio

An interactive portfolio website with modern 2D game aesthetics, built with React and Vite. Experience a unique gaming-inspired interface that showcases web development skills through an engaging, animated journey.

![Portfolio Preview](https://via.placeholder.com/800x400/1a1a2e/00d4ff?text=2D+Game+Portfolio)

## ✨ Features

### 🎯 Game-Inspired Design
- **Modern 2D Game Aesthetics**: Inspired by games like Celeste, Hollow Knight, and Dead Cells
- **Interactive Character Sprite**: Animated character that follows your cursor
- **Quest-Based Navigation**: Each section represents a different "level" or "world"
- **Achievement System**: Unlock badges and progress through skill trees

### 🎨 Visual Elements
- **Smooth Animations**: Powered by Framer Motion for 60fps transitions
- **Particle Effects**: Interactive particle system with mouse interactions
- **Parallax Scrolling**: Multi-layered backgrounds with depth
- **Glowing Effects**: Neon accents and glowing text animations
- **Responsive Design**: Optimized for all devices

### 🎮 Interactive Features
- **Keyboard Navigation**: Use arrow keys to navigate between sections
- **Cursor Follower**: Custom cursor effect that follows mouse movement
- **Loading Screen**: Animated loading sequence with progress bar
- **Hover Effects**: Interactive elements with smooth hover animations
- **Sound Effects**: Optional audio feedback (muted by default)

## 🚀 Sections

### 🏠 **Home** - Start Screen
- Animated character sprite with idle animations
- "Press Start" style navigation buttons
- Floating particle effects
- Hero section with gradient text effects

### 👤 **About** - Player Info
- Character profile with animated stats
- Skill proficiency bars with XP-style progress
- Achievement badges unlocked through scroll
- Personal description as "quest log"

### 🎯 **Projects** - Completed Quests
- Project cards styled as quest items
- Filter system for different project types
- Tech stack displayed as "equipment used"
- Live demo and code links as action buttons

### ⚡ **Skills** - Abilities & Powers
- Skill tree visualization with interactive nodes
- Progress bars styled as mana/XP bars
- Categories: Frontend, Backend, Tools, Soft Skills
- Hover effects with skill level indicators

### 📈 **Experience** - Campaign History
- Timeline styled as game level progression
- Each job/education as a checkpoint or boss level
- Animated transitions between timeline items
- Date markers as "year stamps" or level numbers

### 📬 **Contact** - Final Boss/Guild Recruitment
- Contact form styled as a message system
- Social links as platform icons
- "Send Quest Request" as the main action
- Success/error messages with animations

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Styled Components
- **Animations**: Framer Motion
- **Particles**: TSParticles
- **Routing**: React Router DOM
- **Icons**: Font Awesome
- **Build Tool**: Vite

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/2d-game-portfolio.git
   cd 2d-game-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎮 Controls

### Keyboard Navigation
- **Arrow Keys** (↑↓←→): Navigate between sections
- **Enter**: Confirm selection
- **Escape**: Return to home

### Mouse/Touch
- **Click**: Navigate to sections
- **Hover**: Interactive effects
- **Scroll**: Parallax effects

## 🎨 Customization

### Colors
The color scheme can be customized in `src/styles/GlobalStyles.js`:
```javascript
// Primary colors
--primary-blue: #00d4ff;
--primary-red: #ff6b6b;
--primary-teal: #4ecdc4;
--primary-green: #45b7d1;
```

### Animations
Animation settings can be adjusted in individual components:
```javascript
// Example animation config
const animationConfig = {
  duration: 0.5,
  delay: 0.2,
  ease: "easeOut"
};
```

### Content
Update the content in each section component:
- `src/components/sections/About.jsx` - Personal information
- `src/components/sections/Projects.jsx` - Project data
- `src/components/sections/Skills.jsx` - Skills and technologies
- `src/components/sections/Experience.jsx` - Work experience
- `src/components/sections/Contact.jsx` - Contact information

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🚀 Performance

- **Lazy Loading**: Components load on demand
- **Code Splitting**: Optimized bundle sizes
- **Image Optimization**: Compressed assets
- **Smooth Animations**: 60fps target
- **SEO Optimized**: Meta tags and semantic HTML

## 🎯 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Contact

- **Email**: contact@example.com
- **LinkedIn**: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- **GitHub**: [Your GitHub](https://github.com/yourusername)
- **Portfolio**: [Your Website](https://yourwebsite.com)

## 🙏 Acknowledgments

- Inspired by modern 2D games like Celeste, Hollow Knight, and Dead Cells
- Built with love for the gaming community
- Thanks to all the open-source libraries that made this possible

---

**Made with ❤️ and lots of ☕**

*Ready to start your next adventure?*
