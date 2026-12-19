# GitHub Copilot Instructions

## Project Overview
Camp Nou Tickets System - FC Barcelona ticket booking application built with Next.js, Prisma, and NextAuth.

## Code Style Guidelines

### TypeScript/React
- Use TypeScript with strict mode enabled
- Prefer functional components with hooks
- Use `const` for components and utilities
- Use absolute imports with `@/` prefix
- Keep components under 300 lines

### File Organization
```
app/              - Next.js App Router pages
components/       - Reusable React components
lib/              - Utility functions and helpers
prisma/           - Database schema and migrations
public/           - Static assets
```

### Component Naming
- Use PascalCase for component files and exports
- Suffix form components with `-form.tsx`
- Suffix page components with `-page.tsx`
- Use dash-case for utility/helper files

### Database Naming
- Table names: lowercase, plural (e.g., `users`, `matches`)
- Columns: camelCase with descriptive names
- Use `createdAt`, `updatedAt` for timestamps
- Use `id` as primary key (UUID)

### Error Handling
- Always use try-catch in async functions
- Return appropriate HTTP status codes (200, 400, 404, 500)
- Use `toast` notifications for user feedback
- Log errors to console in development

### Validation
- Validate input on both client and server
- Use Zod schemas for type-safe validation
- Provide clear error messages to users

## Authentication & Authorization
- Use NextAuth.js with database adapter
- Role-based access control: `ADMIN` and `USER`
- Admin routes in `/app/admin/*` require admin role
- Implement route guards with `useSession()` hook

## UI/UX Standards
- Use Tailwind CSS for styling
- Implement dark mode with `next-themes`
- Use shadcn/ui components for consistency
- Show toast notifications for all user actions
- Mobile-first responsive design

## API Endpoints
- RESTful routes under `/api/*`
- Dynamic routes: `/api/resource/[id]/route.ts`
- Request validation on all endpoints
- Consistent JSON response format

## Testing
- Write tests for critical paths
- Use Jest and React Testing Library
- Aim for >70% code coverage
- Test API endpoints with mock data

## Git Commits
- Use conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`
- Include co-author trailer: `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`
- Keep commits atomic and focused

## Performance
- Optimize images with Next.js Image component
- Use dynamic imports for large components
- Implement pagination for large datasets
- Cache API responses when appropriate

## Security
- Never commit secrets or sensitive data
- Use environment variables for config
- Validate and sanitize all user inputs
- Use HTTPS in production
- Implement CSRF protection with NextAuth

## Documentation
- Keep README.md updated with setup instructions
- Document complex business logic with comments
- Maintain API endpoint documentation
- Include database schema documentation
