const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const dbPath = path.join(__dirname, "db.json");
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Helper: read db
function readDb() {
  return JSON.parse(fs.readFileSync(dbPath, "utf-8"));
}

// Helper: write db
function writeDb(db) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

// ============================================
//  ACCOUNTS ROUTES
// ============================================

// GET /accounts - List all or filter by query params
app.get("/accounts", (req, res) => {
  const db = readDb();
  let results = db.accounts;

  if (req.query.account_name) {
    results = results.filter((a) =>
      a.account_name.toLowerCase().includes(req.query.account_name.toLowerCase())
    );
  }
  if (req.query.account_type) {
    results = results.filter(
      (a) => a.account_type.toLowerCase() === req.query.account_type.toLowerCase()
    );
  }
  if (req.query.account_id) {
    results = results.filter((a) => a.account_id === req.query.account_id);
  }

  res.json(results);
});

// GET /accounts/:account_id - Lookup by path param
app.get("/accounts/:account_id", (req, res) => {
  const db = readDb();
  const account = db.accounts.find((a) => a.account_id === req.params.account_id);

  if (account) {
    res.json(account);
  } else {
    res.status(404).json({ error: "Account not found" });
  }
});

// POST /accounts - Create new account
app.post("/accounts", (req, res) => {
  const db = readDb();
  const newAccount = {
    id: db.accounts.length > 0 ? Math.max(...db.accounts.map((a) => a.id)) + 1 : 1,
    account_id: req.body.account_id || String(1000 + db.accounts.length + 1),
    account_name: req.body.account_name || "New Account",
    account_type: req.body.account_type || "savings",
    balance: req.body.balance || "0",
  };

  db.accounts.push(newAccount);
  writeDb(db);
  res.status(201).json(newAccount);
});

// PUT /accounts/:account_id - Update account
app.put("/accounts/:account_id", (req, res) => {
  const db = readDb();
  const index = db.accounts.findIndex((a) => a.account_id === req.params.account_id);

  if (index === -1) {
    return res.status(404).json({ error: "Account not found" });
  }

  db.accounts[index] = {
    ...db.accounts[index],
    ...req.body,
    id: db.accounts[index].id,
    account_id: db.accounts[index].account_id,
  };

  writeDb(db);
  res.json(db.accounts[index]);
});

// DELETE /accounts/:account_id - Delete account
app.delete("/accounts/:account_id", (req, res) => {
  const db = readDb();
  const index = db.accounts.findIndex((a) => a.account_id === req.params.account_id);

  if (index === -1) {
    return res.status(404).json({ error: "Account not found" });
  }

  const deleted = db.accounts.splice(index, 1);
  writeDb(db);
  res.json({ message: "Account deleted", account: deleted[0] });
});

// ============================================
//  CARDS ROUTES
// ============================================

// GET /cards - List all or filter by query params
app.get("/cards", (req, res) => {
  const db = readDb();
  let results = db.cards;

  if (req.query.name) {
    results = results.filter((c) =>
      c.name.toLowerCase().includes(req.query.name.toLowerCase())
    );
  }
  if (req.query.cardType) {
    results = results.filter(
      (c) => c.cardType.toLowerCase() === req.query.cardType.toLowerCase()
    );
  }
  if (req.query.deliveryStatus) {
    results = results.filter(
      (c) => c.deliveryStatus.toLowerCase() === req.query.deliveryStatus.toLowerCase()
    );
  }
  if (req.query.consignmentNumber) {
    results = results.filter((c) => c.consignmentNumber === req.query.consignmentNumber);
  }
  if (req.query.gender) {
    results = results.filter(
      (c) => c.gender.toLowerCase() === req.query.gender.toLowerCase()
    );
  }
  if (req.query.email) {
    results = results.filter((c) => c.email === req.query.email);
  }
  if (req.query.cardID) {
    results = results.filter((c) => c.cardID === req.query.cardID);
  }

  res.json(results);
});

// GET /cards/:cardID - Lookup by path param
app.get("/cards/:cardID", (req, res) => {
  const db = readDb();
  const card = db.cards.find((c) => c.cardID === req.params.cardID);

  if (card) {
    res.json(card);
  } else {
    res.status(404).json({ error: "Card not found" });
  }
});

// POST /cards - Create new card
app.post("/cards", (req, res) => {
  const db = readDb();
  const newCard = {
    id: db.cards.length > 0 ? Math.max(...db.cards.map((c) => c.id)) + 1 : 1,
    cardID: req.body.cardID || "",
    cardType: req.body.cardType || "Visa",
    name: req.body.name || "New Cardholder",
    email: req.body.email || "",
    contactNumber: req.body.contactNumber || "",
    gender: req.body.gender || "",
    consignmentNumber: req.body.consignmentNumber || "",
    deliveryStatus: req.body.deliveryStatus || "pending",
  };

  db.cards.push(newCard);
  writeDb(db);
  res.status(201).json(newCard);
});

// PUT /cards/:cardID - Update card
app.put("/cards/:cardID", (req, res) => {
  const db = readDb();
  const index = db.cards.findIndex((c) => c.cardID === req.params.cardID);

  if (index === -1) {
    return res.status(404).json({ error: "Card not found" });
  }

  db.cards[index] = {
    ...db.cards[index],
    ...req.body,
    id: db.cards[index].id,
    cardID: db.cards[index].cardID,
  };

  writeDb(db);
  res.json(db.cards[index]);
});

// DELETE /cards/:cardID - Delete card
app.delete("/cards/:cardID", (req, res) => {
  const db = readDb();
  const index = db.cards.findIndex((c) => c.cardID === req.params.cardID);

  if (index === -1) {
    return res.status(404).json({ error: "Card not found" });
  }

  const deleted = db.cards.splice(index, 1);
  writeDb(db);
  res.json({ message: "Card deleted", card: deleted[0] });
});

// ============================================
//  CARDDETAILS ROUTES
// ============================================

// GET /carddetails - List all or filter by query params
app.get("/carddetails", (req, res) => {
  const db = readDb();
  let results = db.carddetails;

  if (req.query.name) {
    results = results.filter((c) =>
      c.name.toLowerCase().includes(req.query.name.toLowerCase())
    );
  }
  if (req.query.cardType) {
    results = results.filter(
      (c) => c.cardType.toLowerCase() === req.query.cardType.toLowerCase()
    );
  }
  if (req.query.gender) {
    results = results.filter(
      (c) => c.gender.toLowerCase() === req.query.gender.toLowerCase()
    );
  }
  if (req.query.email) {
    results = results.filter((c) => c.email === req.query.email);
  }
  if (req.query.cardID) {
    results = results.filter((c) => c.cardID === req.query.cardID);
  }

  res.json(results);
});

// GET /carddetails/:cardID - Lookup by path param
app.get("/carddetails/:cardID", (req, res) => {
  const db = readDb();
  const card = db.carddetails.find((c) => c.cardID === req.params.cardID);

  if (card) {
    res.json(card);
  } else {
    res.status(404).json({ error: "Card detail not found" });
  }
});

// POST /carddetails - Create new card detail
app.post("/carddetails", (req, res) => {
  const db = readDb();
  const newCard = {
    id: db.carddetails.length > 0 ? Math.max(...db.carddetails.map((c) => c.id)) + 1 : 1,
    cardID: req.body.cardID || String(db.carddetails.length + 1),
    cardType: req.body.cardType || "VISA",
    name: req.body.name || "New Cardholder",
    email: req.body.email || "",
    contactNumber: req.body.contactNumber || "",
    gender: req.body.gender || "",
  };

  db.carddetails.push(newCard);
  writeDb(db);
  res.status(201).json(newCard);
});

// PUT /carddetails/:cardID - Update card detail
app.put("/carddetails/:cardID", (req, res) => {
  const db = readDb();
  const index = db.carddetails.findIndex((c) => c.cardID === req.params.cardID);

  if (index === -1) {
    return res.status(404).json({ error: "Card detail not found" });
  }

  db.carddetails[index] = {
    ...db.carddetails[index],
    ...req.body,
    id: db.carddetails[index].id,
    cardID: db.carddetails[index].cardID,
  };

  writeDb(db);
  res.json(db.carddetails[index]);
});

// DELETE /carddetails/:cardID - Delete card detail
app.delete("/carddetails/:cardID", (req, res) => {
  const db = readDb();
  const index = db.carddetails.findIndex((c) => c.cardID === req.params.cardID);

  if (index === -1) {
    return res.status(404).json({ error: "Card detail not found" });
  }

  const deleted = db.carddetails.splice(index, 1);
  writeDb(db);
  res.json({ message: "Card detail deleted", carddetail: deleted[0] });
});

// ============================================
//  ROOT - API Info
// ============================================
app.get("/", (req, res) => {
  res.json({
    message: "Kore.ai Mock API Server",
    collections: {
      accounts: "/accounts",
      cards: "/cards",
      carddetails: "/carddetails",
    },
    examples: {
      accounts: {
        list_all: "GET /accounts",
        path_param: "GET /accounts/1001",
        query_by_name: "GET /accounts?account_name=Jane",
        query_by_type: "GET /accounts?account_type=savings",
      },
      cards: {
        list_all: "GET /cards",
        path_param: "GET /cards/1234567890123456",
        query_by_name: "GET /cards?name=Rajesh",
        query_by_type: "GET /cards?cardType=Visa",
        query_by_status: "GET /cards?deliveryStatus=delivered",
        query_by_consignment: "GET /cards?consignmentNumber=CN12345",
      },
      carddetails: {
        list_all: "GET /carddetails",
        path_param: "GET /carddetails/1",
        query_by_name: "GET /carddetails?name=Suman",
        query_by_type: "GET /carddetails?cardType=VISA",
        query_by_gender: "GET /carddetails?gender=Male",
      },
    },
  });
});

// ============================================
//  Start Server
// ============================================
app.listen(PORT, () => {
  console.log(`Mock API Server is running on port ${PORT}`);
  console.log(`\nEndpoints available:`);
  console.log(`\n  --- ACCOUNTS ---`);
  console.log(`  GET    /accounts                      - List all accounts`);
  console.log(`  GET    /accounts/:account_id           - Get by ID (path param)`);
  console.log(`  GET    /accounts?account_name=Jane      - Filter by name`);
  console.log(`  GET    /accounts?account_type=savings   - Filter by type`);
  console.log(`  POST   /accounts                      - Create account`);
  console.log(`  PUT    /accounts/:account_id           - Update account`);
  console.log(`  DELETE /accounts/:account_id           - Delete account`);
  console.log(`\n  --- CARDS ---`);
  console.log(`  GET    /cards                          - List all cards`);
  console.log(`  GET    /cards/:cardID                   - Get by cardID (path param)`);
  console.log(`  GET    /cards?name=Rajesh               - Filter by name`);
  console.log(`  GET    /cards?cardType=Visa              - Filter by card type`);
  console.log(`  GET    /cards?deliveryStatus=delivered   - Filter by status`);
  console.log(`  GET    /cards?consignmentNumber=CN12345  - Filter by consignment`);
  console.log(`  POST   /cards                          - Create card`);
  console.log(`  PUT    /cards/:cardID                   - Update card`);
  console.log(`  DELETE /cards/:cardID                   - Delete card`);
  console.log(`\n  --- CARDDETAILS ---`);
  console.log(`  GET    /carddetails                     - List all card details`);
  console.log(`  GET    /carddetails/:cardID              - Get by cardID (path param)`);
  console.log(`  GET    /carddetails?name=Suman            - Filter by name`);
  console.log(`  GET    /carddetails?cardType=VISA          - Filter by card type`);
  console.log(`  GET    /carddetails?gender=Male            - Filter by gender`);
  console.log(`  POST   /carddetails                     - Create card detail`);
  console.log(`  PUT    /carddetails/:cardID              - Update card detail`);
  console.log(`  DELETE /carddetails/:cardID              - Delete card detail`);
});
