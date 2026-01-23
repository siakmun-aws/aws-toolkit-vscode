# AWS Toolkit for VS Code

## Project Overview

AWS Toolkit for VS Code is an open-source project that provides Visual Studio Code extensions for connecting your IDE to Amazon Web Services. This repository contains two related VS Code extensions: **AWS Toolkit** and **Amazon Q for VS Code**.

## Purpose

The project aims to enhance the developer experience by providing seamless integration between Visual Studio Code and AWS services, enabling developers to:

- Connect to AWS resources directly from their IDE
- Leverage AI-powered coding assistance with Amazon Q
- Debug serverless applications locally
- Manage cloud resources without leaving the editor

## Main Features

### Amazon Q for VS Code
- **Inline Code Suggestions**: Get AI-powered code completions as you type
- **AI Chat Interface**: Chat with Amazon Q to generate code, get explanations, and ask questions about software development
- **Security Analysis**: Analyze and fix security vulnerabilities in your project
- **Java Application Upgrades**: Automate Java application upgrades with AI assistance

### AWS Toolkit
- **Authentication**: Connect with IAM credentials, IAM Identity Center (SSO), or AWS Builder ID
- **EC2 Integration**: Connect VS Code directly to EC2 instances
- **CodeCatalyst Dev Environments**: Work with CodeCatalyst Dev Environments
- **Lambda Debugging**: Debug Lambda functions locally using SAM CLI
- **SAM/CloudFormation Support**: Code completion and validation for SAM/CFN template files
- **Terminal Access**: Open terminal sessions on EC2 instances or ECS tasks
- **CloudWatch Integration**: Search and view CloudWatch Log Groups
- **Resource Browser**: Browse and manage AWS resources

## Repository Structure

This project is organized as a TypeScript monorepo with the following key directories:

```
aws-toolkit-vscode/
├── packages/
│   ├── core/           # Core shared library used by both extensions
│   ├── toolkit/        # AWS Toolkit extension source code
│   └── amazonq/        # Amazon Q extension source code
├── plugins/
│   └── eslint-plugin-aws-toolkits/  # Custom ESLint plugin
├── docs/               # Documentation files
│   ├── ARCHITECTURE.md
│   ├── CODE_GUIDELINES.md
│   └── ...
├── scripts/            # Build and utility scripts
├── buildspec/          # CI/CD build specifications
├── designs/            # Design documents
└── src.gen/            # Generated source code
```

### Package Details

- **`packages/core`**: The core library containing shared functionality, AWS SDK integrations, authentication logic, telemetry, and common utilities used by both extensions
- **`packages/toolkit`**: The AWS Toolkit extension package with features for AWS resource management, Lambda debugging, and cloud service integration
- **`packages/amazonq`**: The Amazon Q extension package providing AI-powered code suggestions, chat interface, and security scanning capabilities

## Technology Stack

| Category | Technologies |
|----------|-------------|
| **Language** | TypeScript |
| **Runtime** | Node.js |
| **Platform** | VS Code Extension API |
| **Frontend** | Vue.js (for webviews) |
| **Build Tools** | Webpack, npm workspaces |
| **Testing** | Mocha, Sinon, C8 (coverage) |
| **Linting** | ESLint, Prettier |
| **AWS SDKs** | AWS SDK v2 & v3 (@aws-sdk/*) |
| **Package Manager** | npm |

### Key Dependencies

- **VS Code API**: `^1.68.0`+
- **TypeScript**: `^5.0.4`
- **Webpack**: `^5.95.0`
- **Vue.js**: `^3.3.4`
- **AWS SDK**: Various @aws-sdk/* packages for service integrations

## Getting Started

### Prerequisites

- Visual Studio Code
- Node.js and npm (latest versions)
- Git

### Installation

```bash
# Clone the repository
git clone git@github.com:aws/aws-toolkit-vscode.git

# Navigate to the project directory
cd aws-toolkit-vscode

# Install dependencies
npm install
```

### Development

Open the project using the workspace file:

1. Run `File: Open Workspace from File...` in VS Code
2. Select `aws-toolkit-vscode.code-workspace`
3. Press `F5` to launch the extension in debug mode

### Build Commands

```bash
# Build the project
npm run compile

# Watch for changes
npm run watch

# Create release package (VSIX)
npm run package

# Run linter
npm run lint

# Run tests
npm run test
```

## Documentation

- [Architecture Overview](./docs/arch_overview.md)
- [Code Guidelines](./docs/CODE_GUIDELINES.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [FAQ - Credentials](./docs/faq-credentials.md)
- [User Guide](https://docs.aws.amazon.com/console/toolkit-for-vscode/welcome)

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on how to:

- Set up your development environment
- Submit pull requests
- Report issues
- Request features

## License

This project is distributed under the **Apache License, Version 2.0**.

See the [LICENSE](./LICENSE) file for the full license text, or visit:
https://www.apache.org/licenses/LICENSE-2.0

---

For more information, visit:
- [AWS Toolkit Marketplace](https://marketplace.visualstudio.com/items?itemName=AmazonWebServices.aws-toolkit-vscode)
- [Amazon Q Marketplace](https://marketplace.visualstudio.com/items?itemName=AmazonWebServices.amazon-q-vscode)
