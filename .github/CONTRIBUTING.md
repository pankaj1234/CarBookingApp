# Contributing to Car Booking App

Thank you for your interest in contributing to Car Booking App! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Code Style](#code-style)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing](#testing)

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct. Please be respectful and constructive in all interactions.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/CarBookingApp.git
   cd CarBookingApp
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/CarBookingApp.git
   ```

## Development Setup

Follow the setup instructions in [SETUP_GUIDE.md](../SETUP_GUIDE.md) to get your development environment ready.

### Quick Start

```bash
# Install dependencies
npm install

# Install iOS dependencies (macOS only)
cd ios && pod install && cd ..

# Start Metro bundler
npm start

# Run on Android (in another terminal)
npm run android

# Run on iOS (in another terminal)
npm run ios
```

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/YOUR_REPO/issues)
2. If not, create a new issue using the Bug Report template
3. Provide detailed information:
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots/videos if applicable
   - Device/OS information
   - App version

### Suggesting Features

1. Check existing [Feature Requests](https://github.com/YOUR_REPO/issues?q=is%3Aissue+label%3Afeature-request)
2. Create a new issue using the Feature Request template
3. Clearly describe:
   - The problem you're trying to solve
   - Your proposed solution
   - Any alternatives you've considered

### Code Contributions

1. **Find an issue to work on** or create one
2. **Comment on the issue** to let others know you're working on it
3. **Create a branch**:
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/bug-description
   ```
4. **Make your changes** following our code style guidelines
5. **Test thoroughly** on both platforms
6. **Commit your changes** using conventional commits
7. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```
8. **Create a Pull Request** from your fork to our main branch

## Code Style

### TypeScript

- Use TypeScript for all new files
- Define proper interfaces and types
- Avoid using `any` - use `unknown` if necessary
- Use strict mode

### React Native

```typescript
// ✅ Good
interface Props {
  title: string;
  onPress: () => void;
}

const MyComponent: React.FC<Props> = ({ title, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text>{title}</Text>
    </TouchableOpacity>
  );
};

// ❌ Bad
const MyComponent = (props: any) => {
  return (
    <TouchableOpacity onPress={props.onPress}>
      <Text>{props.title}</Text>
    </TouchableOpacity>
  );
};
```

### Naming Conventions

- **Components**: PascalCase (e.g., `CarCard.tsx`)
- **Files**: camelCase for utilities, PascalCase for components
- **Variables/Functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE
- **Interfaces/Types**: PascalCase

### File Organization

```
src/
├── components/     # Reusable components
│   ├── common/    # Generic UI components
│   └── feature/   # Feature-specific components
├── screens/       # Screen components
├── navigation/    # Navigation configuration
├── store/         # Redux store and slices
├── types/         # TypeScript type definitions
├── utils/         # Helper functions
└── config/        # App configuration
```

### Code Formatting

We use Prettier and ESLint for code formatting:

```bash
# Check formatting
npm run lint

# Fix formatting issues
npm run lint:fix

# Format with Prettier
npm run format
```

## Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

### Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `ci`: CI/CD changes

### Examples

```bash
feat(booking): add date range picker for car booking

- Implement custom date range picker
- Add validation for date selection
- Update booking flow UI

Closes #123
```

```bash
fix(navigation): resolve tab bar icon color on Android

The icon color was not updating correctly on Android devices.
Fixed by using proper theme color constants.

Fixes #456
```

## Pull Request Process

1. **Update documentation** if you're changing functionality
2. **Add tests** for new features or bug fixes
3. **Ensure all tests pass**:
   ```bash
   npm test
   ```
4. **Update the CHANGELOG.md** with your changes
5. **Fill out the PR template** completely
6. **Request review** from maintainers
7. **Address review comments** promptly
8. **Squash commits** if requested before merging

### PR Checklist

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] Tests added/updated and passing
- [ ] No console.log statements
- [ ] Tested on both Android and iOS
- [ ] No breaking changes (or documented)
- [ ] Performance impact considered

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Writing Tests

We use Jest and React Native Testing Library:

```typescript
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from './Button';

describe('Button', () => {
  it('renders correctly', () => {
    const { getByText } = render(
      <Button title="Click Me" onPress={() => {}} />
    );
    expect(getByText('Click Me')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <Button title="Click Me" onPress={onPress} />
    );
    
    fireEvent.press(getByText('Click Me'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
```

### Test Coverage

- Aim for at least 80% code coverage
- Focus on critical business logic
- Test edge cases and error scenarios
- Mock external dependencies

## Questions?

If you have questions, feel free to:
- Open an issue with the `question` label
- Reach out to maintainers
- Check existing documentation

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to Car Booking App! 🚗✨
