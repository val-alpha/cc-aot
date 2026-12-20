# Additional Round Check: Hidden Features & Artifacts

Hasil pencarian fitur tersembunyi dan artifact sisa di binary Claude Code v2.1.337.

## Hidden Commands

| Command | Status |
|---------|--------|
| stub | Found (1 command with isHidden: true) |

## Permission Modes

6 permission modes ditemukan:
- `default`
- `acceptEdits`
- `bypassPermissions`
- `dontAsk`
- `auto`
- `plan`

## Protected Folders

3 functions untuk folder protection:
- `isProtectedHiddenFolder`
- `isProtectedHiddenHomeEntry`
- `isProtectedHiddenName`

## Skill Overrides

- `edit-skill-overrides` command found (3 references)
- Skill override mechanism exists

## Deprecated Commands

23 deprecated references ditemukan, termasuk:
- `temperature` deprecated for this model
- Deprecated alias for --environment
- Deprecated alias for --cloud
- "moved to /config" commands (isHidden: true)
- "use task_id instead"

## Feature Flags (tengu_*)

**1695 unique tengu flags** ditemukan di extracted chunks (dari total 5067 di binary).

Sample flags:
- tengu_aborted_tool_call_abandoned
- tengu_abundant_clock, tengu_abundant_heron, tengu_abundant_karp
- tengu_adaptive_axolotl
- tengu_advisor_* (multiple advisor flags)
- tengu_agent_color_set, tengu_agent_flag, tengu_agent_memory_loaded

## Hidden/Unreleased Strings

2 hidden strings found related to:
- CLI help configuration with hidden commands
- Row ID filtering

## Hidden Features Search Results

| Category | Chunks Found |
|----------|--------------|
| Easter egg | 40 |
| Cheat code | 52 |
| Debug mode | 48 |
| Test mode | 176 |
| Dev mode | 130 |
| Admin mode | 43 |
| Unlock | 12 |
| Bypass | 74 |
| Override | 134 |

## Leftover Artifacts

| Artifact | Chunks Found |
|----------|--------------|
| TODO/FIXME | 12 |
| Debug log | 48 |
| Test data | 140 |
| Mock data | 22 |
| Stub | 24 |
| Placeholder | 63 |
| Deprecated | 31 |
| Legacy | 49 |

## Unreleased/Beta Features

| Category | Chunks Found |
|----------|--------------|
| Beta | 59 |
| Experimental | 23 |
| Alpha | 4 |
| Preview | 51 |
| Canary | 3 |
| Nightly | 1 |

## Internal/Debug Strings

| Category | Chunks Found |
|----------|--------------|
| Internal | 94 |
| Private | 48 |
| Internal API | 24 |
| Hidden API | 16 |
| System only | 68 |

## Unusual Strings

**724 unusual strings** found, termasuk:
- Credential detection ("named like a credential")
- Proxy authentication ("Proxy Authentication Required")
- Work secret validation ("Invalid work secret")
- Skill creation controls
- Hidden command configurations

## Kesimpulan

1. **Hidden commands**: Ada command dengan `isHidden: true` (termasuk yang "moved to /config")
2. **Permission modes**: 6 mode lengkap (default, acceptEdits, bypassPermissions, dontAsk, auto, plan)
3. **Protected folders**: 3 fungsi proteksi folder hidden
4. **Skill overrides**: Command `edit-skill-overrides` ada
5. **Deprecated**: 23 referensi deprecated commands
6. **Feature flags**: 1695 tengu flags di chunks (5067 total di binary)
7. **Unreleased features**: Beta (59), Experimental (23), Preview (51), Canary (3), Nightly (1)
8. **Artifacts**: TODO (12), Debug log (48), Test data (140), Mock (22), Stub (24)

Tidak ditemukan easter egg atau "god mode" yang sebenarnya - yang ditemukan adalah feature flag names dengan bird/animal names (tengu_fennel_godwit, etc.).
