# AWS Extensions for Visual Studio Code

[![Coverage](https://img.shields.io/codecov/c/github/aws/aws-toolkit-vscode/master.svg)](https://codecov.io/gh/aws/aws-toolkit-vscode/branch/master)

## Overview

**AWS Extensions for Visual Studio Code** is a collection of open-source VS Code extensions that bring the power of Amazon Web Services directly into your editor. The project includes two primary extensions: **Amazon Q** and **AWS Toolkit**, each designed to streamline different aspects of cloud-native development.

We welcome contributions of all kinds, including issues, feature requests, code reviews, and pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

---

## Extensions

### Amazon Q for VS Code

[![Marketplace Version](https://img.shields.io/vscode-marketplace/v/AmazonWebServices.amazon-q-vscode.svg) ![Marketplace Downloads](https://img.shields.io/vscode-marketplace/d/AmazonWebServices.amazon-q-vscode.svg)](https://marketplace.visualstudio.com/items?itemName=AmazonWebServices.amazon-q-vscode)

[Amazon Q](https://aws.amazon.com/q/developer/) brings generative AI-powered assistance to your VS Code workflow. It helps you write code faster and understand your codebase more deeply.

**Key Features:**

- **Inline code suggestions** - Get real-time code completions as you type
- **AI-powered chat** - Ask Amazon Q to generate code, explain existing code, or answer software development questions
- **Security scanning** - Analyze and fix security vulnerabilities across your project
- **Java application upgrades** - Modernize and upgrade your Java applications with AI assistance

[View the Amazon Q project directory](https://github.com/aws/aws-toolkit-vscode/tree/master/packages/amazonq)

### AWS Toolkit for VS Code

[![Marketplace Version](https://img.shields.io/vscode-marketplace/v/AmazonWebServices.aws-toolkit-vscode.svg) ![Marketplace Downloads](https://img.shields.io/vscode-marketplace/d/AmazonWebServices.aws-toolkit-vscode.svg)](https://marketplace.visualstudio.com/items?itemName=AmazonWebServices.aws-toolkit-vscode)

AWS Toolkit connects your IDE directly to your AWS resources, making it easy to manage, debug, and interact with cloud services without leaving your editor.

**Key Features:**

- **Multiple authentication methods** - Connect with [IAM credentials](https://docs.aws.amazon.com/sdkref/latest/guide/access-users.html), [IAM Identity Center (SSO)](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html), or [AWS Builder ID](https://docs.aws.amazon.com/signin/latest/userguide/differences-aws_builder_id.html)
- **EC2 integration** - Connect VS Code to your EC2 instances and open terminal sessions
- **CodeCatalyst support** - Connect to your [CodeCatalyst](https://codecatalyst.aws/) Dev Environments
- **Lambda debugging** - Debug Lambda functions locally using [SAM CLI](https://github.com/aws/aws-sam-cli)
- **CloudFormation / SAM support** - Code completion and validation for SAM/CFN `template.yaml` files
- **ECS task management** - Open terminals on your ECS tasks
- **CloudWatch Logs** - Search and browse your CloudWatch Log Groups
- **Resource browser** - Browse and manage your AWS resources from the sidebar

[View the AWS Toolkit project directory](https://github.com/aws/aws-toolkit-vscode/tree/master/packages/toolkit)

---

## Getting Started

1. **Install the extension** from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=AmazonWebServices.aws-toolkit-vscode)
2. **Configure your credentials** using IAM, IAM Identity Center, or AWS Builder ID
3. **Explore your AWS resources** from the AWS Explorer sidebar panel

For detailed setup instructions, see the quick start guides linked in the Documentation section below.

---

## Documentation

| Resource | Link |
|----------|------|
| Amazon Q Quick Start | [VS Code Marketplace](https://marketplace.visualstudio.com/itemdetails?itemName=AmazonWebServices.amazon-q-vscode) |
| AWS Toolkit Quick Start | [VS Code Marketplace](https://marketplace.visualstudio.com/itemdetails?itemName=AmazonWebServices.aws-toolkit-vscode) |
| FAQ / Troubleshooting | [faq-credentials.md](./docs/faq-credentials.md) |
| User Guide | [AWS Toolkit for VS Code User Guide](https://docs.aws.amazon.com/console/toolkit-for-vscode/welcome) |
| AWS SDKs and Tools | [General Overview](https://docs.aws.amazon.com/sdkref/latest/guide/overview.html) |

---

## Feedback

We want your feedback! Here is how you can reach us:

- **Upvote** existing [feature requests](https://github.com/aws/aws-toolkit-vscode/issues?q=is%3Aissue+is%3Aopen+label%3Afeature-request+sort%3Areactions-%2B1-desc) (use the thumbs-up reaction)
- **Ask a question** by [opening a guidance request](https://github.com/aws/aws-toolkit-vscode/issues/new?labels=guidance&template=guidance_request.md)
- **Request a new feature** by [submitting a feature request](https://github.com/aws/aws-toolkit-vscode/issues/new?labels=feature-request&template=feature_request.md)
- **Report a bug** by [filing an issue](https://github.com/aws/aws-toolkit-vscode/issues/new?labels=bug&template=bug_report.md)
- **Contribute code** by [sending a pull request](CONTRIBUTING.md)

---

## Curl Results from https://docs.aws.amazon.com

The following output was obtained by running `curl -s https://docs.aws.amazon.com` from this environment.

### HTTP Response Headers

```
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 426052
Server: Server
Cache-Control: max-age=300
X-Frame-Options: SAMEORIGIN
Strict-Transport-Security: max-age=47304000; includeSubDomains
X-XSS-Protection: 1; mode=block
X-Content-Type-Options: nosniff
X-Cache: Hit from cloudfront
```

### Response Body (first 2000 characters)

The page is a client-side rendered single-page application. The raw HTML returned by curl contains minimal
visible content -- most of the page structure is encoded as URL-encoded XML inside a hidden input field
and rendered via JavaScript at runtime. Here is the beginning of the response:

```html
<!DOCTYPE html>
<html lang="en-us">
  <head>
    <meta charset="UTF-8">
    <meta name=viewport content="width=device-width,initial-scale=1">
    <meta name="service-name" content="Main Landing Page" />
    <meta name="guide-name" content="Landing Page" />
    <link rel='canonical' href='https://docs.aws.amazon.com/'/>
    <meta name="landing-page-locale" content="en_us" />
    <link rel="icon" type="image/ico" href="/assets/r/images/favicon.ico" />
    <link rel="shortcut icon" type="image/ico" href="/assets/r/images/favicon.ico" />
    <script defer src="/assets/r/awsdocs-main-landing-page.2.0.0.js"></script>
    <script id="awsc-panorama-bundle" type="text/javascript"
      src="https://prod.pa.cdn.uis.awsstatic.com/panorama-nav-init.js"
      data-config="{'appEntity':'aws-documentation','region':'us-east-1', 'service':'docs-home'}"
      defer></script>
  </head>
  <body class="awsdocs awsui">
    <input type="text" id="landing-page-xml" style="display: none;" value="..." />
    <div class="awsdocs-container"></div>
  </body>
</html>
```

> **Note:** The full response is 426,052 bytes of HTML. The bulk of the content is URL-encoded XML
> embedded in a hidden `<input>` element (`id="landing-page-xml"`), which the JavaScript application
> decodes and renders client-side. When decoded, the XML contains the page title
> "Welcome to AWS Documentation" along with links to documentation for all AWS services organized
> by category (Compute, Storage, Database, Networking, Machine Learning, Security, and more).

---

## License

This project and its subprojects (**AWS Toolkit for Visual Studio Code** and **Amazon Q for Visual Studio Code**) are distributed under the [Apache License, Version 2.0](https://www.apache.org/licenses/LICENSE-2.0).
