# Vizfleet v4 - Coding Standards & Guidelines

**Version**: 1.0  
**Last Updated**: 2026-06-14  
**Status**: Active  

---

## Table of Contents

1. [Code Style](#code-style)
2. [TypeScript Standards](#typescript-standards)
3. [React Conventions](#react-conventions)
4. [File Organization](#file-organization)
5. [Naming Conventions](#naming-conventions)
6. [Git & Commits](#git--commits)
7. [Testing Requirements](#testing-requirements)
8. [Documentation Standards](#documentation-standards)
9. [Performance Guidelines](#performance-guidelines)
10. [Security Standards](#security-standards)

---

## Code Style

### General Rules

- **Language**: TypeScript (strict mode) - NO JavaScript files
- **Formatter**: ESLint (configured in each module)
- **Line Length**: Max 100 characters (soft limit at 80)
- **Indentation**: 2 spaces (NO tabs)
- **Semicolons**: Always required
- **Quotes**: Single quotes for strings (`'` not `"`)

### Linting

```bash
# Must pass before commit
bun run lint

# Auto-fix common issues
bun run lint -- --fix
```

### Example: Good Code Style

```typescript
// ✅ Good
const getUserById = async (id: string): Promise<User> => {
  const response = await apiClient.get<User>(`/api/users/${id}`)
  if (!response.success) {
    throw new Error(response.error?.message || 'Failed to fetch user')
  }
  return response.data
}

// ❌ Bad
const GetUserById = async (id) => {
  const response = await fetch(`/api/users/${id}`)
  return response.json()
}
```

---

## TypeScript Standards

### Type Safety

- **Rule**: All variables, function parameters, and returns MUST have explicit types
- **Exception**: Type inference is OK for obvious cases (`const x = 5`)
- **No `any`**: NEVER use `any` type - use `unknown` and narrow it

```typescript
// ✅ Good
interface User {
  id: string
  name: string
  email: string
}

const getUserData = async (id: string): Promise<User> => {
  // ...
}

// ❌ Bad
const getUserData = async (id: any): any => {
  // ...
}
```

### Strict Mode

All `tsconfig.json` files MUST include:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true
  }
}
```

### Interfaces vs Types

```typescript
// ✅ Use interface for object contracts
interface User {
  id: string
  name: string
}

// ✅ Use type for unions and complex types
type UserRole = 'admin' | 'user' | 'guest'
type UserStatus = 'active' | 'inactive'

// ❌ Don't mix unnecessarily
type UserData = {
  id: string
  name: string
}
```

---

## React Conventions

### Component Structure

```typescript
// ✅ Good structure
import { ReactNode } from 'react'
import { useMutation } from '@tanstack/react-query'

interface ComponentProps {
  title: string
  onClose: () => void
  children: ReactNode
}

export function MyComponent({
  title,
  onClose,
  children,
}: ComponentProps): JSX.Element {
  const mutation = useMutation({
    mutationFn: async (data) => {
      // implementation
    },
  })

  return (
    <div>
      <h1>{title}</h1>
      <button onClick={onClose}>Close</button>
      {children}
    </div>
  )
}
```

### Naming Conventions

```typescript
// ✅ Component names: PascalCase
export function UserProfile() {}

// ✅ Hook names: camelCase, start with 'use'
export function useUserData(id: string) {}

// ✅ Event handlers: on[EventName]
const handleClick = () => {}
const onSubmit = (data: FormData) => {}

// ❌ Don't use generic names
function Component() {}
function getData() {}
```

### Props Organization

```typescript
// ✅ Group related props, required first, optional last
interface ButtonProps {
  // Required
  onClick: () => void
  children: ReactNode
  // Optional
  variant?: 'primary' | 'secondary'
  disabled?: boolean
  className?: string
}

// ✅ Use destructuring in function signature
export function Button({
  onClick,
  children,
  variant = 'primary',
  disabled = false,
}: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
```

### Hooks Rules

```typescript
// ✅ Hooks at top of component
export function MyComponent() {
  const { data } = useAPI('key', '/api/data')
  const mutation = useAPICreate('/api/items', {})
  const [state, setState] = useState<string>('')

  // Implementation below

  return <>...</>
}

// ❌ Don't use hooks inside conditions
if (condition) {
  const data = useAPI() // ❌ WRONG
}
```

---

## File Organization

### Directory Structure

```
src/
├── components/
│   ├── ui/                    # DEPRECATED - Use @vizcore/ui
│   └── custom/                # Module-specific components
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── index.ts           # Barrel exports
├── pages/                     # Page components (route-level)
│   ├── Dashboard.tsx
│   ├── auth/
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   └── index.ts
├── api/                       # API functions
│   ├── config.ts              # Axios instance (DEPRECATED - use api-client)
│   ├── api-users.ts
│   ├── api-bookings.ts
│   └── index.ts
├── lib/                       # Utilities and shared functions
│   ├── api-client.ts          # Shared API client
│   ├── use-api.ts             # React Query hooks
│   ├── utils.ts
│   └── helpers.ts
├── hooks/                     # Custom React hooks
│   ├── useAuth.ts
│   ├── useForm.ts
│   └── index.ts
├── types/                     # TypeScript definitions
│   ├── user.ts
│   ├── booking.ts
│   └── index.ts
├── constants/                 # Constants
│   ├── api.ts
│   ├── errors.ts
│   └── index.ts
├── main.tsx                   # Entry point
├── routes.tsx                 # Route definitions
├── providers.tsx              # Context providers
├── index.css                  # Global styles
└── App.tsx                    # Root component
```

### File Naming

```typescript
// ✅ Components: PascalCase
UserProfile.tsx
BookingCard.tsx
DashboardStats.tsx

// ✅ Functions/Utilities: camelCase
useUserData.ts
formatDate.ts
validateEmail.ts

// ✅ Types: PascalCase
User.ts
Booking.ts
ApiResponse.ts

// ✅ Constants: UPPER_SNAKE_CASE
API_BASE_URL.ts
MAX_RETRIES.ts
DEFAULT_TIMEOUT.ts
```

### File Size Limits

- **Components**: Max 300 lines (split if larger)
- **API files**: Max 200 lines (split by domain)
- **Utilities**: Max 150 lines (split by concern)
- **Types**: Max 100 lines (can be larger for complex types)

If a file exceeds limits, split it:

```typescript
// ❌ Too large
// api-users.ts (250 lines)

// ✅ Better
// api/users/list.ts
// api/users/create.ts
// api/users/update.ts
// api/users/delete.ts
// api/users/index.ts (re-exports all)
```

### Barrel Exports

```typescript
// ✅ Good: api/index.ts
export * from './api-users'
export * from './api-bookings'
export * from './api-bookings'

// Usage
import { listUsers, getBooking } from '@/api'
```

---

## Naming Conventions

### Variables & Constants

```typescript
// ✅ Constants: UPPER_SNAKE_CASE
const MAX_RETRIES = 3
const DEFAULT_TIMEOUT = 5000
const API_BASE_URL = 'http://localhost:8080'

// ✅ Variables: camelCase
const userData = {}
let isLoading = false
const userCount = 0

// ✅ Boolean: starts with 'is', 'has', 'can', 'should'
const isLoading = false
const hasError = true
const canSubmit = true
const shouldRetry = false

// ❌ Poor names
const data = {}
const temp = 0
const x = 5
```

### Functions

```typescript
// ✅ Descriptive, verb-based names
const fetchUserData = () => {}
const validateEmail = (email: string) => {}
const formatDate = (date: Date) => {}

// ✅ Async functions: indicate async nature
const fetchUsers = async () => {}
const loadBooking = async (id: string) => {}

// ❌ Generic names
const getData() {}
const doSomething() {}
const process() {}
```

### API Functions

```typescript
// ✅ Consistent naming
const listUsers = () => {} // GET multiple
const getUser = (id: string) => {} // GET single
const createUser = (data: UserData) => {} // POST
const updateUser = (id: string, data: Partial<User>) => {} // PATCH
const deleteUser = (id: string) => {} // DELETE
```

---

## Git & Commits

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type

Must be one of:
- `feat`: New feature
- `fix`: Bug fix
- `refactor`: Code refactoring (no functional change)
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `test`: Adding or updating tests
- `docs`: Documentation changes
- `chore`: Build config, dependencies, etc.
- `perf`: Performance improvement

### Examples

```bash
# ✅ Good
git commit -m "feat(booking): add booking cancellation feature

- Add cancel button to booking details page
- Implement POST /api/bookings/:id/cancel endpoint
- Add loading and error states

Co-Authored-By: Claude Haiku <noreply@anthropic.com>"

# ✅ Good
git commit -m "fix(api): handle 401 session expiry correctly

Automatically redirect to login when session expires instead of
showing generic error message.

Co-Authored-By: Claude Haiku <noreply@anthropic.com>"

# ❌ Bad
git commit -m "update code"
git commit -m "WIP: stuff"
git commit -m "Fixed bug"
```

### Branch Naming

```bash
# Feature branches
feature/booking-cancellation
feature/rate-card-management
feature/user-authentication

# Bugfix branches
bugfix/session-expiry-handling
bugfix/form-validation-errors

# Development branch
develop
```

### Branch Rules

1. Never commit directly to `main`
2. Always use feature branches
3. Create PRs for code review
4. Squash commits before merging if needed
5. Delete branch after merge

---

## Testing Requirements

### Unit Tests

- **Target**: 60%+ code coverage
- **Framework**: Vitest
- **Command**: `bun run test`

```typescript
// ✅ Good test
describe('formatDate', () => {
  it('should format date as MM/DD/YYYY', () => {
    const date = new Date('2026-06-14')
    expect(formatDate(date)).toBe('06/14/2026')
  })

  it('should handle invalid date', () => {
    expect(() => formatDate(new Date('invalid'))).toThrow()
  })
})
```

### Integration Tests

- Test API client with mocked backend
- Test React Query hooks
- Test form submission flows

### E2E Tests (Phase 5)

- Test complete user flows
- Use Playwright
- Focus on critical paths

### Testing Rules

```typescript
// ✅ Test behavior, not implementation
expect(component.textContent).toBe('Submit')

// ❌ Don't test implementation details
expect(component.state.isLoading).toBe(false)

// ✅ Use descriptive test names
it('should disable submit button when form is invalid')

// ❌ Avoid generic names
it('test submit button')
```

---

## Documentation Standards

### Code Comments

```typescript
// ✅ Only comment WHY, not WHAT
// Retry only on network errors, not validation errors
if (error.code === 'NETWORK_ERROR') {
  retry()
}

// ❌ Don't comment obvious code
const name = 'John' // Set name to John

// ✅ JSDoc for public functions
/**
 * Fetch user by ID
 * @param id - User ID
 * @returns Promise resolving to User object
 * @throws Error if user not found (404)
 */
export async function getUser(id: string): Promise<User> {}

// ✅ Explain non-obvious logic
// Multiply by 1000 because API returns seconds, JS uses milliseconds
const expiresAt = response.expiresIn * 1000
```

### README Files

Each module must have:
- What the module does
- How to run it
- Key files and structure
- API endpoints (if applicable)
- Testing commands

### Inline Documentation

```typescript
// ✅ Good: Explain constraints and edge cases
/**
 * Calculate booking fare
 * 
 * Rules:
 * - Minimum fare is $5
 * - Distance-based: $2 per mile
 * - Surge pricing: 1.5x during peak hours (9-10am, 5-6pm)
 * - Long distance discount: -10% for trips > 50 miles
 */
export function calculateFare(distance: number, isPeakHour: boolean) {}
```

---

## Performance Guidelines

### Rules

1. **Avoid unnecessary re-renders**
   ```typescript
   // ✅ Use React.memo for expensive components
   export const UserCard = React.memo(({ user }: Props) => {
     return <div>{user.name}</div>
   })
   ```

2. **Memoize expensive computations**
   ```typescript
   // ✅ useMemo for expensive calculations
   const expensiveValue = useMemo(() => {
     return complexCalculation(data)
   }, [data])
   ```

3. **Lazy load components**
   ```typescript
   // ✅ Lazy load heavy components
   const HeavyComponent = lazy(() => import('./HeavyComponent'))
   ```

4. **Optimize images**
   - Use appropriate sizes
   - Compress before upload
   - Use modern formats (WebP)

5. **Bundle size**
   - Monitor with `bun run build`
   - Target: < 250KB gzipped per module
   - Avoid large dependencies

### Performance Checklist

- [ ] No console.log in production code
- [ ] No unused imports
- [ ] No blocking operations on main thread
- [ ] API calls use caching (React Query)
- [ ] Images are optimized
- [ ] No n+1 queries

---

## Security Standards

### Rules

1. **No Secrets in Code**
   ```typescript
   // ❌ NEVER do this
   const apiKey = 'sk_live_abc123'
   
   // ✅ Use environment variables
   const apiKey = import.meta.env.VITE_API_KEY
   ```

2. **Validate All Input**
   ```typescript
   // ✅ Always validate user input
   const email = validateEmail(userInput.email)
   
   // ✅ Use Zod for schema validation
   const schema = z.object({
     email: z.string().email(),
     age: z.number().min(18),
   })
   ```

3. **Escape Output**
   ```typescript
   // ✅ React escapes by default
   <div>{userContent}</div>
   
   // ❌ Don't use dangerouslySetInnerHTML
   <div dangerouslySetInnerHTML={{ __html: userContent }} />
   ```

4. **Use HTTPS Only**
   - All API calls must use HTTPS in production
   - No sensitive data in URLs

5. **Secure Dependencies**
   ```bash
   # Check for vulnerabilities
   bun audit
   ```

6. **Error Handling**
   ```typescript
   // ✅ Don't expose sensitive info in errors
   throw new Error('Authentication failed')
   
   // ❌ Don't expose system details
   throw new Error(`SQL Error: ${err.message}`)
   ```

### Security Checklist

- [ ] No hardcoded secrets
- [ ] Input validation on all user data
- [ ] Output properly escaped
- [ ] Error messages don't expose system details
- [ ] Dependencies checked for vulnerabilities
- [ ] HTTPS used in production
- [ ] Auth tokens properly stored
- [ ] CORS configured correctly

---

## Accessibility (A11y)

### Requirements

1. **Semantic HTML**
   ```typescript
   // ✅ Use semantic elements
   <button onClick={handleClick}>Submit</button>
   <nav>...</nav>
   <header>...</header>
   
   // ❌ Don't use div for interactive elements
   <div onClick={handleClick} role="button">Submit</div>
   ```

2. **ARIA Labels**
   ```typescript
   // ✅ Provide accessible names
   <button aria-label="Close dialog">×</button>
   <input aria-label="Search users" />
   ```

3. **Keyboard Navigation**
   - All interactive elements reachable by keyboard
   - Logical tab order
   - Clear focus indicators

4. **Color Contrast**
   - Text: 4.5:1 contrast ratio
   - Large text: 3:1 ratio

---

## CI/CD Requirements

### Before Committing

```bash
# 1. Format code
bun run lint -- --fix

# 2. Type check
bun run build

# 3. Run tests
bun run test

# 4. Review changes
git diff
```

### Before Pushing

```bash
# 1. Rebase on latest main
git rebase origin/main

# 2. Run full build
turbo build

# 3. Push to feature branch
git push origin feature/your-feature
```

### GitHub Actions

```bash
# Automatic on push:
# - ESLint
# - TypeScript checking
# - Build verification
# - (Phase 4) Unit tests
# - (Phase 5) Deployment
```

---

## Summary Checklist

Before submitting a PR:

- [ ] Code follows ESLint rules
- [ ] No TypeScript errors (`bun run build`)
- [ ] All tests pass (`bun run test`)
- [ ] No console.log statements
- [ ] No hardcoded secrets
- [ ] Commit messages are clear
- [ ] Comments explain WHY, not WHAT
- [ ] No breaking changes
- [ ] Files are properly organized
- [ ] No duplicate code
- [ ] Performance considered
- [ ] Security standards met
- [ ] Accessibility checked
- [ ] Documentation updated

---

## Questions?

For clarification on any standard:
1. Check ARCHITECTURE.md for design decisions
2. Review existing code for examples
3. Ask in code review comments
4. Raise issue in project discussion

**These standards ensure code quality, maintainability, and team efficiency.**

---

*Last Updated: 2026-06-14*
