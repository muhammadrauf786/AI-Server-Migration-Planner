# AI Server Migration Planner: Cloud Migration Interview Sketch

Node.js CLI sketch that interviews a user about servers, database, target cloud, and compliance, then drafts a Markdown migration report with a Mermaid diagram.

Full write-up: https://muhammadrauf.com/cloud-migration-planning-assessment-cutover-nodejs/

## Honest scope, read first

Checked on 2026-12-27 by static trace. The entry point and AI architect module contain escaped template literals and cannot load as committed. The test imports the broken architect module, uses Jest style globals, and the package test script runs it directly with Node instead of Jest. Jest is not declared, and there is no lockfile. Dependencies, the CLI, the model, and tests were not run.

Four answers are not a migration assessment. The interview collects free text server and database descriptions with defaults, a provider name with no region, and one compliance boolean that conflates HIPAA, GDPR, and SOC 2. There is no workload discovery, dependency mapping, utilisation, data change rate, network flow, identity, licensing, residency, cost estimate, RTO, RPO, downtime tolerance, wave plan, validation checklist, or rollback criteria. The mock report always returns AWS Auto Scaling, Application Load Balancer, and RDS for MySQL, even for Google Cloud or Azure, with no mock label and no phased cutover. Live mode sends infrastructure descriptions to an external model with no redaction or untrusted data boundary, then saves unvalidated Markdown. The report writer writes synchronously into the current directory with no atomic rename, permission control, or collision protection.

## What exists

- Four question terminal interview sketch
- Mock AWS architecture report with compliance paragraph switch
- Live model prompt requesting managed service mapping, controls, Mermaid diagram, and phased cutover
- Timestamped Markdown report writer
- Jest style architect test

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Server-Migration-Planner.git
cd AI-Server-Migration-Planner
npm install
npm start
```

Node.js 18 or newer is the intended baseline. The documented start command will fail until source syntax and the test runner are repaired.

## Safer workflow

1. Repair syntax, test runner, dependency declarations, and lockfile. Label mock output in terminal and report, and never return AWS services for another provider.
2. Replace free text defaults with structured inventory and discovery imports: workloads, owners, sizing, dependencies, integrations, certificates, jobs, and licences.
3. Collect constraints first: goal, budget, timeline, downtime, RTO, RPO, region, residency, data classes, compliance regime, identity, and connectivity.
4. Classify workloads, group dependencies into waves, pilot first, and record the reason for each migration pattern.
5. Validate provider services, region availability, sizing maths, and cost sources. Show assumptions beside recommendations.
6. Write cutover and rollback runbooks with replication thresholds, validation checks, owners, timings, and decision points.
7. Redact sensitive input, validate generated Markdown and Mermaid, scan for secrets, and require human approval before marking a plan final.

## Testing

Needed coverage: clean startup, correct Jest runner, provider specific mock output, structured inventory validation, compliance regime handling, Mermaid parsing, cost source checks, report permissions, and redaction.

## Limitations

- Entry point and architect module cannot load, wrong test runner, Jest undeclared, no lockfile
- Four answers only, defaults can silently become the plan
- Mock always AWS, unlabelled, no phased cutover, sizing, or cost
- Compliance is one boolean for three different regimes
- No discovery, dependency map, RTO, RPO, wave, validation, or rollback evidence
- Infrastructure text leaves the machine with no redaction; generated Markdown is unvalidated

## Contributing

See CONTRIBUTING.md. Synthetic infrastructure descriptions only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
