# Food Not Waste - Quick Start Guide

## ⚡ Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
pnpm install
```

### Step 2: Start Development Server

```bash
pnpm dev
```

### Step 3: Open in Browser

Visit http://localhost:5173

---

## 🎯 Quick Test

### Test as Student:

1. Click "Sign Up as Student" on home page
2. Fill in details:
   - Name: Any name
   - Mobile: Any 10-digit number
   - Email: `student@example.com`
   - Password: `password123`
   - Organization ID: `ORG12345678`
3. Click "Student Dashboard" to view menu and make selections

### Test as Organization:

1. Click "Sign Up as Organization" on home page
2. Fill in details:
   - Organization Name: Any college/mess name
   - Email: `org@example.com`
   - Password: `password123`
3. Copy the auto-generated Organization ID
4. Click "Organization Dashboard" to:
   - Upload menu
   - View student orders
   - Track donations
   - See AI insights

### Test as NGO:

1. Click "NGO Portal" link on home page
2. View all donations from organizations
3. Filter donations by date
4. Check social impact metrics

---

## 📱 Key Pages

| Page                | URL                       | Purpose                       |
| ------------------- | ------------------------- | ----------------------------- |
| Home                | `/`                       | Landing page, signup links    |
| Student Signup      | `/student-signup`         | Student registration          |
| Organization Signup | `/org-signup`             | Organization registration     |
| Student Dashboard   | `/student-dashboard`      | View menu, track consumption  |
| Org Dashboard       | `/organization-dashboard` | Manage menu, track orders     |
| NGO Dashboard       | `/ngo-dashboard`          | View donations, impact report |

---

## 🔌 API Endpoints Quick Reference

### Auth

- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login

### Menu

- `GET /api/menu/today` - Get today's menu
- `POST /api/menu/upload` - Upload menu
- `GET /api/menu/history` - Menu history

### Orders

- `POST /api/orders/submit` - Submit selection
- `GET /api/orders/today` - Today's orders
- `GET /api/orders/student?studentId=X` - Student's orders
- `GET /api/orders/stats` - Statistics

### Donations

- `GET /api/donations/ngo` - All donations
- `POST /api/donations/mark` - Mark for donation
- `GET /api/donations/stats` - Donation stats

### Subscription

- `GET /api/subscription/get` - Current subscription
- `POST /api/subscription/payment` - Payment
- `GET /api/subscription/plans` - Available plans

### AI

- `GET /api/ai/insights` - Organization insights
- `GET /api/ai/suggestions` - Meal suggestions
- `GET /api/ai/analytics` - Predictive analytics
- `GET /api/ai/tips` - Waste reduction tips

---

## 📁 Project Structure

```
client/
  ├── pages/          # Page components (6 pages)
  ├── components/     # UI components (3 custom)
  ├── utils/          # Mock data
  └── App.tsx         # Routes

server/
  ├── routes/         # API handlers (6 files)
  └── index.ts        # Express setup

shared/
  └── api.ts          # Types & interfaces
```

---

## 🛠️ Development Commands

```bash
pnpm dev          # Start dev server (http://localhost:5173)
pnpm build        # Build for production
pnpm start        # Run production build
pnpm test         # Run tests
pnpm typecheck    # TypeScript validation
pnpm format.fix   # Format code with Prettier
```

---

## 💡 Key Features Checklist

### Student Portal

- ✅ View daily menu
- ✅ Eat/Skip selection
- ✅ Consumption tracking
- ✅ AI suggestions
- ✅ Payment tracking

### Organization Portal

- ✅ Menu management
- ✅ View student orders
- ✅ Revenue tracking
- ✅ NGO donations
- ✅ AI insights

### NGO Portal

- ✅ View donations
- ✅ Partner organizations
- ✅ Impact metrics
- ✅ Donation filtering

### AI Features

- ✅ Top dish analysis
- ✅ Waste prediction
- ✅ Personalized suggestions
- ✅ Waste reduction tips

### Subscription

- ✅ 7-day free trial
- ✅ Premium plans (₹1,500 / ₹25,000)
- ✅ Payment simulation
- ✅ Trial tracking

---

## 📋 Sample Data

### Test Organization

- **ID**: ORG12345678
- **Name**: XYZ College Mess
- **Email**: mess@college.edu

### Test Student

- **ID**: STU2024001
- **Name**: Rajesh Kumar
- **Email**: rajesh@college.edu

### Menu Items

- Butter Chicken (₹120, 280 cal)
- Paneer Tikka (₹100, 200 cal)
- Dal Makhani (₹80, 150 cal)
- Biryani (₹130, 350 cal)
- And 5 more items...

---

## 🔧 Customization

### Change Theme Colors

Edit `client/global.css`:

```css
:root {
  --primary: 142.7 70.6% 45.3%; /* Green */
  --secondary: 31 92.7% 50.6%; /* Orange */
}
```

### Update Mock Data

Edit `client/utils/mockData.ts` to add/modify data

### Add New Route

1. Create handler in `server/routes/`
2. Register in `server/index.ts`
3. Add types in `shared/api.ts`

---

## 📚 Documentation

- **Full Docs**: See `README.md`
- **Setup Guide**: See `SETUP_INSTRUCTIONS.md`
- **Implementation**: See `IMPLEMENTATION_SUMMARY.md`

---

## 🚀 Deploy to Production

### Netlify

1. Push code to GitHub
2. Connect repository to Netlify
3. Deploy automatically

### Vercel

1. Import from GitHub
2. Deploy

---

## ❓ Troubleshooting

### Port in Use?

```bash
pnpm dev -- --port 3001
```

### Dependencies Issue?

```bash
pnpm install --force
```

### Build Error?

```bash
rm -rf dist node_modules
pnpm install
pnpm build
```

---

## 🎉 You're Ready!

- Development server: http://localhost:5173
- API: http://localhost:5173/api
- Try signing up, selecting meals, and exploring features!

**Happy coding! 🚀**
