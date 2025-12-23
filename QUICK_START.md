# Food Not Waste - Quick Start (2 Minutes)

## 🚀 Start Both Services

### Terminal 1 - Start Backend

```bash
cd backend
npm install
npm run dev
```

**Expected Output:**

```
🚀 Server running on http://localhost:5000
```

### Terminal 2 - Start Frontend

```bash
cd frontend
npm install
npm run dev
```

**Expected Output:**

```
▲ Next.js 14.x.x
  - Local: http://localhost:3000
```

## 🌐 Open in Browser

Go to: **http://localhost:3000**

---

## ✅ Quick Test

### Test as Student

1. Click "Sign Up as Student"
2. Fill form:
   - Name: `John Student`
   - Mobile: `9876543210`
   - Email: `john@example.com`
   - Password: `password123`
   - Organization ID: `ORG12345678`
3. See Student Dashboard

### Test as Organization

1. Click "Sign Up as Organization"
2. Fill form:
   - Name: `College Mess`
   - Email: `mess@example.com`
   - Password: `password123`
3. Copy Organization ID
4. See Organization Dashboard

### Test as NGO

1. Click "NGO Portal" or go to `/ngo`
2. See all donations and impact metrics

---

## 📱 Key URLs

| Page              | URL                                     |
| ----------------- | --------------------------------------- |
| Home              | http://localhost:3000                   |
| Student Signup    | http://localhost:3000/student-signup    |
| Org Signup        | http://localhost:3000/org-signup        |
| Student Dashboard | http://localhost:3000/student-dashboard |
| Org Dashboard     | http://localhost:3000/org-dashboard     |
| NGO Portal        | http://localhost:3000/ngo               |

---

## 🔌 API Endpoints

All endpoints start with: `http://localhost:5000/api`

**Auth:**

- `POST /auth/signup` - Register
- `POST /auth/login` - Login

**Menu:**

- `GET /menu/today?organizationId=ORG12345678`
- `POST /menu/upload`

**Orders:**

- `POST /orders/submit`
- `GET /orders/today`
- `GET /orders/student?studentId=STU123`

**Donations:**

- `POST /donations/mark`
- `GET /donations/ngo`

**Subscription:**

- `GET /subscription/get?organizationId=ORG123`
- `POST /subscription/payment`

**AI:**

- `GET /ai/insights?organizationId=ORG123`
- `GET /ai/suggestions?studentId=STU123`

---

## 🛠️ Useful Commands

### Backend

```bash
cd backend
npm run dev      # Start dev server
npm start        # Start production
```

### Frontend

```bash
cd frontend
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Start production
```

---

## 🎯 Default Test Credentials

**Student (Already in system):**

- Email: `rajesh@college.edu`
- Password: `password123`
- Org ID: `ORG12345678`

**Organization (Already in system):**

- Email: `mess@college.edu`
- Password: `password123`
- Org ID: `ORG12345678`

---

## ⚠️ If Something Goes Wrong

### Backend not starting?

```bash
cd backend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Frontend not starting?

```bash
cd frontend
rm -rf node_modules .next package-lock.json
npm install
npm run dev
```

### Port already in use?

Change in `backend/.env`: `PORT=5001`
Change in `frontend/.env.local`: `NEXT_PUBLIC_API_URL=http://localhost:5001/api`

---

## 📚 Full Documentation

See `MERN_SETUP.md` for complete setup and deployment guide.

---

**That's it! You're ready to develop! 🎉**
