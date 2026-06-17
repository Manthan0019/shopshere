# Quick Database Setup

## Step 1: Go to Supabase Dashboard

1. Open https://supabase.com
2. Sign in to your account
3. Select your project
4. Click on **SQL Editor** in the left sidebar

## Step 2: Run SQL to Create Tables

Copy and paste this entire SQL script into the SQL Editor and click **Run**:

```sql
-- Create users table
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own data" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own data" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Create products table
CREATE TABLE products (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON products
  FOR SELECT USING (true);

-- Insert sample products
INSERT INTO products (name, price, image) VALUES
('Laptop Pro', 99999.99, 'https://via.placeholder.com/250x220?text=Laptop+Pro'),
('Wireless Headphones', 4999.99, 'https://via.placeholder.com/250x220?text=Headphones'),
('Smart Watch', 19999.99, 'https://via.placeholder.com/250x220?text=Smart+Watch'),
('USB-C Cable', 599.99, 'https://via.placeholder.com/250x220?text=USB-C+Cable'),
('Phone Case', 799.99, 'https://via.placeholder.com/250x220?text=Phone+Case'),
('Screen Protector', 399.99, 'https://via.placeholder.com/250x220?text=Screen+Protector');

-- Create cart table
CREATE TABLE cart (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE cart ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own cart" ON cart
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own cart" ON cart
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own cart" ON cart
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own cart" ON cart
  FOR UPDATE USING (auth.uid() = user_id);

-- Create wishlist table
CREATE TABLE wishlist (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);

ALTER TABLE wishlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own wishlist" ON wishlist
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own wishlist" ON wishlist
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own wishlist" ON wishlist
  FOR DELETE USING (auth.uid() = user_id);
```

## Step 3: View Your Data

1. Click on **Table Editor** in left sidebar
2. You should see these tables:
   - `users` - Your user profiles
   - `products` - All products
   - `cart` - Shopping carts
   - `wishlist` - Saved items
   - `auth.users` - Login credentials (built-in)

## Step 4: Test the Website

1. Open the website in browser: `login.html`
2. Click **Register** and create an account
3. When you register:
   - Email & password saved in `auth.users`
   - User profile saved in `users` table
4. Login and browse products
5. Check the **Table Editor** to see your data being saved in real-time

## View Your Account Data

In **Table Editor**, click on the `users` table to see:
- Your user ID
- Your email
- Your name (auto-generated from email)
- Account creation date

## View Your Shopping Data

- **Products table** - Browse all available items
- **Cart table** - See items you've added to cart
- **Wishlist table** - See items saved for later

## Troubleshooting

**"Permission denied" error?**
- Make sure RLS policies are created correctly
- Copy the entire SQL script above (it includes all RLS policies)

**"Table already exists" error?**
- Drop old tables first:
```sql
DROP TABLE IF EXISTS wishlist;
DROP TABLE IF EXISTS cart;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;
```

**"Cannot register" error?**
- Make sure the `users` table exists
- Check auth email/password are filled in
- Try registering in Incognito mode

**Data not appearing?**
- Refresh the page
- Check you're logged in as correct user
- Verify RLS policies allow SELECT
