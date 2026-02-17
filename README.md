# NestJS Auth Practice Project

A simple and clean authentication system built with **NestJS**, **TypeORM**, and **JWT**.  
This project includes user registration, login, role-based access, password change, and device tracking.

---

##  Features

- ✅ User Registration
- ✅ Login with JWT Authentication
- ✅ Role-based Authorization (USER / ADMIN)
- ✅ Change Password (Protected Route)
- ✅ Device Tracking (IP + User-Agent)
- ✅ Maximum 5 Devices per User
- ✅ Last Login Timestamp per Device

---

##  Tech Stack

- NestJS
- TypeScript
- TypeORM
- PostgreSQL
- Passport + JWT
  

---

##  Application Routes

###  Auth Routes


#### `POST /auth/login`
Authenticates user and returns JWT access token.  
- Validates email & password  
- Tracks device (IP + User-Agent)  
- Updates `lastLogin`  
- Enforces max 5 devices  

---

###  User Routes (Protected)


#### `POST /users/signup`
Creates a new user account.  
- Validates input data  
- Hashes password before saving  
- Returns created user info  



---

#### `POST /users/change-password`
Changes password for the authenticated user.  
- Validates new password  
- Hashes before saving  

> Requires: `Authorization: Bearer <JWT_TOKEN>`

---

#### `POST /users/promote/:id`
Promotes a user to ADMIN role.  
- Requires ADMIN role  
- Updates user's role  

> Requires: `Authorization: Bearer <JWT_TOKEN>` and `ADMIN` role


---