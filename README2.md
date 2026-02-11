# AWS Toolkit for Visual Studio Code - Repository Summary

## Overview

This repository contains the source code for **AWS Extensions for Visual Studio Code**, an open-source project that provides two VS Code extensions for integrating with Amazon Web Services:

1. **Amazon Q** - A generative AI-powered assistant for software development
2. **AWS Toolkit** - A comprehensive extension for connecting VS Code to AWS resources

The project is licensed under the **Apache License, Version 2.0**.

## Repository Architecture

The codebase is organized as a **TypeScript monorepo** using npm workspaces, with the following top-level structure:

### Packages (npm workspaces)

| Package | Name | Description |
|---------|------|-------------|
| `packages/core` | `aws-core-vscode` | Shared core library used by all AWS IDE extensions. Contains the bulk of the business logic, including modules for Amazon Q, CodeWhisperer, authentication, webviews, and shared utilities. |
| `packages/toolkit` | AWS Toolkit extension | The VS Code extension for AWS resource management (Lambda, SAM, CloudFormation, EC2, ECS, CloudWatch, CodeCatalyst, etc.). |
| `packages/amazonq` | `amazon-q-vscode` | The VS Code extension for Amazon Q, providing AI-powered code suggestions, chat, security scanning, and Java application upgrades. |

### Other Key Directories

| Directory | Purpose |
|-----------|---------|
| `plugins/eslint-plugin-aws-toolkits` | Custom ESLint plugin with project-specific linting rules (e.g., no console.log, no banned usages, no string exec for child processes). |
| `src.gen/@amzn/` | Auto-generated AWS SDK streaming clients for CodeWhisperer and Amazon Q Developer. |
| `scripts/` | Build and release automation scripts (packaging, changelog generation, icon generation, release creation, etc.). |
| `docs/` | Developer documentation including architecture guides, FAQs, and troubleshooting. |

## Key Features

### Amazon Q Extension
- Inline code suggestions as you type
- AI-powered chat for code generation and explanation
- Security vulnerability analysis and remediation
- Java application upgrade assistance
- Feature development, documentation generation, and test generation capabilities

### AWS Toolkit Extension
- Authentication via IAM credentials, IAM Identity Center (SSO), or AWS Builder ID
- EC2 instance connectivity
- CodeCatalyst Dev Environment support
- Lambda function debugging with SAM CLI
- SAM/CloudFormation template autocomplete and validation
- Terminal access for EC2 instances and ECS tasks
- CloudWatch log search
- AWS resource browsing

## Technology Stack

- **Language:** TypeScript
- **Runtime:** Node.js
- **Build System:** Webpack + npm workspaces
- **Testing:** Mocha (unit, integration, and E2E tests)
- **Linting:** ESLint with custom rules + Prettier
- **UI Framework:** Vue.js (for webview components)
- **IDE Target:** VS Code (desktop and web)
- **Minimum VS Code Version:** 1.83.0

## Development

### Prerequisites
- Visual Studio Code
- Node.js and npm (latest)
- TypeScript
- Git
- (Optional) AWS SAM CLI, Docker

### Quick Start
```bash
git clone git@github.com:aws/aws-toolkit-vscode.git
cd aws-toolkit-vscode
npm install
npm run compile
```

### Common Commands
| Command | Description |
|---------|-------------|
| `npm run compile` | Build all packages |
| `npm run test` | Run all tests |
| `npm run lint` | Lint all packages |
| `npm run package` | Build release VSIX artifacts |
| `npm run clean` | Clean build artifacts |
| `npm run reset` | Clean everything and reinstall |

## Contributing

The project welcomes contributions including issues, feature requests, code reviews, and pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines on setup, building, testing, and submitting changes.
