# Contributing to MUSEEM

Thanks for helping the world become a classroom! 🎉 You don't need to be an AR developer: if you can write Markdown, you can build a world.

## Ways to contribute

| You want to… | Do this |
| :-- | :-- |
| 💡 Propose a new world | [Open a "New world" issue](../../issues/new?template=new-world.yml) |
| 🔍 Add knowledge about an object | Add a package to `worlds/<world>/contextual-learning/` |
| 🖐 Teach a hands-on skill | Add a package to `worlds/<world>/lessons/` |
| ✍️ Share content without Git | [Open a "Contribution" issue](../../issues/new?template=contribution.yml) and we'll package it |
| 🐛 Fix a mistake | Open a pull request, or [report it](../../issues/new?template=bug.yml) |

## Workflow

1. **Fork** the repository and create a branch: `git switch -c contribution/<world>-<topic>`
2. **Start from a sample**, for example `worlds/piano/lessons/c-major-chord`
3. **Write** `contribution.json` plus `knowledge.md` (contextual) or `instructions.md` (lesson)
4. **Validate**: `npm run validate` (Node 18+, no install needed)
5. **Open a pull request** and fill in the template

See the [authoring guide](docs/authoring-guide.md) and the [contribution format](docs/contribution-format.md).

## Review

Every pull request is checked by CI (`scripts/validate.mjs`) and reviewed by a maintainer for:

- ✅ **Accuracy**: reliable sources, uncertainty disclosed
- ♿ **Accessibility**: text alternatives, captions, nothing color-only or audio-only
- 🩺 **Safety**: health, fitness and safety-critical content needs `review.status: "approved"` from a qualified expert before release
- ©️ **Rights**: `rights_confirmed: true`, and third-party media credited

## Media

- One clear **primary** demonstration per step; add side or point-of-view angles only when they help.
- Short, well-lit clips. A still image is fine for static positions.
- Keep files small. Use Git LFS for large videos.

## Commit style

```
Add <World>: <experience title>
Fix <World>/<experience>: <what changed>
```

By contributing you agree to the [Code of Conduct](CODE_OF_CONDUCT.md) and to licensing your work under [MIT](LICENSE) (code) and [CC BY 4.0](CONTENT_LICENSE.md) (content).
