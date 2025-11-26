# TestFly

A React + Vite project with mock API for product data.

## Environment Setup

### Prerequisites

- Node.js (v20 or higher)
- npm

### Installation

```bash
npm install
```

### Running the Application

You need to run two servers simultaneously:

**1. Start the Mock API Server**

```bash
npm run mock-api
```

This starts json-server on `http://localhost:3001`

**2. Start the Development Server**

```bash
npm run dev
```

This starts Vite dev server on `http://localhost:5173`

---

## Mock API Definition

**Base URL:** `http://localhost:3001`

### Products

#### Get All Products

```
GET /products
```

**Response:** `200 OK`

```json
[
  {
    "id": "20001",
    "name": "PlayStation 5 Standard Edition",
    "imageUrls": ["https://example.com/image1.jpg"],
    "description": "Next-gen gaming console with ultra-fast SSD and 4K gaming support.",
    "seller": "Sony"
  }
]
```

#### Get Single Product

```
GET /products/:id
```

**Example:** `GET /products/20001`

**Response:** `200 OK`

```json
{
  "id": "20001",
  "name": "PlayStation 5 Standard Edition",
  "imageUrls": ["https://example.com/image1.jpg"],
  "description": "Next-gen gaming console with ultra-fast SSD and 4K gaming support.",
  "seller": "Sony"
}
```

#### Create Product

```
POST /products
Content-Type: application/json
```

**Request Body:**

```json
{
  "id": "20050",
  "name": "New Product",
  "imageUrls": ["https://example.com/image.jpg"],
  "description": "Product description",
  "seller": "Seller Name"
}
```

#### Update Product

```
PUT /products/:id
Content-Type: application/json
```

#### Delete Product

```
DELETE /products/:id
```

---

### Pagination

json-server supports pagination using `_page` and `_per_page` query parameters.

#### Get Paginated Products

```
GET /products?_page=1&_per_page=10
```

**Parameters:**

| Parameter    | Type     | Description                          |
| ------------ | -------- | ------------------------------------ |
| `_page`      | `number` | Page number (1-indexed)              |
| `_per_page`  | `number` | Number of items per page (default: 10) |

**Response:** `200 OK`

```json
{
  "first": 1,
  "prev": null,
  "next": 2,
  "last": 5,
  "pages": 5,
  "items": 47,
  "data": [
    {
      "id": "20001",
      "name": "PlayStation 5 Standard Edition",
      "imageUrls": ["https://example.com/image1.jpg"],
      "description": "Next-gen gaming console with ultra-fast SSD and 4K gaming support.",
      "seller": "Sony"
    }
  ]
}
```

**Response Fields:**

| Field   | Description                              |
| ------- | ---------------------------------------- |
| `first` | First page number                        |
| `prev`  | Previous page number (null if first)     |
| `next`  | Next page number (null if last)          |
| `last`  | Last page number                         |
| `pages` | Total number of pages                    |
| `items` | Total number of items                    |
| `data`  | Array of products for current page       |

---

## Product Schema

| Field         | Type       | Description                    |
| ------------- | ---------- | ------------------------------ |
| `id`          | `string`   | Unique product identifier      |
| `name`        | `string`   | Product name                   |
| `imageUrls`   | `string[]` | Array of product image URLs    |
| `description` | `string`   | Product description            |
| `seller`      | `string`   | Seller/brand name              |

---

## Available Scripts

| Script         | Description                        |
| -------------- | ---------------------------------- |
| `npm run dev`  | Start Vite development server      |
| `npm run build`| Build for production               |
| `npm run preview` | Preview production build        |
| `npm run lint` | Run ESLint                         |
| `npm run mock-api` | Start json-server mock API     |
