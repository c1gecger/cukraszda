import Database from "better-sqlite3";

const db = new Database("./data/db.sqlite")

db.prepare(`CREATE TABLE IF NOT EXISTS orders(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name STRING,
    product STRING,
    deadline STRING)`).run()

export const getAllOrders = () => db.prepare('SELECT * FROM orders').all()
export const getOrderById = (id) => db.prepare('SELECT * FROM orders WHERE id = ?').get(id)
export const saveOrder = (name,product,deadline) => db.prepare('INSERT INTO orders (name,product,deadline) VALUES (?,?,?)').run(name,product,deadline)
export const deleteOrder = (id) => db.prepare('DELETE FROM orders WHERE id = ?').run(id)

const { orderNumber } = db
  .prepare(`SELECT COUNT(*) AS orderNumber FROM orders`)
  .get();

if (orderNumber == 0) {
  saveOrder("Twilight Sparkle", "Birthday cake, Banana bread","2026.06.10");
  saveOrder("Apple Jack", "12 Apple cupcakes","2026.07.20");
  saveOrder("Rainbow Dash", "Rainbow chimney cake","2026.05.29");
  saveOrder("Flutter Shy", "Sour dough bred, carot cake", "2026.06.07.");}