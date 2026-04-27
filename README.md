# Admin Dashboard with Authentication System

A complete, fully functional web application with advanced authentication features and a comprehensive admin dashboard.

## Features

### 🔐 Authentication System
- **Login**: Secure login with email and password
- **Signup**: New user registration with email validation
- **Email OTP Verification**: 6-digit OTP confirmation for email verification
- **Forgot Password**: Password reset with OTP verification
- **Password Recovery**: Change password with OTP confirmation

### 📊 Admin Dashboard
- **Dashboard Overview**: Real-time statistics and charts
  - Total users, revenue, products, and orders
  - Revenue overview chart
  - User growth analytics

- **User Management**
  - View all users
  - Edit user details
  - Delete users
  - User role management
  - User status tracking

- **Product Management**
  - View all products
  - Add new products
  - Edit product information
  - Delete products
  - Track product stock levels

- **Order Management**
  - View all orders
  - Track order status
  - Approve orders
  - Update order status
  - Customer information

- **Analytics**
  - Conversion rate tracking
  - Bounce rate monitoring
  - Session duration analysis
  - Page view statistics

- **Settings**
  - Account settings
  - Email notification preferences
  - Two-factor authentication toggle
  - Marketing email preferences
  - Password change
  - Login history

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: No dependencies required
- **LocalStorage**: Data persistence

## File Structure

```
├── index.html          # Main HTML file with all sections
├── css/
│   └── styles.css     # Complete styling
├── js/
│   ├── auth.js        # Authentication logic
│   ├── dashboard.js   # Dashboard functionality
│   └── utils.js       # Utility functions
└── README.md          # Documentation
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/cranoraa3-ui/sdadas.git
```

2. Open `index.html` in your web browser:
```bash
cd sdadas
open index.html
```

Or use a local server (recommended):
```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`

## Default Credentials

For testing purposes, you can create a new account using the signup form. The system uses localStorage to store user data.

## How to Use

### Authentication Flow

1. **Signup**:
   - Click "Sign Up" on the login page
   - Fill in your details (name, email, password)
   - Receive 6-digit OTP on the next screen
   - Verify your email with the OTP
   - Redirected to login

2. **Login**:
   - Enter your email and password
   - Access the admin dashboard

3. **Forgot Password**:
   - Click "Forgot Password?" on login page
   - Enter your email
   - Receive OTP
   - Enter new password
   - Password updated successfully

### Dashboard Usage

1. **Navigation**: Use the sidebar to navigate between sections
2. **Dashboard**: View key metrics and charts
3. **Users**: Manage user accounts
4. **Products**: Manage product inventory
5. **Orders**: Track and manage orders
6. **Analytics**: View website analytics
7. **Settings**: Customize account preferences

## Features Details

### Security Features
- Password validation (minimum 8 characters)
- Password confirmation matching
- Email verification with OTP
- Secure password reset mechanism
- Session management

### UI/UX Features
- Responsive design (mobile-friendly)
- Dark mode sidebar
- Interactive charts and graphs
- Toast notifications
- Form validation
- Loading states
- Hover effects and animations

### Data Management
- LocalStorage for user data persistence
- In-memory OTP storage
- User session management
- Sample data for dashboard

## OTP for Testing

The system generates a 6-digit OTP for each action. In demo mode, the OTP is displayed in the toast notification at the top-right corner of the screen.

Example OTP flow:
1. Enter email for signup/password reset
2. OTP is generated and displayed in notification
3. Copy the OTP from notification
4. Enter it in the OTP verification form

## Customization

### Adding More Users
Edit the sample data in `dashboard.js` to add more users, products, or orders.

### Changing Colors
Update the CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    /* ... more colors */
}
```

### Backend Integration
To connect to a backend server, modify the auth functions in `auth.js` to use fetch API:
```javascript
const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
});
```

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Backend API integration
- [ ] Database connectivity
- [ ] Email service integration (actual OTP via email)
- [ ] Two-factor authentication
- [ ] Role-based access control
- [ ] Audit logs
- [ ] Advanced analytics
- [ ] Export data functionality
- [ ] Dark mode toggle
- [ ] Multi-language support

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please create an issue on GitHub.

## Author

Created by cranoraa3-ui
