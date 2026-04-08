# ProERP - Mobile ERP Frontend

A modern, responsive mobile-first Enterprise Resource Planning (ERP) system frontend built with pure HTML, CSS, and JavaScript.

## Features

### 📊 Dashboard
- KPI Cards showing key metrics (Sales, Inventory, Orders, Customers)
- User greeting with date
- Quick action buttons for common tasks
- Recent activity feed

### 📦 Inventory Management
- Product listing with search functionality
- Low stock and out-of-stock tracking
- Product details (SKU, Price, Stock quantity)
- Add new product functionality

### 🛍️ Sales Orders
- Sales orders listing with status tracking
- Order details (customer, items, amount)
- Order status indicators (Completed, Processing, Pending)
- Create new order functionality

### 🏪 Purchase Orders
- Purchase order management
- Supplier information
- PO status tracking
- Create purchase order functionality

### 👥 Customers
- Customer list with avatars
- Customer contact information
- Total order value tracking
- Add new customer functionality

### 📋 Reports
- Multiple report types (Sales, Inventory, Purchase, Financial, Customer)
- Custom date range filtering
- Report generation functionality

### ⚙️ Settings
- Account settings (Name, Email, Phone)
- Preferences (Dark Mode, Notifications)
- About app information

## Mobile Features

✅ Fully responsive design optimized for mobile (max-width: 480px)
✅ Sticky header with navigation and notifications
✅ Collapsible sidebar menu
✅ Touch-friendly buttons and interactions
✅ Smooth animations and transitions
✅ Overlay for menu/notification panels
✅ Scrollable content areas

## Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern responsive styling with CSS Grid & Flexbox
- **JavaScript (ES6+)** - Vanilla JS for interactivity
- **Font Awesome 6.4** - Icon library

## Project Structure

```
erp/
├── index.html      # Main HTML file with all sections
├── style.css       # Complete responsive styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## File Details

### index.html (2500+ lines)
- Complete page structure with semantic HTML5
- 7 main sections: Dashboard, Inventory, Sales, Purchases, Customers, Reports, Settings
- Reusable component cards and UI elements
- Integrated Font Awesome icons

### style.css (900+ lines)
- CSS Grid and Flexbox layout system
- Root color variables for easy theming
- Mobile-first responsive design
- Card components with shadows and animations
- Button and form styling
- Smooth transitions and hover effects

### script.js (200+ lines)
- Menu toggle functionality
- Section navigation and routing
- Notification panel management
- Search and filter interactions
- Button click handlers
- Keyboard shortcuts (ESC to close menus)

## Usage

1. Open `index.html` in a web browser
2. Use the menu toggle button to open/close navigation
3. Click menu items to navigate between sections
4. Use search boxes to filter items
5. Interact with buttons and cards

## Customization

### Colors
Edit the CSS variables in `:root` section of `style.css`:
```css
:root {
    --primary-color: #2196F3;
    --secondary-color: #4CAF50;
    --warning-color: #FF9800;
    --danger-color: #F44336;
    /* ... more colors */
}
```

### Content
- Update company name and branding in `index.html`
- Modify sample data in product, order, and customer cards
- Customize menu items in the sidebar

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile, etc.)

## Notes

- This is a frontend-only prototype
- No backend integration implemented
- Sample data is hardcoded for demonstration
- All interactive features are functional UI demonstrations
- Ready for backend API integration

## Future Enhancements

- Dark mode implementation
- Backend API integration
- Real-time data updates
- User authentication
- Data export functionality
- Advanced filtering and sorting
- Chart and graph visualizations
- Mobile app deployment

## License

Open source - Free to use and modify

---

**Created:** April 2026
**Version:** 1.0.0
