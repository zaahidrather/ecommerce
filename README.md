# State flow :

## Global Store Responsibilities :

The store manages:

Data: products, orders, users

Full datasets for charts: allProducts, allOrders

Query state: search, filters, sort, pagination

UI state: sidebar open/close

Action state: loading flags and mutation status

No component stores its own filtered or derived copy of data.

## Product Flow :

### Read :

- User updates search/filter/sort/pagination

- Store updates query state

- fetchProducts() builds API params

- Server returns filtered products

- Store updates products → UI updates

### Create / Update / Delete :

- Create: POST /products

- Update: PUT /products/:id

- Delete: DELETE /products/:id

After mutations, products are re-fetched to keep tables and charts in sync.

## Orders Flow :

Orders are read-only except for status.

### Read :

- fetchOrders() uses status + pagination from store

- Server returns filtered orders

- Store updates orders

### Update (Status Only) :

- PATCH /orders/:id with { status }

- Orders re-fetched to sync UI and charts

No other order fields are modified.

## Charts Flow

Charts are derived from:

- allProducts
- allOrders

These datasets are fetched separately without pagination.
Whenever products or orders change, charts automatically update because they depend on global store data.

# Ai Prompt :

Generate a realistic db.json file for a fake eCommerce store.

Requirements:

• Include 20 users

- Each user should have: id, name, email

• Include 50 products across categories:

- Electronics
- Clothing
- Books
- Home
  Each product must have: id, name, category, price

• Include 100 orders linking users and products  
 Each order must include:

- id
- userId (must match an existing user)
- productId (must match an existing product)
- status (one of: pending, shipped, delivered, cancelled)
- date (realistic past dates)
- total (price based on the product)

Return the data in valid JSON format structured like:

{
"users": [],
"products": [],
"orders": []
}
