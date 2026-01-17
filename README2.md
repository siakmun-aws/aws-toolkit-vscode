# AWS Toolkit for Visual Studio Code

## Project Overview

AWS Toolkit for Visual Studio Code is a VS Code extension that provides seamless integration with AWS services directly within the Visual Studio Code IDE. This open-source project enables developers to build, debug, and deploy applications on AWS without leaving their development environment.

## Key Features and Capabilities

### Amazon Q Integration
- **Inline Code Suggestions**: AI-powered code completion as you type
- **Chat Interface**: Generate code, explain code, and get answers to software development questions
- **Security Scanning**: Analyze and fix security vulnerabilities in your code
- **Code Transformation**: Upgrade and transform Java applications

### AWS Toolkit Features
- **AWS Authentication**: Connect using IAM credentials, IAM Identity Center (SSO), or AWS Builder ID
- **EC2 Integration**: Connect VS Code to EC2 instances and open terminals
- **CodeCatalyst**: Connect to Dev Environments for cloud-based development
- **Lambda Debugging**: Debug serverless Lambda functions using SAM CLI
- **CloudFormation/SAM Support**: Code completion and validation for SAM/CFN template.yaml files
- **ECS Support**: Open terminals on ECS tasks
- **CloudWatch Logs**: Search and browse log groups
- **S3 Browser**: Browse and manage S3 resources
- **Resource Explorer**: Browse various AWS resources directly from VS Code

## Technology Stack

- **TypeScript**: Primary programming language
- **Vue.js**: Frontend framework for webview components (Vue 3)
- **Node.js**: Runtime environment
- **Webpack**: Module bundler and build tool
- **VS Code Extension API**: Extension development platform

## Project Structure

This repository is organized as a **monorepo** with the following main packages:

```
aws-toolkit-vscode/
├── packages/
│   ├── amazonq/          # Amazon Q VS Code extension
│   ├── core/             # Core shared library for AWS IDE extensions
│   └── toolkit/          # AWS Toolkit VS Code extension
├── plugins/
│   └── eslint-plugin-aws-toolkits/  # Custom ESLint rules
├── scripts/              # Build and utility scripts
├── docs/                 # Documentation
└── designs/              # Design documents
```

### Package Details

- **amazonq**: The Amazon Q extension package providing AI-powered coding assistance
- **core**: Core library containing shared functionality used by both extensions
- **toolkit**: The AWS Toolkit extension package with AWS service integrations

## License

This project is distributed under the **Apache License, Version 2.0** (Apache-2.0).

See the [LICENSE](LICENSE) file for the full license text.
