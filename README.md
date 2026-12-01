# Basic Backend (Node + Express + MongoDB)

## Run
```
cp .env.example .env
npm install
npm start        (or npm run dev)
```
MongoDB local la run aagitu irukkanum. Connection string `.env` la irukku.

## Structure
```
basic-backend/
├── server.js
├── package.json
├── .env.example
├── .gitignore
└── src/
    ├── app.js
    ├── config/db.js
    ├── models/        User, Product, Cart, Wishlist
    ├── controllers/   user, product, cart, wishlist
    └── routes/        user, product, cart, wishlist
```

## URLs

| Work            | Method | URL                |
|-----------------|--------|--------------------|
| Register        | POST   | /register          |
| Login           | POST   | /login             |
| Create product  | POST   | /product/create    |
| Add to cart     | POST   | /cart/add          |
| Add to wishlist | POST   | /wishlist/add      |

## Body examples
Register / Login:
{ "name": "Ravi", "email": "ravi@mail.com", "password": "123456" }

Create product:
{ "name": "Rose Plant", "price": 250, "description": "Red rose", "image": "rose.jpg" }

Add to cart / wishlist:
{ "userId": "<user _id>", "productId": "<product _id>" }
