const jsonServer = require("json-server");
const path = require("path");
const fs = require("fs");

const server = jsonServer.create();
const dbPath = path.join(__dirname, "db.json");
const router = jsonServer.router(dbPath);
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 3000;

// Default middlewares (CORS, logger, static, etc.)
server.use(middlewares);

// Parse JSON body for POST/PUT/PATCH
server.use(jsonServer.bodyParser);

// ============================================
// Custom Route: GET /accounts/:account_id
// Lookup a single account by account_id (path param)
// ============================================
server.get("/accounts/:account_id", (req, res) => {
  const db = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  const account = db.accounts.find(
    (a) => a.account_id === req.params.account_id
  );

  if (account) {
    res.json(account);
  } else {
    res.status(404).json({ error: "Account not found" });
  }
});

// ============================================
// Custom Route: GET /accounts?account_name=Jane&account_type=savings
// Filter accounts by any query parameter
// ============================================
server.get("/accounts", (req, res) => {
  const db = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  let results = db.accounts;

  // Filter by account_name (partial, case-insensitive match)
  if (req.query.account_name) {
    results = results.filter((a) =>
      a.account_name.toLowerCase().includes(req.query.account_name.toLowerCase())
    );
  }

  // Filter by account_type (exact match, case-insensitive)
  if (req.query.account_type) {
    results = results.filter(
      (a) => a.account_type.toLowerCase() === req.query.account_type.toLowerCase()
    );
  }

  // Filter by account_id (exact match)
  if (req.query.account_id) {
    results = results.filter((a) => a.account_id === req.query.account_id);
  }

  res.json(results);
});

// ============================================
// Custom Route: POST /accounts
// Create a new account
// ============================================
server.post("/accounts", (req, res) => {
  const db = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  const newAccount = {
    id: db.accounts.length > 0 ? Math.max(...db.accounts.map((a) => a.id)) + 1 : 1,
    account_id: req.body.account_id || String(1000 + db.accounts.length + 1),
    account_name: req.body.account_name || "New Account",
    account_type: req.body.account_type || "savings",
    balance: req.body.balance || "0",
  };

  db.accounts.push(newAccount);
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  res.status(201).json(newAccount);
});

// ============================================
// Custom Route: PUT /accounts/:account_id
// Update an existing account by account_id
// ============================================
server.put("/accounts/:account_id", (req, res) => {
  const db = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  const index = db.accounts.findIndex(
    (a) => a.account_id === req.params.account_id
  );

  if (index === -1) {
    return res.status(404).json({ error: "Account not found" });
  }

  db.accounts[index] = {
    ...db.accounts[index],
    ...req.body,
    id: db.accounts[index].id,
    account_id: db.accounts[index].account_id,
  };

  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  res.json(db.accounts[index]);
});

// ============================================
// Custom Route: DELETE /accounts/:account_id
// Delete an account by account_id
// ============================================
server.delete("/accounts/:account_id", (req, res) => {
  const db = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  const index = db.accounts.findIndex(
    (a) => a.account_id === req.params.account_id
  );

  if (index === -1) {
    return res.status(404).json({ error: "Account not found" });
  }

  const deleted = db.accounts.splice(index, 1);
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  res.json({ message: "Account deleted", account: deleted[0] });
});

// ============================================
// Start Server
// ============================================
server.listen(PORT, () => {
  console.log(`Mock API Server is running on port ${PORT}`);
  console.log(`Endpoints available:`);
  console.log(`  GET    /accounts                  - List all accounts`);
  console.log(`  GET    /accounts/:account_id       - Get account by ID (path param)`);
  console.log(`  GET    /accounts?account_name=Jane  - Filter by name (query param)`);
  console.log(`  GET    /accounts?account_type=savings - Filter by type (query param)`);
  console.log(`  POST   /accounts                  - Create new account`);
  console.log(`  PUT    /accounts/:account_id       - Update account`);
  console.log(`  DELETE /accounts/:account_id       - Delete account`);
});
