# Contributing to Droshi

Thank you for your interest in contributing to Droshi! This guide will help you get started.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/Droshi.git`
3. Add upstream remote: `git remote add upstream https://github.com/js9520571-lab/Droshi.git`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Docker (optional)

### Installation

```bash
# Install dependencies for both backend and frontend
npm install

# Copy environment file
cp .env.example .env

# Start development environment
npm run docker:up

# Or run locally
npm run dev
```

## Code Style

- Use consistent indentation (2 spaces for JavaScript)
- Follow ESLint rules: `npm run lint`
- Format code: `npm run format`
- Write descriptive commit messages

## Testing

```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

## Pull Request Process

1. Update the README or docs if needed
2. Add tests for new functionality
3. Ensure all tests pass
4. Commit with clear, descriptive messages
5. Push to your fork
6. Create a Pull Request with:
   - Clear title describing the change
   - Description of what changed and why
   - Reference to any related issues

## Reporting Issues

When reporting bugs, please include:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment (OS, Node version, etc.)

## Feature Requests

Feature requests should include:
- Clear description of the feature
- Motivation and use case
- Possible implementation approach

## License

By contributing, you agree that your contributions will be licensed under the MIT License.