# Human Resource Management System (HRMS)

Employees ka data add aur list karne ke liye backend API.

**Live:** https://hrms-backend-p0nb.onrender.com/employees

## Tech Stack
Node.js, Express, MongoDB Atlas, Mongoose, Render

## APIs
| Method | Route | Kaam |
|---|---|---|
| GET | / | Server check |
| POST | /employees | Employee add karna |
| GET | /employees | Sab employees dekhna |

## Flow
```mermaid
flowchart LR
    A[Client] --> B[Express API] --> C[(MongoDB Atlas)]
```

## Run kaise karein
1. `cd HRMS/backend`
2. `npm install`
3. `.env` mein `MONGO_URI` daalein
4. `npm start`

## Aage kya jodenge
Update/Delete, Login aur Roles, Leave Management, React Frontend
## More APIs
- GET /employees/:id (ek employee)
- PUT /employees/:id (update)
- DELETE /employees/:id (delete)
- GET /employees?department=IT (filter)
- GET /employees?name=test (naam se search)
