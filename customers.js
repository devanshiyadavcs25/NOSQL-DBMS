// Lab 10: Customers
const labDb = db.getSiblingDB("dbms_project");
const c = labDb.getCollection("Customers");
if (c.countDocuments({}) !== 0) throw new Error("Collection is not empty. Back up existing data and use a fresh collection before running.");
if (!labDb.getCollectionNames().includes("Customers")) labDb.createCollection("Customers");
print("Insert records");
printjson(c.insertMany([
  {
    "Cust_id": 101,
    "Acc_Bal": 1500,
    "Acc_Type": "Z"
  },
  {
    "Cust_id": 102,
    "Acc_Bal": 800,
    "Acc_Type": "A"
  },
  {
    "Cust_id": 103,
    "Acc_Bal": 2000,
    "Acc_Type": "Z"
  },
  {
    "Cust_id": 104,
    "Acc_Bal": 900,
    "Acc_Type": "Z"
  },
  {
    "Cust_id": 105,
    "Acc_Bal": 1800,
    "Acc_Type": "A"
  },
  {
    "Cust_id": 101,
    "Acc_Bal": 500,
    "Acc_Type": "Z"
  },
  {
    "Cust_id": 103,
    "Acc_Bal": 700,
    "Acc_Type": "Z"
  }
]));

// Q3 Total Z balance > 1200
print("Q3 Total Z balance > 1200");
printjson(c.aggregate([{$match:{Acc_Type:"Z"}},{$group:{_id:"$Cust_id",TotalBalance:{$sum:"$Acc_Bal"}}},{$match:{TotalBalance:{$gt:1200}}},{$sort:{_id:1}}]).toArray());

// Q4 Minimum and maximum balance
print("Q4 Minimum and maximum balance");
printjson(c.aggregate([{$group:{_id:"$Cust_id",MinimumBalance:{$min:"$Acc_Bal"},MaximumBalance:{$max:"$Acc_Bal"}}},{$sort:{_id:1}}]).toArray());

// Before export
print("Before export");
printjson(c.find().toArray());
