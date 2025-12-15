# FarmBridge

A lightweight React + Tailwind frontend for managing agricultural products, backed by a local JSON-Server API. Designed for demo and learning purposes — full CRUD, role-based pages (Buyer / Farmer), search, filters and a simple cart.

## Homepage

![FarmBridge Homepage](image-2.png)

## Quick start

Prerequisites: Node.js v14+ and npm.

1. Install dependencies

```bash
npm install
```

2. Start the backend (JSON-Server)

```bash
npm run server
```

This starts a local API at: http://localhost:3001

3. Start the frontend (Vite dev server)

```bash
npm run dev
```

Open the URL Vite shows (typically http://localhost:5173).

## Useful scripts

- `npm run server` — start JSON-Server (serves `db.json`)
- `npm run dev` — start the Vite dev server
- `npm run build` — build for production
- `npm run preview` — preview production build

## API (JSON-Server)

Base URL: `http://localhost:3001`

- `GET /products` — list products
- `GET /products/:id` — single product
- `POST /products` — create product
- `PUT /products/:id` — update product
- `DELETE /products/:id` — delete product

Other resources: `/categories`, `/farmers`, `/buyers`, `/orders`.

## Demo accounts

- Buyer: `rajesh@example.com` / `buyer123`
- Farmer: `ramesh.patil@example.com` / `farmer123`

## Project layout

```
/
├─ src/                # React app
├─ public/             # static assets
├─ db.json             # JSON-Server database
├─ package.json
└─ README.md
```

## Notes

- Keep `json-server` running while using the app so API calls succeed.
- `db.json` will be updated by JSON-Server when you create/update/delete data.
- Images in the README are optional screenshots — keep `public/` and `src/assets/` if you use them.

If you want a more detailed README (screenshots, feature list, API examples), tell me which sections to expand.
```json
{
  "id": "1",
  "name": "Grains",
  "icon": "🌾",
  "description": "Wheat, Rice, and other grains"
}
```

**Farmers:**
```json
{
  "id": "1",
  "name": "Ramesh Patil",
  "location": "Nashik",
  "phone": "+91 9876543210",
  "email": "ramesh.patil@example.com",
  "password": "farmer123",
  "farmSize": "10 acres",
  "certified": true,
  "specialization": "Organic Farming",
  "avatar": "avatar_url"
}
```

**Buyers:**
```json
{
  "id": "1",
  "name": "Rajesh Mehta",
  "email": "rajesh@example.com",
  "password": "buyer123",
  "phone": "+91 9988776655",
  "address": "123 MG Road, Mumbai",
  "avatar": "avatar_url",
  "createdAt": "2025-01-15"
}
```

**Orders:**
```json
{
  "id": "1",
  "buyerId": "1",
  "items": [
    {
      "productId": "1",
      "productName": "Wheat",
      "quantity": 2,
      "price": 1200,
      "total": 2400
    }
  ],
  "totalAmount": 2400,
  "status": "delivered",
  "orderDate": "2025-03-01",
  "deliveryDate": "2025-03-05",
  "shippingAddress": "123 MG Road, Mumbai"
}
```

## 🎨 Key Components

### Context Providers
- **AuthContext** - Global authentication state management
- **CartContext** - Shopping cart state with localStorage persistence

### Reusable Components
- **Navbar** - Navigation bar with cart counter, favorites counter, and user authentication
- **ProductCard** - Enhanced product card with ratings, badges, favorite toggle, and add to cart
- **Button** - Customizable button with multiple variants
- **Modal** - Reusable modal for confirmations
- **SearchBar** - Search input with icon
- **FilterPanel** - Advanced filtering sidebar
- **Pagination** - Page navigation component

### Pages
- **Home** - Landing page with features and about section
- **AllProducts** - Advanced product listing with search, filter, sort, and pagination
- **AddProduct** - Comprehensive form to create new product listing
- **EditProduct** - Form to update existing product
- **ProductDetails** - Full product information with farmer details, add to cart, and actions
- **Favorites** - Saved favorite products page
- **FarmerProfile** - Farmer information and their products
- **Login** - Authentication page (Login/Register with role selection)
- **BuyerDashboard** - Buyer dashboard with stats and quick actions
- **FarmerDashboard** - Farmer dashboard with farm stats and product management
- **Cart** - Shopping cart with quantity management
- **Checkout** - Order placement with address confirmation
- **MyOrders** - Order history with status tracking
- **Profile** - Buyer profile management

## 🎯 CRUD Operations

### Farmer Operations

#### Create (Add Product)
- Navigate to "Add Product" page
- Fill in product details (name, price, category, farmer, etc.)
- Submit form to add to database

#### Read (View Products)
- Browse all products on "All Products" page with search & filters
- Click "View Details" to see full information

#### Update (Edit Product)
- Click "Edit" button on product details page
- Modify product information
- Save changes to update database

#### Delete (Remove Product)
- Click "Delete" button on product details page
- Confirm deletion in modal
- Product removed from database

### Buyer Operations

#### Authentication
- **Register**: Create new account with role selection (Buyer or Farmer)
  - **Buyer**: Provide name, email, password, phone, delivery address
  - **Farmer**: Provide name, email, password, phone, farm location
- **Login**: Authenticate with email and password (works for both buyers and farmers)
- **Demo Accounts**: 
  - Buyer: `rajesh@example.com` / `buyer123`
  - Farmer: `ramesh.patil@example.com` / `farmer123`

#### Shopping
- **Browse Products**: View all products with search and filters
- **Add to Cart**: Add products with quantity selection
- **Manage Cart**: Update quantities or remove items
- **Checkout**: Place order with delivery address
- **Order Tracking**: View order history and status

#### Profile Management
- **View Profile**: See account information
- **Edit Profile**: Update name, phone, and address
- **Logout**: End session and clear cart

## 🎨 Styling

The application uses **Tailwind CSS** for styling with:
- Responsive grid layouts
- Custom color scheme (Green theme for agricultural focus)
- Hover effects and transitions
- Shadow and rounded corners
- Mobile-first responsive design

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- 📱 Mobile devices
- 📱 Tablets
- 💻 Desktop computers

## 🔧 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## 📝 Notes

- Make sure JSON-Server is running before using the application
- The database file `db.json` will be automatically updated with changes
- Images are stored as URLs (external links)
- **Authentication**: Uses simple email/password with JSON-Server (for demo purposes)
- **Roles**: Two user types - Buyers and Farmers (selected during registration)
- **Cart & Favorites**: Stored in localStorage for persistence
- **Demo Accounts**: 
  - **Buyer**: `rajesh@example.com` / `buyer123`
  - **Farmer**: `ramesh.patil@example.com` / `farmer123`

## 🔐 Authentication Flow

1. **Registration**: 
   - Choose role: Buyer or Farmer
   - Enter details based on role
   - Buyers: delivery address
   - Farmers: farm location
2. **Login**: Existing users login with email and password
3. **Session Management**: User data stored in localStorage with role
4. **Protected Routes**: 
   - Buyer dashboard, cart, checkout, orders require buyer authentication
   - Farmer dashboard, add/edit product require farmer authentication
5. **Logout**: Clears user session and cart data

## 🛒 Shopping Flow

1. **Browse Products**: Search, filter, and sort products
2. **Add to Cart**: Click cart icon on product cards or use quantity selector on details page
3. **View Cart**: See all items with quantity management
4. **Checkout**: Login (if not authenticated) and confirm delivery address
5. **Place Order**: Order saved to database with "pending" status
6. **Track Orders**: View order history in "My Orders" page

---
## Like This Project?

If this project helped you or you enjoyed it, consider giving it a **star ⭐ on GitHub**!
It encourages me to do more work like this.

---