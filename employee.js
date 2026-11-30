// Lab 12: employees
const labDb = db.getSiblingDB("Employee");
const c = labDb.getCollection("employees");
if (c.countDocuments({}) !== 0) throw new Error("Collection is not empty. Back up existing data and use a fresh collection before running.");
if (!labDb.getCollectionNames().includes("employees")) labDb.createCollection("employees");
print("Insert records");
printjson(c.insertMany([
  {
    "EmpId": 10,
    "Name": "Rahul",
    "Dept": "IT",
    "Age": 25,
    "Salary": 60000,
    "Email_Id": "rahul@gmail.com"
  },
  {
    "EmpId": 11,
    "Name": "ABC",
    "Dept": "HR",
    "Age": 30,
    "Salary": 45000,
    "Email_Id": "abc@gmail.com"
  },
  {
    "EmpId": 12,
    "Name": "Priya",
    "Dept": "IT",
    "Age": 28,
    "Salary": 75000,
    "Email_Id": "priya@gmail.com"
  },
  {
    "EmpId": 13,
    "Name": "Amit",
    "Dept": "Finance",
    "Age": 35,
    "Salary": 55000,
    "Email_Id": "amit@gmail.com"
  },
  {
    "EmpId": 14,
    "Name": "Sneha",
    "Dept": "HR",
    "Age": 32,
    "Salary": 52000,
    "Email_Id": "sneha@gmail.com"
  },
  {
    "EmpId": 15,
    "Name": "Kiran",
    "Dept": "IT",
    "Age": 27,
    "Salary": 28000,
    "Email_Id": "kiran@gmail.com"
  }
]));

// Q2 All employees
print("Q2 All employees");
printjson(c.find().toArray());

// Q2 Name and Dept only
print("Q2 Name and Dept only");
printjson(c.find({},{_id:0,Name:1,Dept:1}).toArray());

// Q3 IT salary > 50000
print("Q3 IT salary > 50000");
printjson(c.find({Dept:"IT",Salary:{$gt:50000}}).toArray());

// Q4 Age 25-35, IT or HR, descending salary
print("Q4 Age 25-35, IT or HR, descending salary");
printjson(c.find({Age:{$gte:25,$lte:35},Dept:{$in:["IT","HR"]}}).sort({Salary:-1}).toArray());

// Q5 Top three salaries
print("Q5 Top three salaries");
printjson(c.find().sort({Salary:-1}).limit(3).toArray());

// Q6 Update email
print("Q6 Update email");
printjson(c.updateOne({EmpId:10},{$set:{Email_Id:"newrahul@gmail.com"}}));

// Q6 Raise IT salaries
print("Q6 Raise IT salaries");
printjson(c.updateMany({Dept:"IT"},{$inc:{Salary:5000}}));

// Q7 Replace name
print("Q7 Replace name");
printjson(c.updateOne({EmpId:11,Name:"ABC"},{$set:{Name:"FEM"}}));

// Q7 Delete salaries below 30000
print("Q7 Delete salaries below 30000");
printjson(c.deleteMany({Salary:{$lt:30000}}));

// Q8 Department aggregation
print("Q8 Department aggregation");
printjson(c.aggregate([{$group:{_id:"$Dept",TotalEmployees:{$sum:1},AverageSalary:{$avg:"$Salary"},MaximumSalary:{$max:"$Salary"}}},{$match:{AverageSalary:{$gt:50000}}},{$sort:{_id:1}}]).toArray());

// Before export
print("Before export");
printjson(c.find().toArray());
