# SKILLS.md - Camp Nou Tickets System

## 🎯 Core Features & Capabilities

### 1. **Authentication & Authorization**
- **Sign Up** - Register new user accounts with email verification
- **Sign In** - Login with email and password
- **Role-Based Access** - Differentiate between ADMIN and USER roles
- **Session Management** - Secure session handling with NextAuth.js

### 2. **Match Management**
- **View Upcoming Matches** - Browse all available matches
- **Match Details** - See detailed match information and stadium layout
- **Admin Match Editing** - Admins can update match details and capacities
- **Match Filtering** - Filter by date, league, and status

### 3. **Ticket System**
- **Seat Selection** - Choose seats from different stadium sections:
  - Sud (South)
  - Nord (North)
  - Est (East)
  - Oest (West)
  - Each section divided by VIP category
- **Capacity Management** - Track available tickets per section
- **Price Tiers** - Different prices for VIP and standard tickets
- **Ticket Availability** - Real-time ticket availability updates

### 4. **Order Management**
- **Shopping Cart** - Add tickets to cart
- **Checkout Process** - Complete ticket purchase
- **Order Confirmation** - Email confirmation with ticket details
- **Order History** - View all past orders and tickets
- **Order Status** - Track order status (pending, confirmed, cancelled)

### 5. **Stadium Management** (Admin Only)
- **Section Configuration** - Edit stadium sections and capacities
- **Capacity Validation** - Enforce capacity limits per section
  - Max capacity per section: 1/4 of original
  - Cannot exceed original total capacity
- **Price Updates** - Adjust ticket prices per section
- **Sold Tickets Tracking** - Monitor ticket sales per section

### 6. **User Interface**
- **Dark/Light Mode** - Theme toggle with persistence
- **Responsive Design** - Mobile-first responsive layout
- **Toast Notifications** - User feedback for all actions
- **Loading States** - Loading indicators for async operations
- **Error Handling** - User-friendly error messages

### 7. **Admin Dashboard**
- **Match Overview** - View all matches and their status
- **Capacity Management** - Edit section capacities
- **Sales Analytics** - View ticket sales data
- **User Management** - View and manage user accounts

---

## 🛠️ Technical Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Hooks
- **HTTP Client**: Axios
- **Theme**: next-themes
- **Notifications**: Sonner (Toast)
- **Date Handling**: date-fns
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js
- **API**: Next.js API Routes
- **Database**: PostgreSQL (Neon)
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **Validation**: Zod

### Database Schema
- **users** - User accounts and profiles
- **matches** - Football match details
- **stadiumSections** - Stadium layout and capacity
- **tickets** - Individual tickets
- **orders** - Customer orders
- **orderItems** - Tickets in each order

---

## 📁 Project Structure

```
camp-nou-tickets-system/
├── app/                          # Next.js App Router
│   ├── admin/                   # Admin-only routes
│   │   ├── matches/             # Admin match management
│   │   │   └── [id]/           # Edit match details
│   │   └── users/              # User management
│   ├── auth/                    # Authentication routes
│   │   ├── signin/
│   │   └── register/
│   ├── matches/                 # Match listing and details
│   │   └── [id]/               # Ticket selection
│   ├── orders/                  # Order management
│   │   └── [id]/               # Order details
│   ├── api/                     # API endpoints
│   │   ├── auth/                # NextAuth endpoints
│   │   ├── matches/             # Match CRUD
│   │   ├── tickets/             # Ticket operations
│   │   ├── orders/              # Order processing
│   │   └── admin/               # Admin endpoints
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   └── globals.css             # Global styles
├── components/                  # Reusable components
│   ├── header.tsx              # Navigation header
│   ├── sign-in-form.tsx        # Login form
│   ├── register-form.tsx       # Registration form
│   ├── ticket-selector.tsx     # Seat selection UI
│   ├── cart-summary.tsx        # Shopping cart
│   ├── theme-toggle.tsx        # Dark mode toggle
│   └── admin-match-detail.tsx  # Admin edit form
├── lib/                         # Utilities
│   ├── auth.ts                 # NextAuth config
│   ├── db.ts                   # Prisma client
│   └── utils.ts                # Helper functions
├── prisma/                      # Database
│   ├── schema.prisma           # Data models
│   └── migrations/             # DB migrations
├── .github/                     # GitHub config
│   └── copilot-instructions.md # Copilot guidelines
├── .env                         # Environment variables
├── package.json                # Dependencies
├── tsconfig.json              # TypeScript config
└── next.config.ts             # Next.js config
```

---

## 🔐 Security Features

- **Environment Variables** - Sensitive config in `.env`
- **Input Validation** - Zod schemas on all inputs
- **CSRF Protection** - NextAuth provides CSRF tokens
- **SQL Injection Prevention** - Prisma parameterized queries
- **Password Security** - bcrypt hashing (via NextAuth)
- **Role-Based Permissions** - Admin routes protected
- **Session Security** - Secure HTTP-only cookies

---

## 🚀 API Endpoints

### Matches
```
GET    /api/matches              - List all matches
GET    /api/matches?status=UPCOMING - Filter matches
GET    /api/matches/[id]         - Get match details
PUT    /api/admin/matches/[id]   - Update match (admin)
POST   /api/matches              - Create match (admin)
DELETE /api/matches/[id]         - Delete match (admin)
```

### Tickets
```
GET    /api/tickets?matchId=X    - List available tickets
POST   /api/tickets/book         - Reserve tickets
PUT    /api/tickets/[id]         - Update ticket
DELETE /api/tickets/[id]         - Cancel ticket
```

### Orders
```
GET    /api/orders               - List user orders
GET    /api/orders/[id]          - Get order details
POST   /api/orders               - Create order
PUT    /api/orders/[id]          - Update order status
DELETE /api/orders/[id]          - Cancel order
```

### Users
```
GET    /api/users                - List users (admin)
GET    /api/users/[id]           - Get user profile
PUT    /api/users/[id]           - Update profile
DELETE /api/users/[id]           - Delete user (admin)
```

---

## 📋 Admin Capabilities

✅ View all matches and upcoming fixtures  
✅ Edit match details (teams, date, league)  
✅ Manage stadium sections and capacities  
✅ Set ticket prices per section  
✅ View ticket sales and analytics  
✅ See all users and their orders  
✅ Cancel or refund orders  
✅ Update match status  

---

## 👥 User Capabilities

✅ Browse upcoming matches  
✅ View match details and stadium layout  
✅ Select and purchase tickets  
✅ View order history  
✅ Download/view purchased tickets  
✅ Update profile information  
✅ Change password  
✅ Dark/Light mode preference  

---

## 🎨 UI Components Used

| Component | Source | Usage |
|-----------|--------|-------|
| Button | shadcn/ui | Actions, navigation |
| Input | shadcn/ui | Forms, search |
| Select | shadcn/ui | Dropdowns, filters |
| Card | shadcn/ui | Content containers |
| Dialog | shadcn/ui | Modals, confirmations |
| Toast | Sonner | Notifications |
| Loader | Lucide | Loading states |
| Alert | shadcn/ui | Warnings, errors |
| Table | shadcn/ui | Data display |

---

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

---

## 🔄 Development Workflow

1. Create feature branch: `git checkout -b feat/feature-name`
2. Make changes following code style guidelines
3. Test locally: `npm run dev`
4. Commit with conventional message: `git commit -m "feat: description"`
5. Push to GitHub: `git push origin feat/feature-name`
6. Create Pull Request on GitHub
7. Review and merge after approval

---

## 📚 Documentation

- **API Docs**: See `README.md` for setup instructions
- **Database**: See `AGENTS.md` for agent capabilities
- **Code Guidelines**: See `.github/copilot-instructions.md`
- **Environment**: See `.env.example` for required variables

---

## 🐛 Common Issues & Solutions

### Dark Mode Not Working
- Ensure `Providers.tsx` includes `ThemeProvider` with `storageKey`
- Check `color-scheme` in `globals.css`
- Clear browser cache and localStorage

### Admin Routes Return 404
- Verify user has `role: "ADMIN"` in database
- Check `useSession()` for correct session data
- Ensure Suspense boundary wraps useParams() calls

### Ticket Selection Issues
- Validate stadium sections exist in database
- Check capacity calculations (1/4 of original)
- Verify sold tickets don't exceed capacity

### Authentication Failures
- Check NextAuth credentials in `.env`
- Verify callback URL matches deployment domain
- Clear session cookies in browser

---

## 📞 Support & Maintenance

- Report issues with detailed error logs
- Include screenshots for UI problems
- Test locally before creating issues
- Reference related GitHub issues when applicable

