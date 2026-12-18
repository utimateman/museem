# Architecture

## Creator Studio (proposed PWA)

The Creator Studio is intended to make submissions accessible to people who do not use GitHub or write JSON.

```mermaid
flowchart LR
    A[Contributor] --> B[Choose a learning world]
    B --> C{Learning mode}
    C --> D[Objects and contextual knowledge]
    C --> E[Steps and demonstrations]
    D --> F[Preview and export]
    E --> F
    F --> G[Maintainer review]
    G --> H[Versioned world catalog]
```

The MVP should support:

- Existing worlds and new world proposals.
- Dynamic contextual-object and hands-on-lesson forms.
- Image/video attachments and optional multiple demonstration angles.
- Local drafts, Markdown preview and export of a ZIP with `contribution.json`, Markdown and referenced media.
- Responsive layouts and offline app-shell support where the browser allows it.

Future iterations can add account management, a shared catalog, direct submissions, moderation, accessibility controls, and contributor attribution. A GitHub pull request integration should only be enabled after authentication and authorization are in place.

## How the ecosystem fits together

```mermaid
flowchart TD
    A[Community contributors] --> B[Creator Studio or pull request]
    B --> C[Review and validation]
    C --> D[Versioned learning world catalog]
    D --> E[Local processing layer]
    E --> F[Hands-on skill learning engine]
    E --> G[Contextual learning engine]
    F <--> H[Internal AI engine]
    G <--> H
    F <--> I[Human interface layer]
    G <--> I
    I <--> J[Glasses module: camera and speaker]
    I <--> K[Haptic glove]
```

The architectural direction is local-first: learning content is separate from device-specific implementation. Hardware support may evolve without rewriting every learning world. The current repository is intended for educational content and its authoring tools, not raw user recordings or private learner telemetry.
