# Vizfleet v4 - Team Guidelines & Collaboration

**Version**: 1.0  
**Last Updated**: 2026-06-14  
**Status**: Active

---

## Overview

This document defines how the Vizfleet v4 team works together, communicates, and collaborates.

---

## Core Values

### 1. Code Quality Over Speed
- Take time to write good code
- Thorough code review is valued
- Technical debt is paid immediately
- NO "quick hacks" → debt accumulates fast

### 2. Clear Communication
- Explain the "why" behind decisions
- Ask questions rather than guess
- Document decisions and trade-offs
- Overcommunicate if unsure

### 3. Respect & Openness
- Be respectful in reviews (constructive, not critical)
- Welcome different approaches
- Learn from each other
- No "my way or no way" attitudes

### 4. Continuous Learning
- Share knowledge in team
- Suggest improvements to processes
- Try new tools/patterns if beneficial
- Admit knowledge gaps openly

### 5. Shared Ownership
- Code belongs to team, not individual
- Everyone responsible for quality
- Help teammates when they're stuck
- Celebrate team wins

---

## Code Review Expectations

### As Code Author

#### Do's ✅
- [ ] Keep PRs small (< 400 lines of code)
- [ ] Write clear PR description explaining "why"
- [ ] Test locally before creating PR
- [ ] Respond to all review comments
- [ ] Thank reviewers for feedback

#### Don'ts ❌
- [ ] Don't merge without approval
- [ ] Don't take criticism personally
- [ ] Don't make "quick fixes" without review
- [ ] Don't ignore review comments
- [ ] Don't force push to shared branches

### As Code Reviewer

#### Do's ✅
- [ ] Review PRs within 24 hours
- [ ] Test the changes locally if possible
- [ ] Provide constructive feedback
- [ ] Ask questions about unclear code
- [ ] Praise good approaches
- [ ] Explain why changes are suggested

#### Don'ts ❌
- [ ] Don't approve without careful review
- [ ] Don't be overly critical
- [ ] Don't request unnecessary changes
- [ ] Don't approve just to move faster
- [ ] Don't block on personal preference (use standards)

### Example Good Review Comment

```
✅ Good comment (constructive):
"I'm wondering if we could simplify this by using the `useAPI` hook 
instead of calling axios directly? It would give us caching for free. 
Thoughts?"

❌ Bad comment (critical):
"This is inefficient. Obviously you should use useAPI here."

✅ Good comment (highlighting strength):
"I really like how you handled the error states here. Makes the 
component very robust. Well done!"
```

---

## Communication Standards

### Synchronous Communication (Chat/Slack)

**Use for**:
- Quick questions
- Status updates
- Urgent issues
- Casual discussion

**Example**:
```
"Hey team, I'm stuck on the API response format. Can anyone explain 
the pagination structure?"
```

### Asynchronous Communication (GitHub)

**Use for**:
- Code review feedback
- Feature discussions
- Technical decisions
- Documentation

**Example**:
```
[In PR comment]
"I suggest we add error handling for the 401 case here. Should we 
redirect to login or show a toast notification?"
```

### Documentation (README, ARCHITECTURE.md, etc.)

**Use for**:
- Design decisions and rationale
- How-to guides
- Architecture decisions
- Processes and standards

**Example**:
```
[In ARCHITECTURE.md]
"We chose React Query over SWR because:
1. Better TypeScript support
2. Stronger community
3. Advanced features like optimistic updates
4. Better integration with our API client"
```

### Escalation Path

1. **Try to resolve locally** - Work it out with the person
2. **Ask in team chat** - Get input from wider team
3. **Create GitHub issue** - If it affects architecture or multiple people
4. **Schedule sync meeting** - Only if truly urgent
5. **Escalate to lead** - If deadlocked

---

## Handling Disagreements

### Approach

1. **Assume good intent** - Person has good reasons
2. **Understand their perspective** - Ask "why do you think that?"
3. **Share your perspective** - "Here's why I think differently..."
4. **Look for middle ground** - "What if we did it this way?"
5. **Respect decision** - Senior dev/lead makes final call
6. **Move forward together** - Don't hold grudges

### Example

```
❌ Bad approach:
"Your way is wrong. We should use Redux."

✅ Good approach:
"I see why Zustand is simpler, but I'm worried about scaling 
when we have more complex state. What do you think about 
using Redux instead for this specific case? Or would Zustand 
work fine?"
```

---

## Knowledge Sharing

### Weekly

- [ ] Share learnings in team chat
- [ ] Help teammates with blockers
- [ ] Ask for code review early (before "done")

### Monthly

- [ ] Tech talk or discussion on interesting topic
- [ ] Code review roundup (what we learned)
- [ ] Process improvements discussion

### Best Practices

1. **Pair Programming**
   - When someone is stuck (45 min max)
   - When implementing complex feature
   - When onboarding new team member

2. **Code Review for Learning**
   - Read others' code
   - Ask why they made decisions
   - Suggest alternatives

3. **Documentation**
   - Write docs as if teaching
   - Include examples
   - Explain the "why"

4. **Mentorship**
   - Help junior devs
   - Be available for questions
   - Explain decisions, don't just approve

---

## Working with Different Time Zones

### Guidelines

- Respect others' time zones
- Use async communication by default
- Schedule meetings at reasonable time for all
- Document decisions for those not present

### Asynchronous First

- Code reviews can wait until next day
- Don't expect instant Slack responses
- Document in PR what needs urgent feedback
- Use GitHub notifications for urgent items

---

## Handling Mistakes

### When You Make a Mistake

1. **Own it immediately** - Don't hide or blame others
2. **Explain what happened** - What was the root cause?
3. **Fix it** - Make it right, or start fixing
4. **Prevent it next time** - Update process, add test, add doc
5. **Move forward** - Don't dwell on it

### Example

```
"I accidentally pushed to main without PR review. Here's what 
happened: [explanation]. I've reverted the commit. To prevent 
this, I'll enable branch protection. Sorry about that."
```

### When Someone Else Makes a Mistake

1. **Be kind** - Everyone makes mistakes
2. **Help fix it** - Don't just point out the problem
3. **Understand context** - Maybe we set them up to fail
4. **Improve process** - How can we prevent this?

---

## Onboarding New Team Members

### First Day

- [ ] Setup environment guide
- [ ] Show architecture overview
- [ ] Pair on a simple task
- [ ] Introduce to team members

### First Week

- [ ] Complete a small feature
- [ ] Understand CODING_STANDARDS.md
- [ ] Do code review on others' work
- [ ] Get familiar with modules

### First Month

- [ ] Complete a medium feature solo
- [ ] Present something to team
- [ ] Understand full system
- [ ] Feel comfortable asking questions

### What Helps Onboarding

- ✅ Pair programming
- ✅ Clear documentation
- ✅ Patient code reviews
- ✅ Regular check-ins
- ✅ Simple first tasks
- ✅ Access to senior developers

---

## Work-Life Balance

### Expectations

- **Normal hours**: 9-5 (or equivalent)
- **Overtime**: Exception, not rule
- **Flexible schedule**: Coordinate with team
- **Burnout prevention**: Speak up if overworked

### Guidelines

1. **Don't work late regularly**
   - If consistently working late, something's wrong
   - Talk to lead about workload

2. **Take time off**
   - Use your PTO
   - Let team know in advance
   - Document your work

3. **Respect others' time**
   - Don't Slack outside work hours
   - Don't expect responses after 6pm
   - Allow people to focus

4. **Mental health matters**
   - It's OK to not feel OK
   - Support is available
   - Speak up if struggling

---

## Decision Making

### Small Decisions (< 1 hour impact)
- **Owner**: Individual developer
- **Process**: Decide and implement
- **Notify**: Update PR, mention in standup

### Medium Decisions (1-2 day impact)
- **Owner**: Small team discussion
- **Process**: GitHub issue, async discussion, approval
- **Notify**: Email or standup

### Large Decisions (> 1 day impact, architectural)
- **Owner**: Senior dev / team lead
- **Process**: RFC (Request for Comments) in GitHub
- **Notify**: Team meeting if complex

### Example RFC Process

```
[GitHub Issue]

## Proposal: Switch from Redux to Zustand for state management

### Problem
Redux is verbose and hard to maintain for simple state needs.

### Solution
Use Zustand for global state management.

### Trade-offs
- Pro: 80% less boilerplate
- Con: Less devtools support
- Con: Smaller ecosystem

### Implementation Timeline
- Week 1: Migration plan
- Week 2-3: Gradual migration
- Week 4: Cleanup

### Feedback Requested
- Security implications?
- Performance impact?
- Team preferences?

---
[Team discusses in comments]
```

---

## Celebration & Recognition

### Celebrate Wins
- Ship a feature? 🎉
- Solve a hard problem? 👏
- Help someone learn? 🌟
- Find a bug early? 🏆

### Recognition

- **In Slack**: Publicly thank people for help
- **In PR**: Praise good code or approaches
- **In meetings**: Highlight contributions
- **Personally**: Say thank you directly

### Example

```
"Thanks @alice for the thorough code review. Your suggestion 
to use memoization cut render time in half. Much appreciated!"
```

---

## Conflict Resolution

### Level 1: Direct Conversation
- Talk to person one-on-one
- Be honest and kind
- Listen to understand

### Level 2: Involve Lead
- If not resolved, escalate to lead
- Lead facilitates conversation
- Look for compromise

### Level 3: Executive Review
- If still unresolved (rare)
- Executive reviews situation
- Makes final decision

### Principle
- Assume good intent
- Communicate clearly
- Work toward compromise
- Don't hold grudges
- Move forward professionally

---

## Performance & Growth

### Expectations

**For Everyone**:
- Do your best work
- Help teammates
- Improve continuously
- Raise issues early

**For Senior Devs**:
- Mentor junior developers
- Make architectural decisions
- Lead code reviews
- Raise team standards

**For Team Lead**:
- Unblock team members
- Make large decisions
- Manage workload
- Address conflicts

### Feedback

- **Annual reviews**: Formal evaluation
- **Code review comments**: Daily feedback
- **One-on-ones**: Monthly check-ins
- **Continuous**: Ask for feedback anytime

### Growth Opportunities

- Lead a new module
- Mentor a junior dev
- Attend conference
- Learn new technology
- Lead team discussion
- Improve documentation

---

## Remote/Hybrid Work

### Guidelines

- **Respect focus time** - Don't interrupt unless urgent
- **Document decisions** - Not everyone may see Slack
- **Record meetings** - For those who can't attend
- **Async first** - Assume people are offline
- **Video on for sync meetings** - Builds connection
- **Overcommunicate** - More is better than less

### Communication Tools

| Tool | Use For | Response Time |
|------|---------|---|
| Email | Non-urgent, decisions | Next day |
| Slack | Quick questions, status | Same day |
| PR Comments | Code feedback | Next day |
| GitHub Issues | Discussions, decisions | Next day |
| Video Calls | Urgent, complex | Immediate |

---

## Summary

### Team Expectations

1. **Write good code** - Follow standards
2. **Review thoroughly** - Give constructive feedback
3. **Communicate clearly** - Explain your thinking
4. **Help teammates** - Lift others up
5. **Own mistakes** - And fix them
6. **Respect everyone** - Be kind always
7. **Keep learning** - Stay sharp
8. **Balance life** - Don't burn out

### Team Success Metrics

- ✅ Code quality (ESLint, tests, standards)
- ✅ PR review turnaround (< 24 hours)
- ✅ Incident response (quick fixes)
- ✅ Knowledge sharing (docs, talks)
- ✅ Team satisfaction (feedback)
- ✅ Velocity (features shipped)
- ✅ Technical debt (proactively managed)

---

## Questions?

If you have questions about team guidelines:

1. Check this document
2. Ask in team chat
3. Reach out to team lead
4. Raise GitHub issue for process improvements

---

**Remember**: We're all here to build great software together. 
Be kind, communicate clearly, and have fun! 🚀

---

*Last Updated: 2026-06-14*  
*Maintained by: Vizfleet Team*
