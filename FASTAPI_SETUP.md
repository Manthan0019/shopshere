# FastAPI Integration Guide

This guide explains how to set up and use the FastAPI backend with your ShopSphere frontend.

## Architecture

```
Frontend (HTML/CSS/JS)
        ↓
   FastAPI Backend (Python)
        ↓
   Supabase Database
```

## Quick Start

### 1. Install Backend Dependencies

```bash
cd ShopSphere/backend
pip install -r requirements.txt
```

### 2. Start FastAPI Backend

```bash
# Option 1: Direct Python
python main.py

# Option 2: Uvicorn
uvicorn main:app --reload

# Option 3: Custom port
uvicorn main:app --reload --port 8000
```

Backend will run at: `http://localhost:8000`

### 3. Use FastAPI with Frontend

You have two options:

#### Option A: Direct Supabase (Current Setup)
- Frontend calls Supabase directly
- Use files: `product.js`, `cart.js`, `wishlist.js`
- No backend needed

#### Option B: Through FastAPI (Recommended)
- Frontend calls FastAPI → FastAPI calls Supabase
- Use files: `product-api.js`, `cart-api.js`, `wishlist-api.js`, `api.js`
- Backend provides centralized API

## Switching to FastAPI

### Step 1: Update HTML Files

Change the script includes in your HTML pages:

**Before (Direct Supabase):**
```html
<script src="js/product.js"></script>
```

**After (Using FastAPI):**
```html
<script src="js/api.js"></script>
<script src="js/product-api.js"></script>
```

### Step 2: Update index.html

```html
<script src="js/supabase.js"></script>
<script src="js/helpers.js"></script>
<script src="js/auth.js"></script>
<script src="js/api.js"></script>
<script src="js/product-api.js"></script>
```

### Step 3: Update cart.html

```html
<script src="js/supabase.js"></script>
<script src="js/helpers.js"></script>
<script src="js/api.js"></script>
<script src="js/cart-api.js"></script>
```

### Step 4: Update wishlist.html

```html
<script src="js/supabase.js"></script>
<script src="js/helpers.js"></script>
<script src="js/api.js"></script>
<script src="js/wishlist-api.js"></script>
```

## API Usage Examples

### Using api.js in Your Code

```javascript
// Get all products
const products = await api.getProducts();

// Add to cart
await api.addToCart(userId, productId, quantity);

// Get cart
const cart = await api.getCart(userId);

// Get cart total
const { total, currency } = await api.getCartTotal(userId);

// Add to wishlist
await api.addToWishlist(userId, productId);

// Get wishlist
const wishlist = await api.getWishlist(userId);

// Update user profile
await api.updateUser(userId, { full_name: "John Doe" });
```

## Backend API Documentation

### Interactive Docs

Once backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### API Endpoints Reference

**Products**
- `GET /products` - All products
- `POST /products` - Create product
- `GET /products/{id}` - Get product
- `PUT /products/{id}` - Update product
- `DELETE /products/{id}` - Delete product

**Cart**
- `GET /cart/{user_id}` - Get cart
- `GET /cart/{user_id}/total` - Get total
- `POST /cart` - Add to cart
- `DELETE /cart/{cart_id}` - Remove item
- `DELETE /cart/user/{user_id}` - Clear cart

**Wishlist**
- `GET /wishlist/{user_id}` - Get wishlist
- `POST /wishlist` - Add to wishlist
- `DELETE /wishlist/{id}` - Remove item

**Users**
- `GET /users/{user_id}` - Get profile
- `PUT /users/{user_id}` - Update profile

## Benefits of Using FastAPI

✅ **Centralized API** - All requests go through backend
✅ **API Documentation** - Auto-generated docs
✅ **Scalability** - Easy to add features
✅ **Security** - Can add authentication middleware
✅ **Flexibility** - Can add database logic
✅ **Testing** - Easy to test API endpoints
✅ **Deployment** - Deploy to cloud platforms

## File Structure

```
ShopSphere/
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── cart.html
│   ├── wishlist.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api.js              ← API client
│       ├── auth.js
│       ├── helpers.js
│       ├── supabase.js
│       ├── product.js          ← Direct Supabase
│       ├── product-api.js      ← Uses FastAPI
│       ├── cart.js             ← Direct Supabase
│       ├── cart-api.js         ← Uses FastAPI
│       ├── wishlist.js         ← Direct Supabase
│       └── wishlist-api.js     ← Uses FastAPI
└── backend/
    ├── main.py                 ← FastAPI app
    ├── requirements.txt
    ├── .env
    └── README.md
```

## Development vs Production

### Development
```bash
# Terminal 1: Backend
cd backend
uvicorn main:app --reload

# Terminal 2: Frontend (in same directory as HTML files)
python3 -m http.server 8001
```

Visit frontend at: `http://localhost:8001`
Backend at: `http://localhost:8000`

### Production

**Backend**
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 main:app
```

**Deploy to:**
- Heroku
- Railway
- Render
- PythonAnywhere
- AWS Lambda

## Troubleshooting

**CORS Error?**
- CORS is enabled in FastAPI
- If still issues, check `allow_origins` in main.py

**Backend not responding?**
- Make sure backend is running: `uvicorn main:app --reload`
- Check backend running on `http://localhost:8000`
- Check frontend API_BASE_URL in `api.js`

**Products not loading?**
- Verify Supabase database has products
- Check backend logs for errors
- Visit `http://localhost:8000/products` to test API

**Port 8000 already in use?**
```bash
uvicorn main:app --port 8001
# Then update API_BASE_URL in api.js
```

## Next Steps

1. **Start Backend**: `python backend/main.py`
2. **Update HTML files**: Use `-api.js` versions
3. **Test API**: Visit `http://localhost:8000/docs`
4. **Test Frontend**: Browse products, add to cart
5. **View Logs**: Check terminal for API responses

## Performance Tips

1. Add caching for products
2. Implement pagination for large datasets
3. Add database indexes
4. Use connection pooling
5. Compress API responses

## Security Enhancements

1. Add authentication middleware
2. Validate all inputs
3. Rate limiting
4. HTTPS in production
5. Environment variable validation
6. Error message sanitization
