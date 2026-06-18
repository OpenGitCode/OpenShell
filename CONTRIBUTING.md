# Contributing to Zenith CLI 🌌

Thank you for your interest in contributing to **Zenith CLI**! As an elite AI terminal project by **OpenGit**, we maintain high standards for code quality, security, and user experience.

## 🚀 Getting Started

1.  **Fork the repository** on GitHub.
2.  **Clone your fork** locally.
3.  **Install dependencies**: `npm install`.
4.  **Create a new branch** for your feature or bugfix.

## 🛠 Development Workflow

*   **TypeScript**: All code must be written in TypeScript.
*   **Build**: Use `npm run build` to compile the project.
*   **Testing**: Ensure your changes don't break existing functionality.

## 🛡 Security First

Zenith CLI implements a Zero-Trust execution model. If you are adding a new tool:
1.  Ensure it passes through `isSensitivePath` and `isSafeCommand` if necessary.
2.  Always prioritize user confirmation for destructive actions.

## 📜 Code of Conduct

Please be respectful and professional in all interactions within the Zenith CLI community.

---
Developed with excellence by **OpenGit**
