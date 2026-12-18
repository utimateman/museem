# Authoring guide

## Two learning modes

### Contextual Learning

**Discover the knowledge behind what you see.**

A contextual experience connects a physical object or component to a learning topic. Contributors explain what the object is, how it works, why it matters and what a learner can explore.

Example: In Pianist's World, a learner looks at a sustain pedal and discovers its purpose and the physics behind sustained sound.

### Hands-on Skill Learning

**Learn how to do something in the physical world.**

A lesson provides a sequence of actions, visual demonstrations, observable success criteria and optional guidance hints. These can be used to design visual, audio or haptic assistance for a supported learning device.

Example: In Pianist's World, a learner practices a C major chord using guidance on key selection and finger placement.

## Contribution steps

You do not need to be an AR developer or write code to contribute educational content.

1. Choose an existing world or propose a new one.
2. Choose **Contextual Learning** or **Hands-on Skill Learning**.
3. Create the experience using the proposed Creator Studio workflow or author the files directly in Markdown and JSON.
4. Attach relevant images, demonstrations or other educational assets that you have permission to share.
5. Submit your contribution for review through a pull request (or an eventual Creator Studio submission workflow).
6. Once reviewed and approved, the experience can be integrated into a compatible learning engine.

### What to include

| Contextual contribution | Lesson contribution |
| --- | --- |
| World and physical object | World and lesson title |
| Learning topic and knowledge domain | Objective, difficulty and duration |
| Markdown explanation | Required objects and prerequisites |
| Optional reference images | Ordered steps with instructions |
| Suggested interaction and AR target | Primary demonstration per step |
| Optional supporting media | Success criteria and optional alternate views |

### Demonstrating physical skills

For each lesson step, choose one primary demonstration that shows the action clearly. Add other perspectives only when useful:

- **Primary view:** The angle that best communicates the action (for piano, an overhead view of the hands and keys).
- **Alternative/side view:** Useful for posture, joint positioning or difficult details.
- **Learner's point of view:** Shows what the learner should see during the action.

Prefer short, well-lit clips that clearly show the start and end of an action. A still image can be sufficient for static positions. Include accessible text instructions and captions or transcripts when relevant. These recordings are instructional references, not calibrated motion-capture data.
