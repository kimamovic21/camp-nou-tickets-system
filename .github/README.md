# GitHub Configuration Guide 🚀

## 📋 Files in `.github/` Directory

### Core Configuration Files

| File | Purpose | Audience |
|------|---------|----------|
| `copilot-instructions.md` | 🤖 GitHub Copilot AI guidelines and best practices | Developers & AI |
| `CODE_OF_CONDUCT.md` | 📜 Code of conduct for all contributors | Everyone |
| `CONTRIBUTING.md` | 🤝 Contribution guidelines and procedures | New contributors |
| `pull_request_template.md` | 📝 Automated PR template for consistency | PR authors |
| `ISSUE_TEMPLATE.md` | 🐛 Templates for issues and feature requests | Issue reporters |

### Workflows (CI/CD Automation)

| File | Purpose | Trigger |
|------|---------|---------|
| `workflows/test.yml` | ✅ Automated testing with PostgreSQL | Push & Pull Requests |
| `workflows/lint.yml` | 🧹 ESLint and TypeScript type checking | Push & Pull Requests |
| `workflows/build.yml` | 🏗️ Next.js build verification | Push & Pull Requests |

---

## 🤖 GitHub Copilot Instructions

**File**: `.github/copilot-instructions.md`

### Contains:
- 📝 Code style guidelines for TypeScript/React
- 🏗️ Project organization standards
- 🔐 Security and best practices
- 📱 UI/UX standards
- 🧪 Testing approaches
- 🔄 Git commit conventions

**Used by**: Training AI and ensuring consistent code quality

---

## 📜 Code of Conduct

**File**: `.github/CODE_OF_CONDUCT.md`

### Contains:
- ✅ Expected behavior guidelines
- ❌ Unacceptable behavior examples
- 📢 How to report issues
- ⚖️ Enforcement and consequences

**Used by**: Maintaining a positive and inclusive community

---

## 🤝 Contributing Guide

**File**: `.github/CONTRIBUTING.md`

### Contains:
- 🎯 Getting started with development
- 💻 Development environment setup
- 📝 Commit message guidelines
- 🧪 Testing procedures
- 📋 Pull request process
- ✅ Code review checklist

**Used by**: New contributors wanting to get involved

---

## 📝 Pull Request Template

**File**: `.github/pull_request_template.md`

Automatically loaded when creating a PR with:
- 📝 Description of changes
- 🏷️ Type of change (feature, bugfix, etc.)
- ✅ Completion checklist
- 📸 Screenshots for UI changes
- 🧪 Testing evidence

**Used by**: Ensuring structured and detailed pull requests

---

## 🐛 Issue Templates

**File**: `.github/ISSUE_TEMPLATE.md`

Contains templates for:
- 🐛 Bug reports with reproduction steps
- ✨ Feature requests with use cases
- ❓ Questions and discussions

**Used by**: Creating well-structured and actionable issues

---

## ⚙️ GitHub Actions Workflows

### test.yml - Automated Testing

Runs on every push and PR:
- Sets up PostgreSQL test database
- Installs project dependencies
- Runs complete test suite
- Generates code coverage report

```yaml
Trigger: push to main/develop, PRs
Jobs: Tests with PostgreSQL service
Failure: Blocks merge until fixed
```

### lint.yml - Code Quality

Runs linting and type checking:
- ESLint for code style consistency
- TypeScript type checking
- Code format verification
- Potential issue detection

```yaml
Trigger: push to main/develop, PRs
Jobs: Lint + TypeScript check
Failure: Blocks merge until fixed
```

### build.yml - Build Verification

Verifies the build process:
- Full Next.js build compilation
- Checks `.next` output directory
- Verifies build artifacts
- Ensures production readiness

```yaml
Trigger: push to main/develop, PRs
Jobs: Next.js build verification
Failure: Blocks merge until fixed
```

---

## 🔧 How to Use

### For New Contributors

1. Read `.github/CONTRIBUTING.md` - understand the process
2. Check `.github/copilot-instructions.md` - follow code standards
3. Follow `.github/CODE_OF_CONDUCT.md` - maintain professionalism

### For Creating Pull Requests

1. Use `pull_request_template.md` as your guide
2. Complete all checklist items thoroughly
3. Wait for all GitHub Actions to pass
4. Address review comments promptly

### For Reporting Issues

1. Choose the appropriate issue template
2. Be detailed and specific
3. Include screenshots if relevant
4. Provide reproduction steps for bugs

### For Local Development

```bash
# Initial setup
git clone <repository>
cd camp-nou-tickets-system
npm install
cp .env.example .env
# Fill in .env with your configuration

# Before committing
npm run lint        # Check code style
npm run type-check  # Verify types
npm test           # Run tests

# Commit and push
git add .
git commit -m "feat: your feature description"
git push origin your-branch

# Create pull request on GitHub
# GitHub Actions will run automatically
```

---

## 📊 GitHub Actions Dashboard

Access via: **GitHub repo → Actions tab**

You can see:
- ✅ Passed workflows (green checkmark)
- ❌ Failed workflows (red X)
- ⏳ Running workflows (yellow)
- 📊 Complete history of all runs
- ⏱️ Execution time and logs

---

## 🔐 Security Best Practices

1. **Never commit secrets** - Use `.env` and `.env.example`
2. **Validate all inputs** - Both client and server validation
3. **Keep dependencies updated** - Regular security updates
4. **Code review all PRs** - Before merging to main
5. **Follow CONTRIBUTING guide** - For safety and consistency

### Environment Variables
- Always use `.env.local` for sensitive data
- Never commit `.env` file
- Use `.env.example` as template
- Rotate secrets regularly

---

## 📚 Important Links

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Copilot Documentation](https://docs.github.com/en/copilot)
- [Contributing Guide](./CONTRIBUTING.md)
- [Code of Conduct](./CODE_OF_CONDUCT.md)
- [Copilot Instructions](./copilot-instructions.md)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)

---

## ✅ Project Setup Checklist

- [x] Created `.github/` configuration files
- [x] Copilot instructions documented
- [x] Contributing guide established
- [x] Code of Conduct set
- [x] PR template configured
- [x] Issue templates available
- [x] GitHub Actions workflows created
- [x] `.env.example` file provided
- [x] Documentation complete
- [x] README guide written

---

## 🎯 Quick Reference

| Task | File to Read |
|------|--------------|
| I want to contribute | `CONTRIBUTING.md` |
| I found a bug | Use bug issue template |
| I have a feature idea | Use feature request template |
| I'm confused about code style | `copilot-instructions.md` |
| I created a PR | Use PR template, await Actions |
| I need to understand workflows | This file + `workflows/README.md` |
| I want to understand conventions | `CODE_OF_CONDUCT.md` |

---

## 📞 Getting Help

1. **For setup issues**: Check `.env.example` and `CONTRIBUTING.md`
2. **For code questions**: Review `copilot-instructions.md`
3. **For contribution help**: Read `CONTRIBUTING.md`
4. **For community issues**: Reference `CODE_OF_CONDUCT.md`
5. **For workflow issues**: Check GitHub Actions logs

---

**Last Updated**: December 20, 2026  
**Maintained By**: Camp Nou Tickets System Team  
**Status**: ✅ Complete and English-verified
