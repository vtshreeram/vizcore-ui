# Vizfleet v4 - Quick Reference Guide

**TL;DR for developers working on Vizfleet v4**

---

## 30-Second Setup

```bash
git clone https://github.com/vizfleet/vizfleet-v4.git
cd vizfleet-v4
bun install
turbo dev
```

---

## Daily Commands

```bash
# Start coding
git checkout -b feature/your-feature-name

# Before committing (required)
bun run lint -- --fix
bun run build
bun run test

# Commit and push
git add src/...
git commit -m "feat: describe change"
git push origin feature/your-feature-name

# Create PR on GitHub
```

---

## Code Style Checklist

- [ ] Use TypeScript (no `any` type)
- [ ] 2-space indentation
- [ ] Single quotes for strings
- [ ] Semicolons always
- [ ] ESLint passing (`bun run lint`)
- [ ] No `console.log` in production code
- [ ] PascalCase for components
- [ ] camelCase for functions/variables
- [ ] UPPER_SNAKE_CASE for constants

---

## Code Organization

```
src/
├── components/custom/      # Your components (NOT ui!)
├── pages/                  # Route components
├── api/                    # API functions (api-bookings.ts)
├── lib/                    # Utilities, helpers
├── hooks/                  # Custom React hooks
├── types/                  # TypeScript types
└── constants/              # Constants
```

**Rule**: Use @vizcore/ui for UI components, NOT src/components/ui

---

## Git Workflow

```
1. main (production)
   ↓
2. feature/your-feature (your work)
   ↓
3. Create PR on GitHub
   ↓
4. Code review (get approval)
   ↓
5. Merge to main
   ↓
6. Delete branch
```

**Rules**:
- Never commit directly to main
- Always create PR for code review
- Require approval before merging
- Delete branch after merge

---

## Commit Message Format

```
feat(module): short description

Longer explanation of what and why.

Co-Authored-By: Your Name <email@example.com>
```

**Types**: `feat`, `fix`, `refactor`, `style`, `test`, `docs`, `chore`, `perf`

---

## Testing

```bash
# Run tests
bun run test

# Check coverage
bun run test -- --coverage
```

**Requirements**:
- All critical paths: 100% coverage
- Utilities: 80%+ coverage  
- Components: 60%+ coverage
- Overall: 60%+ project coverage

---

## Code Review

**As Author**:
- [ ] Keep PR < 400 lines
- [ ] Write clear description
- [ ] Respond to all comments
- [ ] Thank reviewers

**As Reviewer**:
- [ ] Review within 24 hours
- [ ] Be constructive
- [ ] Approve or request changes (don't block)
- [ ] Explain your reasoning

---

## Architecture Rules

### API Client

```typescript
// ✅ Do use shared client
import { apiClient } from '@/lib/api-client'
import { useAPI, useAPICreate } from '@/lib/use-api'

const { data } = useAPI('key', '/api/endpoint')
const mutation = useAPICreate('/api/create', {})
```

### Components

```typescript
// ✅ Import from @vizcore/ui
import { Button, Card, Dialog } from '@vizcore/ui'

// ❌ Don't create duplicate components
import { Button } from '@/components/ui/button'
```

### Data Fetching

```typescript
// ✅ Use React Query hooks
const { data, isLoading, error } = useAPI('users', '/api/users')
const createMutation = useAPICreate('/api/users', {})

// ❌ Don't use fetch directly in components
const [data, setData] = useState()
useEffect(() => {
  fetch('/api/users').then(r => r.json()).then(setData)
}, [])
```

---

## Security Checklist

- [ ] No hardcoded secrets
- [ ] No API keys in code
- [ ] Use environment variables
- [ ] Validate all user input
- [ ] No `dangerouslySetInnerHTML`
- [ ] No SQL queries (use backend)
- [ ] Error messages don't expose system details

---

## Performance Checklist

- [ ] No console.log statements
- [ ] No unused imports
- [ ] Bundle size < 250KB gzipped
- [ ] Images optimized
- [ ] Lazy load heavy components
- [ ] Use React.memo for expensive components
- [ ] Memoize expensive computations

---

## Documentation Requirements

Update these when relevant:
- [ ] API_SPEC.md (new endpoints)
- [ ] ARCHITECTURE.md (new architecture)
- [ ] Module README (setup instructions)
- [ ] Code comments (WHY, not WHAT)
- [ ] JSDoc for public functions

---

## Common Mistakes to Avoid

| ❌ Don't | ✅ Do | Why |
|------|------|-----|
| `console.log` in prod | Use debugger or logs framework | Clutters output |
| Hardcode secrets | Use .env files | Security risk |
| `any` type | Use specific types or `unknown` | Defeats TypeScript |
| Ignore errors | Handle all errors | Silent failures |
| Skip tests | Write tests | Regressions |
| Merge without review | Get approval | Quality gate |
| Large PRs (1000+ lines) | Keep < 400 lines | Easy to review |
| Work directly on main | Use feature branch | Protect main |

---

## Troubleshooting

### "Module not found"
```bash
bun install
```

### "TypeScript error"
```bash
bun run build  # See detailed errors
```

### "ESLint error"
```bash
bun run lint -- --fix  # Auto-fix
```

### "Port in use"
```bash
lsof -i :5173
kill -9 <PID>
```

### "Merge conflict"
```bash
git rebase origin/main
# Resolve conflicts
git add .
git rebase --continue
```

---

## Files to Read (In Order)

1. **QUICK_REFERENCE.md** (this file) - 5 minutes
2. **CODING_STANDARDS.md** - 15 minutes (once)
3. **DEVELOPMENT_PROCESS.md** - 10 minutes (once)
4. **TEAM_GUIDELINES.md** - 10 minutes (once)
5. **ARCHITECTURE.md** - 10 minutes (reference)
6. **API_SPEC.md** - As needed (reference)

---

## Weekly Checklist

- [ ] Code review other PRs
- [ ] Respond to all PR comments
- [ ] Keep main branch clean
- [ ] Check for broken builds
- [ ] Help teammates when stuck

---

## Success Criteria for PRs

Before merging, ensure:

- ✅ All tests passing
- ✅ ESLint checks passing
- ✅ TypeScript builds
- ✅ Code review approved
- ✅ No hardcoded secrets
- ✅ No breaking changes
- ✅ Documentation updated

---

## Resources

| Topic | File |
|-------|------|
| Code style | CODING_STANDARDS.md |
| Workflow | DEVELOPMENT_PROCESS.md |
| Team | TEAM_GUIDELINES.md |
| Architecture | ARCHITECTURE.md |
| API | API_SPEC.md |
| Implementation | API_IMPLEMENTATION.md |

---

## Getting Help

1. **Stuck on code** → Check CODING_STANDARDS.md
2. **Unsure about process** → Check DEVELOPMENT_PROCESS.md
3. **Need architecture help** → Check ARCHITECTURE.md
4. **Need API details** → Check API_SPEC.md
5. **Team question** → Check TEAM_GUIDELINES.md
6. **Still stuck** → Ask in Slack/PR comments

---

## Remember

```
┌─────────────────────────────────────────────────┐
│  Code Quality > Speed                           │
│  Clear Communication > Assumptions              │
│  Teamwork > Individual Work                     │
│  Prevention > Fixing                            │
│  Documentation > Tribal Knowledge               │
└─────────────────────────────────────────────────┘
```

---

## One-Minute Rule Review

✅ **Before every commit**:
- [ ] `bun run lint -- --fix`
- [ ] `bun run build`
- [ ] Code reviewed
- [ ] Tests passing

✅ **Before every push**:
- [ ] No hardcoded secrets
- [ ] Meaningful commit message
- [ ] Feature branch (not main)

✅ **Before merging to main**:
- [ ] PR approved
- [ ] All CI checks pass
- [ ] Tests passing
- [ ] Docs updated

---

## Quick Links

- GitHub: https://github.com/vizfleet/vizfleet-v4
- Documentation: See files in root directory
- Architecture: ARCHITECTURE.md
- Standards: CODING_STANDARDS.md
- Process: DEVELOPMENT_PROCESS.md

---

**Last Updated**: 2026-06-14  
**Version**: 1.0

*Follow these guidelines and Vizfleet v4 will stay healthy, scalable, and maintainable.* 🚀

---

## Emergency Contacts

- **Code Review Issue**: Post in PR, tag reviewer
- **System Down**: Reach out to team lead
- **Unsure About Process**: Check docs first, then ask
- **Ethical Concern**: Escalate to team lead immediately

---

**Remember**: We're all learning. Ask questions, help others, and keep improving! 💪
