
## 1.setup and config

```bash
nest new signup-auth-practice-nestjs
```

```bash
pm add @nestjs/typeorm typeorm pg
pm add @nestjs/jwt @nestjs/passport passport passport-jwt
pm add bcrypt
pm add class-validator class-transformer
pm add -D @types/passport-jwt
```

- config docker + postgres with
  
```bash
docker run -d \
  --name auth-db \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=admin \
  -e POSTGRES_DB=auth_db \
  -p 5432:5432 \
  postgres:14 (name of existing image on the system)

```

- config typeOrm in app.module

## 2.created user module

```bash
nest g module users
nest g service users
nest g controller users
```

- added users/user.entity.ts
- imported user entity in users module
- created signup dto
- implemented user service and controller
- tested with 

```bash
    curl -X POST http://localhost:3000/users/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "mohammad",
    "email": "mohammad@example.com",
    "password": "12345678"
  }'
```

## 3. created auth module

- added jwt sign in service
- moved secrets to .env
- tested with 
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "mohammad@example.com",
    "password": "12345678"
  }'
``` 

## 4. implemented change password and jwt gaurd

- tested with 

```bash
curl -X POST http://localhost:3000/users/change-password \
-H "Content-Type: application/json" \
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1YWFjZWY2YS1mMjBlLTRkNTgtYmYwNy02NWJhYTBlZDNjZWYiLCJlbWFpbCI6Im1vaGFtbWFkQGV4YW1wbGUuY29tIiwicm9sZSI6IkFETUlOIiwiaWF0IjoxNzcxMzI2OTAzLCJleHAiOjE3NzEzMjc4MDN9.aW18bcZ0GIDbJGehdXb9z7ShQG-oIyu8-eNYRv3svHo" \
-d '{"newPassword": "12345678"}'
```

## 5. implemented promote service and role decorator

- tested with 

```bash
curl -X POST http://localhost:3000/users/promote/123e4-------ID----000 \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <ACCESS_TOKEN>"

```

mohammad:
curl -X POST http://localhost:3000/users/promote/110b146e-518c-4171-9bd2-ffadd738e403 \
-H "Content-Type: application/json" \
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1YWFjZWY2YS1mMjBlLTRkNTgtYmYwNy02NWJhYTBlZDNjZWYiLCJlbWFpbCI6Im1vaGFtbWFkQGV4YW1wbGUuY29tIiwicm9sZSI6IlVTRVIiLCJpYXQiOjE3NzEzMjQxNjAsImV4cCI6MTc3MTMyNTA2MH0.5Jq7VrExI5srrWpcX7dmLCElD54C5k9efP2UEKneGcE"

admin:
curl -X POST http://localhost:3000/users/promote/5aacef6a-f20e-4d58-bf07-65baa0ed3cef \
-H "Content-Type: application/json" \
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMTBiMTQ2ZS01MThjLTQxNzEtOWJkMi1mZmFkZDczOGU0MDMiLCJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIiwicm9sZSI6IkFETUlOIiwiaWF0IjoxNzcxMzI2OTQyLCJleHAiOjE3NzEzMjc4NDJ9.HeVyjeDxxROSx_Tjd8WcmTyr5eyeV6IUbX0O7TvgDRs"

