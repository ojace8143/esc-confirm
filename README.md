# esc-confim

A simple pi extension that asks you to confirm pressing escape so you don't accidentally cancel your prompts.

## installation
```
pi install npm:@ojace8143/esc-confim
```


```
pi install git:github.com/ojace8143/esc-confirm
```
```
```

## configuration
to configure: edit "TIMEOUT" in src/index.ts to change how long the confirmation prompt is active. default is 800ms.
```
```

## functionality
* first escape shows confirmation message.
* second escape input within the TIMOUT period cancels the prompt.
* confirmation expires automatically
* 

## notes and AI use
fully programmed by me. local LLM with pi was used, but only for chore tasks like npm dependency management, debugging, that sort of thing.
