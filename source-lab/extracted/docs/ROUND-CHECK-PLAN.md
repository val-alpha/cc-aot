# Round Check Plan: Batch 5 (Rounds 101-110)

Based on gap analysis from deep research verification, batch 5 should focus on unverified features.

## Gap Summary

| Gap | Official Documentation | Binary Finding | Priority |
|-----|----------------------|----------------|----------|
| Ultracode vs Ultraplan | `/effort ultracode` setting | "ultraplan" in 10 chunks | HIGH |
| Ultracode Keyword | `ultracode` keyword in prompt | Not found | HIGH |
| Agent View | `claude agents` command | "agent view" references | MEDIUM |
| Agent Teams | Lead agent supervising peers | "coordinator" pattern | MEDIUM |
| Projects | Cloud-based conversations | "projects" references | MEDIUM |
| /workflows Command | Progress view | Workflow loader found | MEDIUM |
| Remote Control | Phone/browser control | "remote" references | LOW |

## Round Check Plan

### ROUND101-ULTRACODE

**Focus**: Verify ultraplan = ultracode?

**Search patterns**:
- `ultracode` (exact)
- `ultraplan` (already found)
- Variations: `ultra_code`, `ultra-code`, `UltraCode`
- Context around "ultraplan" references

**Expected**: Determine if ultraplan in binary = ultracode in documentation.

### ROUND102-AGENTVIEW

**Focus**: Agent view feature.

**Search patterns**:
- `agent view`, `agentView`, `agent_view`
- `claude agents` command
- Agent view UI components

**Expected**: Extract agent view implementation.

### ROUND103-TEAMS

**Focus**: Agent teams and coordinator pattern.

**Search patterns**:
- `agent teams`, `agentTeams`, `agent_teams`
- `coordinator` deep dive
- Lead agent pattern
- Team member coordination

**Expected**: Verify coordinator = agent teams lead?

### ROUND104-PROJECTS

**Focus**: Projects feature (cloud-based conversations).

**Search patterns**:
- `projects`, `Projects`, `PROJECTS`
- Cloud session management
- Thread management
- Remote Control integration

**Expected**: Extract projects implementation.

### ROUND105-WORKFLOWS

**Focus**: `/workflows` command and progress view.

**Search patterns**:
- `/workflows` command
- Workflow progress view
- Workflow status tracking
- Workflow save as command

**Expected**: Extract workflows UI and management.

### ROUND106-REMOTECONTROL

**Focus**: Remote Control features.

**Search patterns**:
- `remote control`, `RemoteControl`
- Phone/browser control
- Remote session management

**Expected**: Extract Remote Control implementation.

### ROUND107-KEYWORDS

**Focus**: Keyword triggers.

**Search patterns**:
- `ultracode` keyword
- Other trigger keywords
- Keyword highlighting
- Backtick escape mechanism

**Expected**: Find keyword trigger mechanism.

### ROUND108-SETTINGS

**Focus**: Settings schema and /config options.

**Search patterns**:
- Settings schema
- `/config` options
- Setting keys and values
- Configuration management

**Expected**: Extract settings system.

### ROUND109-SLASHCOMMANDS

**Focus**: All slash commands.

**Search patterns**:
- `/deep-research`
- `/workflows`
- `/effort`
- `/model`
- `/config`
- All `/` commands

**Expected**: Extract complete slash command list.

### ROUND110-REMAINING

**Focus**: Areas not yet covered.

**Search patterns**:
- Any remaining unexplored chunks
- Cross-reference with documentation
- Gap filling

**Expected**: Complete coverage.

## Success Criteria

Batch 5 succeeds if:
1. Ultraplan = Ultracode verified (or distinguished)
2. Agent View implementation extracted
3. Agent Teams / Coordinator relationship clear
4. Projects feature analyzed
5. /workflows command understood
6. Remote Control analyzed
7. Keyword trigger mechanism found
8. Settings system extracted
9. Complete slash command list obtained
10. All gaps from official documentation covered
