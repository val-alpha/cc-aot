# Rounds 11-20: Deep Analysis Results

Results of 10 search rounds with deep analysis approach (not just counting).

## ROUND11: Function Body Extraction

**Method**: Extract complete function bodies from chunks with brace matching.

**Findings**: Chunk `chunk-0e0855hr.js` contains 73 functions, 11 successfully extracted completely.

Example functions:
- `X()` -- Monotonic/wall clock time getter
- `le(s,d,u,c)` -- HTTP transport with timeout handling
- `ce(s,d)`, `Ue()`, `xe()` -- Event processing
- `Z(s)`, `T(s)`, `ue()` -- State management

**Conclusion**: There is a transport/communication layer (likely MCP or IPC).

## ROUND12: UI Components Analysis

**Found**: 50 chunks contain UI component references.

Components: Button, Input, Select, Progress, Svg, Fragment, hoverOf, autoFocus

## ROUND13: Configuration Schemas

**Found**: 38 chunks contain schema definitions.

Patterns: `schema`, `properties`, `required`, JSON Schema structures

## ROUND14: Error Messages Context

**Found**: 203 error messages with context.

Sample errors:
- "Your final reply must contain the markdown report..."
- "ultraplan: unexpected error"
- "RemoteAgentTask archive failed"
- "coordinator Bash read-only check threw"

## ROUND15: Prompt Templates

**Found**: 55 chunks contain prompt templates.

## ROUND16: Tool Definitions

**Found**: 83 chunks contain tool definitions.

## ROUND17: Model Configurations

**Found**: 63 chunks contain model configurations.

## ROUND18: Session Management

**Found**: 112 chunks contain session management logic.

## ROUND19: Plugin System

**Found**: 84 chunks contain plugin system references.

## ROUND20: Unexplored Features

**New features discovered**:

### ultraplan
- `ultraplan` sessions
- Browser-based ultraplan
- ultraplan archive functionality
- Cloud session implementation

### coordinator
- Coordinator pattern for sub-agents
- Bash read-only checks
- Task coordination

### side_question
- Side question mechanism
- Host answer handling
- Timeout management

## Statistics

| Round | Chunks Found | Key Finding |
|-------|-------------|-------------|
| 1 | 1 chunk (73 functions) | Transport layer functions |
| 2 | 50 chunks | UI components |
| 3 | 38 chunks | Config schemas |
| 4 | 203 errors | Error messages |
| 5 | 55 chunks | Prompt templates |
| 6 | 83 chunks | Tool definitions |
| 7 | 63 chunks | Model configs |
| 8 | 112 chunks | Session management |
| 9 | 84 chunks | Plugin system |
| 10 | Multiple | ultraplan, coordinator, side_question |

## File References

- `chunks/chunk-0e0855hr.js` -- Function body extraction
- `chunks/chunk-q2dgppk1.js` -- ultraplan, error messages
- `chunks/chunk-apz0aezr.js` -- Workflow loading (from Task 2)
