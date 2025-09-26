# IELTS Academy - Homepage

A modern, responsive homepage for a fictional IELTS Institute built with React, TypeScript, and Tailwind CSS.

## 🚀 Live Demo

Visit the live site: 

## ✨ Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Component Architecture**: Modular React components for maintainability
- **Performance Optimized**: Fast loading with optimized images and code
- **SEO Ready**: Proper meta tags and semantic HTML structure

## 🎯 Sections

1. **Navigation Bar** - Logo, menu links, and call-to-action button
2. **Hero Section** - Compelling headline with statistics and hero image
3. **Features** - 4 key service cards (Speaking, Writing, Mock Tests, AI Scoring)
4. **Testimonials** - Student success stories with photos and ratings
5. **Footer** - Contact information, links, and social media

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful, customizable icons
- **shadcn/ui** - High-quality UI components

## 🎨 Design System

The project uses a comprehensive design system with:

- **Color Palette**: Deep blue primary, success green, energy orange
- **Typography**: Clean, readable font hierarchy
- **Spacing**: Consistent spacing scale
- **Components**: Reusable UI components with variants
- **Animations**: Smooth hover effects and transitions

### Key Design Tokens

```css
/* Primary Colors */
--primary: Deep educational blue (#4F46E5)
--success: Achievement green (#059669)
--energy: Motivational orange (#EA580C)

/* Gradients */
--gradient-hero: Primary to secondary blend
--gradient-primary: Primary color variations
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Navbar.tsx      # Navigation component
│   ├── Hero.tsx        # Hero section
│   ├── Features.tsx    # Feature cards
│   ├── Testimonials.tsx # Student testimonials
│   └── Footer.tsx      # Footer component
├── assets/             # Images and static assets
├── pages/              # Page components
└── lib/                # Utilities and helpers
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-git-url>
   cd <project-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

### Build for Production

```bash
npm run build
```

## 🎯 Design Choices

### Color Psychology
- **Deep Blue**: Chosen for trust, professionalism, and educational authority
- **Success Green**: Represents achievement and progress
- **Energy Orange**: Adds warmth and motivation

### Typography
- **Hierarchy**: Clear heading levels for better readability
- **Contrast**: High contrast ratios for accessibility
- **Spacing**: Generous white space for clean, modern look

### Layout Approach
- **Mobile-First**: Responsive design starting from mobile
- **Grid System**: CSS Grid and Flexbox for flexible layouts
- **Component Isolation**: Each section is a separate, reusable component

### Performance Considerations
- **Image Optimization**: Proper image sizing and loading
- **Code Splitting**: Modular component structure
- **CSS Efficiency**: Tailwind's purging removes unused styles

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px  
- **Desktop**: 1024px+

## 🔧 Customization

### Updating Colors
Edit the design tokens in `src/index.css`:

```css
:root {
  --primary: your-hsl-color;
  --success: your-hsl-color;
  /* etc... */
}
```

### Adding New Components
Follow the established pattern:

1. Create component in `src/components/`
2. Use design system tokens
3. Ensure responsive design
4. Add proper TypeScript types

### Modifying Content
Update text content in the respective component files:
- Hero content: `src/components/Hero.tsx`
- Features: `src/components/Features.tsx`
- Testimonials: `src/components/Testimonials.tsx`

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.