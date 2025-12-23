# Food Not Waste - Setup Instructions

Follow these steps to get the application running on your local machine.

## Prerequisites

Ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org)
- **npm** or **pnpm** (pnpm recommended) - [Install pnpm](https://pnpm.io/installation)
- **Git** (for version control) - [Download](https://git-scm.com)

### Check installations

```bash
node --version  # Should show v16+
npm --version   # or pnpm --version
```

## Step 1: Clone or Access the Project

If you have the project files, navigate to the project directory:

```bash
cd food-not-waste
```

## Step 2: Install Dependencies

Using pnpm (recommended):

```bash
pnpm install
```

Or using npm:

```bash
npm install
```

This will install all dependencies listed in `package.json`.

## Step 3: Environment Setup (Optional)

Create a `.env` file in the project root (optional for development):

```env
# Frontend configuration
VITE_API_BASE_URL=http://localhost:5173/api
VITE_APP_NAME=Food Not Waste

# Optional: Third-party services (for future integration)
# STRIPE_PUBLIC_KEY=pk_test_...
# SENDGRID_API_KEY=SG...
```

## Step 4: Start Development Server

```bash
pnpm dev
```

This will start:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5173/api (proxied)
- **Hot reload**: Enabled for both client and server code

The application will automatically open in your browser.

## Step 5: Access the Application

### Home Page

- **URL**: http://localhost:5173
- **Features**: Introduction, features overview, pricing information
- **Actions**: Sign up as student/organization, access NGO portal

### Student Signup

- **URL**: http://localhost:5173/student-signup
- **Required Fields**:
  - Full Name
  - Mobile Number
  - Email Address
  - Password (min 6 characters)
  - Organization ID (ask mess management)

### Organization Signup

- **URL**: http://localhost:5173/org-signup
- **Required Fields**:
  - Organization Name
  - Email Address
  - Password (min 6 characters)
- **Auto-generated**: Organization ID (will be shown after signup)

### Student Dashboard

- **URL**: http://localhost:5173/student-dashboard (after login)
- **Tabs**:
  - Today's Menu: View and select meals
  - Consumption: Track your food intake stats
  - Payment: View bills and invoices
  - AI Suggestions: Get personalized recommendations

### Organization Dashboard

- **URL**: http://localhost:5173/organization-dashboard (after login)
- **Tabs**:
  - Dashboard: Overview and statistics
  - Menu Management: Upload/manage daily menus
  - Student Orders: View student selections
  - NGO Donations: Manage leftover food
  - AI Insights: Get waste reduction recommendations

### NGO Dashboard

- **URL**: http://localhost:5173/ngo-dashboard
- **Tabs**:
  - Donations Received: View all donations with filters
  - Partner Organizations: See partner mess details
  - Impact Report: Track social impact metrics

## Testing the Application

### Sample Login Credentials

**Student Account:**

- Email: `rajesh@college.edu`
- Password: `password123`
- Student ID: `STU2024001`
- Organization ID: `ORG12345678`

**Organization Account:**

- Email: `mess@college.edu`
- Password: `password123`
- Organization ID: `ORG12345678`
- Organization Name: `XYZ College Mess`

### Test Payment Details (Demo)

For testing the payment/subscription system:

- Card Number: `4242 4242 4242 4242`
- Expiry Date: `12/25` (any future date)
- CVV: `123`
- Cardholder Name: Any name

## Common Development Tasks

### Add a New Page

1. Create a file in `client/pages/MyPage.tsx`
2. Add route in `client/App.tsx`:
   ```typescript
   <Route path="/my-page" element={<MyPage />} />
   ```

### Add a New API Route

1. Create handler in `server/routes/my-route.ts`
2. Register in `server/index.ts`:
   ```typescript
   import { handleMyRoute } from "./routes/my-route";
   app.post("/api/my-endpoint", handleMyRoute);
   ```

### Add New UI Component

Components are in `client/components/ui/`. Use existing components as templates.

### Update Styling

- **Global styles**: Edit `client/global.css`
- **Theme colors**: Edit `client/global.css` (CSS variables)
- **Tailwind config**: Edit `tailwind.config.ts`

## Building for Production

### Build the project

```bash
pnpm build
```

This creates:

- `dist/spa/` - Frontend build
- `dist/server/` - Backend build

### Start production server

```bash
pnpm start
```

The application will run on the default port (usually 3000).

## Troubleshooting

### Port Already in Use

If port 5173 is already in use:

```bash
# Try a different port
pnpm dev -- --port 3001
```

### Dependencies Not Installing

Clear cache and reinstall:

```bash
pnpm install --force
# or
npm cache clean --force
npm install
```

### TypeScript Errors

Run type checking:

```bash
pnpm typecheck
```

### Build Failures

1. Clear build cache:

   ```bash
   rm -rf dist node_modules
   pnpm install
   pnpm build
   ```

2. Check Node version:
   ```bash
   node --version  # Should be v16 or higher
   ```

## Running Tests

```bash
pnpm test
```

This runs Vitest test suite.

## Code Quality

### Format code

```bash
pnpm format.fix
```

This uses Prettier to format all files.

### Type checking

```bash
pnpm typecheck
```

Validates TypeScript throughout the project.

## Database Setup (Future)

To integrate with MongoDB:

1. Install MongoDB locally or use MongoDB Atlas cloud
2. Update connection string in `.env`
3. Replace in-memory stores in `server/routes/*.ts` with database queries
4. Create MongoDB connection in `server/index.ts`

Example:

```typescript
import mongoose from "mongoose";

mongoose.connect(process.env.MONGODB_URI);
```

## API Documentation

### Available Endpoints

**Authentication:**

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

**Menu Management:**

- `GET /api/menu/today` - Get today's menu
- `POST /api/menu/upload` - Upload menu
- `GET /api/menu/history` - Get menu history

**Orders:**

- `POST /api/orders/submit` - Submit meal selection
- `GET /api/orders/today` - Get today's orders
- `GET /api/orders/student` - Get student's orders
- `GET /api/orders/stats` - Get consumption stats

**Donations:**

- `POST /api/donations/mark` - Mark for donation
- `GET /api/donations/leftover` - Get leftover food
- `GET /api/donations/ngo` - Get NGO donations
- `GET /api/donations/stats` - Get donation stats

**Subscriptions:**

- `GET /api/subscription/get` - Get subscription
- `POST /api/subscription/payment` - Process payment
- `GET /api/subscription/plans` - Get available plans
- `GET /api/subscription/trial-status` - Check trial status

**AI:**

- `GET /api/ai/insights` - Get insights
- `GET /api/ai/suggestions` - Get suggestions
- `GET /api/ai/analytics` - Get analytics
- `GET /api/ai/tips` - Get waste reduction tips

## Performance Optimization Tips

1. **Enable Service Worker** (future): For offline support
2. **Code Splitting**: Already configured in Vite
3. **Image Optimization**: Use WebP format for images
4. **Caching**: API responses are cached with React Query
5. **Database Indexing** (when using MongoDB): Index frequently queried fields

## Deployment Options

### Deploy to Netlify

1. Push code to GitHub
2. Connect repository to Netlify
3. Build command: `pnpm build`
4. Publish directory: `dist`
5. Deploy

### Deploy to Vercel

1. Push code to GitHub
2. Import project to Vercel
3. Auto-detect settings and deploy

### Traditional Server (AWS, DigitalOcean, etc.)

```bash
# Build
pnpm build

# Copy dist folder to server
scp -r dist/ user@server:/app/

# Run on server
cd /app
pnpm install --production
pnpm start
```

## Support & Resources

- **React Documentation**: https://react.dev
- **Express.js Guide**: https://expressjs.com
- **Tailwind CSS**: https://tailwindcss.com
- **TypeScript**: https://www.typescriptlang.org
- **Vite**: https://vitejs.dev

## Project Structure Quick Reference

```
food-not-waste/
├── client/          # React frontend
│   ├── pages/       # Page components
│   ├── components/  # Reusable components
│   ├── utils/       # Utility functions
│   └── hooks/       # Custom hooks
├── server/          # Express backend
│   └── routes/      # API route handlers
├── shared/          # Shared types
└── public/          # Static assets
```

## Next Steps

1. **Explore the Code**: Review the components and understand the architecture
2. **Make Changes**: Edit files and see hot reload in action
3. **Add Features**: Follow the patterns to add new functionality
4. **Integrate Database**: Replace in-memory stores with MongoDB
5. **Deploy**: Push to production when ready

## Questions?

For detailed information, see:

- **Features & Architecture**: `README.md`
- **API Details**: Look at route files in `server/routes/`
- **Component Usage**: Check existing components in `client/components/`

---

Happy coding! 🚀
