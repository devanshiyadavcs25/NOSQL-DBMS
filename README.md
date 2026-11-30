# NoSQL DBMS – MongoDB Labs 9–12

Original solutions reconstructed from my lab screenshots and the supplied lab questions. The screenshots folder contains the original execution evidence (credentials masked where necessary), including an unsuccessful student CSV import. The corrected scripts and datasets have been prepared separately; they are not evidence of a new MongoDB execution.

| Lab | Script | Database / collection | Records |
|---|---|---|---|
| 9 | restaurant.js | dbms_project.restaurants | 10 |
| 10 | customers.js | dbms_project.Customers | 7 |
| 11 | student.js | Student.students | 5 |
| 12 | employee.js | Employee.employees | 6 |

## Run on Windows

1. Extract the ZIP. Install MongoDB Shell (`mongosh`) and MongoDB Database Tools (`mongoexport`, `mongoimport`), and add their bin directories to PATH. Open PowerShell in this extracted folder.
2. Use a fresh test cluster/database with no existing records in these collections. Scripts stop if a collection already contains documents, to avoid duplicate inserts. Back up existing work before manually clearing anything. Never drop an unrelated collection.
3. Open MongoDB Compass, connect to your cluster and open its mongosh shell. Run the following, replacing the path with your actual extracted folder (forward slashes work on Windows). Run one lab at a time:

```javascript
load("C:/Users/Admin/Downloads/NoSQL-DBMS/restaurant.js")
load("C:/Users/Admin/Downloads/NoSQL-DBMS/customers.js")
load("C:/Users/Admin/Downloads/NoSQL-DBMS/student.js")
load("C:/Users/Admin/Downloads/NoSQL-DBMS/employee.js")
```

Alternatively use the standalone mongosh executable with `--file restaurant.js` (and similarly for the other scripts). Use a credential-free Atlas URI and your username; enter passwords privately when prompted.

4. After each of Labs 10, 11 and 12, run its export/drop/import in PowerShell (not mongosh):

```powershell
powershell -ExecutionPolicy Bypass -File .\roundtrip.ps1 -Lab 10
powershell -ExecutionPolicy Bypass -File .\roundtrip.ps1 -Lab 11
powershell -ExecutionPolicy Bypass -File .\roundtrip.ps1 -Lab 12
```

Run one line at a time. Enter your Atlas URI WITHOUT username or password, then your database username. The MongoDB tools prompt for the password as needed. For a local unauthenticated server use `mongodb://localhost:27017` and a blank username. Atlas requires network access permissions and a database user with read/write access. The script verifies the CSV record count, asks for explicit DROP confirmation, drops the named collection only, imports typed CSV, and displays imported records and count. The exported CSV remains in `exports/` even if importing fails. Do not delete it. If importing fails after drop, fix the reported error and import the saved `.typed.csv` using the manual commands below; do not rerun the whole roundtrip until the collection is restored.

## Manual commands (Windows CMD, example Student)

Run from this folder. Replace `YOUR_CLUSTER` and `YOUR_USER` with your values, not the password. Enter the password privately when prompted.

```cmd
mongoexport --uri="mongodb+srv://YOUR_CLUSTER/" --username="YOUR_USER" --db=Student --collection=students --type=csv --fields=Rollno,Name,Age,ContactNo,Email_Id --out=students_export.csv
```

Check the exported CSV exists and has 5 rows of data. In mongosh, only after verifying the export:

```javascript
db.getSiblingDB("Student").students.drop()
```

Use `roundtrip.ps1` for typed import, or import the supplied typed recovery CSV manually:

```cmd
mongoimport --uri="mongodb+srv://YOUR_CLUSTER/" --username="YOUR_USER" --db=Student --collection=students --type=csv --headerline --columnsHaveTypes --file=students_typed.csv --stopOnError
```

For a failed roundtrip import, use `exports/students.typed.csv` instead (and ensure any partially imported records are safely removed before retrying). Verify in mongosh:

```javascript
db.getSiblingDB("Student").students.find()
db.getSiblingDB("Student").students.countDocuments({})
```

## Expected results (derived from supplied data, not live execution)

- Restaurant: 10 documents; all have at least one score <=10; 6 zipcodes start with 10.
- Customers: Z total for 101 = 2000 and 103 = 2700; reimport count 7.
- Students: Rollno 10 email updated, Rollno 11 name FEM; reimport count 5.
- Employees: after the IT raise, Kiran earns 33000, so deletion below 30000 removes zero records; IT average 59333.33 and maximum 80000; Finance average and maximum 55000; reimport count 6.

The CSV and JSON datasets for Students and Employees reflect the final state after updates, not the initial seed data. Restaurant uses JSON because addresses and grades are nested. The sample restaurant schema shows coordinates and inspection dates, which were not present in the submitted screenshots; these optional example fields are omitted rather than invented. `borough` is the town field and `Email_Id` follows the screenshots.

## Screenshots to capture after running

For each roundtrip capture the successful export, drop, successful import and count/find output. Add these images under the respective `screenshots/Lab-XX` directory. Existing screenshots are unchanged except credential redaction. Do not publish passwords, connection strings containing credentials, or private data. Rotate any previously exposed password.

## References
- https://www.mongodb.com/docs/database-tools/mongoexport/
- https://www.mongodb.com/docs/database-tools/mongoimport/
