# AWS Toolkit for Visual Studio Code - Technical Overview

## What is this Repository?

This repository contains the **AWS Toolkit for Visual Studio Code**, a comprehensive collection of Visual Studio Code extensions that integrate AWS services and AI-powered development tools directly into the IDE. The project produces two primary extensions:

1. **Amazon Q** - An AI-powered coding assistant that provides inline code suggestions, intelligent chat capabilities, security vulnerability scanning, and code transformation features
2. **AWS Toolkit** - A complete toolkit for working with AWS services including Lambda debugging, S3 file management, CloudWatch Logs, CloudFormation templates, CodeCatalyst Dev Environments, and EC2 instance connectivity

Both extensions are available on the [Visual Studio Code Marketplace](https://marketplace.visualstudio.com/) and share a common core library to maximize code reuse and consistency.

## Repository Structure

This is a **TypeScript monorepo** managed with [npm workspaces](https://docs.npmjs.com/cli/v8/using-npm/workspaces), consisting of three main packages and supporting infrastructure:

### Main Packages

#### 📦 `packages/core/`
The **core library** (`aws-core-vscode`) contains the majority of shared functionality used by both extensions:

- **Authentication & Identity**: IAM credentials, IAM Identity Center (SSO), AWS Builder ID authentication mechanisms
- **AWS Service Integrations**: CloudFormation, Lambda, S3, CloudWatch, ECR, ECS, IoT, Redshift, Step Functions, Schemas, and more
- **Amazon Q Features**: 
  - Code completion and inline suggestions
  - AI-powered chat interface
  - Security vulnerability scanning (Amazon Q Scan)
  - Code transformation (Gumby)
  - Feature development assistance
  - Documentation generation
  - Test generation
- **CodeWhisperer Integration**: Legacy code suggestion functionality
- **Shared Utilities**: Telemetry, logging, error handling, UI components, webview management
- **Testing Infrastructure**: Test fixtures, test runners, and helpers

The core library is designed to be environment-agnostic, with separate implementations for Node.js desktop environments and Web browser environments.

#### 📦 `packages/amazonq/`
The **Amazon Q extension** (`amazon-q-vscode`) - a standalone VS Code extension featuring:

- **AI-Powered Code Suggestions**: Real-time inline code completions as you type
- **Interactive Chat**: Conversational AI for code generation, explanations, and software development questions
- **Security Scanning**: Identifies vulnerabilities in Python, TypeScript, JavaScript, Java, C#, Go, Ruby, PHP, Kotlin, Shell, SQL, Terraform, and CloudFormation
- **Code Transformation**: Automated Java version upgrades and application modernization
- **Reference Tracking**: Logs code suggestions from licensed sources
- **Workspace Indexing**: Optional workspace-aware code completion with GPU acceleration support

This package depends on `packages/core/` and packages it as a separate `.vsix` extension file.

#### 📦 `packages/toolkit/`
The **AWS Toolkit extension** (`aws-toolkit-vscode`) - a comprehensive AWS integration featuring:

- **AWS Explorer**: Browse and manage AWS resources directly in VS Code
- **Lambda Development**: Debug Lambda functions locally using AWS SAM CLI
- **CloudFormation Support**: Autocomplete and validation for SAM/CFN template files
- **EC2 & ECS Integration**: Open terminal sessions on EC2 instances and ECS tasks
- **CloudWatch Logs**: Search and stream log groups
- **S3 File System**: Browse and edit S3 objects as virtual files
- **CodeCatalyst**: Connect to CodeCatalyst Dev Environments
- **Application Composer**: Visual infrastructure design tool
- **Step Functions**: Visualize and manage state machines
- **EventBridge Schemas**: Browse and download AWS event schemas

This package also depends on `packages/core/` and is packaged separately.

### Supporting Infrastructure

#### `plugins/eslint-plugin-aws-toolkits/`
Custom ESLint plugin providing project-specific linting rules and code quality checks.

#### `scripts/`
Build automation and development scripts written in TypeScript:
- `clean.ts` - Cleanup build artifacts
- `package.ts` - Create `.vsix` extension packages
- `generateIcons.ts` - Generate icon fonts
- `generateSettings.ts` - Generate settings documentation
- `newChange.ts` - Create changelog entries
- `createRelease.ts` - Automate release workflows

#### `src.gen/@amzn/`
Generated code for AWS service clients and streaming protocols:
- `codewhisperer-streaming` - CodeWhisperer streaming client
- `amazon-q-developer-streaming-client` - Amazon Q streaming client

## Technology Stack

### Core Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **TypeScript** | 5.0.4 | Primary programming language |
| **Node.js** | Node 16+ (target: ES2021) | Runtime environment |
| **VS Code API** | 1.68.0+ | Extension host platform |
| **npm** | 10.1.0+ | Package management |

### Build & Bundling

| Tool | Purpose |
|------|---------|
| **Webpack** | Module bundling and optimization |
| **esbuild** | Fast TypeScript compilation and minification |
| **ts-node** | TypeScript script execution |
| **webpack-dev-server** | Hot reload during development |

### Frontend Technologies

| Technology | Purpose |
|------------|---------|
| **Vue.js** | Webview UI components (login flows, dashboards, chat interfaces) |
| **vue-loader** | Vue single-file component processing |
| **CSS/SASS** | Styling (including Mynah UI components) |
| **Webview API** | VS Code webview integration |

### Testing & Quality

| Tool | Purpose |
|------|---------|
| **@vscode/test-electron** | Integration testing in VS Code environment |
| **@vscode/test-web** | Web mode testing |
| **c8** | Code coverage reporting |
| **Playwright** | E2E browser testing |
| **ESLint** | Linting with TypeScript support |
| **Prettier** | Code formatting |

### AWS & Streaming

| Technology | Purpose |
|------------|---------|
| **AWS SDK** | AWS service integrations |
| **vscode-nls** | Internationalization (i18n) |
| **SAM CLI** | Lambda local debugging |
| **Custom streaming clients** | Real-time AI model communication |

### Development Tools

| Tool | Purpose |
|------|---------|
| **Husky** | Git hooks for code quality |
| **pretty-quick** | Fast Prettier formatting on changed files |
| **CircularDependencyPlugin** | Detect circular dependencies |
| **@vscode/vsce** | Extension packaging |

## Key Features by Package

### Amazon Q Features
- ✨ **Inline Code Suggestions**: Context-aware code completions (Alt+C)
- 💬 **AI Chat**: Ask questions, generate code, explain existing code
- 🔒 **Security Scans**: Detect vulnerabilities and suggest fixes
- 🔄 **Code Transformation**: Upgrade Java versions automatically
- 📝 **Code Reference Log**: Track suggestions from licensed sources
- 🧪 **Unit Test Generation**: AI-generated test cases
- 📚 **Documentation Generation**: Automated code documentation
- 🎯 **Workspace Indexing**: Local code context awareness (optional, GPU-accelerated)

### AWS Toolkit Features
- 🔐 **Multi-Auth Support**: IAM credentials, SSO, Builder ID
- 🌲 **AWS Explorer**: Tree view of Lambda, S3, CloudWatch, CloudFormation, ECR, ECS, IoT resources
- 🐛 **SAM Debugging**: Local Lambda function debugging with breakpoints
- 📁 **S3 File System**: Virtual filesystem for S3 buckets
- 🖥️ **Remote Access**: SSH to EC2 instances, exec into ECS containers
- 📊 **CloudWatch Integration**: Live log streaming and search
- 🎨 **Application Composer**: Visual drag-and-drop infrastructure designer
- ⚡ **Step Functions**: Visualize state machine execution
- 🏗️ **CloudFormation**: Schema validation and autocomplete for templates
- 🚀 **CodeCatalyst**: Connect to cloud-based Dev Environments
- 🔔 **EventBridge Schemas**: Browse AWS event catalogs

## Development Setup and Architecture

### Monorepo Architecture

The project uses **npm workspaces** for monorepo management with the following workspace configuration:

```json
{
  "workspaces": [
    "packages/core/src/web",
    "packages/*",
    "plugins/*"
  ]
}
```

### Project Organization

```
aws-toolkit-vscode/
├── packages/
│   ├── core/              # Shared core library
│   │   ├── src/
│   │   │   ├── shared/    # Common utilities
│   │   │   ├── auth/      # Authentication
│   │   │   ├── amazonq/   # Amazon Q features
│   │   │   ├── codewhisperer/ # CodeWhisperer
│   │   │   ├── awsService/    # AWS integrations
│   │   │   ├── web/       # Web mode specific code
│   │   │   └── ...
│   │   └── package.json
│   ├── amazonq/           # Amazon Q extension
│   │   ├── src/
│   │   └── package.json
│   └── toolkit/           # AWS Toolkit extension
│       ├── src/
│       └── package.json
├── plugins/
│   └── eslint-plugin-aws-toolkits/
├── scripts/               # Build and automation scripts
├── src.gen/@amzn/        # Generated AWS clients
├── buildspec/            # AWS CodeBuild specs
├── docs/                 # Architecture and guides
└── package.json          # Root workspace config
```

### Environment Support

The codebase supports multiple execution environments:

| Environment | Description | Entry Point |
|-------------|-------------|-------------|
| **Node.js** | Desktop VS Code | `extensionNode.ts` |
| **Web** | Browser-based VS Code | `extensionWeb.ts` |
| **Web Shared** | Common web code | `extensionWebShared.ts` |

**Naming Convention** for environment-specific code:
- `common` files - Work in any environment
- `node/` folders - Node.js exclusive code
- `web/` folders - Browser exclusive code
- `shared/` folder - Reusable utilities

### Build Process

#### Development Build
```bash
npm install              # Install all workspace dependencies
npm run compile          # Compile TypeScript to JavaScript
npm run watch           # Watch mode for development
```

#### Production Build
```bash
npm run vscode:prepublish  # Full production build with webpack
npm run package           # Create .vsix extension files
```

#### Testing
```bash
npm run test             # Run unit tests across all packages
npm run testInteg       # Run integration tests
npm run testE2E         # Run end-to-end tests
npm run testWeb         # Run web mode tests
```

### Key Architectural Patterns

#### 1. **Commands Pattern**
All VS Code commands use a centralized [Commands abstraction](./packages/core/src/shared/vscode/commands2.ts) for:
- Consistent error handling
- Automatic telemetry
- Logging
- Input validation

#### 2. **Telemetry**
Comprehensive telemetry using `@aws-toolkits/telemetry` for:
- Feature usage tracking
- Performance monitoring
- Error reporting
- User experience metrics

#### 3. **Webview Architecture**
Vue.js-based webviews for rich UI components:
- Login/authentication flows
- Chat interfaces
- Security scan results
- Transformation hub
- Settings panels

#### 4. **Extension Activation**
Both extensions use `onStartupFinished` activation to minimize VS Code startup impact, with lazy loading for heavy features.

#### 5. **Configuration Management**
Settings are generated and type-safe using `generateSettings.ts` script, with separate configurations for Amazon Q and AWS Toolkit.

## Testing Strategy

- **Unit Tests**: Fast, isolated tests for business logic
- **Integration Tests**: Tests requiring VS Code API
- **E2E Tests**: Complete user workflows (Playwright)
- **Web Tests**: Browser environment validation
- **Coverage**: c8 code coverage reporting

## Build Artifacts

### Distribution Files
- `dist/` - Compiled JavaScript and assets (per package)
- `*.vsix` - Installable VS Code extension packages
- `coverage/` - Test coverage reports (hoisted to root)

### Generated Files
- Icon fonts from SVG sources
- Settings JSON schemas
- Debug configuration types
- Localization bundles (via vscode-nls)

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run compile` | Compile all packages |
| `npm run clean` | Remove build artifacts |
| `npm run lint` | Run ESLint across packages |
| `npm run lintfix` | Auto-fix linting issues |
| `npm run test` | Run all tests |
| `npm run package` | Build .vsix files |
| `npm run reset` | Clean and reinstall |

## Contributing

This is an open-source project welcoming contributions including:
- 🐛 Bug reports and fixes
- ✨ New feature implementations
- 📖 Documentation improvements
- 🧪 Test coverage enhancements
- 🔍 Code reviews

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed guidelines.

## Resources

- **GitHub Repository**: https://github.com/aws/aws-toolkit-vscode
- **Issue Tracker**: https://github.com/aws/aws-toolkit-vscode/issues
- **Marketplace**:
  - [Amazon Q Extension](https://marketplace.visualstudio.com/items?itemName=AmazonWebServices.amazon-q-vscode)
  - [AWS Toolkit Extension](https://marketplace.visualstudio.com/items?itemName=AmazonWebServices.aws-toolkit-vscode)
- **Documentation**:
  - [User Guide](https://docs.aws.amazon.com/console/toolkit-for-vscode/welcome)
  - [Architecture Docs](./docs/ARCHITECTURE.md)
  - [Code Guidelines](./docs/CODE_GUIDELINES.md)
  - [Build Instructions](./docs/build.md)

## License

Apache-2.0 - See [LICENSE](./LICENSE) for full details.
