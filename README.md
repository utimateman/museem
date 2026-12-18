<p align="center">
  <img src="assets/banner.svg" alt="MUSEEM — open learning worlds for AR, AI and wearables" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-5fd4ff?style=for-the-badge&logo=opensourceinitiative&logoColor=white"></a>
  <a href="CONTENT_LICENSE.md"><img alt="Content: CC BY 4.0" src="https://img.shields.io/badge/Content-CC%20BY%204.0-7dffa8?style=for-the-badge&logo=creativecommons&logoColor=white"></a>
  <a href="CONTRIBUTING.md"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-ffe08a?style=for-the-badge&logo=github&logoColor=white"></a>
  <a href="CODE_OF_CONDUCT.md"><img alt="Code of conduct" src="https://img.shields.io/badge/Code%20of%20Conduct-yes-ff8fb1?style=for-the-badge"></a>
</p>
<p align="center">
  <img alt="Open Source" src="https://img.shields.io/badge/Open%20Source-%E2%9D%A4-c49bff?style=flat-square&logo=opensourceinitiative&logoColor=white">
  <img alt="Augmented Reality" src="https://img.shields.io/badge/AR-ready-5fd4ff?style=flat-square">
  <img alt="On-device AI" src="https://img.shields.io/badge/AI-on--device-7dffa8?style=flat-square">
  <img alt="Wearables" src="https://img.shields.io/badge/Wearables-glasses%20%C2%B7%20glove-ffe08a?style=flat-square">
  <img alt="Markdown + JSON" src="https://img.shields.io/badge/Format-Markdown%20%2B%20JSON-9fb3cc?style=flat-square&logo=markdown&logoColor=white">
  <img alt="JSON Schema" src="https://img.shields.io/badge/JSON%20Schema-2020--12-9fb3cc?style=flat-square&logo=json&logoColor=white">
  <img alt="Node 18+" src="https://img.shields.io/badge/Node-18%2B-9fb3cc?style=flat-square&logo=nodedotjs&logoColor=white">
  <img alt="Status: prototype" src="https://img.shields.io/badge/Status-prototype-c49bff?style=flat-square">
</p>

<p align="center">
  <b>The world is the classroom.</b> MUSEEM is a community-built library of <i>learning worlds</i>:<br>
  point a camera at a piano, a gym, or your lunch, and the things around you start teaching.
</p>

<p align="center">
  <a href="#-explore-the-worlds">Worlds</a> ·
  <a href="#-how-it-works">How it works</a> ·
  <a href="#-contribute-in-5-minutes">Contribute</a> ·
  <a href="docs/">Docs</a> ·
  <a href="#-roadmap">Roadmap</a>
</p>

---

## ✨ Why MUSEEM

| 🌍 **Learn in the real world** | 🧑‍🏫 **Anyone can teach** | 🔌 **Content ≠ device** |
| :-- | :-- | :-- |
| Knowledge appears on the objects you already use, through a phone, smart glasses or a haptic glove. | Teachers, experts and hobbyists publish worlds in Markdown + JSON. No AR or coding skills needed. | One open format runs on any compatible learning engine, so hardware can evolve without rewriting content. |

## 🗺 Explore the worlds

| World | 🔍 Contextual learning | 🖐 Hands-on learning | Status |
| :-- | :-- | :-- | :-: |
| 🎹 **[Pianist's World](worlds/piano)** | What the sustain pedal does, and the physics of sound | Play a C major chord, with guided finger placement | 🟢 Live |
| 💪 **[Gym Bro's World](worlds/gym-bro)** | Hold up food: green = fuel, red = sugar crash | Your first bodyweight squat | 🟢 Live |
| 🛠 **Engineer's World** | How machines and components work | Step-by-step technical tasks | 🟡 Proposed |
| 🧳 **Traveler's World** | History and stories behind landmarks | Useful real-world activities | 🟡 Proposed |
| ➕ **Your World** | The knowledge behind *your* domain | The skill *you* love | [Start one →](../../issues/new?template=new-world.yml) |

## 🧠 Two ways to learn

<table>
<tr>
<td width="50%" valign="top">

### 🔍 Contextual Learning
**Discover the knowledge behind what you see.**

Link a physical object to what it is, how it works and why it matters.

> *Look at a sustain pedal → learn how dampers let strings ring.*

</td>
<td width="50%" valign="top">

### 🖐 Hands-on Skill Learning
**Learn to do something in the physical world.**

Ordered steps, demonstrations, success criteria and optional AR, voice or haptic guidance.

> *Place fingers 1-3-5 → play your first C major chord.*

</td>
</tr>
</table>

## ⚙️ How it works

```mermaid
flowchart LR
    A["👩‍🏫 Community<br/>contributors"] --> B["📝 Creator Studio<br/>or pull request"]
    B --> C["✅ Review &<br/>validation"]
    C --> D[("📚 Versioned<br/>world catalog")]
    D --> E["🧠 Learning engines<br/>contextual · hands-on"]
    E <--> F["🤖 On-device AI"]
    E <--> G["👓 Glasses · 📱 Phone · 🧤 Haptic glove"]
```

**Local-first by design.** Learning content lives here. Recognition, guidance and device control run in the learning runtime, close to the learner. [Read the architecture →](docs/architecture.md)

## 📦 What a world looks like

```text
worlds/piano/
├── world.json                       # the world: name, status, supported devices
├── objects/sustain-pedal.json       # stable ids for real-world objects
├── contextual-learning/
│   └── sustain-pedal/
│       ├── contribution.json        # structured metadata (validated in CI)
│       └── knowledge.md             # the explanation, in plain Markdown
└── lessons/
    └── c-major-chord/
        ├── contribution.json
        ├── instructions.md
        └── media/step-1/primary/    # one clear demonstration per step
```

Every experience is a **self-contained package**: human-readable Markdown + machine-readable JSON + relative media. [Full format →](docs/contribution-format.md)

## 🚀 Contribute in 5 minutes

```bash
git clone https://github.com/<your-username>/museem.git && cd museem
git switch -c contribution/piano-g-major

cp -r worlds/piano/lessons/c-major-chord worlds/piano/lessons/g-major-chord   # start from a sample
# ...edit contribution.json and instructions.md...

npm run validate        # schema, media and safety checks (no install needed)
git commit -am "Add Pianist's World: G major chord lesson" && git push -u origin HEAD
```

Then open a pull request. A maintainer reviews it for accuracy, accessibility and safety. **Not a developer?** [Open a contribution issue](../../issues/new?template=contribution.yml) and we'll help you package it.

📖 [Authoring guide](docs/authoring-guide.md) · 📐 [Contribution format](docs/contribution-format.md) · 🤝 [Contributing](CONTRIBUTING.md)

## 🛡 Built responsibly

| | |
| :-- | :-- |
| 🔒 **Privacy** | No personal data, private recordings or unconsented bystanders in content. |
| ♿ **Accessibility** | Text alternatives, captions, never color-only, audio-only or haptic-only guidance. |
| 🩺 **Safety** | Health, fitness and safety-critical content requires expert review before release. |
| 📚 **Accuracy** | Cite reliable sources and disclose uncertainty. |
| ©️ **Rights** | Only original or properly licensed media, with creators credited. |

[Full guidelines →](docs/responsible-contributions.md)

## 🧭 Roadmap

- [x] Open contribution format: Markdown + JSON packages
- [x] First worlds: 🎹 Pianist and 💪 Gym Bro
- [x] Validator and CI checks for every pull request
- [ ] 📝 Creator Studio PWA for no-code authoring
- [ ] 🌐 Shared world catalog with versioned releases
- [ ] 🧤 More device adapters and accessibility profiles
- [ ] 🤝 Institutional partnerships and creator attribution

## 📄 License

[![License: MIT](https://img.shields.io/badge/License-MIT-5fd4ff.svg)](LICENSE) [![Content: CC BY 4.0](https://img.shields.io/badge/Content-CC%20BY%204.0-7dffa8.svg)](CONTENT_LICENSE.md)

Code is released under the [MIT License](LICENSE). Original educational content is released under [CC BY 4.0](CONTENT_LICENSE.md). Third-party media keeps its own terms.

<p align="center">
  <br>
  <b>Start with an object you're curious about, or a skill you love, and share it with the world.</b><br>
  <sub>Made with 💛 at an MIT hackathon · <a href="LICENSE">MIT License</a> · <a href="CONTRIBUTING.md">Join us</a></sub>
</p>
