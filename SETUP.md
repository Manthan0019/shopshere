# ShopSphere - Supabase Setup Guide

## Prerequisites
- Supabase Account (https://supabase.com)
- The Supabase URL and Anon Key are already configured in `js/supabase.js`

## Database Setup

### 1. Create the `users` table

In your Supabase dashboard, go to **SQL Editor** and run:

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policy for users to read their own data
CREATE POLICY "Users can read their own data" ON users
  FOR SELECT USING (auth.uid() = id);

-- Create policy for users to update their own data
CREATE POLICY "Users can update their own data" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Create policy for users to insert their own data
CREATE POLICY "Users can insert their own data" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);
```

### 2. Create the `products` table

```sql
CREATE TABLE products (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read products
CREATE POLICY "Enable read access for all users" ON products
  FOR SELECT USING (true);
```

### 3. Create the `cart` table

```sql
CREATE TABLE cart (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE cart ENABLE ROW LEVEL SECURITY;

-- Allow users to read their own cart items
CREATE POLICY "Users can read their own cart" ON cart
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own cart" ON cart
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own cart" ON cart
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own cart" ON cart
  FOR UPDATE USING (auth.uid() = user_id);
```

### 4. Create the `wishlist` table

```sql
CREATE TABLE wishlist (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE wishlist ENABLE ROW LEVEL SECURITY;

-- Allow users to read their own wishlist
CREATE POLICY "Users can read their own wishlist" ON wishlist
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own wishlist" ON wishlist
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own wishlist" ON wishlist
  FOR DELETE USING (auth.uid() = user_id);
```

### 5. Insert Sample Products

```sql
INSERT INTO products (name, price, image) VALUES
('Laptop Pro', 99999.99, 'https://via.placeholder.com/250x220?text=Laptop+Pro'),
('Wireless Headphones', 4999.99, 'https://via.placeholder.com/250x220?text=Headphones'),
('Smart Watch', 19999.99, 'https://via.placeholder.com/250x220?text=Smart+Watch'),
('USB-C Cable', 599.99, 'https://via.placeholder.com/250x220?text=USB-C+Cable'),
('Phone Case', 799.99, 'https://via.placeholder.com/250x220?text=Phone+Case'),
('Screen Protector', 399.99, 'https://via.placeholder.com/250x220?text=Screen+Protector');
```

## Database Tables Explained

### `auth.users` (Built-in Supabase Table)
- Automatically created by Supabase
- Stores email, password hash, and auth metadata
- Never modify this table directly

### `users` (Public Table)
- **id**: UUID, references auth.users(id)
- **email**: User's email address
- **full_name**: User's name
- **created_at**: Account creation timestamp
- **updated_at**: Last update timestamp

### `products` (Product Catalog)
- **id**: Product ID (auto-increment)
- **name**: Product name
- **price**: Product price in ₹
- **image**: Product image URL
- **created_at**: Creation timestamp

### `cart` (Shopping Cart)
- **id**: Cart item ID
- **user_id**: Reference to user
- **product_id**: Reference to product
- **quantity**: Item quantity
- **created_at**: When added to cart

### `wishlist` (Saved Items)
- **id**: Wishlist item ID
- **user_id**: Reference to user
- **product_id**: Reference to product
- **created_at**: When added to wishlist

## How to Use

1. **Register Account** - Open login page and create account
   - Email and password are stored in `auth.users`
   - User profile is saved in `users` table

2. **Browse Products** - View all available products

3. **Shopping** - Add/remove items from cart

4. **Wishlist** - Save items for later

5. **Checkout** - Complete demo purchase

## View Your Data

To view your data in Supabase:

1. Go to **Table Editor**
2. Select each table to view records:
   - `auth.users` - Your login credentials
   - `users` - Your profile info
   - `products` - All products
   - `cart` - Your cart items
   - `wishlist` - Your saved items

## Troubleshooting

**Issue: "Cannot register"**
- Check auth settings are enabled in Supabase
- Verify email format is correct

**Issue: "User data not saving"**
- Make sure `users` table exists
- Check RLS policies are correct
- Verify SQL queries ran without errors

**Issue: "Products not loading"**
- Make sure `products` table has data
- Check products table RLS allows SELECT

**Issue: "Cannot add to cart/wishlist"**
- Verify you're logged in
- Check cart/wishlist RLS policies
- Make sure tables have proper foreign keys

## SQL Query Tips

**View all users:**
```sql
SELECT id, email, full_name, created_at FROM users;
```

**View user's cart:**
```sql
SELECT c.*, p.name, p.price FROM cart c
JOIN products p ON c.product_id = p.id
WHERE c.user_id = 'USER_ID_HERE';
```

**View user's wishlist:**
```sql
SELECT w.*, p.name, p.price FROM wishlist w
JOIN products p ON w.product_id = p.id
WHERE w.user_id = 'USER_ID_HERE';
```

**Delete all cart items:**
```sql
DELETE FROM cart WHERE user_id = 'USER_ID_HERE';
```

## Security Notes

- RLS (Row Level Security) ensures users can only access their own data
- Passwords are never stored in plain text
- All queries are authenticated through Supabase Auth
- Never expose your Supabase key in production code

