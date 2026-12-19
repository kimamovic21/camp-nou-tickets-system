# GitHub Workflows for CI/CD

## Workflows in this directory

This directory contains GitHub Actions workflows that automate testing, linting, and deployment.

### Available Workflows

1. **test.yml** - Run tests on every push and pull request
2. **lint.yml** - Linting and type checking
3. **build.yml** - Build verification

### Running Workflows Locally

To test workflows locally, install [act](https://github.com/nektos/act):

```bash
# Install act
brew install act  # macOS
choco install act # Windows

# Run all workflows
act

# Run specific workflow
act -j test

# Run with specific event
act pull_request
```

### Viewing Workflow Results

1. Go to the **Actions** tab on GitHub
2. Select the workflow you want to view
3. Click on a run to see detailed logs
4. Check the **Annotations** tab for inline feedback

### Adding New Workflows

1. Create a new YAML file in `.github/workflows/`
2. Use the workflow syntax: https://docs.github.com/en/actions/using-workflows
3. Test locally with `act`
4. Push and monitor in GitHub Actions

---

For more information, see the GitHub Actions documentation:
https://docs.github.com/en/actions
