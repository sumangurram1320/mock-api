# Kore.ai Mock API Server

A custom-built Mock API server for **Kore.ai bot development training demos**, specifically designed for **Service Node** exercises. Hosted on **Render** for free, reliable access.

---

## Live API URL

```
https://koreai-mock-api.onrender.com
```

> **Note:** The free tier spins down after 15 mins of inactivity. The first request after inactivity may take ~30-60 seconds. Hit the URL in your browser a minute before your demo to warm it up.

---

## Available Collections

| Collection | Endpoint | Records | Use Case |
|---|---|---|---|
| **accounts** | `/accounts` | 18 | Bank account lookup demos |
| **cards** | `/cards` | 18 | Card + consignment tracking demos |
| **carddetails** | `/carddetails` | 18 | Simple card holder info demos |

---

## API Endpoints

### 1. Accounts

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/accounts` | List all accounts |
| `GET` | `/accounts/:account_id` | Get account by ID (path param) |
| `GET` | `/accounts?account_name=Jane` | Filter by name (query param, partial match) |
| `GET` | `/accounts?account_type=savings` | Filter by type: `savings` or `current` |
| `POST` | `/accounts` | Create a new account |
| `PUT` | `/accounts/:account_id` | Update an account |
| `DELETE` | `/accounts/:account_id` | Delete an account |

**Sample Request & Response:**

```
GET /accounts/1001
```
```json
{
  "id": 1,
  "account_id": "1001",
  "account_name": "Jane Smith",
  "account_type": "savings",
  "balance": "69400"
}
```

**Account IDs:** `1001` to `1018`

---

### 2. Cards

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/cards` | List all cards |
| `GET` | `/cards/:cardID` | Get card by cardID (path param) |
| `GET` | `/cards?name=Rajesh` | Filter by name (partial match) |
| `GET` | `/cards?cardType=Visa` | Filter by type: `Visa`, `MasterCard`, `RuPay` |
| `GET` | `/cards?deliveryStatus=delivered` | Filter by status: `delivered`, `in-transit`, `pending` |
| `GET` | `/cards?consignmentNumber=CN12345` | Filter by consignment number |
| `GET` | `/cards?gender=Male` | Filter by gender |
| `POST` | `/cards` | Create a new card |
| `PUT` | `/cards/:cardID` | Update a card |
| `DELETE` | `/cards/:cardID` | Delete a card |

**Sample Request & Response:**

```
GET /cards/1234567890123456
```
```json
{
  "id": 1,
  "cardID": "1234567890123456",
  "cardType": "Visa",
  "name": "Rajesh Kumar",
  "email": "rajesh.kumar@email.com",
  "contactNumber": "+919876543210",
  "gender": "Male",
  "consignmentNumber": "CN12345",
  "deliveryStatus": "delivered"
}
```

**Consignment Numbers:** `CN12345` to `CN12362`

---

### 3. Card Details

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/carddetails` | List all card details |
| `GET` | `/carddetails/:cardID` | Get card detail by cardID (path param) |
| `GET` | `/carddetails?name=Suman` | Filter by name (partial match) |
| `GET` | `/carddetails?cardType=VISA` | Filter by type: `VISA`, `MASTERCARD`, `RUPAY` |
| `GET` | `/carddetails?gender=Male` | Filter by gender |
| `GET` | `/carddetails?email=sk@kore.com` | Filter by email |
| `POST` | `/carddetails` | Create a new card detail |
| `PUT` | `/carddetails/:cardID` | Update a card detail |
| `DELETE` | `/carddetails/:cardID` | Delete a card detail |

**Sample Request & Response:**

```
GET /carddetails/1
```
```json
{
  "id": 1,
  "cardID": "1",
  "cardType": "VISA",
  "name": "Suman Kumar Gurram",
  "email": "sk@kore.com",
  "contactNumber": "+919879879876",
  "gender": "Male"
}
```

**Card IDs:** `1` to `18`

---

## Using with Kore.ai Service Node

### Path Parameter Example

1. In your Service Node, set the **Request URL** to:
   ```
   https://koreai-mock-api.onrender.com/accounts/{{context.entities.account_id}}
   ```
2. Method: `GET`
3. The bot captures `account_id` from the user and passes it as a path parameter.

### Query Parameter Example

1. In your Service Node, set the **Request URL** to:
   ```
   https://koreai-mock-api.onrender.com/accounts?account_name={{context.entities.account_name}}
   ```
2. Method: `GET`
3. The bot captures `account_name` from the user and passes it as a query parameter.

### POST Example (Create)

1. Request URL: `https://koreai-mock-api.onrender.com/accounts`
2. Method: `POST`
3. Headers: `Content-Type: application/json`
4. Body:
   ```json
   {
     "account_id": "1019",
     "account_name": "New User",
     "account_type": "savings",
     "balance": "50000"
   }
   ```

---

## Running Locally

```bash
# Clone the repo
git clone https://github.com/anilkumarjonnalagadda/koreai-mock-api.git
cd koreai-mock-api

# Install dependencies
npm install

# Start the server
npm start

# Server runs at http://localhost:3000
```

---

## Adding New Collections

To add a new collection (e.g., `orders`):

1. **Add data to `db.json`:**
   ```json
   {
     "accounts": [...],
     "cards": [...],
     "carddetails": [...],
     "orders": [
       { "id": 1, "order_id": "ORD001", "item": "Laptop", "status": "shipped" }
     ]
   }
   ```

2. **Add routes in `server.js`** following the same pattern as existing collections (GET, POST, PUT, DELETE).

3. **Push to GitHub** and Render will auto-deploy:
   ```bash
   git add .
   git commit -m "Add orders collection"
   git push origin master
   ```

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** JSON file (`db.json`)
- **Hosting:** Render (Free Tier)
- **CORS:** Enabled for all origins (works with Kore.ai without issues)

---

## Important Notes

- **Data resets on redeploy:** Any POST/PUT/DELETE changes reset when Render redeploys (data resets to what's in GitHub). This is useful for training as the data stays consistent.
- **Cold starts:** Free tier sleeps after 15 mins of inactivity. First request takes ~30-60 seconds to wake up.
- **CORS enabled:** No cross-origin issues with Kore.ai platform.
- **All query filters are case-insensitive** (except email which is exact match).
- **Name filters support partial match** (e.g., `?name=Raj` will match "Rajesh Kumar" and "Rajesh Nair").
