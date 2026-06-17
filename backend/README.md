# ShopSphere FastAPI Backend

A FastAPI backend for the ShopSphere e-commerce application.

## Setup

### 1. Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment

The `.env` file already contains Supabase credentials:
```
SUPABASE_URL=your_url
SUPABASE_KEY=your_key
```

### 3. Run the Server

```bash
# Option 1: Run directly
python main.py

# Option 2: Run with uvicorn
uvicorn main:app --reload

# Option 3: Run on specific port
uvicorn main:app --reload --port 8000 --host 0.0.0.0
```

The API will be available at: `http://localhost:8000`

## API Documentation

### Interactive Docs
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Endpoints

#### Health Check
- `GET /` - API status
- `GET /health` - Health check

#### Products
- `GET /products` - Get all products
- `GET /products/{id}` - Get specific product
- `POST /products` - Create product
- `PUT /products/{id}` - Update product
- `DELETE /products/{id}` - Delete product

#### Cart
- `GET /cart/{user_id}` - Get user's cart
- `GET /cart/{user_id}/total` - Get cart total
- `POST /cart` - Add to cart
- `PUT /cart/{cart_id}` - Update cart item
- `DELETE /cart/{cart_id}` - Remove from cart
- `DELETE /cart/user/{user_id}` - Clear cart

#### Wishlist
- `GET /wishlist/{user_id}` - Get wishlist
- `POST /wishlist` - Add to wishlist
- `DELETE /wishlist/{id}` - Remove from wishlist

#### Users
- `GET /users/{user_id}` - Get user profile
- `PUT /users/{user_id}` - Update user profile

## Testing with cURL

### Get All Products
```bash
curl http://localhost:8000/products
```

### Add to Cart
```bash
curl -X POST http://localhost:8000/cart \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "user-uuid",
    "product_id": 1,
    "quantity": 2
  }'
```

### Get Cart Total
```bash
curl http://localhost:8000/cart/user-uuid/total
```

## Using with Frontend

Update your frontend to call the API instead of Supabase directly.

### Before (Direct Supabase)
```javascript
const { data } = await supabase.from("products").select("*");
```

### After (Using FastAPI)
```javascript
const response = await fetch("http://localhost:8000/products");
const data = await response.json();
```

## Project Structure

```
backend/
├── main.py              # Main FastAPI application
├── requirements.txt     # Python dependencies
├── .env                 # Environment variables
└── README.md           # This file
```

## Features

✅ RESTful API endpoints
✅ CORS enabled for frontend communication
✅ Supabase integration
✅ Data validation with Pydantic
✅ Automatic API documentation
✅ Error handling
✅ Health checks

## Development

### Run Tests
```bash
pytest
```

### Code Format
```bash
black main.py
```

### Linting
```bash
flake8 main.py
```

## Production Deployment

For production, use Gunicorn:

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 main:app
```

Or deploy to:
- Heroku
- Railway
- Render
- AWS Lambda (with serverless framework)
- Google Cloud Run

## Troubleshooting

**"Module not found" error?**
```bash
pip install -r requirements.txt
```

**"Connection refused" to Supabase?**
- Check SUPABASE_URL in .env
- Check SUPABASE_KEY in .env
- Verify Supabase project is running

**CORS errors?**
- CORS is enabled for all origins
- For production, update `allow_origins` in main.py

**Port 8000 already in use?**
```bash
uvicorn main:app --port 8001
```

## API Response Examples

### Get Products
```json
[
  {
    "id": 1,
    "name": "Laptop Pro",
    "price": 99999.99,
    "image": "https://..."
  }
]
```

### Add to Cart
```json
{
  "id": 1,
  "user_id": "uuid",
  "product_id": 1,
  "quantity": 1
}
```

### Cart Total
```json
{
  "total": 150000.99,
  "currency": "INR"
}
```
