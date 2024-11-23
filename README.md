# AI Server Migration Planner

An interactive DevOps Consulting tool for SysAdmins and Cloud Architects. Transitioning from On-Premises to AWS/GCP/Azure can be daunting. This tool interviews you about your legacy stack and uses an AI Architect to generate a comprehensive Cloud Migration Strategy.

## Features
- **Interactive Interview:** Uses `inquirer` to gather exact specifications, including compliance requirements (HIPAA/GDPR).
- **AI Architecture Mapping:** Translates legacy servers (e.g., bare-metal MySQL, raw cron jobs) into managed cloud equivalents (RDS, EventBridge).
- **Markdown Report Generation:** Outputs a comprehensive phased migration plan, complete with Mermaid.js architecture diagrams.

## Installation
\`\`\`bash
npm install -g .
\`\`\`

## Usage
Set your `OPENAI_API_KEY` in your environment, then run:
\`\`\`bash
ai-migration
\`\`\`

**Author:** Muhammad Rauf
