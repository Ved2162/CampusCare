# CampusCare - Campus Complaint Management System

A modern, responsive web application for managing campus complaints with a beautiful UI and comprehensive features.

## Features

### 🔐 Authentication
- **Login Page** (`login.html`) - Secure user authentication
- **Registration Page** (`register.html`) - User account creation with form validation
- **Form Fields**: Full name, Email, Password, Confirm password, Department, Role (Student/Staff)
- **Password Strength Indicator** - Real-time password validation
- **Social Login Options** - Google and Microsoft integration ready

### 📊 Dashboard
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Interactive Charts** - Complaint status, trends, department analysis
- **Real-time Statistics** - Live counters and metrics
- **Modern UI** - Glassmorphic design with smooth animations
- **Dark/Light Theme** - Automatic theme switching

### 🎨 Design Features
- **Glassmorphic UI** - Modern glass-like design elements
- **Responsive Layout** - Mobile-first approach
- **Smooth Animations** - AOS (Animate On Scroll) integration
- **Interactive Elements** - Hover effects and transitions
- **Accessibility** - High contrast and reduced motion support

## File Structure

```
├── index.html          # Main dashboard
├── login.html          # Login page
├── register.html       # Registration page
├── style.css          # Main stylesheet
├── auth.css           # Authentication page styles
├── style.js           # Main JavaScript functionality
├── auth.js            # Authentication JavaScript
└── README.md          # This file
```

## Getting Started

1. **Open the Application**
   - Start with `login.html` for the login page
   - Or `register.html` for new user registration
   - Or `index.html` for the main dashboard

2. **Navigation**
   - Login page links to registration page
   - Registration page links back to login
   - Dashboard has profile dropdown with sign out option

3. **Features to Try**
   - Toggle between light/dark themes
   - Test form validation on registration
   - View interactive charts and statistics
   - Navigate between different dashboard sections
   - Test responsive design on different screen sizes

## Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **JavaScript ES6+** - Modular class-based architecture
- **Lucide Icons** - Beautiful icon library
- **Chart.js** - Interactive charts
- **SweetAlert2** - Modern alert dialogs
- **AOS** - Scroll animations

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Customization

### Colors
Edit CSS custom properties in `style.css`:
```css
:root {
    --primary: 213 94% 68%;
    --secondary: 162 73% 46%;
    --accent: 45 93% 58%;
    /* ... more colors */
}
```

### Adding New Features
The codebase uses a modular class-based architecture:
- `ThemeManager` - Handles theme switching
- `NavigationManager` - Manages navigation and UI interactions
- `ComplaintManager` - Handles complaint data and filtering
- `StatisticsManager` - Manages charts and statistics
- `AuthenticationManager` - Handles login/registration

## Demo Data

The application includes sample data for demonstration:
- Mock complaints with various statuses
- Sample statistics and charts
- Demo user profiles

## Future Enhancements

- Backend API integration
- Real-time notifications
- File upload functionality
- Advanced filtering options
- User role management
- Email notifications
- Mobile app version

## License

This project is for educational and demonstration purposes.