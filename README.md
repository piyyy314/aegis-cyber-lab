# Aegis Cyber Lab Portal

A React/Vite portal for configuring a local cybersecurity and quantum-computing research workspace. The current application provides a workspace provisioner, QE-BIM simulation interface, dependency/library reference, and generated setup guidance.

## Repository

```bash
git clone https://github.com/piyyy314/aegis-cyber-lab.git
cd aegis-cyber-lab
```

## Prerequisites

- Node.js 22 or later
- npm
- Python 3 for optional local lab tooling

## Run the portal

```bash
npm install
npm run dev
```

The Vite development server listens on port 3000.

## Validate and build

```bash
npm run lint
npm run build
npm run preview
```

## Current application areas

- **Workspace provisioner:** selects local workspace folders and generates setup guidance.
- **QE-BIM:** quantum/engineering simulation workspace interface.
- **Dependency library:** browsable reference list of research and security tooling.
- **Reference:** supporting setup and usage material.

## AI Studio / Gemini integration status

The repository metadata and `.env.example` mention a server-side Gemini capability, but the current source tree does not contain a `GoogleGenAI` invocation or a Gemini server endpoint. Do not assume that `GEMINI_API_KEY` is currently used by the application. Treat Gemini integration as planned/unverified until a server-side route, authentication boundary, usage limits, and integration tests are implemented.

## Safety and scope

This portal is a workspace-planning and simulation interface. A library entry or generated setup command is not proof that a tool is installed, that a quantum device is connected, or that a security control is operational. Review generated commands before running them, use isolated lab environments, and do not store real credentials or private keys in the repository.

## License

No root license is currently present. Reuse and redistribution terms have not yet been declared; do not assume the code is MIT or Apache-2.0 licensed.
