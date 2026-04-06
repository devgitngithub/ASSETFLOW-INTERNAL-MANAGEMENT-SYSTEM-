// MongoDB seed file — run with:
// mongosh assetflow seed.js
// OR import via MongoDB Compass

db = db.getSiblingDB('assetflow');

// Clear existing
db.assets.drop();
db.allocationhistories.drop();

// Insert sample assets
const assets = db.assets.insertMany([
  {
    asset_name: "Dell Latitude 5520",
    category: "Electronics",
    serial_number: "SN-LAP-001",
    status: "Allocated",
    assigned_to: "Rahul Sharma",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    asset_name: "HP EliteBook 840",
    category: "Electronics",
    serial_number: "SN-LAP-002",
    status: "Available",
    assigned_to: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    asset_name: "LG UltraWide Monitor 34\"",
    category: "Electronics",
    serial_number: "SN-MON-001",
    status: "Allocated",
    assigned_to: "Priya Mehta",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    asset_name: "Dell 27\" Monitor",
    category: "Electronics",
    serial_number: "SN-MON-002",
    status: "Available",
    assigned_to: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    asset_name: "Ergonomic Office Chair",
    category: "Furniture",
    serial_number: "SN-CHR-001",
    status: "Available",
    assigned_to: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    asset_name: "Standing Desk",
    category: "Furniture",
    serial_number: "SN-DSK-001",
    status: "Allocated",
    assigned_to: "Aditya Kumar",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    asset_name: "MacBook Pro 14\"",
    category: "Electronics",
    serial_number: "SN-LAP-003",
    status: "Damaged",
    assigned_to: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    asset_name: "Conference Room Chair",
    category: "Furniture",
    serial_number: "SN-CHR-002",
    status: "Available",
    assigned_to: null,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

print("✅ Seed data inserted successfully!");
print(`   Assets: ${db.assets.countDocuments()}`);
