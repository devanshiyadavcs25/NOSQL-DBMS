// Lab 9: restaurants
const labDb = db.getSiblingDB("dbms_project");
const c = labDb.getCollection("restaurants");
if (c.countDocuments({}) !== 0) throw new Error("Collection is not empty. Back up existing data and use a fresh collection before running.");
if (!labDb.getCollectionNames().includes("restaurants")) labDb.createCollection("restaurants");
print("Insert records");
printjson(c.insertMany([
  {
    "restaurant_id": "R001",
    "name": "ABC Restaurant",
    "borough": "Bronx",
    "cuisine": "Bakery",
    "address": {
      "building": "1001",
      "street": "Morris Park Ave",
      "zipcode": "10462"
    },
    "grades": [
      {
        "grade": "A",
        "score": 2
      },
      {
        "grade": "A",
        "score": 6
      }
    ]
  },
  {
    "restaurant_id": "R002",
    "name": "Food Palace",
    "borough": "Brooklyn",
    "cuisine": "Italian",
    "address": {
      "building": "2001",
      "street": "Main Street",
      "zipcode": "10012"
    },
    "grades": [
      {
        "grade": "A",
        "score": 8
      },
      {
        "grade": "B",
        "score": 15
      }
    ]
  },
  {
    "restaurant_id": "R003",
    "name": "Spicy Hub",
    "borough": "Queens",
    "cuisine": "Indian",
    "address": {
      "building": "3001",
      "street": "Park Avenue",
      "zipcode": "11372"
    },
    "grades": [
      {
        "grade": "A",
        "score": 5
      },
      {
        "grade": "A",
        "score": 9
      }
    ]
  },
  {
    "restaurant_id": "R004",
    "name": "Pizza Corner",
    "borough": "Manhattan",
    "cuisine": "Pizza",
    "address": {
      "building": "4001",
      "street": "Broadway",
      "zipcode": "10025"
    },
    "grades": [
      {
        "grade": "B",
        "score": 12
      },
      {
        "grade": "A",
        "score": 7
      }
    ]
  },
  {
    "restaurant_id": "R005",
    "name": "Green Garden",
    "borough": "Bronx",
    "cuisine": "Vegetarian",
    "address": {
      "building": "5001",
      "street": "Lake Road",
      "zipcode": "10451"
    },
    "grades": [
      {
        "grade": "A",
        "score": 4
      },
      {
        "grade": "A",
        "score": 6
      }
    ]
  },
  {
    "restaurant_id": "R006",
    "name": "Chinese Delight",
    "borough": "Queens",
    "cuisine": "Chinese",
    "address": {
      "building": "6001",
      "street": "Hill Road",
      "zipcode": "11354"
    },
    "grades": [
      {
        "grade": "B",
        "score": 18
      },
      {
        "grade": "A",
        "score": 10
      }
    ]
  },
  {
    "restaurant_id": "R007",
    "name": "Burger Point",
    "borough": "Brooklyn",
    "cuisine": "American",
    "address": {
      "building": "7001",
      "street": "King Street",
      "zipcode": "11201"
    },
    "grades": [
      {
        "grade": "A",
        "score": 3
      },
      {
        "grade": "A",
        "score": 5
      }
    ]
  },
  {
    "restaurant_id": "R008",
    "name": "Tasty Treats",
    "borough": "Manhattan",
    "cuisine": "Bakery",
    "address": {
      "building": "8001",
      "street": "Wall Street",
      "zipcode": "10005"
    },
    "grades": [
      {
        "grade": "B",
        "score": 14
      },
      {
        "grade": "A",
        "score": 8
      }
    ]
  },
  {
    "restaurant_id": "R009",
    "name": "Royal Kitchen",
    "borough": "Bronx",
    "cuisine": "Indian",
    "address": {
      "building": "9001",
      "street": "River Road",
      "zipcode": "10452"
    },
    "grades": [
      {
        "grade": "A",
        "score": 6
      },
      {
        "grade": "A",
        "score": 9
      }
    ]
  },
  {
    "restaurant_id": "R010",
    "name": "Sea Food House",
    "borough": "Queens",
    "cuisine": "Seafood",
    "address": {
      "building": "1010",
      "street": "Ocean Avenue",
      "zipcode": "11004"
    },
    "grades": [
      {
        "grade": "B",
        "score": 20
      },
      {
        "grade": "A",
        "score": 7
      }
    ]
  }
]));

// Q1 All documents
print("Q1 All documents");
printjson(c.find().toArray());

// Q2 Descending restaurant name
print("Q2 Descending restaurant name");
printjson(c.find().sort({name:-1}).toArray());

// Q3 At least one score <= 10
print("Q3 At least one score <= 10");
printjson(c.find({"grades.score":{$lte:10}},{_id:0,restaurant_id:1,name:1,borough:1,cuisine:1}).toArray());

// Q4 Average score per restaurant
print("Q4 Average score per restaurant");
printjson(c.aggregate([{$unwind:"$grades"},{$group:{_id:"$restaurant_id",name:{$first:"$name"},averageScore:{$avg:"$grades.score"}}},{$sort:{_id:1}}]).toArray());

// Q5 Zipcode starts with 10
print("Q5 Zipcode starts with 10");
printjson(c.find({"address.zipcode":/^10/},{_id:0,name:1,address:1}).toArray());
