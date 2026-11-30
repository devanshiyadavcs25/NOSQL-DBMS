// Lab 11: students
const labDb = db.getSiblingDB("Student");
const c = labDb.getCollection("students");
if (c.countDocuments({}) !== 0) throw new Error("Collection is not empty. Back up existing data and use a fresh collection before running.");
if (!labDb.getCollectionNames().includes("students")) labDb.createCollection("students");
print("Insert records");
printjson(c.insertMany([
  {
    "Rollno": 10,
    "Name": "ABC",
    "Age": 20,
    "ContactNo": "9876543210",
    "Email_Id": "abc@gmail.com"
  },
  {
    "Rollno": 11,
    "Name": "ABC",
    "Age": 21,
    "ContactNo": "9876543211",
    "Email_Id": "abc1@gmail.com"
  },
  {
    "Rollno": 12,
    "Name": "John",
    "Age": 19,
    "ContactNo": "9876543212",
    "Email_Id": "john@gmail.com"
  },
  {
    "Rollno": 13,
    "Name": "David",
    "Age": 22,
    "ContactNo": "9876543213",
    "Email_Id": "david@gmail.com"
  },
  {
    "Rollno": 14,
    "Name": "Sam",
    "Age": 20,
    "ContactNo": "9876543214",
    "Email_Id": "sam@gmail.com"
  }
]));

// Q3 Update email
print("Q3 Update email");
printjson(c.updateOne({Rollno:10},{$set:{Email_Id:"newabc@gmail.com"}}));

// Q4 Replace name
print("Q4 Replace name");
printjson(c.updateOne({Rollno:11,Name:"ABC"},{$set:{Name:"FEM"}}));

// Before export
print("Before export");
printjson(c.find().toArray());
