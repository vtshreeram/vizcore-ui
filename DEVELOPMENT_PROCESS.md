# Vizfleet v4 - Development Process

**Version**: 1.0  
**Last Updated**: 2026-06-14  
**Status**: Active

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Development Workflow](#development-workflow)
3. [Creating a Feature](#creating-a-feature)
4. [Code Review Process](#code-review-process)
5. [Testing & Quality](#testing--quality)
6. [Documentation](#documentation)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

---

## Getting Started

### Prerequisites

- Node.js 18+ or Bun 1.0+
- Git
- Your GitHub credentials configured

### Initial Setup

```bash
# 1. Clone the repository
git clone https://github.com/vizfleet/vizfleet-v4.git
cd vizfleet-v4

# 2. Install dependencies (monorepo)
bun install

# 3. Start development server
turbo dev

# 4. Open browser
# Main app: http://localhost:5173
# Other modules: Check terminal output
```

### Project Structure

```
vizfleet-v4/
├── vizcore-ui/                    # Shared UI component library
├── vizfleet-v4-base/              # Dashboard module
├── vizfleet-v4-booking/           # Booking module
├── vizfleet-v4-customer-billing/  # Billing module
├── vizfleet-v4-fleet/             # Fleet management
├── vizfleet-v4-rate-cards/        # Rate cards module
├── vizfleet-v4-reports/           # Reporting module
├── vizfleet-v4-shell/             # Application shell (router)
├── vizfleet-v4-vendors-suppliers/ # Vendors module
└── [Root configuration files]
```

---

## Development Workflow

### Step 1: Create Feature Branch

```bash
# Update main first
git checkout main
git pull origin main

# Create feature branch
git checkout -b feature/your-feature-name

# Or bugfix branch
git checkout -b bugfix/your-bug-name
```

### Step 2: Make Changes

```bash
# Edit files in your chosen module
cd vizfleet-v4-base
# ... make changes ...

# Verify changes
bun run lint -- --fix    # Auto-fix style issues
bun run build             # Check TypeScript
bun run test              # Run tests (if any)
```

### Step 3: Commit Changes

```bash
# Stage changes
git add src/pages/MyNewPage.tsx src/lib/helpers.ts

# Commit with proper message
git commit -m "feat(dashboard): add user profile page

- Create new UserProfile component
- Add profile API endpoints
- Add loading and error states

Co-Authored-By: Your Name <your.email@example.com>"

# Or use the Bash tool if unsure about format
```

### Step 4: Push and Create PR

```bash
# Push branch
git push origin feature/your-feature-name

# Create pull request (use GitHub web or gh cli)
gh pr create --title "Add user profile page" \
  --body "Implements user profile display with edit capabilities"
```

### Step 5: Code Review & Merge

```bash
# Address review comments
# ... make changes based on feedback ...

# Push updates
git push origin feature/your-feature-name

# After approval, merge via GitHub (delete branch after)
```

---

## Creating a Feature

### Feature Checklist

- [ ] Feature branch created from main
- [ ] Code follows CODING_STANDARDS.md
- [ ] All tests pass
- [ ] PR created with clear description
- [ ] Code review approved
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] Merged to main

### Feature Implementation Example

**Task**: Add user avatar upload

```typescript
// 1. Create API function (api-users.ts)
export async function uploadAvatar(file: File): Promise<User> {
  const formData = new FormData()
  formData.append('file', file)
  return apiClient.post<User>('/api/users/avatar', formData)
}

// 2. Create component (components/custom/AvatarUpload.tsx)
interface AvatarUploadProps {
  currentUrl?: string
  onSuccess?: (user: User) => void
}

export function AvatarUpload({
  currentUrl,
  onSuccess,
}: AvatarUploadProps) {
  const mutation = useAPICreate('/api/users/avatar', {
    onSuccess,
  })

  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      mutation.mutate(file)
    }
  }

  return (
    <div>
      {currentUrl && <img src={currentUrl} alt="Avatar" />}
      <input type="file" onChange={handleUpload} />
      {mutation.isPending && <Spinner />}
      {mutation.error && <ErrorAlert error={mutation.error} />}
    </div>
  )
}

// 3. Use in page (pages/account/Profile.tsx)
export function ProfilePage() {
  const { data: user } = useAPI('user', '/api/users/me')

  return (
    <div>
      <AvatarUpload
        currentUrl={user?.avatar}
        onSuccess={(updated) => {
          // Refresh user data or update locally
        }}
      />
    </div>
  )
}

// 4. Add test (pages/__tests__/Profile.test.tsx)
describe('ProfilePage', () => {
  it('should upload avatar', async () => {
    const { getByRole } = render(<ProfilePage />)
    // ... test implementation
  })
})

// 5. Update documentation (API_SPEC.md)
// Add endpoint documentation
```

---

## Code Review Process

### As Code Author

1. **Create PR with clear description**
   ```markdown
   ## Summary
   Add user avatar upload functionality to profile page
   
   ## Changes
   - Add uploadAvatar API function
   - Create AvatarUpload component
   - Add profile page tests
   
   ## Testing
   - [x] Manual testing on localhost
   - [x] Unit tests passing
   - [x] ESLint checks passing
   
   ## Screenshots
   [Include if UI change]
   ```

2. **Address all review comments**
   - Mark resolved comments
   - Ask for clarification if needed
   - Push fixes as new commits (don't force push)

3. **Request re-review**
   - Click "Request review" after addressing comments
   - Don't merge until approved

### As Code Reviewer

1. **Check Requirements**
   - [ ] Code follows CODING_STANDARDS.md
   - [ ] TypeScript compiles without errors
   - [ ] Tests are passing
   - [ ] No hardcoded secrets
   - [ ] No breaking changes

2. **Review Code Quality**
   - [ ] Logic is correct
   - [ ] Edge cases handled
   - [ ] Error handling proper
   - [ ] Performance acceptable
   - [ ] Security standards met

3. **Provide Feedback**
   - Be constructive and kind
   - Suggest improvements, don't just criticize
   - Use code suggestions when helpful
   - Ask questions about unclear logic

4. **Approve or Request Changes**
   - Approve: "Looks good! Ready to merge."
   - Request changes: Be specific about what needs fixing

---

## Testing & Quality

### Before Committing

```bash
# 1. Fix linting issues
cd vizfleet-v4-base
bun run lint -- --fix

# 2. Check TypeScript
bun run build

# 3. Run any existing tests
bun run test

# 4. Review your changes
git diff
git status
```

### Writing Tests

```typescript
// ✅ Good test structure
describe('calculateFare', () => {
  describe('basic fare calculation', () => {
    it('should charge $2 per mile', () => {
      const fare = calculateFare(10) // 10 miles
      expect(fare).toBe(20)
    })

    it('should apply minimum fare of $5', () => {
      const fare = calculateFare(1) // 1 mile
      expect(fare).toBe(5)
    })
  })

  describe('surge pricing', () => {
    it('should apply 1.5x during peak hours', () => {
      const fare = calculateFare(10, { isPeakHour: true })
      expect(fare).toBe(30) // 20 * 1.5
    })
  })
})
```

### Test Coverage Goals

- **Critical paths**: 100% coverage
- **Utilities**: 80%+ coverage
- **Components**: 60%+ coverage
- **Overall**: 60%+ project coverage

### CI/CD Pipeline

```mermaid
Push to branch → ESLint → TypeScript → Build → Tests → 
  (If main) → Deploy to staging → Run smoke tests
```

**What's required to merge**:
- ✅ All GitHub checks pass
- ✅ Code review approved
- ✅ Conversations resolved
- ✅ Squash & merge (optional)

---

## Documentation

### What to Document

1. **API Changes**
   - Update API_SPEC.md
   - Add endpoint examples
   - Document error cases

2. **Component Changes**
   - Add JSDoc comments
   - Update component library docs
   - Add usage examples

3. **Feature Documentation**
   - Update README in module
   - Add to ARCHITECTURE.md if architectural
   - Document config if needed

4. **Breaking Changes**
   - Document in CHANGELOG
   - Migration guide if needed
   - Notify team

### Documentation Template

```typescript
/**
 * Upload user avatar
 * 
 * @param file - Image file to upload
 * @returns Updated user object with new avatar URL
 * 
 * @example
 * const user = await uploadAvatar(file)
 * console.log(user.avatar) // https://...
 * 
 * @throws Error if file is invalid
 * @throws Error if upload fails
 */
export async function uploadAvatar(file: File): Promise<User> {}
```

---

## Deployment

### Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Code reviewed and approved
- [ ] Documentation updated
- [ ] Performance checked (bundle size)
- [ ] No secrets in code
- [ ] Database migrations (if needed)
- [ ] Environment variables set

### Deployment Steps (Phase 5)

```bash
# 1. Test production build
turbo build

# 2. Verify bundle sizes
ls -lh dist/

# 3. Deploy to staging (via CI/CD)
git tag v4.0.0
git push origin v4.0.0

# 4. Run smoke tests
# (Automated via GitHub Actions)

# 5. Deploy to production
# (Manual promotion via GitHub)
```

### Rollback

```bash
# If something goes wrong
# 1. Identify the bad commit
git log --oneline

# 2. Revert the commit
git revert <commit-hash>
git push origin main

# 3. Re-deploy
# (The revert commit will trigger deploy)
```

---

## Troubleshooting

### Common Issues

#### Issue: "Module not found" error

```bash
# Solution: Reinstall dependencies
rm -rf node_modules bun.lock
bun install
```

#### Issue: Port already in use

```bash
# Solution: Kill the process
lsof -i :5173  # Find process
kill -9 <PID>  # Kill it

# Or use different port
bun run dev -- --port 3000
```

#### Issue: Build fails with TypeScript errors

```bash
# Solution: Check tsconfig.json
cd vizfleet-v4-base
bun run build

# Review error messages carefully
# Usually missing type imports or strict mode violations
```

#### Issue: ESLint keeps failing

```bash
# Solution: Auto-fix
bun run lint -- --fix

# If that doesn't work, check eslint config
cat eslint.config.js
```

#### Issue: Git merge conflicts

```bash
# Solution: Resolve manually
git status  # See conflicts

# Edit files to resolve

# Then
git add <files>
git commit -m "chore: resolve merge conflicts"
git push origin <branch>
```

#### Issue: Accidentally committed secrets

```bash
# Solution: Revert the commit IMMEDIATELY
git reset --soft HEAD~1
git restore --staged .env

# Or if already pushed
git revert <commit-hash>

# Rotate any exposed credentials!
```

### Getting Help

1. **Check documentation first**
   - CODING_STANDARDS.md
   - API_SPEC.md
   - ARCHITECTURE.md
   - This file (DEVELOPMENT_PROCESS.md)

2. **Search GitHub issues**
   - Someone else may have hit the issue

3. **Ask in PR comments or discussions**
   - Tag relevant team members
   - Provide context and error messages

4. **Check the console**
   - Browser DevTools for frontend errors
   - Terminal for build/compile errors

---

## Daily Workflow Example

### Morning (start of day)

```bash
# 1. Update main branch
git checkout main
git pull origin main

# 2. Start dev server
turbo dev

# 3. Check for messages/PRs needing review
# (via GitHub)
```

### During Development

```bash
# 1. Create feature branch
git checkout -b feature/my-task

# 2. Make changes
# ... edit code ...

# 3. Test frequently
bun run lint -- --fix
bun run build
bun run test

# 4. Commit regularly
git add src/...
git commit -m "feat: add feature"

# 5. Push when ready for review
git push origin feature/my-task
```

### After Lunch (code review)

```bash
# 1. Review PRs from teammates
# (via GitHub)

# 2. Address review comments on your PR
# ... make changes ...
git add src/...
git commit -m "refactor: address review feedback"
git push origin feature/my-task

# 3. Request re-review
# (via GitHub)
```

### Before End of Day

```bash
# 1. Ensure code is pushed
git push origin feature/my-task

# 2. Update task/issue status
# (if using project management tool)

# 3. Document any blockers
# (in PR comments or issues)

# 4. Review remaining PRs
# (assign reviewers if ready)
```

---

## Weekly Tasks

### Monday: Planning
- [ ] Review sprint/week goals
- [ ] Check for blocked PRs
- [ ] Plan feature branches

### Wednesday: Mid-week Sync
- [ ] Review code review backlog
- [ ] Check for merge conflicts
- [ ] Test current main branch

### Friday: Wrap-up
- [ ] Merge all ready PRs
- [ ] Document completed work
- [ ] Plan next week

---

## Monthly Tasks

### Month Start: Planning
- [ ] Review Phases 1-5 progress
- [ ] Identify technical debt
- [ ] Plan month's features

### Month End: Review
- [ ] Tag release if applicable
- [ ] Summarize completed work
- [ ] Plan improvements

---

## Summary

**Follow this process for smooth development**:

1. Create feature branch → Code → Commit → Push
2. Create PR with description → Get review
3. Address feedback → Request re-review
4. Merge when approved
5. Delete branch

**Key rules**:
- Never commit to main directly
- Always use feature branches
- Require code review before merge
- Follow CODING_STANDARDS.md
- Write tests for new code
- Keep commits logical and descriptive

**Quality gates**:
- [ ] ESLint passes
- [ ] TypeScript builds
- [ ] Tests pass (60%+ coverage)
- [ ] Code reviewed
- [ ] No breaking changes
- [ ] Docs updated

---

*Last Updated: 2026-06-14*  
*For updates or clarifications, raise a GitHub issue.*
