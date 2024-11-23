const inquirer = require('inquirer');

async function runInterview() {
    const questions = [
        {
            type: 'input',
            name: 'servers',
            message: 'Describe your current web/app servers (e.g., 5 PHP servers, 2 Node.js instances):',
            default: '3 Ubuntu Apache servers running PHP'
        },
        {
            type: 'input',
            name: 'database',
            message: 'Describe your current database layer (e.g., 1 MySQL Master, 500GB):',
            default: '1 MySQL server (bare metal), 100GB data'
        },
        {
            type: 'list',
            name: 'targetCloud',
            message: 'Which Cloud Provider are you migrating to?',
            choices: ['AWS', 'Google Cloud (GCP)', 'Microsoft Azure']
        },
        {
            type: 'confirm',
            name: 'requiresCompliance',
            message: 'Do you have strict data compliance requirements (HIPAA, GDPR, SOC2)?',
            default: false
        }
    ];

    return inquirer.prompt(questions);
}

module.exports = { runInterview };
