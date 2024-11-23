const { generateArchitecture } = require('../src/ai_architect');

describe('AI Architect', () => {
    it('should explicitly mention compliance when requested', async () => {
        process.env.OPENAI_API_KEY = 'mock'; // Force mock
        const answers = {
            targetCloud: 'AWS',
            servers: '3 PHP Servers',
            database: '1 MySQL',
            requiresCompliance: true
        };
        
        const report = await generateArchitecture(answers);
        expect(report).toContain('HIPAA/GDPR Active');
        expect(report).toContain('AWS KMS');
    });

    it('should skip strict compliance when not requested', async () => {
        process.env.OPENAI_API_KEY = 'mock';
        const answers = {
            targetCloud: 'AWS',
            servers: '3 PHP Servers',
            database: '1 MySQL',
            requiresCompliance: false
        };
        
        const report = await generateArchitecture(answers);
        expect(report).not.toContain('HIPAA/GDPR Active');
    });
});
