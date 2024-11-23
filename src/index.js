#!/usr/bin/env node
const chalk = require('chalk');
const { runInterview } = require('./cli_prompts');
const { generateArchitecture } = require('./ai_architect');
const { saveReport } = require('./report_generator');

async function main() {
    console.log(chalk.cyan.bold("\\n🌩️  AI Server Migration Planner 🌩️\\n"));
    
    try {
        // 1. Interactive Interview
        const answers = await runInterview();
        console.log(chalk.gray("\\nGathering requirements..."));

        // 2. AI Architecture
        console.log(chalk.gray("Consulting with AI Cloud Architect..."));
        const markdownReport = await generateArchitecture(answers);

        // 3. Save Report
        const fileName = \`Migration_Plan_\${Date.now()}.md\`;
        saveReport(fileName, markdownReport);
        
        console.log(chalk.green.bold(\`\\n✅ Success! Migration strategy saved to \${fileName}\\n\`));
    } catch (error) {
        console.error(chalk.red.bold("\\n❌ Fatal Error:"), error.message, "\\n");
        process.exit(1);
    }
}

main();
