# Compliance readiness summary: ledgerly-api

> **This is a readiness signal. It is not an audit opinion, an attestation, or a certification.**
> It reports what the source code of one repository proves about a fixed list of checks.
> Only an independent auditor can conclude that a control is met.

`ledgerly-api` at commit `f184955ff3df` · run-1, 2026-12-13 · compliance-audit 0.1.0

**40 checks: 12 verified, 12 failed, 16 inconclusive.**

| Framework | Controls | Assessed from code | Verified | Failed | Inconclusive | Outside the repository | No check yet |
|---|---:|---:|---:|---:|---:|---:|---:|
| SOC 2 (Trust Services Criteria) | 33 | 7 | 0 | 5 | 2 | 26 | 0 |
| ISO/IEC 27001:2022 (Annex A) | 93 | 24 | 2 | 14 | 8 | 68 | 1 |
| FedRAMP 20x (Key Security Indicators) | 46 | 18 | 2 | 9 | 7 | 21 | 7 |

A control takes the weakest verdict of its checks, so one failed check fails every control it maps to. Controls outside the repository are not failures. `coverage.csv` lists every control.

## Failed (12)

### [ACC-001](REPORT.md#acc-001) · Every non-public route requires authentication

src/server.js starts the app from createApp() in src/app.js, which mounts four routers. requireAuth (src/middleware/auth.js) rejects missing or invalid bearer tokens with 401 and is passed on the /api/users and /api/invoices mounts, but the /api/admin/reports mount has no middleware, and src/routes/admin-reports.js applies none itself. […]

- Evidence: `src/app.js:15-18`, `src/routes/admin-reports.js:8-13`, `src/routes/admin-reports.js:20-23`, and 1 more, 1 search that found nothing
- Fix: In src/app.js mount the router with authentication: app.use('/api/admin/reports', requireAuth, requireRole('admin'), adminReports); (import requireRole from ./middleware/auth), and add a test that an unauthenticated request to it gets 401.
- Controls: SOC 2: CC6.1 · ISO 27001: A.8.5, A.8.3 · FedRAMP 20x: KSI-IAM-ELP

### [ACC-002](REPORT.md#acc-002) · Privileged routes enforce authorization

The admin reports router is mounted in src/app.js with neither requireAuth nor requireRole, and its two handlers query invoices and users across all organizations with no org filter and no role or ownership check, so organization-wide data is reachable by anyone. requireRole is defined and exported in src/middleware/auth.js but is never called anywhere. […]

- Evidence: `src/app.js:18`, `src/routes/admin-reports.js:10-13`, `src/routes/admin-reports.js:22`, and 3 more, 1 search that found nothing
- Fix: Mount the router as app.use('/api/admin/reports', requireAuth, requireRole('admin'), adminReports) in src/app.js so both report routes require an authenticated caller holding the admin role.
- Controls: SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.3, A.8.2 · FedRAMP 20x: KSI-IAM-ELP

### [BCK-002](REPORT.md#bck-002) · Stored objects are protected against accidental deletion

infra/main.tf declares one bucket, aws_s3_bucket.receipts (ledgerly-prod-receipts), and README.md states that the service keeps receipts in S3, so the bucket holds application data. The only resources attached to it are aws_s3_bucket_server_side_encryption_configuration.receipts and aws_s3_bucket_public_access_block.receipts. […]

- Evidence: `infra/main.tf:46-48`, `README.md:3`, 2 searches that found nothing
- Fix: Add an aws_s3_bucket_versioning resource for aws_s3_bucket.receipts with versioning_configuration { status = "Enabled" } in infra/main.tf (or cover the bucket with replication or an AWS Backup plan declared in the tree).
- Controls: SOC 2: A1.2 · ISO 27001: A.8.13 · FedRAMP 20x: KSI-RPL-ABO

### [BCK-003](REPORT.md#bck-003) · Production data stores are redundant across zones

The only database in infra/main.tf is aws_db_instance.main with identifier ledgerly-prod, which marks it as production. The resource block (lines 29-44) does not set multi_az, and for aws_db_instance the default is a single instance in a single availability zone. No read replica (replicate_source_db), no aws_rds_cluster and no other standby is declared anywhere in the tree. […]

- Evidence: `infra/main.tf:29-44`, 2 searches that found nothing
- Fix: Set multi_az = true on aws_db_instance.main in infra/main.tf.
- Controls: SOC 2: A1.2 · ISO 27001: A.8.14 · FedRAMP 20x: KSI-CNA-OFA

### [DAT-001](REPORT.md#dat-001) · A deletion path exists for user data

The application stores personal data: src/routes/users.js writes email and name into the users table (PUT /api/users/me) and src/routes/admin-reports.js reads id, email, name and org_id from it. Every route mounted in src/app.js was read (health, users, invoices, admin-reports); they issue only SELECT and INSERT ... ON CONFLICT DO UPDATE statements. […]

- Evidence: `src/routes/users.js:27-31`, `src/app.js:15-18`, 2 searches that found nothing
- Fix: Add an authenticated deletion path (for example DELETE /api/users/me in src/routes/users.js, plus an organisation-level equivalent) that removes or irreversibly anonymises the users row (email, name) and the related personal data in every other store, including the user's or tenant's objects in the receipts bucket.
- Controls: SOC 2: C1.2, P4.3 · ISO 27001: A.8.10 · FedRAMP 20x: KSI-SVC-RUD

### [DAT-002](REPORT.md#dat-002) · Retention limits are enforced on stored data

infra/main.tf declares two stores that accumulate personal or confidential data: the RDS instance ledgerly-prod, which holds the users table (email, name) and invoices written by src/routes, and the S3 bucket ledgerly-prod-receipts, which README.md says holds receipts. The bucket has only encryption and public-access-block resources; there is no aws_s3_bucket_lifecycle_configuration or lifecycle rule. […]

- Evidence: `infra/main.tf:46-48`, `README.md:3`, `infra/main.tf:40`, 2 searches that found nothing
- Fix: Add an aws_s3_bucket_lifecycle_configuration for aws_s3_bucket.receipts with an expiration matching the retention period for receipts, and add a scheduled clean-up job (or time-to-live) for personal data in the users table that is no longer needed.
- Controls: SOC 2: C1.2, P4.2 · ISO 27001: A.8.10

### [LOG-001](REPORT.md#log-001) · Security-relevant actions are recorded in an audit log

The application has exactly two log calls: the startup message in src/server.js and console.error(err) in the 500 error handler in src/app.js. requireAuth in src/middleware/auth.js returns 401 on a missing or invalid bearer token on both branches without writing any record, so authentication failures are not logged. […]

- Evidence: `src/middleware/auth.js:8-18`, `src/app.js:18`, `src/routes/admin-reports.js:20-27`, 2 searches that found nothing
- Fix: Add a structured log call (actor or 'anonymous', action, path, outcome, time) to both 401 branches of requireAuth and the 403 branch of requireRole, and put requireAuth plus an audit-logging middleware in front of /api/admin/reports so each admin request writes a record that names req.user.sub and the report accessed.
- Controls: SOC 2: CC7.2 · ISO 27001: A.8.15 · FedRAMP 20x: KSI-MLA-LET

### [LOG-004](REPORT.md#log-004) · Alerts are defined for security and availability signals

The tree holds the production workload (the Express API in src/) and its production infrastructure (infra/main.tf: the ledgerly-prod RDS instance and the ledgerly-prod-receipts bucket) and defines no alert of any kind. […]

- Evidence: `infra/main.tf:29-30`, `package.json:11-15`, 2 searches that found nothing
- Fix: Add to infra/main.tf an aws_sns_topic with a subscription to the on-call destination and at least one aws_cloudwatch_metric_alarm with alarm_actions pointing at it that covers the production workload's availability or errors (for example RDS CPU/free storage/connections for ledgerly-prod and the API's 5xx rate).
- Controls: SOC 2: CC7.2 · ISO 27001: A.8.16 · FedRAMP 20x: KSI-MLA-RVL

### [SDL-002](REPORT.md#sdl-002) · Static security analysis runs in CI

The only CI workflow, .github/workflows/ci.yml, has a single job that checks out, sets up Node, and runs `npm ci` and `npm test`; no step runs a static analysis tool and nothing is uploaded to code scanning. package.json has no lint or scan script and no security lint dependency, and there is no CodeQL, Semgrep, Sonar or ESLint configuration anywhere in the tree. […]

- Evidence: `.github/workflows/ci.yml:12-22`, `package.json:7-18`, 4 searches that found nothing
- Fix: Add a job to .github/workflows/ci.yml (or a separate workflow triggered by pull_request to main) that runs a static analysis tool with security rules over the JavaScript code, for example github/codeql-action init/analyze with `languages: javascript` and `security-events: write`, or Semgrep with a security ruleset […]
- Controls: SOC 2: CC8.1 · ISO 27001: A.8.29, A.8.28 · FedRAMP 20x: KSI-CMT-VTD

### [SEC-003](REPORT.md#sec-003) · Secret scanning guards the repository

No secret scanning tool is configured anywhere in the tree. The only CI workflow, .github/workflows/ci.yml, has a single job that checks out, installs and runs npm test; package.json has only start and test scripts and no hook tooling; there is no pre-commit, husky or lefthook configuration and no scanner config file. […]

- Evidence: `.github/workflows/ci.yml:12-22`, `package.json:7-10`, 3 searches that found nothing
- Fix: Add a secret scanning step to .github/workflows/ci.yml that runs on every pull request and push and fails the job on a finding (for example a gitleaks step without continue-on-error), and add a .gitignore that excludes .env files, key files, *.tfvars and Terraform state.
- Controls: SOC 2: CC6.1 · ISO 27001: A.8.12, A.5.17

### [VUL-001](REPORT.md#vul-001) · Dependency updates are automated and versions are locked

The repository uses two package ecosystems: npm (package.json, with a committed package-lock.json) and Terraform (infra/main.tf, which pins the hashicorp/aws provider with a range constraint). […]

- Evidence: `.github/workflows/ci.yml:3-7`, `.github/workflows/ci.yml:21-22`, `infra/main.tf:3-8`, 4 searches that found nothing
- Fix: Add .github/dependabot.yml with update entries for the npm ecosystem (directory /) and the terraform ecosystem (directory /infra), and commit infra/.terraform.lock.hcl generated by terraform init.
- Controls: SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON

### [VUL-003](REPORT.md#vul-003) · Infrastructure code is scanned for misconfiguration

The tree contains infrastructure code in infra/main.tf (an AWS KMS key, an RDS instance and S3 resources). The only CI workflow, .github/workflows/ci.yml, has a single job `test` whose run steps are `npm ci` and `npm test`; no step runs tfsec, Checkov, Trivy, Terrascan, KICS or any other misconfiguration scanner. […]

- Evidence: `.github/workflows/ci.yml:12-22`, `infra/main.tf:29-31`, 3 searches that found nothing
- Fix: Add a step or job to .github/workflows/ci.yml, which already runs on pull_request to main, that runs a misconfiguration scanner over infra/ (for example Checkov or `trivy config infra`) and fails on findings.
- Controls: SOC 2: CC7.1 · ISO 27001: A.8.9, A.8.8 · FedRAMP 20x: KSI-MLA-EVC

## Inconclusive (16)

A person has to look: the evidence was partial, it is outside the repository, or the two agents did not agree.

| Check | What it checks | Why |
|---|---|---|
| [ACC-003](REPORT.md#acc-003) | Passwords are stored with an adaptive hash | The application does not handle passwords itself: it only verifies RS256 bearer tokens issued elsewhere, using a public key from JWT_PUBLIC_KEY (src/middleware/auth.js). […] |
| [ACC-005](REPORT.md#acc-005) | Authentication endpoints are protected against brute force | The application has no endpoint where a credential is guessed: its routes are /health, /api/users/me, /api/invoices and /api/admin/reports/*, and it only verifies bearer tokens issued elsewhere […] |
| [CHG-001](REPORT.md#chg-001) | Changes to the default branch require review before merge | The repository holds only a supporting signal: a root CODEOWNERS file whose patterns cover all paths, including /infra/ and /.github/. CODEOWNERS names reviewers but does not make review mandatory. […] |
| [CHG-002](REPORT.md#chg-002) | Merges to the default branch require passing CI checks | CI exists: .github/workflows/ci.yml runs a `test` job (npm ci, npm test) on pull requests to main and on pushes to main. […] |
| [CHG-003](REPORT.md#chg-003) | Production deployments run from the CI/CD pipeline | The tree has no deployment configuration for the application. The only pipeline, .github/workflows/ci.yml, has a single `test` job that runs npm ci and npm test with read-only permissions and no […] |
| [CRY-002](REPORT.md#cry-002) | Inbound traffic is served over TLS | The tree does not define the public entry point. infra/main.tf declares only a KMS key, an RDS instance and an S3 bucket: no load balancer, listener, API gateway, CDN or ingress. […] |
| [DAT-003](REPORT.md#dat-003) | Non-production environments do not use production data | The tree has no seed scripts, fixtures, factories, migrations, environment files or environment tooling, so where non-production data comes from cannot be read. […] |
| [INF-001](REPORT.md#inf-001) | IAM policies in infrastructure code follow least privilege | The only infrastructure file in the tree is infra/main.tf, and it declares a KMS key, an RDS instance, an S3 bucket, its encryption configuration and its public access block. […] |
| [INF-004](REPORT.md#inf-004) | Infrastructure state is stored remotely, encrypted and locked | The terraform block in infra/main.tf sets only required_version and required_providers: it declares no backend block and no cloud block, so the tree does not say where state is stored, whether it is […] |
| [LOG-002](REPORT.md#log-002) | Logs do not contain secrets or request credentials | There are two log calls. console.log in src/server.js writes only the port. […] |
| [LOG-003](REPORT.md#log-003) | Cloud audit logging is enabled in infrastructure code | infra/main.tf is the only Terraform file and it defines workload resources only: a KMS key, the ledgerly-prod RDS instance, and the receipts S3 bucket with its encryption and public-access block. […] |
| [LOG-005](REPORT.md#log-005) | Log retention is defined | infra/main.tf declares no log destination: no CloudWatch log group, no log bucket, no sink, and no retention setting of any kind. […] |
| [SDL-001](REPORT.md#sdl-001) | Automated tests run in CI on every proposed change | .github/workflows/ci.yml is triggered by pull_request to main and its only job, `test`, runs `npm ci` then `npm test` with no continue-on-error and no `\|\| true`. […] |
| [SDL-003](REPORT.md#sdl-003) | Production and non-production environments are separate | infra/main.tf defines exactly one environment: an RDS instance `ledgerly-prod` and a bucket `ledgerly-prod-receipts`, with no backend block, no workspace reference, no environment variable and no […] |
| [SEC-002](REPORT.md#sec-002) | Secrets are supplied from a secret store at run time | The application reads its credentials from the environment: DATABASE_URL in src/db.js and JWT_PUBLIC_KEY in src/middleware/auth.js, and no production value is committed. […] |
| [VUL-002](REPORT.md#vul-002) | Container images are pinned and scanned | The repository contains no Dockerfile, so there are no container images to check. |

## Verified (12)

| Check | What it checks | Controls |
|---|---|---|
| [ACC-004](REPORT.md#acc-004) | Sessions and tokens are verified and expire | SOC 2: CC6.1 · ISO 27001: A.8.5 |
| [BCK-001](REPORT.md#bck-001) | Databases have automated backups with a retention period | SOC 2: A1.2 · ISO 27001: A.8.13 · FedRAMP 20x: KSI-RPL-ABO |
| [CRY-001](REPORT.md#cry-001) | Data stores defined in infrastructure code are encrypted at rest | SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN |
| [CRY-003](REPORT.md#cry-003) | Connections to data stores and services verify TLS | SOC 2: CC6.7 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN, KSI-SVC-VCM |
| [CRY-004](REPORT.md#cry-004) | No weak cryptographic algorithms are used for security purposes | SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN |
| [CRY-005](REPORT.md#cry-005) | Encryption keys are managed and rotated | SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-ASM |
| [INF-002](REPORT.md#inf-002) | Object storage is not publicly accessible | SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.3 · FedRAMP 20x: KSI-SVC-SIN |
| [INF-003](REPORT.md#inf-003) | Network access to data stores and administration ports is restricted | SOC 2: CC6.6, CC6.1 · ISO 27001: A.8.20, A.8.22 · FedRAMP 20x: KSI-CNA-RNT |
| [SDL-004](REPORT.md#sdl-004) | Request input is validated at the API boundary | SOC 2: PI1.2 · ISO 27001: A.8.28, A.8.26 |
| [SDL-005](REPORT.md#sdl-005) | Database queries are parameterized | ISO 27001: A.8.28 |
| [SEC-001](REPORT.md#sec-001) | No credentials are hardcoded in the tree | SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.4 · FedRAMP 20x: KSI-SVC-ASM |
| [SEC-004](REPORT.md#sec-004) | CI and infrastructure code take secrets from protected variables | SOC 2: CC6.1 · ISO 27001: A.5.17 · FedRAMP 20x: KSI-SVC-ASM |

The evidence for every check, the full findings, the verifier's reasoning and the controls outside the repository are in [REPORT.md](REPORT.md).
