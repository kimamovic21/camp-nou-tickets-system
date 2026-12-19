# Contributing to Camp Nou Tickets System

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Getting Started

1. **Fork the Repository** - Click the "Fork" button on GitHub
2. **Clone Your Fork** - `git clone https://github.com/YOUR-USERNAME/camp-nou-tickets-system.git`
3. **Add Upstream Remote** - `git remote add upstream https://github.com/kimamovic21/camp-nou-tickets-system.git`
4. **Install Dependencies** - `npm install`
5. **Create a Branch** - `git checkout -b feat/your-feature-name`

## Development Setup

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Start development server
npm run dev

# Run database migrations
npx prisma migrate dev

# Seed database (optional)
npm run seed
```

## Code Style

### TypeScript
- Use strict mode
- Add explicit types (avoid `any`)
- Use interfaces for objects
- Use type aliases for unions

### React Components
- Use functional components
- Hooks for state management
- Keep components focused and small
- Use meaningful component names

### CSS/Tailwind
- Use Tailwind utility classes
- Follow mobile-first approach
- Keep custom CSS to minimum
- Use consistent spacing and sizing

### File Naming
- Components: `PascalCase.tsx`
- Utilities: `dash-case.ts`
- Styles: Include in component or use Tailwind

## Commit Guidelines

### Message Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Build, deps, etc.

### Examples
```
feat(auth): add password reset functionality
fix(tickets): resolve capacity calculation bug
docs(readme): update installation instructions
```

### Co-Author
Include the Copilot co-author trailer:
```
Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
```

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Test Guidelines
- Write tests for new features
- Update tests when modifying features
- Keep test files in `__tests__` folders
- Use descriptive test names
- Mock external dependencies

## Pull Request Process

1. **Update Your Branch** - `git pull upstream main`
2. **Push to Your Fork** - `git push origin feat/your-feature-name`
3. **Create Pull Request** - Open PR on GitHub
4. **Fill PR Template** - Provide:
   - Detailed description of changes
   - Related issues (closes #123)
   - Screenshots (if UI changes)
   - Testing steps
5. **Wait for Review** - Maintainers will review
6. **Make Adjustments** - Apply requested changes
7. **Merge** - After approval, PR will be merged

## PR Title Format

```
[TYPE] Brief description of changes

feat: Add user profile settings page
fix: Resolve ticket capacity calculation
docs: Update API documentation
refactor: Improve component structure
```

## Code Review Checklist

Before submitting, ensure your code:
- ✅ Follows project style guidelines
- ✅ Has no TypeScript errors
- ✅ Includes tests (if applicable)
- ✅ Updates documentation
- ✅ Commits follow convention
- ✅ No hardcoded secrets or credentials
- ✅ Performance considerations addressed
- ✅ Works in both light and dark modes
- ✅ Responsive on mobile and desktop
- ✅ Accessibility standards met

## Documentation

### README Updates
- Keep README.md current with setup steps
- Document new features
- Update API endpoint list
- Add troubleshooting section if needed

### Code Comments
- Add comments for complex logic
- Document non-obvious algorithms
- Use JSDoc for functions
- Keep comments up-to-date

### Database Changes
- Document schema changes
- Create migration files
- Update type definitions
- Note backward compatibility

## Running Locally

```bash
# Development mode with hot reload
npm run dev

# Production build
npm run build
npm start

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format

# Database studio
npx prisma studio
```

## Common Tasks

### Adding a New Feature
1. Create feature branch from `main`
2. Implement feature with tests
3. Update documentation
4. Create pull request
5. Wait for review and merge

### Fixing a Bug
1. Create fix branch with issue number
2. Implement fix with test case
3. Verify fix resolves issue
4. Create pull request
5. Reference issue in PR

### Updating Dependencies
1. Test with new versions locally
2. Document any breaking changes
3. Update package.json
4. Run `npm install` and `npm test`
5. Create PR with changelog

## Questions & Support

- **Issues**: Use GitHub issues for bugs and feature requests
- **Discussions**: Use GitHub discussions for questions
- **PRs**: Comment on pull requests for review feedback
- **Email**: Contact project maintainers if needed

## Project Structure

```
app/        - Application pages and routes
components/ - Reusable React components
lib/        - Utilities and helpers
prisma/     - Database schema and migrations
public/     - Static assets
.github/    - GitHub configuration and workflows
```

## Performance Tips

- Use `React.memo` for expensive components
- Implement dynamic imports for large modules
- Optimize images with Next.js Image
- Use pagination for large data sets
- Cache API responses when appropriate

## Accessibility

- Use semantic HTML elements
- Include alt text for images
- Ensure proper color contrast
- Support keyboard navigation
- Test with screen readers

## Security

- Never commit sensitive data
- Validate all user inputs
- Use environment variables
- Keep dependencies updated
- Report security issues privately

## License

By contributing, you agree that your contributions will be licensed under the project's MIT License.

---

**Thank you for contributing to Camp Nou Tickets System! 🎉**

For more information, see:
- Code of Conduct: `.github/CODE_OF_CONDUCT.md`
- Copilot Instructions: `.github/copilot-instructions.md`
- README: `README.md`
