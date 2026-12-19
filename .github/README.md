# GitHub Configuration Guide

## 📋 Fajlovi u `.github/` direktorijumu

### Core Configuration Files

| File | Purpose |
|------|---------|
| `copilot-instructions.md` | 🤖 GitHub Copilot AI guidelines i best practices |
| `CODE_OF_CONDUCT.md` | 📜 Pravila ponašanja za sve učesnike |
| `CONTRIBUTING.md` | 🤝 Vodiči za doprinos projektu |
| `pull_request_template.md` | 📝 Template za pull request |
| `ISSUE_TEMPLATE.md` | 🐛 Templates za issues i feature requests |

### Workflows (CI/CD)

| File | Purpose |
|------|---------|
| `workflows/test.yml` | ✅ Automatski testovi na push/PR |
| `workflows/lint.yml` | 🧹 ESLint i type checking |
| `workflows/build.yml` | 🏗️ Build verifikacija |

---

## 🚀 GitHub Copilot Instructions

Fajl: `.github/copilot-instructions.md`

Sadrži:
- 📝 Code style guidelines za TypeScript/React
- 🏗️ Organizacija projekta
- 🔐 Sigurnost i best practices
- 📱 UI/UX standardi
- 🧪 Testing pristupe
- 🔄 Git commit konvencije

**Koristi se za**: Obučavanje AI-ja o tvom kodu i stilima

---

## 📜 Code of Conduct

Fajl: `.github/CODE_OF_CONDUCT.md`

Sadrži:
- ✅ Očekivano ponašanje
- ❌ Neprihvatljivo ponašanje
- 📢 Kako prijaviti probleme
- ⚖️ Posledice kršenja

**Koristi se za**: Održavanje pozitivnog okruženja

---

## 🤝 Contributing Guide

Fajl: `.github/CONTRIBUTING.md`

Sadrži:
- 🎯 Kako početi s razvojem
- 💻 Development setup
- 📝 Commit guidelines
- 🧪 Testing procedure
- 📋 PR process
- ✅ Code review checklist

**Koristi se za**: Novcima kontributorom koji želi doprineti

---

## 📝 Pull Request Template

Fajl: `.github/pull_request_template.md`

Automatski se učitava kada kreirate PR sa:
- 📝 Deskripcijom promena
- 🏷️ Tipom promene
- ✅ Checklist-om
- 📸 Screenshots za UI promene

**Koristi se za**: Strukturirane i detaljne PRs

---

## 🐛 Issue Templates

Fajl: `.github/ISSUE_TEMPLATE.md`

Sadrži templates za:
- 🐛 Bug reports
- ✨ Feature requests
- ❓ Questions & discussions

**Koristi se za**: Strukturirane issue reports

---

## ⚙️ GitHub Actions Workflows

### test.yml
Pokušava se na svakom push-u i PR-u:
- Setupa PostgreSQL test bazu
- Instalira dependencies
- Pokreće sve testove
- Generiše coverage report

```yaml
triggers: push na main/develop, PR
jobs: test sa PostgreSQL servisom
```

### lint.yml
Pokreće linting i type checking:
- Pokreće ESLint
- Type checking sa TypeScript
- Format verification

```yaml
triggers: push na main/develop, PR
jobs: lint i type-check
```

### build.yml
Verifikuje build proces:
- Builds Next.js
- Proverava .next direktorijum
- Verifikuje build artifacts

```yaml
triggers: push na main/develop, PR
jobs: build verifikacija
```

---

## 🔧 Kako Koristiti

### Za Nove Kontributore

1. Pročitati `.github/CONTRIBUTING.md`
2. Proveriti `.github/copilot-instructions.md`
3. Posledovati `.github/CODE_OF_CONDUCT.md`

### Za PR Review-e

1. Koristiti `pull_request_template.md` kao vodič
2. Proveriti sve stavke iz checklist-a
3. Čekati sve GitHub Actions da prođu

### Za Issue-e

1. Koristiti odgovarajući template
2. Biti detaljan i konkretan
3. Priložiti screenshots ako je relevantno

### Za Lokalni Development

```bash
# Setup
git clone repo
npm install
cp .env.example .env
npm run dev

# Pre-commit
npm run lint
npm run type-check
npm test

# Commit
git add .
git commit -m "feat: description"
git push
```

---

## 📊 GitHub Actions Dashboard

Pristupiti kroz: **GitHub repo → Actions tab**

Vidite:
- ✅ Passed workflows
- ❌ Failed workflows
- ⏳ Running workflows
- 📊 Histórijat svih pokretanja

---

## 🔐 Security Best Practices

1. **Nikada ne commituj secrets** - Koristi `.env`
2. **Validate sve inpute** - Security na oba kraja
3. **Keep dependencies updated** - Regular updates
4. **Code review svi PRs** - Pre merge-a
5. **Follow CONTRIBUTING guide** - Za safety

---

## 📚 Važne Linkove

- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [GitHub Copilot Docs](https://docs.github.com/en/copilot)
- [Contributing Guide](./CONTRIBUTING.md)
- [Code of Conduct](./CODE_OF_CONDUCT.md)
- [Copilot Instructions](./copilot-instructions.md)

---

## ✅ Checklist za Novo-kreirane Projekte

- [x] Kreirani `.github/` fajlovi
- [x] Copilot instructions dostupni
- [x] Contributing guide napisan
- [x] Code of Conduct postavljen
- [x] PR template konfiguriran
- [x] Issue templates dostupni
- [x] GitHub Actions workflows kreirani
- [x] `.env.example` fajl primetjen
- [x] Documentation napisana

---

**Last Updated**: December 19, 2026  
**Maintained By**: Camp Nou Tickets System Team
