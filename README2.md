# Repository Summary: AWS Extensions for Visual Studio Code

## Overview

This repository (`aws-toolkit-vscode`) contains the source code for two official AWS extensions for Visual Studio Code:

1. **Amazon Q for VS Code** - A generative AI-powered coding assistant that helps developers build, operate, and transform software faster.
2. **AWS Toolkit for VS Code** - An extension that connects your IDE to AWS resources for cloud development workflows.

Both extensions are published to the [VS Code Marketplace](https://marketplace.visualstudio.com/) under the publisher **Amazon Web Services**.

## Project Architecture

The project is organized as a **TypeScript monorepo** using npm workspaces. The top-level structure is:

```
aws-toolkit-vscode/
├── packages/
│   ├── toolkit/        # AWS Toolkit VS Code extension
│   ├── amazonq/        # Amazon Q VS Code extension
│   └── core/           # Shared core library used by both extensions
├── plugins/
│   └── eslint-plugin-aws-toolkits/  # Custom ESLint rules for the project
├── scripts/            # Build and release automation scripts
├── src.gen/            # Auto-generated API clients (@amzn/ packages)
│   └── @amzn/
│       ├── amazon-q-developer-streaming-client/
│       └── codewhisperer-streaming/
└── docs/               # Developer documentation
```

### Key Packages

| Package | Name | Description |
|---------|------|-------------|
| `packages/toolkit` | `aws-toolkit-vscode` | The AWS Toolkit extension - provides IAM/SSO auth, Lambda debugging, SAM/CloudFormation support, EC2/ECS connectivity, CloudWatch logs, and resource browsing. |
| `packages/amazonq` | `amazon-q-vscode` (v1.63.0-SNAPSHOT) | The Amazon Q extension - provides inline code suggestions, AI chat, security scanning, and Java application upgrades. |
| `packages/core` | `aws-core-vscode` | Shared core library containing common utilities, authentication, CodeWhisperer integration, webview infrastructure, and service clients used by both extensions. |

### Generated Clients

Under `src.gen/@amzn/`, two auto-generated streaming API clients handle communication with AWS backend services:

- **`amazon-q-developer-streaming-client`** - Client for the Amazon Q Developer streaming API.
- **`codewhisperer-streaming`** - Client for the CodeWhisperer streaming API.

## Technology Stack

- **Language**: TypeScript
- **Runtime**: Node.js (with VS Code web mode support)
- **Build**: Webpack, npm workspaces
- **Testing**: Mocha (unit, integration, and E2E test suites)
- **Linting**: ESLint with custom project-specific rules
- **Code Formatting**: Prettier
- **Code Coverage**: c8 / Codecov
- **CI/CD**: GitHub Actions

## Development Setup

**Prerequisites**: VS Code, Node.js (latest), npm, TypeScript, Git.

```bash
git clone git@github.com:aws/aws-toolkit-vscode.git
cd aws-toolkit-vscode
npm install
```

The project must be opened using the `aws-toolkit-vscode.code-workspace` workspace file. Common commands:

- `npm run compile` - Build all packages
- `npm run watch` - Build with file watching
- `npm run test` - Run all test suites
- `npm run lint` - Lint all packages
- `npm run package` - Build VSIX release artifacts

## Extension Capabilities

### Amazon Q

- Inline code suggestions as you type
- AI-powered chat for code generation, explanation, and Q&A
- Security vulnerability analysis and remediation
- Java application modernization and upgrades

### AWS Toolkit

- Authentication via IAM credentials, IAM Identity Center (SSO), or AWS Builder ID
- Remote connection to EC2 instances
- CodeCatalyst Dev Environment support
- AWS Lambda debugging with SAM CLI
- SAM/CloudFormation template validation and autocomplete
- Terminal access to EC2 instances and ECS tasks
- CloudWatch Log Group search
- AWS resource browser (Explorer)

## License

This project is licensed under the [Apache License, Version 2.0](https://www.apache.org/licenses/LICENSE-2.0).
