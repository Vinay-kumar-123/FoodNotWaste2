# Food Not Waste - Full MERN Stack Application

A comprehensive web application designed to reduce food waste through intelligent tracking, AI-powered insights, and seamless NGO integration.

## 🌍 Project Overview

**Food Not Waste** connects college messes, students, and NGOs to minimize food waste. The application features:

- **Organization Management**: Menu upload, student order tracking, revenue management, and donation coordination
- **Student Portal**: View daily menus, select dishes, track consumption, and get AI-powered meal suggestions
- **NGO Integration**: Track donations, monitor impact, and connect with partner organizations
- **AI Features**: Personalized meal suggestions, waste reduction insights, and predictive analytics
- **Subscription System**: Free 7-day trial with premium plans for organizations

## 🏗️ Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS 3
- **Backend**: Express.js + Node.js
- **State Management**: React Query + useState
- **UI Components**: Radix UI + Lucide React Icons
- **Build Tool**: Vite
- **Testing**: Vitest
- **Validation**: Zod

## 📁 Project Structure

```
Food-Not-Waste/
├── client/
│   ├── pages/
│   │   ├── Index.tsx                # Home page with hero and pricing
│   │   ├── StudentSignup.tsx         # Student registration/login
│   │   ├── OrganizationSignup.tsx    # Organization registration/login
│   │   ├── StudentDashboard.tsx      # Student portal
│   │   ├── OrganizationDashboard.tsx # Organization portal
│   │   ├── NgoDashboard.tsx          # NGO portal
│   │   └── NotFound.tsx              # 404 page
│   ├── components/
│   │   └── ui/                       # Pre-built UI components
│   ├── utils/
│   │   └── mockData.ts               # Mock data for development
│   ├── hooks/
│   │   └── use-*.ts                  # Custom React hooks
│   ├── App.tsx                       # Main app with routing
│   ├── main.tsx                      # Entry point
│   └── global.css                    # TailwindCSS theming
│
├── server/
│   ├── routes/
│   │   ├── auth.ts                   # Authentication routes
│   │   ├── menu.ts                   # Menu management routes
│   │   ├── orders.ts                 # Order management routes
│   │   ├── donations.ts              # Donation & NGO routes
│   │   ├── subscription.ts           # Subscription & payment routes
│   │   ├── ai.ts                     # AI insights routes
│   │   └── demo.ts                   # Demo route
│   ├── index.ts                      # Express server setup
│   └── node-build.ts                 # Production build
│
├── shared/
│   └── api.ts                        # Shared types & interfaces
│
├── public/
│   └── placeholder.svg               # Assets
│
├── package.json                      # Dependencies & scripts
├── tailwind.config.ts               # TailwindCSS configuration
├── tsconfig.json                     # TypeScript configuration
├── vite.config.ts                    # Vite configuration
└── README.md                         # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- npm or pnpm

### Installation

1. **Clone the repository** (or ensure you have the code available)

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Start the development server**

   ```bash
   pnpm dev
   ```

   The app will start on `http://localhost:5173`

### Build for Production

```bash
pnpm build
```

### Run Production Server

```bash
pnpm start
```

## 📋 Features

### Home Page

- Clean, modern responsive UI
- Introduction to Food Not Waste mission
- Feature highlights for students and organizations
- Transparent pricing information
- Call-to-action buttons for registration

### Organization Dashboard

#### Authentication

- Sign up with auto-generated Organization ID
- Email and password-based login
- Secure session management

#### Features

- **Dashboard Tab**: Overview of consumption, revenue, and efficiency metrics
- **Menu Management**: Upload daily menus with dish details (name, category, calories, price)
- **Student Orders**: View real-time student meal selections with eat/skip tracking
- **NGO Donations**: Mark leftover food for donation, track donation history
- **AI Insights**:
  - Top performing dishes
  - Waste reduction recommendations
  - Waste prediction by day of week
  - Actionable tips for reducing food waste
  - Cost savings analysis

#### Subscription

- 7-day free trial (no credit card required)
- Premium plans:
  - India: ₹1,500/month
  - International: ₹25,000/month
- Advanced analytics and priority support in premium tier

### Student Dashboard

#### Authentication

- Sign up with name, mobile, email, password
- Join organization using Organization ID
- Email and password-based login
- Auto-generated Student ID

#### Features

- **Today's Menu Tab**: View daily menu with detailed dish information
  - Eat/Skip selection buttons
  - Calorie and price information
  - Category tagging
- **Consumption Tab**: Track personal food consumption statistics
  - Total orders placed
  - Items eaten vs skipped
  - Waste percentage contribution
  - Monthly spending
- **Payment Tab**:
  - View total amount due
  - Invoice management
  - Trial status information
- **AI Suggestions Tab**:
  - Personalized meal recommendations based on past choices
  - Popular dish suggestions
  - Health-conscious options
  - Nutritional information

### NGO Dashboard

#### Features

- **Donations Tab**: View all received donations
  - Filter by date
  - Organization details
  - Donation quantity and type
  - Impact metrics
- **Partner Organizations Tab**:
  - Active partner list with locations
  - Donation count per partner
  - Status tracking
- **Impact Report Tab**:
  - Total meals provided to community
  - Food waste diverted from landfills
  - Donation day count
  - Top contributing organizations ranking
  - Most donated items analysis
  - Social impact summary

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Menu Management

- `GET /api/menu/today` - Get today's menu
- `POST /api/menu/upload` - Upload/update menu
- `GET /api/menu/history` - Get menu history

### Orders

- `POST /api/orders/submit` - Submit meal selection
- `GET /api/orders/today` - Get today's orders
- `GET /api/orders/student` - Get student's orders
- `GET /api/orders/stats` - Get consumption statistics

### Donations & NGO

- `POST /api/donations/mark` - Mark food for donation
- `GET /api/donations/leftover` - Get leftover food items
- `POST /api/donations/add` - Add leftover food record
- `GET /api/donations/ngo` - Get all NGO donations
- `GET /api/donations/stats` - Get donation statistics

### Subscriptions

- `GET /api/subscription/get` - Get organization subscription
- `POST /api/subscription/payment` - Process payment
- `GET /api/subscription/plans` - Get available plans
- `GET /api/subscription/trial-status` - Check trial status

### AI & Analytics

- `GET /api/ai/insights` - Get organization insights
- `GET /api/ai/suggestions` - Get personalized suggestions
- `GET /api/ai/analytics` - Get predictive analytics
- `GET /api/ai/tips` - Get waste reduction tips

## 🎯 Usage Examples

### For Organizations

1. **Sign Up**: Click "Sign Up as Organization" on home page
2. **Create Menu**: Go to "Menu Management" tab and add daily dishes
3. **Track Orders**: View student selections in "Student Orders" tab
4. **Mark Donations**: Send leftover food to NGOs in "NGO Donations" tab
5. **View Insights**: Get AI recommendations in "AI Insights" tab

### For Students

1. **Sign Up**: Click "Sign Up as Student" on home page
2. **Enter Organization ID**: Use ID provided by mess management
3. **View Menu**: Check today's menu on Student Dashboard
4. **Select Meals**: Click "Eat" or "Skip" for each dish
5. **Track Stats**: Monitor consumption in "Consumption" tab
6. **Get Suggestions**: View AI recommendations in "AI Suggestions" tab

### For NGOs

1. **Access Portal**: Click "NGO Portal" on home page
2. **View Donations**: See all received food donations
3. **Filter Records**: Filter by date for specific periods
4. **Track Partners**: View list of partner organizations
5. **Monitor Impact**: Check social impact metrics and reports

## 💾 Data Storage

Currently uses in-memory storage for development. In production, implement:

- **MongoDB**: For all persistent data (users, menus, orders, donations)
- **Redis**: For session management and caching
- **File Storage**: AWS S3 or similar for menu images

### Schema Examples

```typescript
// User Schema
{
  id: string;
  name: string;
  email: string;
  password: string; // hashed
  type: "student" | "organization";
  organizationId?: string;
  studentId?: string;
  mobile?: string;
}

// Menu Schema
{
  organizationId: string;
  date: string;
  items: MenuItem[];
}

// Order Schema
{
  id: string;
  studentId: string;
  organizationId: string;
  itemId: string;
  action: "eat" | "skip";
  date: string;
}

// Donation Schema
{
  id: string;
  organizationId: string;
  itemName: string;
  quantity: number;
  date: string;
  donatedToNgo: boolean;
  ngoName?: string;
}
```

## 🤖 AI Features Implementation

The AI system provides:

1. **Personalized Recommendations**: Based on student eating history
2. **Waste Analysis**: Identifies patterns in food waste
3. **Predictive Analytics**: Forecasts demand and waste by day/time
4. **Smart Suggestions**: Recommends menu items based on acceptance rates
5. **Cost Optimization**: Identifies cost-saving opportunities

Current implementation uses mock data. To integrate ML:

- Use TensorFlow.js for client-side ML
- Implement server-side ML models (Python + scikit-learn)
- Track metrics and improve recommendations over time
- A/B test suggestions for effectiveness

## 💳 Payment Integration

Currently simulates payment processing. To integrate real payments:

```bash
# Install Stripe package
pnpm add stripe @stripe/react-stripe-js @stripe/stripe-js
```

Then implement:

- Stripe payment forms
- Server-side payment intent creation
- Webhook handlers for payment confirmation
- Invoice generation and email

## 📧 Notifications

To add real-time notifications:

1. **Socket.IO**: For real-time menu updates and order alerts
2. **Email**: SendGrid/AWS SES for payment receipts and reminders
3. **Push Notifications**: Firebase Cloud Messaging for mobile alerts
4. **In-App Notifications**: Toast notifications for immediate feedback

## 🧪 Testing

Run tests with:

```bash
pnpm test
```

Add tests for:

- Authentication flows
- Menu CRUD operations
- Order submission and tracking
- Donation marking and retrieval
- Subscription status checks
- AI suggestion accuracy

## 🔒 Security Features

Implement in production:

- **Authentication**: JWT tokens for secure sessions
- **Authorization**: Role-based access control (RBAC)
- **Password Security**: bcrypt hashing + salt
- **Data Validation**: Zod schemas for all inputs
- **CORS**: Configured for production domain
- **Rate Limiting**: Prevent API abuse
- **HTTPS**: All communications encrypted
- **Input Sanitization**: XSS protection
- **SQL Injection Prevention**: Use parameterized queries

## 📱 Responsive Design

The application is fully responsive with:

- Mobile-first design approach
- Tailwind CSS breakpoints: sm, md, lg, xl, 2xl
- Touch-friendly buttons and inputs
- Optimized layouts for all screen sizes
- Native mobile app potential with React Native

## 🚀 Deployment Options

### Netlify

1. Connect your Git repository
2. Build command: `pnpm build`
3. Publish directory: `dist`
4. Set environment variables
5. Deploy

### Vercel

1. Import project from Git
2. Select Next.js framework
3. Build settings auto-detected
4. Deploy automatically

### Traditional Hosting (AWS, DigitalOcean, Heroku)

```bash
pnpm build
pnpm start
```

Then deploy the built files to your server.

## 🌐 Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:5173/api
VITE_APP_NAME=Food Not Waste

# Optional: Third-party services
STRIPE_PUBLIC_KEY=pk_test_...
SENDGRID_API_KEY=SG...
FIREBASE_CONFIG=...
```

## 📈 Performance Optimizations

1. **Code Splitting**: Lazy load pages and components
2. **Image Optimization**: Use modern formats (WebP)
3. **Caching**: Implement service workers for offline support
4. **Bundle Size**: Tree-shaking and minification
5. **Database Indexing**: Index frequently queried fields
6. **API Pagination**: Limit large result sets

## 🤝 Contributing

To contribute to this project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Team & Support

For questions or support:

- 📧 Email: support@foodnotwaste.org
- 🐛 Issues: Report via GitHub Issues
- 💬 Discussion: Start a Discussion on GitHub

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vite Guide](https://vitejs.dev)

## 🎉 Acknowledgments

Built with ❤️ using modern web technologies to make a positive impact on food waste reduction and community welfare.

---

**Food Not Waste** - Reducing food waste, one meal at a time. 🍃
