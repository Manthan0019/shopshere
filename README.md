# 🛒 ShopSphere - E-Commerce Website

A fully functional e-commerce website built with HTML, CSS, JavaScript, and Supabase.

## ✨ Features

✅ **User Authentication**
- Sign up with email and password
- Secure login/logout
- Session management

✅ **Product Catalog**
- Browse products with images and prices
- Product grid responsive design

✅ **Shopping Cart**
- Add products to cart
- View cart with total price
- Remove items from cart
- Demo checkout functionality

✅ **Wishlist**
- Add products to wishlist
- View saved items
- Move items from wishlist to cart
- Remove items from wishlist

✅ **User Protection**
- Auth-protected pages
- Automatic redirect to login if not authenticated
- Session persistence

✅ **Responsive Design**
- Works on desktop and mobile
- Modern UI with Tailwind-inspired styling

## 🚀 Quick Start

### 1. Setup Supabase Database

Follow the instructions in `SETUP.md` to:
- Create database tables (products, cart, wishlist)
- Add sample products
- Set up Row Level Security (optional)

### 2. Open the Website

```bash
# Option 1: Open directly in browser
open /Users/manthansasane/Desktop/Training/ShopSphere/login.html

# Option 2: Start a local server
cd /Users/manthansasane/Desktop/Training/ShopSphere
python3 -m http.server 8000
# Then visit http://localhost:8000/login.html
```

### 3. Create an Account

1. Click "Register" on login page
2. Enter email and password (6+ characters)
3. Click "Register"
4. Login with your credentials

### 4. Start Shopping!

- Browse products on home page
- Add items to cart or wishlist
- View cart for checkout
- View wishlist for saved items

## 📁 Project Structure

```
ShopSphere/
├── index.html           # Home/Products page
├── login.html           # Login & Registration page
├── cart.html            # Shopping Cart page
├── wishlist.html        # Wishlist page
├── css/
│   └── style.css        # All styling
├── js/
│   ├── supabase.js      # Supabase config
│   ├── auth.js          # Authentication functions
│   ├── product.js       # Product & cart functions
│   ├── cart.js          # Cart page functions
│   ├── wishlist.js      # Wishlist functions
│   └── helpers.js       # Helper functions
└── SETUP.md             # Database setup guide
```

## 🔑 Key Files

- **supabase.js** - Contains Supabase URL and API key
- **auth.js** - Login, Register, and form toggle functions
- **product.js** - Load products, add to cart/wishlist, logout
- **cart.js** - Load cart, remove items, checkout
- **wishlist.js** - Load wishlist, manage items
- **helpers.js** - Auth checks and utility functions
- **style.css** - Complete responsive styling

## 🔧 What's Included

✅ Authentication protection on all pages
✅ Auth check on page load
✅ Error handling with user-friendly messages
✅ Success notifications
✅ Responsive CSS for mobile and desktop
✅ Two-factor login/register form toggle
✅ Validation for registration
✅ Cart total calculation
✅ Wishlist management
✅ Demo checkout flow

## 🛡️ Security Features

- Supabase Row Level Security (RLS) policies
- User-specific data isolation
- Password validation (minimum 6 characters)
- Email validation
- CORS protection via Supabase

## 📝 Environment Setup

The Supabase credentials are already configured in `js/supabase.js`:

```javascript
const SUPABASE_URL = "https://omzylptzexwhokxtbkwb.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";
```

These are demo credentials. For production, use environment variables.

## 🌐 Live Testing

1. **Create an account** - Use any email (no verification needed for demo)
2. **Browse products** - View the product catalog
3. **Add to cart** - Build your shopping cart
4. **Checkout** - Complete a demo order
5. **Save wishlist** - Save items for later
6. **Logout** - Return to login page

## 🐛 Troubleshooting

**"Products not loading?"**
- Check SETUP.md for database table creation
- Verify Supabase URL and key in supabase.js
- Check browser console for errors

**"Cannot login?"**
- Make sure you registered first
- Check email and password are correct
- Clear browser cache

**"Cart/Wishlist empty?"**
- Make sure you're logged in as same user
- Check database permissions in Supabase

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🎨 Design Features

- Modern gradient hero section
- Responsive product grid
- Smooth hover effects
- Clean card-based layout
- Professional color scheme (indigo & purple)
- Mobile-friendly navigation

## 📚 Next Steps

1. Follow SETUP.md to configure Supabase
2. Open login.html in your browser
3. Register a new account
4. Test all features
5. Customize styling in css/style.css
6. Add more products in Supabase dashboard

Enjoy your ShopSphere e-commerce platform! 🎉
