# esc-confirm

a simple pi extension that asks you to confirm pressing escape so you don't accidentally cancel your prompts.

## installation

```
pi install git:github.com/ojace8143/esc-confirm
```
(trying to put it on npm but things are annoying)

## configuration
to configure: edit "TIMEOUT" in src/index.ts to change how long the confirmation prompt is active. default is 800ms.

## functionality
* first escape shows confirmation message.
* second escape input within the TIMEOUT period cancels the prompt.
* confirmation expires automatically

## notes and AI use
fully programmed by me. local LLM with pi was used, but only for chore tasks like npm dependency management, debugging, that sort of thing.
