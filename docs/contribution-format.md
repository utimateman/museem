# Contribution format

How a MUSEEM experience is packaged. The validator (`npm run validate`) checks every package against these rules; the full schema is in [`schemas/contribution.schema.json`](../schemas/contribution.schema.json).

## Proposed repository structure

```text
museem/
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE                        # Choose before public release
├── CONTENT_LICENSE.md             # Separate educational/media license
├── .github/
│   ├── pull_request_template.md
│   └── workflows/validate.yml     # Planned schema + reference checks
├── schemas/
│   └── contribution.schema.json
├── worlds/
│   ├── piano/
│   │   ├── world.json
│   │   ├── objects/
│   │   ├── contextual-learning/
│   │   │   └── sustain-pedal/
│   │   │       ├── contribution.json
│   │   │       └── knowledge.md
│   │   └── lessons/
│   │       └── c-major-chord/
│   │           ├── contribution.json
│   │           ├── instructions.md
│   │           └── media/
│   └── gym-bro/
│       ├── world.json
│       ├── objects/
│       ├── contextual-learning/
│       └── lessons/
└── studio/                        # Optional contributor-facing PWA
```

Each experience is a self-contained package. For portability, pair human-readable Markdown with structured JSON and relative media paths. Use stable identifiers for worlds and objects in the shared catalog; maintain a versioned ingestion mapping for existing Creator Studio exports.

## Sample contribution: Contextual Learning

`worlds/piano/contextual-learning/sustain-pedal/contribution.json`

```json
{
  "schema_version": 1,
  "world": {
    "id": "piano",
    "name": "Pianist's World"
  },
  "mode": "context",
  "contributor": "Example contributor",
  "rights_confirmed": true,
  "created_at": "2026-12-18T00:00:00Z",
  "objects": [
    {
      "kind": "existing",
      "object": "Sustain pedal",
      "description": "",
      "topic": "How the sustain pedal works",
      "domain": "Music theory, Physics",
      "knowledge": "The sustain pedal lifts the dampers on an acoustic piano, allowing strings to continue vibrating after the keys are released.",
      "anchor": "Sustain pedal",
      "interaction": "Play a note with and without pressing the sustain pedal. Listen for the difference.",
      "reference": [],
      "media": []
    }
  ]
}
```

`knowledge.md`

```markdown
# How the sustain pedal works

## What is it?
The sustain pedal lets notes continue sounding after you release the keys.

## How does it work?
On an acoustic piano, it raises the dampers from the strings, allowing them to continue vibrating.

## Try it yourself
Play the same note with and without pressing the pedal. Listen for the difference.

## Suggested AR guidance
Highlight the sustain pedal and explain its function. Provide the same explanation in text and audio when supported.
```

## Sample contribution: Hands-on Skill Learning

`worlds/piano/lessons/c-major-chord/contribution.json`

The following is a one-step lesson example. Replace the illustrative media descriptor with real, authorized footage before submitting, and calculate the actual file size from that footage.

```json
{
  "schema_version": 1,
  "world": {
    "id": "piano",
    "name": "Pianist's World"
  },
  "mode": "lesson",
  "contributor": "Example contributor",
  "rights_confirmed": true,
  "created_at": "2026-12-18T00:00:00Z",
  "lesson": {
    "title": "Play a C major chord",
    "objective": "Play C, E and G together with the right hand.",
    "difficulty": "Beginner",
    "duration": 5,
    "required": ["Piano"],
    "prerequisites": "Identify middle C.",
    "steps": [
      {
        "title": "Place your fingers and play C major",
        "instruction": "Place your thumb on C, middle finger on E and little finger on G. Press all three keys together.",
        "guidance": "Highlight C, E and G; optionally guide the corresponding fingers.",
        "success": "C, E and G sound together.",
        "mistakes": "Avoid unnecessary wrist tension.",
        "primary": [
          {
            "path": "media/step-1/primary/1-overhead.mp4",
            "name": "overhead.mp4",
            "type": "video/mp4",
            "bytes": 123456
          }
        ],
        "side": [],
        "pov": []
      }
    ]
  }
}
```

`instructions.md`

```markdown
# Play a C major chord

**Objective:** Play C, E and G together with the right hand.

## Step 1 — Place your fingers and play C major
- Place your thumb on C.
- Place your middle finger on E.
- Place your little finger on G.
- Press the three keys together.

**Success criteria:** C, E and G sound together.

**Suggested AR guidance:** Highlight the keys and provide optional haptic cues.

**Demonstration:** [Overhead view](media/step-1/primary/1-overhead.mp4)
```

AR guidance fields describe the contributor's intent; they do not guarantee automatic recognition, precise tracking or hardware actuation. Device-specific execution and assessment are handled by the learning runtime where implemented and validated.

Live versions of these samples are in [`worlds/piano`](../worlds/piano) and [`worlds/gym-bro`](../worlds/gym-bro).
