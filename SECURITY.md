# Security Policy - Zenith CLI 🛡️

At **OpenGit**, we take the security of Zenith CLI very seriously. As an AI-powered terminal assistant with system-level access, maintaining a secure execution environment is our top priority.

## Supported Versions

Only the latest stable version of Zenith CLI is supported for security updates.

| Version | Supported          |
| ------- | ------------------ |
| v2.5.x  | ✅ YES             |
| < v2.5  | ❌ NO              |

## Reporting a Vulnerability

If you discover a security vulnerability, please **do not open a public issue**. Instead, follow these steps:

1.  Send an email to `security@opengit.org` (hypothetical) or contact the core maintainers privately.
2.  Include a detailed description of the vulnerability and steps to reproduce it.
3.  We will acknowledge your report within 48 hours and provide a timeline for a fix.

## Our Security Model

*   **Zero-Trust**: No command is executed without validation.
*   **Path Isolation**: Sensitive system files are blocked by default.
*   **Manual Confirmation**: High-risk actions always require explicit user approval (`Y/N`).
*   **Log Privacy**: Temporary execution logs are automatically purged.

---
**Zenith CLI** - Secure by Design, Powered by OpenGit.
