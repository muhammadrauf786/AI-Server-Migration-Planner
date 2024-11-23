const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

async function generateArchitecture(answers) {
    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        return \`# Cloud Migration Strategy

## Architecture Mapping
- **Web Servers:** Migrate the legacy servers to an Auto Scaling Group behind an Application Load Balancer (ALB).
- **Database:** Migrate the bare-metal MySQL server to Amazon RDS for MySQL with Multi-AZ enabled.

## Security & Compliance
\${answers.requiresCompliance ? '⚠️ **HIPAA/GDPR Active:** All EBS volumes and RDS instances MUST be encrypted using AWS KMS. Network traffic must flow through Private Subnets.' : 'Standard VPC security groups apply.'}

## Mermaid Diagram
\`\`\`mermaid
graph TD;
    Client-->ALB;
    ALB-->EC2_AutoScaling;
    EC2_AutoScaling-->RDS_Master;
\`\`\`
\`;
    }

    const systemPrompt = \`You are an Enterprise Cloud Architect.
    The user will provide details about their on-premise infrastructure.
    You must design a modern cloud architecture for the requested provider.
    
    Requirements:
    1. Map legacy components to Managed Cloud Services (e.g., Cron -> EventBridge, Bare Metal DB -> RDS/Cloud SQL).
    2. If the user specified Compliance Requirements (HIPAA/GDPR), you MUST explicitly mandate Encryption at Rest (KMS), Private Subnets, and stringent IAM roles.
    3. Include a Mermaid.js diagram block representing the new topology.
    4. Provide a phased cut-over strategy (e.g., Phase 1: DB replication, Phase 2: App deployment, Phase 3: DNS flip).\`;

    const promptData = \`
    Target Cloud: \${answers.targetCloud}
    App Servers: \${answers.servers}
    Databases: \${answers.database}
    Compliance Required: \${answers.requiresCompliance ? 'YES (HIPAA/GDPR/SOC2)' : 'NO'}
    \`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: promptData }
            ],
            temperature: 0.2,
        });

        return response.choices[0].message.content.trim();
    } catch (error) {
        throw new Error(\`AI Architecture Generation failed: \${error.message}\`);
    }
}

module.exports = { generateArchitecture };
