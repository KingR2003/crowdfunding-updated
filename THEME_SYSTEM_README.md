# Theme System Documentation

## Overview

This application now includes a comprehensive theme system with **Dark Mode (Blue Theme)** and **Light Mode (White Theme)** that ensures all content is visible and accessible in both modes.

## 🎨 Theme Modes

### Dark Mode (Blue Theme)
- **Primary Background**: Deep blue (`#0f172a`)
- **Secondary Background**: Dark blue (`#1e293b`)
- **Text**: White and light blue tones
- **Accents**: Blue gradients and blue highlights
- **Borders**: Subtle blue-tinted borders

### Light Mode (White Theme)
- **Primary Background**: Pure white (`#ffffff`)
- **Secondary Background**: Light gray (`#f8fafc`)
- **Text**: Dark blue and gray tones
- **Accents**: Blue gradients and blue highlights
- **Borders**: Subtle blue-tinted borders

## 🚀 How to Use

### 1. Theme Toggle Button
The theme toggle button is automatically included in the Navbar. Users can click it to switch between dark and light modes.

### 2. Theme Context
```jsx
import { useTheme } from '../context/ThemeContext';

const MyComponent = () => {
  const { theme, toggleTheme, isDark, isLight } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      {isDark && <p>Dark mode is active</p>}
      {isLight && <p>Light mode is active</p>}
    </div>
  );
};
```

### 3. Theme-Aware CSS Classes
Use these CSS classes for automatic theme adaptation:

#### Background Classes
- `theme-bg-primary` - Main background color
- `theme-bg-secondary` - Secondary background color
- `theme-bg-tertiary` - Tertiary background color
- `theme-bg-card` - Card background color
- `theme-bg-overlay` - Overlay background color

#### Text Classes
- `theme-text-primary` - Primary text color
- `theme-text-secondary` - Secondary text color
- `theme-text-tertiary` - Tertiary text color
- `theme-text-muted` - Muted text color

#### Border Classes
- `theme-border-primary` - Primary border color
- `theme-border-secondary` - Secondary border color
- `theme-border-tertiary` - Tertiary border color

#### Shadow Classes
- `theme-shadow-primary` - Primary shadow
- `theme-shadow-secondary` - Secondary shadow
- `theme-glow` - Glow effect shadow

## 📱 Component Examples

### Basic Card Component
```jsx
const Card = ({ children }) => (
  <div className="theme-bg-card theme-border-secondary border rounded-lg p-6 theme-shadow-primary">
    {children}
  </div>
);
```

### Button Component
```jsx
const Button = ({ children, variant = 'primary' }) => {
  const baseClasses = "px-4 py-2 rounded-lg font-medium transition-all duration-300";
  
  if (variant === 'primary') {
    return (
      <button className={`${baseClasses} bg-gradient-to-r from-blue-400 to-blue-600 text-white hover:from-blue-300 hover:to-blue-500`}>
        {children}
      </button>
    );
  }
  
  return (
    <button className={`${baseClasses} theme-bg-secondary theme-border-secondary border theme-text-primary hover:theme-bg-tertiary`}>
      {children}
    </button>
  );
};
```

### Form Input Component
```jsx
const Input = ({ placeholder, ...props }) => (
  <input
    className="w-full px-4 py-3 theme-bg-secondary theme-border-secondary border rounded-xl theme-text-primary placeholder-theme-text-muted focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
    placeholder={placeholder}
    {...props}
  />
);
```

## 🔧 Customization

### Adding New Theme Variables
1. **Update CSS Variables** in `src/index.css`:
```css
:root[data-theme="dark"] {
  --my-custom-color: #123456;
}

:root[data-theme="light"] {
  --my-custom-color: #abcdef;
}
```

2. **Add Tailwind Classes** in `tailwind.config.js`:
```js
extend: {
  colors: {
    'theme-custom': 'var(--my-custom-color)',
  }
}
```

3. **Use in Components**:
```jsx
<div className="theme-custom">Custom themed content</div>
```

### Theme Persistence
The theme choice is automatically saved to localStorage and restored on page reload.

## 🎯 Best Practices

### 1. Always Use Theme-Aware Classes
❌ **Don't use hardcoded colors:**
```jsx
<div className="bg-white text-black">Content</div>
```

✅ **Use theme-aware classes:**
```jsx
<div className="theme-bg-primary theme-text-primary">Content</div>
```

### 2. Test Both Themes
Always test your components in both dark and light modes to ensure visibility and contrast.

### 3. Use Semantic Color Names
- `theme-text-primary` for main text
- `theme-text-secondary` for supporting text
- `theme-text-muted` for less important text

### 4. Maintain Contrast
The theme system automatically provides good contrast ratios, but always verify readability.

## 🚨 Common Issues

### Issue: Text Not Visible in Light Mode
**Solution**: Replace hardcoded white text with `theme-text-primary`

### Issue: Background Too Light in Dark Mode
**Solution**: Use `theme-bg-secondary` instead of `theme-bg-primary`

### Issue: Borders Not Visible
**Solution**: Use `theme-border-secondary` for better visibility

## 🔄 Theme Switching

The theme system automatically:
- Saves user preference to localStorage
- Applies theme to document root
- Updates all theme-aware components
- Maintains smooth transitions

## 📚 Additional Resources

- **CSS Variables**: All theme colors are defined as CSS custom properties
- **Tailwind Integration**: Theme classes are integrated with Tailwind CSS
- **Responsive Design**: Themes work seamlessly across all screen sizes
- **Accessibility**: High contrast ratios maintained in both themes
