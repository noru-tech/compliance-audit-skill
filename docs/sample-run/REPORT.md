# Compliance readiness report: ledgerly-api

> **This is a readiness signal. It is not an audit opinion, an attestation, or a certification.**
> It reports what the source code of one repository proves about a fixed list of checks.
> Only an independent auditor can conclude that a control is met.

## Scope

| | |
|---|---|
| Repository | `ledgerly-api` at commit `5078952dd1fa` |
| Run | run-1, 2026-12-13, compliance-audit 0.1.0 |
| Detected stack | github_actions, node, terraform, web_service (15 files) |
| Checks | 40 |
| Evidence sources | Repository files |

How much of each framework a repository can show:

| Framework | Controls in scope | Assessed from code in this run | Outside the repository | No check yet |
|---|---:|---:|---:|---:|
| SOC 2 (Trust Services Criteria) | 33 | 7 (21%) | 26 (79%) | 0 (0%) |
| ISO/IEC 27001:2022 (Annex A) | 93 | 24 (26%) | 68 (73%) | 1 (1%) |

Read the results with these limits in mind:

- **A verdict covers what its check looks at, and nothing more.** A control marked verified means every check mapped to it found proof in the code. The control can still have requirements that no check covers, or that only evidence outside the repository can show.
- **Outside the repository** means the control cannot be proven from source (training, hiring, physical security, vendor reviews). These controls are listed with the evidence an auditor would ask for. They do not count as failures.
- **No check yet** means this version of the catalog has no check for the control. It says nothing about the control.
- **Inconclusive** means the evidence was partial, or the two agents did not agree. It needs a person to look.
- **Repository settings were not read.** The GitHub API collector was not requested for this run (plan.cjs --github). Checks that depend on settings such as branch protection can only be inconclusive without it.
- **Some control mappings are not fully confirmed.** For ISO/IEC 27001:2022 (Annex A), the mapping from checks to controls was confirmed against the control identifiers and titles, not against the full published text.

## Summary

| Framework | Verified | Failed | Inconclusive | Outside the repository | No check yet |
|---|---:|---:|---:|---:|---:|
| SOC 2 (Trust Services Criteria) | 0 | 5 | 2 | 26 | 0 |
| ISO/IEC 27001:2022 (Annex A) | 3 | 14 | 7 | 68 | 1 |

| Check | What it checks | Verdict | Independent verifier | Controls |
|---|---|---|---|---|
| [ACC-001](#acc-001) | Every non-public route requires authentication | **Failed** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.5, A.8.3 |
| [ACC-002](#acc-002) | Privileged routes enforce authorization | **Failed** | upheld | SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.3, A.8.2 |
| [BCK-002](#bck-002) | Stored objects are protected against accidental deletion | **Failed** | upheld | SOC 2: A1.2 · ISO 27001: A.8.13 |
| [BCK-003](#bck-003) | Production data stores are redundant across zones | **Failed** | upheld | SOC 2: A1.2 · ISO 27001: A.8.14 |
| [DAT-002](#dat-002) | Retention limits are enforced on stored data | **Failed** | upheld | SOC 2: C1.2, P4.2 · ISO 27001: A.8.10 |
| [LOG-001](#log-001) | Security-relevant actions are recorded in an audit log | **Failed** | upheld | SOC 2: CC7.2 · ISO 27001: A.8.15 |
| [LOG-004](#log-004) | Alerts are defined for security and availability signals | **Failed** | upheld | SOC 2: CC7.2 · ISO 27001: A.8.16 |
| [SDL-002](#sdl-002) | Static security analysis runs in CI | **Failed** | upheld | SOC 2: CC8.1 · ISO 27001: A.8.29, A.8.28 |
| [SEC-003](#sec-003) | Secret scanning guards the repository | **Failed** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.12, A.5.17 |
| [VUL-001](#vul-001) | Dependency updates are automated and versions are locked | **Failed** | upheld | SOC 2: CC7.1 · ISO 27001: A.8.8 |
| [VUL-003](#vul-003) | Infrastructure code is scanned for misconfiguration | **Failed** | upheld | SOC 2: CC7.1 · ISO 27001: A.8.9, A.8.8 |
| [ACC-003](#acc-003) | Passwords are stored with an adaptive hash | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.8.5, A.5.17 |
| [ACC-004](#acc-004) | Sessions and tokens are verified and expire | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.8.5 |
| [ACC-005](#acc-005) | Authentication endpoints are protected against brute force | **Inconclusive** | not run | SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.5 |
| [CHG-001](#chg-001) | Changes to the default branch require review before merge | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.32, A.8.4 |
| [CHG-002](#chg-002) | Merges to the default branch require passing CI checks | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.32 |
| [CHG-003](#chg-003) | Production deployments run from the CI/CD pipeline | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.32 |
| [CRY-002](#cry-002) | Inbound traffic is served over TLS | **Inconclusive** | not run | SOC 2: CC6.7, CC6.6 · ISO 27001: A.8.24, A.8.20 |
| [DAT-001](#dat-001) | A deletion path exists for user data | **Inconclusive** | not run | SOC 2: C1.2, P4.3 · ISO 27001: A.8.10 |
| [DAT-003](#dat-003) | Non-production environments do not use production data | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.33, A.8.11 |
| [INF-001](#inf-001) | IAM policies in infrastructure code follow least privilege | **Inconclusive** | not run | SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.2, A.8.3 |
| [INF-004](#inf-004) | Infrastructure state is stored remotely, encrypted and locked | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.8.9 |
| [LOG-002](#log-002) | Logs do not contain secrets or request credentials | **Inconclusive** | not run | SOC 2: C1.1 · ISO 27001: A.8.15, A.8.11 |
| [LOG-003](#log-003) | Cloud audit logging is enabled in infrastructure code | **Inconclusive** | not run | SOC 2: CC7.2 · ISO 27001: A.8.15 |
| [LOG-005](#log-005) | Log retention is defined | **Inconclusive** | not run | SOC 2: CC7.2 · ISO 27001: A.8.15 |
| [SDL-003](#sdl-003) | Production and non-production environments are separate | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.31 |
| [SEC-002](#sec-002) | Secrets are supplied from a secret store at run time | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.24 |
| [VUL-002](#vul-002) | Container images are pinned and scanned | **Inconclusive** | not run | SOC 2: CC7.1 · ISO 27001: A.8.8 |
| [BCK-001](#bck-001) | Databases have automated backups with a retention period | **Verified** | upheld | SOC 2: A1.2 · ISO 27001: A.8.13 |
| [CRY-001](#cry-001) | Data stores defined in infrastructure code are encrypted at rest | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.24 |
| [CRY-003](#cry-003) | Connections to data stores and services verify TLS | **Verified** | upheld | SOC 2: CC6.7 · ISO 27001: A.8.24 |
| [CRY-004](#cry-004) | No weak cryptographic algorithms are used for security purposes | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.24 |
| [CRY-005](#cry-005) | Encryption keys are managed and rotated | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.24 |
| [INF-002](#inf-002) | Object storage is not publicly accessible | **Verified** | upheld | SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.3 |
| [INF-003](#inf-003) | Network access to data stores and administration ports is restricted | **Verified** | upheld | SOC 2: CC6.6, CC6.1 · ISO 27001: A.8.20, A.8.22 |
| [SDL-001](#sdl-001) | Automated tests run in CI on every proposed change | **Verified** | upheld | SOC 2: CC8.1 · ISO 27001: A.8.25, A.8.32 |
| [SDL-004](#sdl-004) | Request input is validated at the API boundary | **Verified** | upheld | SOC 2: PI1.2 · ISO 27001: A.8.28, A.8.26 |
| [SDL-005](#sdl-005) | Database queries are parameterized | **Verified** | upheld | ISO 27001: A.8.28 |
| [SEC-001](#sec-001) | No credentials are hardcoded in the tree | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.4 |
| [SEC-004](#sec-004) | CI and infrastructure code take secrets from protected variables | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.5.17 |

## Checks

<a id="acc-001"></a>
### ACC-001 · Every non-public route requires authentication

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.5, A.8.3

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers logical access security over protected information assets, including identifying and authenticating users before access.
- ISO 27001 A.8.5: Secure authentication: users are authenticated before they reach the application's data.
- ISO 27001 A.8.3: Information access restriction: access to information through the application is limited to authorized users.

</details>

**Finding.** src/server.js starts the app from createApp() in src/app.js, which mounts four routers. /api/users and /api/invoices are mounted behind requireAuth, which returns 401 when the bearer token is missing or fails jwt.verify, and /health is public by design. /api/admin/reports is mounted with no middleware, and src/routes/admin-reports.js applies none itself, so GET /api/admin/reports/revenue and GET /api/admin/reports/customers return revenue for every organization and every user's email and name to an unauthenticated caller. There is no global app.use(requireAuth) that would cover it.

**Evidence**

1. `src/app.js:15-18` · sha256 `66a7a9038f21`

   ````js
     app.use('/health', health);
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

2. `src/routes/admin-reports.js:20-23` · sha256 `76dd3fb3e8d6`

   ````js
   router.get('/customers', async (req, res, next) => {
     try {
       const { rows } = await db.query('SELECT id, email, name, org_id, created_at FROM users ORDER BY created_at DESC');
       return res.json({ customers: rows });
   ````

3. `src/routes/admin-reports.js:8` · sha256 `2346b70b5c69`

   ````js
   router.get('/revenue', async (req, res, next) => {
   ````

4. Searched and found nothing: no line matches `/requireAuth|requireRole|jwt\.verify|authorization/i` in `src/routes/*.js` (4 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A global authentication middleware in src/app.js or src/server.js: none; the only app.use calls without a path are express.json and the error handler.
- Authentication applied inside src/routes/admin-reports.js (router.use or per-handler): none; no route file references requireAuth, requireRole or the authorization header.
- An API gateway, load balancer or identity-aware proxy in infra/main.tf that could enforce authentication in front of the service: none; the file defines only a KMS key, an RDS instance and an S3 bucket.
- Whether requireAuth itself ever lets a request through without a valid token: it does not; both the missing-token branch and the jwt.verify catch return 401.
- Other entry points or dynamically registered routes: none; src/server.js is the only entry point and all routers are statically required in src/app.js.
- test/auth.test.js covers /health, /api/users/me and /api/invoices only; there is no test for the admin routes.

**Independent verification (upheld).** I traced src/server.js to createApp() in src/app.js and read every mounted router, the auth middleware, the infrastructure file and the README, looking for a control that would cover /api/admin/reports. The only middleware registered before the routers is express.json; requireAuth is passed per mount to /api/users and /api/invoices only, and src/routes/admin-reports.js imports nothing but express and the db module, so GET /revenue and GET /customers query all organizations' invoice totals and all users' emails with no credential check. requireRole is exported but used nowhere, and it would not authenticate on its own. Nothing in the tree (infra/main.tf holds only KMS, RDS and S3 resources; the README names no gateway) suggests authentication is enforced in front of the service, so the inconclusive condition does not apply and the data is not public by design.

1. `src/app.js:11-18` · sha256 `d067adef7c74`

   ````js
     const app = express();
     app.disable('x-powered-by');
     app.use(express.json({ limit: '100kb' }));
   
     app.use('/health', health);
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

2. `src/routes/admin-reports.js:3-8` · sha256 `6dd24dbc7dd4`

   ````js
   const { Router } = require('express');
   const db = require('../db');
   
   const router = Router();
   
   router.get('/revenue', async (req, res, next) => {
   ````

3. Searched and found nothing: no line matches `/app\.use\(\s*requireAuth|router\.use\(|requireRole\(\s*['"]/i` in `src/**/*.js` (8 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/gateway|authorizer|cognito|oidc|proxy|load_balancer|aws_lb|waf/i` in `infra/**`, `README.md`, `.github/**` (3 file(s) searched by the validator).

**Remediation.** In src/app.js, mount the admin router behind authentication: app.use('/api/admin/reports', requireAuth, requireRole('admin'), adminReports); (import requireRole from ./middleware/auth), and add a test that an unauthenticated request to /api/admin/reports/customers gets 401.

**What an auditor samples.** An auditor typically asks how access to the application is restricted to authenticated users, then tests a sample of endpoints or reviews a penetration test report that did.

<a id="acc-002"></a>
### ACC-002 · Privileged routes enforce authorization

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.3, A.8.2

<details><summary>Why these controls</summary>

- SOC 2 CC6.3: The criterion covers authorizing access to data and functions based on roles and responsibilities, with least privilege.
- SOC 2 CC6.1: The criterion covers restricting logical access to protected information assets.
- ISO 27001 A.8.3: Information access restriction: access to information and functions is restricted to those authorized.
- ISO 27001 A.8.2: Privileged access rights: privileged functions are restricted.

</details>

**Finding.** The privileged routes are GET /api/admin/reports/revenue and /customers in src/routes/admin-reports.js: they query invoices and users across all organizations with no org filter. They are mounted in src/app.js with no role, permission or ownership check (and no authentication), so anyone can reach them. The helper requireRole is defined and exported in src/middleware/auth.js but is never applied anywhere. The ordinary routes are correctly scoped from the verified credential (req.user.org in src/routes/invoices.js, req.user.sub in src/routes/users.js), but the criteria fail on the admin routes.

**Evidence**

1. `src/app.js:18` · sha256 `47a559f9e64d`

   ````js
     app.use('/api/admin/reports', adminReports);
   ````

2. `src/routes/admin-reports.js:8-14` · sha256 `8eb2796ed84e`

   ````js
   router.get('/revenue', async (req, res, next) => {
     try {
       const { rows } = await db.query(
         'SELECT org_id, date_trunc($1, issued_at) AS period, sum(total_cents) AS total_cents FROM invoices GROUP BY 1, 2 ORDER BY 2 DESC',
         ['month'],
       );
       return res.json({ revenue: rows });
   ````

3. `src/routes/admin-reports.js:22` · sha256 `6c0a623c1b19`

   ````js
       const { rows } = await db.query('SELECT id, email, name, org_id, created_at FROM users ORDER BY created_at DESC');
   ````

4. `src/middleware/auth.js:22-28` · sha256 `0871cd82c288`

   ````js
   function requireRole(role) {
     return (req, res, next) => {
       if (!req.user || !Array.isArray(req.user.roles) || !req.user.roles.includes(role)) {
         return res.status(403).json({ error: 'forbidden' });
       }
       return next();
     };
   ````

5. Searched and found nothing: no line matches `/requireRole|roles|isAdmin|permission/i` in `src/app.js`, `src/server.js`, `src/routes/*.js` (6 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Any call to requireRole outside its definition: none in src/app.js, src/server.js or src/routes/.
- An inline role or ownership check inside the admin handlers (req.user.roles, isAdmin): none; the handlers never read req.user.
- Queries that take a tenant or user identifier from client input: none found. invoices.js uses req.user.org for both SELECT and INSERT and users.js uses req.user.sub; neither reads an id from req.params, req.query or req.body.
- An external policy engine or authorization service (OPA, casbin, casl): no dependency in package.json and no reference in the source.
- Database row-level security that could scope the admin queries: no schema or migration files in the tree.

**Independent verification (upheld).** I looked for a control the reviewer missed: a role or auth check applied globally, inside the admin router, in server.js, or upstream in infra. There is none. src/app.js applies requireAuth per mount to /api/users and /api/invoices only, and mounts /api/admin/reports with no middleware; the admin router itself adds none, and its queries return invoices and users across all organizations. requireRole is imported nowhere (app.js imports only requireAuth), server.js just calls createApp().listen, and neither infra/main.tf nor README.md mentions any admin, ingress, gateway or auth restriction. The fail criteria are met: a privileged route is reachable by anyone.

1. `src/app.js:4` · sha256 `0668ba67ef61`

   ````js
   const { requireAuth } = require('./middleware/auth');
   ````

2. `src/app.js:16-18` · sha256 `868d4ff5b3e7`

   ````js
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

3. `src/routes/admin-reports.js:3-8` · sha256 `6dd24dbc7dd4`

   ````js
   const { Router } = require('express');
   const db = require('../db');
   
   const router = Router();
   
   router.get('/revenue', async (req, res, next) => {
   ````

4. `src/server.js:7` · sha256 `43d1a61ea5e5`

   ````js
   createApp().listen(port, () => {
   ````

5. Searched and found nothing: no line matches `/requireRole|router\.use\(|app\.use\(requireAuth/i` in `src/app.js`, `src/server.js`, `src/routes/*.js` (6 file(s) searched by the validator).

6. Searched and found nothing: no line matches `/admin|ingress|waf|gateway|cidr|iap|auth/i` in `infra/**/*.tf`, `README.md` (2 file(s) searched by the validator).

**Remediation.** In src/app.js, change the mount to app.use('/api/admin/reports', requireAuth, requireRole('admin'), adminReports); so both admin handlers require an authenticated caller whose verified token carries the admin role.

**What an auditor samples.** An auditor typically asks for the role model, who holds privileged roles, and tests that a user without a role cannot reach a privileged function.

<a id="bck-002"></a>
### BCK-002 · Stored objects are protected against accidental deletion

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: A1.2 · ISO 27001: A.8.13

<details><summary>Why these controls</summary>

- SOC 2 A1.2: The criterion covers data backup processes and recovery infrastructure.
- ISO 27001 A.8.13: Information backup: stored information can be recovered after loss.

</details>

**Finding.** infra/main.tf declares one bucket, aws_s3_bucket.receipts (ledgerly-prod-receipts), and README.md states the service keeps receipts in S3, so it holds application data. The bucket has only an encryption configuration and a public access block attached. There is no aws_s3_bucket_versioning resource or inline versioning block, so versioning is absent, and the tree declares no replication configuration, object lock or AWS Backup plan that would protect its objects.

**Evidence**

1. `infra/main.tf:46-48` · sha256 `01f9c2f65ddf`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   ````

2. `README.md:3` · sha256 `a5c28a931fd4`

   ````
   Invoicing API behind the Ledgerly web app. Express on Node.js, PostgreSQL on RDS, receipts in S3.
   ````

3. Searched and found nothing: no line matches `/versioning|replication|object_lock|aws_backup/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- aws_s3_bucket_versioning resource or inline versioning block for the receipts bucket: not found.
- aws_s3_bucket_replication_configuration (cross-region or same-region replication): not found.
- aws_backup_plan / aws_backup_selection / aws_backup_vault covering the bucket: not found.
- Object lock configuration: not found.
- Other infrastructure files or modules that could configure the bucket (*.tf.json, *.tfvars, modules, CloudFormation): none exist in the tree.
- Whether the bucket holds application data: the application source (src/) contains no S3 code, so this rests on the bucket name and the README statement 'receipts in S3'.
- Lifecycle rules that delete current versions: none declared, so nothing expires objects early, but nothing protects them either.

**Independent verification (upheld).** I read the whole tree (15 tracked files) looking for a missed control. infra/main.tf is the only infrastructure file and declares one bucket, ledgerly-prod-receipts, which the README identifies as the receipts store, so it holds application data. The only resources attached to it are a server-side encryption configuration and a public access block; no versioning, replication, object lock or AWS Backup resource exists in any Terraform, YAML, JSON, JS or Markdown file, and there is no other IaC (CloudFormation, CDK, Pulumi) or workflow that could apply one. The only backup setting in the tree is backup_retention_period on the RDS instance, which does not cover S3 objects.

1. `infra/main.tf:46-67` · sha256 `88d0da5040fa`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   
   resource "aws_s3_bucket_server_side_encryption_configuration" "receipts" {
     bucket = aws_s3_bucket.receipts.id
   
     rule {
       apply_server_side_encryption_by_default {
         sse_algorithm     = "aws:kms"
         kms_master_key_id = aws_kms_key.data.arn
       }
     }
   }
   
   resource "aws_s3_bucket_public_access_block" "receipts" {
     bucket                  = aws_s3_bucket.receipts.id
     block_public_acls       = true
     block_public_policy     = true
     ignore_public_acls      = true
     restrict_public_buckets = true
   }
   ````

2. `infra/main.tf:40` · sha256 `b79608fb5513`

   ````hcl
     backup_retention_period     = 14
   ````

3. Searched and found nothing: no line matches `/versioning|replication|object_lock|aws_backup|backup_plan|backup_selection/i` in `**/*.tf`, `**/*.tf.json`, `**/*.yml`, `**/*.yaml`, `**/*.json`, `**/*.js`, `**/*.md` (14 file(s) searched by the validator).

**Remediation.** Add to infra/main.tf: resource "aws_s3_bucket_versioning" "receipts" { bucket = aws_s3_bucket.receipts.id  versioning_configuration { status = "Enabled" } }.

**What an auditor samples.** An auditor typically asks how object data is protected against deletion and for a restore example.

<a id="bck-003"></a>
### BCK-003 · Production data stores are redundant across zones

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: A1.2 · ISO 27001: A.8.14

<details><summary>Why these controls</summary>

- SOC 2 A1.2: The criterion covers recovery infrastructure and environmental protections that keep the system available.
- ISO 27001 A.8.14: Redundancy of information processing facilities: facilities have enough redundancy to meet availability needs.

</details>

**Finding.** The only database in the tree is aws_db_instance.main in infra/main.tf, whose identifier ledgerly-prod marks it as production. The resource block (lines 29-44) sets no multi_az argument, and for aws_db_instance the default is a single instance in a single availability zone. No read replica, standby, or aws_rds_cluster is declared anywhere, so the production database is not redundant across zones.

**Evidence**

1. `infra/main.tf:29-44` · sha256 `0af4c3785629`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
     engine                      = "postgres"
     engine_version              = "16.4"
     instance_class              = "db.t4g.medium"
     allocated_storage           = 100
     db_subnet_group_name        = var.db_subnet_group
     username                    = "ledgerly"
     manage_master_user_password = true
     storage_encrypted           = true
     kms_key_id                  = aws_kms_key.data.arn
     backup_retention_period     = 14
     deletion_protection         = true
     publicly_accessible         = false
     skip_final_snapshot         = false
   }
   ````

2. Searched and found nothing: no line matches `/multi_az|availability_zone|replica|standby|aws_rds_cluster/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- multi_az = true on aws_db_instance.main: not set (default is false).
- A read replica (replicate_source_db) or a second instance in another zone: not found.
- aws_rds_cluster / aws_rds_cluster_instance (Aurora or Multi-AZ DB cluster): not found.
- A variable, tfvars file or module that could turn multi-AZ on: none; the only variables are region and db_subnet_group.
- Whether the database is production: the identifier is ledgerly-prod and no other environment is declared, so it is treated as production.
- The DB subnet group is passed in as a variable and may span several zones, but a subnet group alone does not create a standby.
- Stateless workload redundancy (ECS/ASG/Kubernetes replica counts): no compute resources are declared in the tree; not part of the pass criteria.

**Independent verification (upheld).** I read infra/main.tf in full and listed every file in the tree: it is the only infrastructure file, and aws_db_instance.main is the only database declared. Its identifier is ledgerly-prod and the README describes the service as PostgreSQL on RDS, so it is a production database, not a test fixture. The block sets no multi_az, and the AWS provider default for aws_db_instance is a single-AZ instance; no line later in the file, no module call, no replica (replicate_source_db), no aws_rds_cluster and no CloudFormation template anywhere in the tree supplies the redundancy another way. The fail criteria (single instance, redundancy unset where the default is off) are met, and I found nothing that contradicts the verdict.

1. `infra/main.tf:29-30` · sha256 `ab819deef3da`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
   ````

2. `README.md:3` · sha256 `a5c28a931fd4`

   ````
   Invoicing API behind the Ledgerly web app. Express on Node.js, PostgreSQL on RDS, receipts in S3.
   ````

3. Searched and found nothing: no line matches `/multi_?az|replicate_source_db|aws_rds_cluster|AWS::RDS|^\s*module\s+"/i` in `**/*` (15 file(s) searched by the validator).

**Remediation.** Add multi_az = true to aws_db_instance.main in infra/main.tf.

**What an auditor samples.** An auditor typically asks for the availability design of production data stores and the recovery objectives it is meant to meet.

<a id="dat-002"></a>
### DAT-002 · Retention limits are enforced on stored data

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: C1.2, P4.2 · ISO 27001: A.8.10

<details><summary>Why these controls</summary>

- SOC 2 C1.2: The criterion covers disposing of confidential information once it is no longer needed.
- SOC 2 P4.2: The criterion covers retaining personal information only as long as its purpose requires.
- ISO 27001 A.8.10: Information deletion: information is not kept longer than required.

</details>

**Finding.** `infra/main.tf` declares the bucket `aws_s3_bucket.receipts` (`ledgerly-prod-receipts`), which the README says holds receipts, i.e. uploaded confidential financial documents that accumulate. The only resources attached to that bucket are server-side encryption and a public access block; there is no `aws_s3_bucket_lifecycle_configuration`, expiration or other retention rule. The application has no scheduled clean-up job or time-to-live for the `users` and `invoices` tables it uses, and the workflow has no schedule trigger. The one retention figure in the tree, `backup_retention_period = 14` on `aws_db_instance.main`, limits automated database backups only and removes nothing from the bucket or the tables.

**Evidence**

1. `infra/main.tf:46-48` · sha256 `01f9c2f65ddf`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   ````

2. `README.md:3` · sha256 `a5c28a931fd4`

   ````
   Invoicing API behind the Ledgerly web app. Express on Node.js, PostgreSQL on RDS, receipts in S3.
   ````

3. Searched and found nothing: no line matches `/aws_s3_bucket_lifecycle_configuration|lifecycle_rule|expiration|ttl\s*\{|time_to_live|retention_in_days|retention_policy|delete_after/i` in `**/*.tf` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/cron|schedule|retention|expire|cleanup|clean_up|purge|prune|ttl|older than|INTERVAL/i` in `src/**/*.js`, `test/**/*.js`, `.github/workflows/*.{yml,yaml}`, `**/*.sql` (10 file(s) searched by the validator).

5. `infra/main.tf:40` · sha256 `b79608fb5513`

   ````hcl
     backup_retention_period     = 14
   ````

**Looked for and not found, or ruled out**

- A lifecycle or expiration rule on the receipts bucket, under any resource name (lifecycle configuration, inline lifecycle_rule, object lock retention): none; `infra/main.tf` is the only .tf file.
- A scheduled clean-up job in the application (cron library, setInterval, a worker entry point): none; package.json depends only on express, jsonwebtoken and pg.
- A scheduled workflow in .github/workflows: `ci.yml` triggers only on pull_request and push.
- SQL-level expiry (partition drops, DELETE ... WHERE created_at < ..., expires_at columns): no .sql files and no such statement in src/.
- Log stores with retention (CloudWatch log groups): none are declared in the tree, so there is nothing to judge there.
- `backup_retention_period = 14` on the RDS instance: considered and ruled out as a rule for the stores themselves; it applies to backups only.
- Whether receipts must be kept for a statutory period: not stated in the tree; the criteria ask for a defined limit, and none of any length is set.

**Independent verification (upheld).** I read every tracked file (15 files: one Terraform file, the Express source, one test, one CI workflow, README, package manifests) looking for a retention control the reviewer missed. infra/main.tf is the only infrastructure file and attaches exactly two resources to the receipts bucket, server-side encryption and a public access block; no lifecycle configuration, expiration, object lock or TTL exists anywhere, and there is no second Terraform file or module that could apply one at another level. The application code contains no scheduled job, timer, delete-by-age query or session/log expiry, and the CI workflow has no schedule trigger; the only retention figure is the 14-day RDS backup retention, which removes no stored data. The README identifies the bucket contents as receipts (uploaded confidential financial documents), so the data type is known and nothing in the tree says retention is enforced by another system; the fail criteria are met.

1. `infra/main.tf:50-67` · sha256 `bd1083409540`

   ````hcl
   resource "aws_s3_bucket_server_side_encryption_configuration" "receipts" {
     bucket = aws_s3_bucket.receipts.id
   
     rule {
       apply_server_side_encryption_by_default {
         sse_algorithm     = "aws:kms"
         kms_master_key_id = aws_kms_key.data.arn
       }
     }
   }
   
   resource "aws_s3_bucket_public_access_block" "receipts" {
     bucket                  = aws_s3_bucket.receipts.id
     block_public_acls       = true
     block_public_policy     = true
     ignore_public_acls      = true
     restrict_public_buckets = true
   }
   ````

2. Searched and found nothing: no line matches `/lifecycle|expir|object_lock|setInterval|setTimeout|cron|schedule|cleanup|purge|prune|ttl|maxAge|older than/i` in `**/*.tf`, `**/*.js`, `**/*.{yml,yaml}`, `**/*.md`, `package.json` (13 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/^\s*module\s+"|aws_cloudwatch_log_group|aws_dynamodb_table|aws_backup_/i` in `**/*.tf` (1 file(s) searched by the validator).

**Remediation.** Add an `aws_s3_bucket_lifecycle_configuration` for `aws_s3_bucket.receipts` in `infra/main.tf` with an expiration rule set to the retention period the organization has chosen for receipts (and for noncurrent versions if versioning is turned on).

**What an auditor samples.** An auditor typically asks for the retention schedule and for the settings or jobs that enforce it.

<a id="log-001"></a>
### LOG-001 · Security-relevant actions are recorded in an audit log

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.15

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers monitoring system components for anomalies that indicate malicious acts; that monitoring depends on these events being recorded.
- ISO 27001 A.8.15: Logging: activities, exceptions and security events are recorded.

</details>

**Finding.** The application has exactly two log calls: console.error(err) in the error handler of src/app.js and the startup console.log in src/server.js. requireAuth in src/middleware/auth.js returns 401 on a missing or malformed bearer header and on a failed jwt.verify without writing any record, and requireRole returns 403 the same way. The administrative routes in src/routes/admin-reports.js (GET /revenue and GET /customers, mounted at /api/admin/reports in src/app.js) have no log call on their path; they are also mounted without requireAuth, so no actor is even established for them. Nothing in the tree delegates these events to an identity provider or gateway log, so the fail criteria are met.

**Evidence**

1. `src/middleware/auth.js:8-18` · sha256 `5c35c8317468`

   ````js
     if (scheme !== 'Bearer' || !token) {
       return res.status(401).json({ error: 'unauthenticated' });
     }
     try {
       req.user = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
         algorithms: ['RS256'],
         audience: 'ledgerly-api',
       });
     } catch (err) {
       return res.status(401).json({ error: 'unauthenticated' });
     }
   ````

2. `src/app.js:18` · sha256 `47a559f9e64d`

   ````js
     app.use('/api/admin/reports', adminReports);
   ````

3. `src/routes/admin-reports.js:20-27` · sha256 `1c47ebe4c6b7`

   ````js
   router.get('/customers', async (req, res, next) => {
     try {
       const { rows } = await db.query('SELECT id, email, name, org_id, created_at FROM users ORDER BY created_at DESC');
       return res.json({ customers: rows });
     } catch (err) {
       return next(err);
     }
   });
   ````

4. Searched and found nothing: no line matches `/console\.|logger|audit|winston|pino|bunyan|morgan/i` in `src/middleware/*.js`, `src/routes/*.js`, `src/db.js` (6 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/winston|pino|bunyan|morgan|log4js/i` in `package.json` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A logging library or audit module anywhere in src/ or in package.json dependencies: none (dependencies are express, jsonwebtoken, pg).
- A request or access logger (morgan, pino-http, express-winston) registered in createApp: none.
- An audit table written from the routes or src/db.js: no INSERT other than the invoice insert in src/routes/invoices.js.
- Delegation to an identity provider or gateway log configured in the tree: README.md, infra/main.tf and .github/workflows/ci.yml reference none; tokens are verified locally with jsonwebtoken.
- Permission, role or credential-changing operations: the application offers none; the only administrative operations are the two read-only report routes, and neither logs.
- Beyond the criteria of this check: the admin report routes are mounted without requireAuth or requireRole, unlike /api/users and /api/invoices.

**Independent verification (upheld).** I read every source file, the Terraform, the README and the CI workflow looking for a log call or a delegated log the reviewer missed, and found none. The only log calls in the tree are console.error in the 500 handler and the startup console.log; both 401 branches of requireAuth and the 403 branch of requireRole return without writing a record, and the two admin report handlers go straight from the query to the response (they are also mounted without requireAuth, so no actor exists to record). No logging library is a dependency, and infra/main.tf defines only a KMS key, an RDS instance and an S3 bucket: no gateway, load balancer, access log, CloudTrail or CloudWatch resource, and nothing in the tree names an identity provider or gateway that these events are delegated to, so the inconclusive condition has no support. One nuance: tokens are verified against a public key and the app has no login route, so sign-in itself happens elsewhere, but the fail criteria are met independently by the unlogged admin routes and the unlogged token rejections.

1. `src/middleware/auth.js:22-29` · sha256 `f2a1fe3767a4`

   ````js
   function requireRole(role) {
     return (req, res, next) => {
       if (!req.user || !Array.isArray(req.user.roles) || !req.user.roles.includes(role)) {
         return res.status(403).json({ error: 'forbidden' });
       }
       return next();
     };
   }
   ````

2. `src/routes/admin-reports.js:8-18` · sha256 `bfd679bc4f28`

   ````js
   router.get('/revenue', async (req, res, next) => {
     try {
       const { rows } = await db.query(
         'SELECT org_id, date_trunc($1, issued_at) AS period, sum(total_cents) AS total_cents FROM invoices GROUP BY 1, 2 ORDER BY 2 DESC',
         ['month'],
       );
       return res.json({ revenue: rows });
     } catch (err) {
       return next(err);
     }
   });
   ````

3. `src/app.js:20-23` · sha256 `8078f6af13ea`

   ````js
     app.use((err, req, res, next) => {
       console.error(err);
       res.status(500).json({ error: 'internal_error' });
     });
   ````

4. Searched and found nothing: no line matches `/logger|audit|winston|pino|bunyan|morgan|log4js|process\.stdout|process\.stderr/i` in `src/**/*.js` (8 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/log|audit|trail|gateway|aws_lb|identity|cognito|auth0|okta/i` in `infra/**/*.tf`, `README.md`, `.github/**/*.yml` (3 file(s) searched by the validator).

**Remediation.** In src/middleware/auth.js write a structured log record (time, reason, source address, token subject when it can be decoded) on both 401 branches of requireAuth and on the 403 branch of requireRole; mount /api/admin/reports behind requireAuth and requireRole('admin'), and log the actor (req.user.sub), the action and the object in each handler of src/routes/admin-reports.js.

**What an auditor samples.** An auditor typically asks which events are logged, then asks for log entries for a sample of administrative actions and failed logins.

<a id="log-004"></a>
### LOG-004 · Alerts are defined for security and availability signals

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.16

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers monitoring system components and analysing anomalies; alerts are how anomalies reach a person.
- ISO 27001 A.8.16: Monitoring activities: systems are monitored for anomalous behaviour and action is taken.

</details>

**Finding.** The tree holds the production workload (the Express API started by src/server.js) and its production infrastructure (infra/main.tf: RDS instance ledgerly-prod, S3 bucket ledgerly-prod-receipts, KMS key), and it defines no alert of any kind. infra/main.tf has no alarm, notification topic or monitor resource, and the only YAML or JSON files are the CI workflow, package.json and package-lock.json, none of which holds alert rules. The application has no monitoring client in package.json or src/, and nothing in the tree references an external monitoring product, so the inconclusive condition does not apply.

**Evidence**

1. `infra/main.tf:29-33` · sha256 `741c81ba7b6b`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
     engine                      = "postgres"
     engine_version              = "16.4"
     instance_class              = "db.t4g.medium"
   ````

2. Searched and found nothing: no line matches `/aws_cloudwatch_metric_alarm|aws_sns_topic|alarm|google_monitoring_alert_policy|datadog_monitor|pagerduty|opsgenie/i` in `**/*.tf` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/sentry|datadog|dd-trace|newrelic|opentelemetry|prom-client|prometheus|honeycomb|bugsnag|rollbar|pagerduty|opsgenie|grafana|cloudwatch/i` in `src/**/*.js`, `package.json`, `.github/workflows/*.yml`, `README.md` (11 file(s) searched by the validator).

4. Searched and found nothing: no file matches `**/*alert*`, `**/*prometheus*`, `**/*monitor*`, `**/*grafana*`, `**/*datadog*` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- Cloud alarms or notification destinations in Terraform: none.
- Monitoring configuration files (Prometheus rules, Alertmanager, Grafana, Datadog monitors as code): no such file exists; the repository has 15 tracked files and all were listed.
- A monitoring or error-reporting client in the application that would suggest alerts live in an external product: none in package.json (express, jsonwebtoken, pg, supertest) or src/.
- References to an external monitoring product in README.md, CODEOWNERS or the CI workflow: none.
- Caveat: the compute that runs the API is not defined in infra/main.tf, so part of the infrastructure is managed elsewhere; alerts could be defined there too, but nothing in this tree refers to them.

**Independent verification (upheld).** I read all 15 tracked files independently and searched the whole tree (not only the reviewer's globs) for alarm, alert, notification-topic, monitor, uptime, webhook and monitoring-vendor terms; nothing matched. infra/main.tf is the only infrastructure file and holds just a KMS key, the ledgerly-prod RDS instance and the receipts bucket with its encryption and public-access block, with no alarm, SNS topic, event rule or monitor resource and no module that could carry one. The application has only express, jsonwebtoken and pg as dependencies, logs errors with console.error, and the single CI workflow only runs tests. The README says infra/ is applied by the platform team but neither it nor any other file references an external monitoring product, so the inconclusive condition is not met. One caveat that does not change the verdict: the Terraform does not define the API's compute, only its data stores, so alerting for the compute layer could in principle live wherever that is defined, but nothing in this tree points to it.

1. Searched and found nothing: no line matches `/alarm|alert|aws_sns|monitor|uptime|webhook|guardduty|eventbridge|aws_cloudwatch|statuspage|slack/i` in `**/*.tf`, `**/*.js`, `**/*.json`, `**/*.yml`, `**/*.yaml`, `**/*.md`, `CODEOWNERS` (15 file(s) searched by the validator).

2. Searched and found nothing: no line matches `/^\s*module\s+"|aws_cloudwatch|aws_sns_topic|aws_budgets|aws_guardduty|aws_securityhub|aws_route53_health_check/i` in `**/*.tf` (1 file(s) searched by the validator).

3. `README.md:11` · sha256 `5a61b962594a`

   ````
   Infrastructure lives in `infra/` and is applied by the platform team.
   ````

4. `package.json:11-15` · sha256 `de9ea39eb23f`

   ````json
     "dependencies": {
       "express": "4.21.2",
       "jsonwebtoken": "9.0.2",
       "pg": "8.13.1"
     },
   ````

**Remediation.** Add alarms to infra/main.tf with a notification destination: an aws_sns_topic with a subscription to the on-call system, and aws_cloudwatch_metric_alarm resources with alarm_actions pointing at it, covering at least the API's 5xx or availability signal and the ledgerly-prod database (CPU, free storage, connections).

**What an auditor samples.** An auditor typically asks for the alert definitions, who receives them, and a sample of alerts with their follow-up.

<a id="sdl-002"></a>
### SDL-002 · Static security analysis runs in CI

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.29, A.8.28

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing changes before they are implemented; static security analysis is a test applied to every proposed change.
- ISO 27001 A.8.29: Security testing in development and acceptance: security testing is part of the development process.
- ISO 27001 A.8.28: Secure coding: automated analysis enforces secure coding rules.

</details>

**Finding.** The only CI workflow, .github/workflows/ci.yml, has one job that checks out, sets up Node, and runs `npm ci` and `npm test`; no step runs CodeQL, Semgrep, a security lint plugin, SonarQube or any other static analysis tool, and nothing uploads SARIF. package.json has no lint script and no static analysis dependency, and no SAST configuration file exists in the tree. Nothing in the repository (README, workflow comments) refers to static analysis configured elsewhere, so the inconclusive condition does not apply.

**Evidence**

1. `.github/workflows/ci.yml:12-22` · sha256 `7d21ac5730d3`

   ````yaml
   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm test
   ````

2. Searched and found nothing: no line matches `/codeql|semgrep|gosec|bandit|sonar|snyk|eslint|sarif|njsscan|brakeman/i` in `.github/workflows/*.{yml,yaml}`, `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `bitbucket-pipelines.yml` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/codeql|semgrep|sonar|snyk|eslint|sarif|njsscan|\blint\b/i` in `package.json`, `README.md` (2 file(s) searched by the validator).

4. Searched and found nothing: no file matches `.semgrep.yml`, `.semgrep/**`, `.github/codeql/**`, `sonar-project.properties`, `**/.eslintrc*`, `**/eslint.config.*` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- A second workflow file that runs analysis: .github/workflows contains only ci.yml.
- A security lint plugin wired into `npm test` or a lint script: package.json has only `start` and `test` scripts and no eslint or plugin dependency.
- SAST configuration files (.semgrep.yml, .github/codeql, sonar-project.properties, ESLint config): none exist.
- A reference to GitHub default CodeQL setup or an organization-level scanner, which would make this inconclusive: README.md, CODEOWNERS and the workflow contain no such reference.
- Whether code scanning is enabled in repository settings cannot be seen from the tree; the tree gives no indication of it.

**Independent verification (upheld).** I listed every tracked file (15) and read the only CI workflow and package.json independently. The single job runs only checkout, setup-node, `npm ci` and `npm test`, and `npm test` is plain `node --test` with no pretest/posttest hook or lint script that could invoke an analyser indirectly. A repo-wide search (all files, not just CI and README) finds no mention of CodeQL, Semgrep, Sonar, Snyk, ESLint, SARIF, code scanning or static analysis, so there is neither a missed control under another name nor a reference to an externally configured scanner that would make the check inconclusive. The fail criterion (no CI job runs a static security analysis tool) is met.

1. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

2. `.github/workflows/ci.yml:21-22` · sha256 `298c9fdbfb5b`

   ````yaml
         - run: npm ci
         - run: npm test
   ````

3. Searched and found nothing: no line matches `/codeql|semgrep|sonar|snyk|eslint|sarif|static analysis|code scanning|\bsast\b|\blint/i` in `**/*` (15 file(s) searched by the validator).

**Remediation.** Add a job to .github/workflows/ci.yml (or a new workflow triggered by pull_request to main) that runs a static analysis tool with security rules for JavaScript, for example github/codeql-action init + analyze with `languages: javascript-typescript` and `security-events: write`, or Semgrep failing on findings, without continue-on-error.

**What an auditor samples.** An auditor typically asks which security testing is part of the development process and for the results on a sample of changes.

<a id="sec-003"></a>
### SEC-003 · Secret scanning guards the repository

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.12, A.5.17

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include protecting credentials; scanning is the detective control that keeps them out of the source.
- ISO 27001 A.8.12: Data leakage prevention: a detective measure is applied where sensitive information could leak.
- ISO 27001 A.5.17: Authentication information: exposure of secrets is detected.

</details>

**Finding.** No secret scanning tool is configured anywhere in the tree. The only CI workflow, .github/workflows/ci.yml, runs checkout, setup-node, npm ci and npm test; package.json has only start and test scripts and no hook tooling; there is no pre-commit, husky or lefthook configuration and no scanner configuration file. Nothing in the tree refers to a scanner configured elsewhere (README.md and the workflow do not mention GitHub secret scanning or push protection), so the inconclusive condition does not apply. The repository also has no .gitignore.

**Evidence**

1. `.github/workflows/ci.yml:15-22` · sha256 `a821bfa6fde4`

   ````yaml
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm test
   ````

2. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

3. Searched and found nothing: no line matches `/gitleaks|trufflehog|detect-secrets|ggshield|gitguardian|git-secrets|secretlint|secret.scanning|push.protection/i` in `.github/**`, `package.json`, `README.md`, `CODEOWNERS`, `infra/**`, `src/**`, `test/**` (14 file(s) searched by the validator).

4. Searched and found nothing: no file matches `.gitleaks.toml`, `.gitleaksignore`, `.secrets.baseline`, `.trufflehog*`, `.secretlintrc*`, `.pre-commit-config.yaml`, `.husky/**`, `lefthook.{yml,yaml}`, `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `.gitignore` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- A scanner step in any CI system: only one GitHub Actions workflow exists and it has no scanner; no other CI configuration files exist.
- Pre-commit enforcement (.pre-commit-config.yaml, .husky, lefthook, package.json prepare script): none.
- Scanner configuration or baseline files: none.
- A reference to scanning configured outside the tree (GitHub secret scanning, push protection, an organization-level scanner): no mention in README.md, the workflow or any other file.
- A .gitignore excluding environment and key files: no .gitignore exists.

**Independent verification (upheld).** I listed every tracked file in the tree (15 files: src, test, infra/main.tf, README.md, CODEOWNERS, package.json, package-lock.json and one workflow) and looked for a scanner under another name or at another level. The only workflow, .github/workflows/ci.yml, has a single job whose steps are checkout, setup-node, npm ci and npm test; package.json has only start and test scripts and no hook tooling in its dependencies, and package-lock.json lists only express, jsonwebtoken, pg and supertest. There is no pre-commit, husky or lefthook configuration, no scanner config file, and a wider search (including semgrep, codeql, trivy, snyk, talisman and any mention of hooks or push protection) matches nothing. README.md and CODEOWNERS do not refer to secret scanning configured elsewhere, so the inconclusive condition is not triggered and the fail criterion (no secret scanning tool configured in the tree) is met.

1. `.github/workflows/ci.yml:12-22` · sha256 `7d21ac5730d3`

   ````yaml
   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm test
   ````

2. `package.json:11-18` · sha256 `0b86a50de63d`

   ````json
     "dependencies": {
       "express": "4.21.2",
       "jsonwebtoken": "9.0.2",
       "pg": "8.13.1"
     },
     "devDependencies": {
       "supertest": "7.0.0"
     }
   ````

3. `README.md:11` · sha256 `5a61b962594a`

   ````
   Infrastructure lives in `infra/` and is applied by the platform team.
   ````

4. Searched and found nothing: no line matches `/gitleaks|trufflehog|detect-secrets|ggshield|gitguardian|git-secrets|secretlint|talisman|whispers|semgrep|codeql|trivy|snyk|sonar|husky|lefthook|pre-commit|push.protection|secret.scan|advanced.security/i` in `**/*`, `.github/**`, `package.json`, `package-lock.json`, `README.md`, `CODEOWNERS` (15 file(s) searched by the validator).

**Remediation.** Add a secret scanning step to .github/workflows/ci.yml that runs on pull_request and push (for example gitleaks) without continue-on-error, so a finding fails the job; add a .gitignore that excludes .env, key and .tfvars files.

**What an auditor samples.** An auditor typically asks for the secret scanning configuration and for how alerts were handled in the period.

<a id="vul-001"></a>
### VUL-001 · Dependency updates are automated and versions are locked

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.1 · ISO 27001: A.8.8

<details><summary>Why these controls</summary>

- SOC 2 CC7.1: The criterion covers procedures that identify susceptibility to newly discovered vulnerabilities.
- ISO 27001 A.8.8: Management of technical vulnerabilities: information about vulnerabilities in components is obtained and acted on.

</details>

**Finding.** The repository uses two package ecosystems: npm (package.json, with package-lock.json committed) and Terraform providers (infra/main.tf requires hashicorp/aws ~> 5.80). No Dependabot or Renovate configuration exists anywhere in the tree, and the only workflow, .github/workflows/ci.yml, runs on pull_request and push only (no schedule) and runs just `npm ci` and `npm test`, with no dependency audit step. In addition, infra/main.tf has no committed .terraform.lock.hcl, so the Terraform provider manifest has no lockfile. Nothing in the tree (README.md, CODEOWNERS) refers to an update or advisory mechanism configured elsewhere, so both branches of the fail criteria are met.

**Evidence**

1. Searched and found nothing: no file matches `.github/dependabot.{yml,yaml}`, `renovate.json`, `renovate.json5`, `.renovaterc`, `.renovaterc.json`, `.github/renovate.json`, `.github/renovate.json5`, `.gitlab/renovate.json` (15 file(s) in the repository, checked by the validator).

2. Searched and found nothing: no line matches `/npm audit|pnpm audit|yarn audit|osv-scanner|trivy|snyk|grype|schedule:/i` in `.github/workflows/*.{yml,yaml}`, `.gitlab-ci.yml` (1 file(s) searched by the validator).

3. Searched and found nothing: no file matches `**/.terraform.lock.hcl` (15 file(s) in the repository, checked by the validator).

4. `.github/workflows/ci.yml:3-7` · sha256 `ea6da06f7bc6`

   ````yaml
   on:
     pull_request:
       branches: [main]
     push:
       branches: [main]
   ````

5. `.github/workflows/ci.yml:21-22` · sha256 `298c9fdbfb5b`

   ````yaml
         - run: npm ci
         - run: npm test
   ````

6. `infra/main.tf:3-8` · sha256 `a7f92026211e`

   ````hcl
     required_providers {
       aws = {
         source  = "hashicorp/aws"
         version = "~> 5.80"
       }
     }
   ````

7. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

**Looked for and not found, or ruled out**

- Dependabot or Renovate configuration under any of the usual names and locations (.github/, repository root, .gitlab/): none exists.
- A scheduled CI job running a dependency audit: ci.yml is the only workflow, has no schedule trigger and no audit command; package.json scripts contain no audit script either.
- A Renovate key inside package.json: not present.
- A committed Terraform provider lockfile (.terraform.lock.hcl) for infra/main.tf: not present anywhere in the tree.
- A reference in README.md, CODEOWNERS or the workflow to a mechanism configured outside the repository (organization Renovate preset, Dependabot security updates in repository settings): none; README only says infrastructure is applied by the platform team.
- The npm lockfile: package-lock.json is committed, so the npm manifest itself is locked; the failure is the missing update/advisory mechanism and the missing Terraform lockfile.
- GitHub Actions versions (actions/checkout@v4, actions/setup-node@v4) are also not covered by any update mechanism.

**Independent verification (upheld).** I listed all 15 tracked files and looked for an update or advisory mechanism the reviewer might have missed: there is no Dependabot or Renovate configuration under any name, and the only workflow (.github/workflows/ci.yml) triggers on pull_request and push only and runs just `npm ci` and `npm test`. npm has a committed package-lock.json, but infra/main.tf declares the hashicorp/aws provider with no .terraform.lock.hcl anywhere in the tree, so the missing-lockfile branch of the fail criteria is also met. README.md, CODEOWNERS and package.json contain no mention of Renovate, Dependabot, an audit tool or an organization-wide preset, so the inconclusive condition does not apply. The workflow's own actions (actions/checkout@v4, actions/setup-node@v4) are a third ecosystem that is likewise uncovered, which only strengthens the failed verdict.

1. Searched and found nothing: no line matches `/renovate|dependabot|npm audit|osv-scanner|snyk|trivy|grype/i` in `README.md`, `CODEOWNERS`, `package.json`, `.github/**`, `infra/**`, `src/**`, `test/**` (14 file(s) searched by the validator).

2. Searched and found nothing: no file matches `**/.terraform.lock.hcl`, `**/renovate.json*`, `**/.renovaterc*`, `**/dependabot.{yml,yaml}` (15 file(s) in the repository, checked by the validator).

3. Searched and found nothing: no line matches `/schedule:|cron:|workflow_call|audit/i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

4. `.github/workflows/ci.yml:16-22` · sha256 `175abcf7e0a6`

   ````yaml
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm test
   ````

**Remediation.** Add .github/dependabot.yml with update entries for the npm ecosystem (directory /) and the terraform ecosystem (directory /infra), and commit infra/.terraform.lock.hcl generated by `terraform init`.

**What an auditor samples.** An auditor typically asks how vulnerabilities in third-party components are identified and within what time they are fixed, then samples dependency alerts and the changes that closed them.

<a id="vul-003"></a>
### VUL-003 · Infrastructure code is scanned for misconfiguration

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.1 · ISO 27001: A.8.9, A.8.8

<details><summary>Why these controls</summary>

- SOC 2 CC7.1: The criterion covers detecting changes to configurations that introduce new vulnerabilities.
- ISO 27001 A.8.9: Configuration management: security configurations are defined and checked.
- ISO 27001 A.8.8: Management of technical vulnerabilities: weaknesses in configuration are identified.

</details>

**Finding.** The tree contains infrastructure code: infra/main.tf defines an RDS instance, a KMS key and an S3 bucket. The only CI workflow, .github/workflows/ci.yml, has a single job `test` whose steps are checkout, setup-node, `npm ci` and `npm test`; no step runs tfsec, Checkov, Trivy, Terrascan, KICS or any other misconfiguration scanner. No other CI system, pre-commit configuration or scanner configuration file exists in the tree, and nothing refers to scanning done by an external platform. This meets the fail criteria.

**Evidence**

1. `infra/main.tf:29-31` · sha256 `bc73d52ada6b`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
     engine                      = "postgres"
   ````

2. `.github/workflows/ci.yml:12-22` · sha256 `7d21ac5730d3`

   ````yaml
   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm test
   ````

3. Searched and found nothing: no line matches `/tfsec|checkov|trivy|terrascan|kics|tflint|conftest|sentinel|snyk/i` in `.github/workflows/*.{yml,yaml}`, `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `bitbucket-pipelines.yml`, `.pre-commit-config.yaml` (1 file(s) searched by the validator).

4. Searched and found nothing: no file matches `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `bitbucket-pipelines.yml`, `.pre-commit-config.yaml` (15 file(s) in the repository, checked by the validator).

5. Searched and found nothing: no file matches `.tfsec/**`, `.checkov.{yml,yaml}`, `.tflint.hcl`, `**/*.rego`, `.trivyignore` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- A scanner step in any GitHub Actions workflow: ci.yml is the only workflow and runs only npm ci and npm test.
- Other CI systems (GitLab CI, CircleCI, Jenkins, Azure Pipelines, Bitbucket Pipelines) and pre-commit hooks: no such files exist.
- Scanner configuration or policy files (.tfsec/, .checkov.yml, .tflint.hcl, .trivyignore, Rego policies): none exist.
- A scan invoked indirectly through an npm script: package.json scripts are only start and test (node --test).
- A reference to scanning by an external platform (managed Terraform service, policy checks): none; there is no cloud/backend block in infra/main.tf, and README.md only says infrastructure is applied by the platform team, which says nothing about scanning.

**Independent verification (upheld).** I listed every file in the tree (15 files) and read the only CI definition, .github/workflows/ci.yml, in full: its single job `test` runs checkout, setup-node, `npm ci` and `npm test`, and package.json's `test` script is `node --test`, so no scanner is reached indirectly through npm. infra/main.tf is real, production-named Terraform (RDS, KMS, S3), so the tree does contain infrastructure code. No scanner name, scanner configuration, pre-commit file or other CI system appears anywhere in the tree, and the Terraform has no `cloud` or `backend` block pointing to a managed Terraform service. The README says only that the infrastructure is "applied by the platform team", which names who applies it and does not reference an external scanning or policy platform, so the inconclusive condition is not met and the fail criteria hold.

1. Searched and found nothing: no line matches `/tfsec|checkov|trivy|terrascan|kics|tflint|conftest|sentinel|snyk|app\.terraform\.io|spacelift|atlantis|env0|scalr/i` in `**/*`, `.github/**/*`, `.*` (15 file(s) searched by the validator).

2. Searched and found nothing: no line matches `/^\s*(cloud|backend)\b/i` in `**/*.tf` (1 file(s) searched by the validator).

3. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

4. `README.md:11` · sha256 `5a61b962594a`

   ````
   Infrastructure lives in `infra/` and is applied by the platform team.
   ````

**Remediation.** Add a job to .github/workflows/ci.yml (it already triggers on pull_request to main) that runs a misconfiguration scanner over infra/, for example `trivy config --exit-code 1 infra/` or the Checkov action, without continue-on-error.

**What an auditor samples.** An auditor typically asks how infrastructure configuration is checked against a baseline and for a sample of scan results.

<a id="acc-003"></a>
### ACC-003 · Passwords are stored with an adaptive hash

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.5, A.5.17

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include managing identification and authentication and protecting credentials.
- ISO 27001 A.8.5: Secure authentication: authentication information is protected where it is stored and checked.
- ISO 27001 A.5.17: Authentication information: stored passwords are protected.

</details>

**Finding.** The application does not handle passwords itself. Its only credential handling is requireAuth in src/middleware/auth.js, which verifies a bearer JWT against a public key from the environment (RS256), so it only verifies tokens issued elsewhere. There is no login, registration or password-reset route, no password column in any query (users queries select id, email, name, org_id, created_at), and no hashing library in package.json. The issuer of the tokens is not identified anywhere in the tree, so how passwords are stored cannot be judged from this repository.

**Evidence**

1. `src/middleware/auth.js:12-15` · sha256 `9cdb3bd75966`

   ````js
       req.user = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
         algorithms: ['RS256'],
         audience: 'ledgerly-api',
       });
   ````

2. `package.json:11-15` · sha256 `de9ea39eb23f`

   ````json
     "dependencies": {
       "express": "4.21.2",
       "jsonwebtoken": "9.0.2",
       "pg": "8.13.1"
     },
   ````

3. Searched and found nothing: no line matches `/password|passwd|pwd|bcrypt|argon2|scrypt|pbkdf2|createHash/i` in `src/*.js`, `src/*/*.js`, `package.json` (9 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/jwt\.sign|login|signin|sign-in/i` in `src/*.js`, `src/*/*.js` (8 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Any password field in source, SQL strings or request bodies: none.
- Any adaptive or fast hash function or library (bcrypt, argon2, scrypt, pbkdf2, crypto.createHash): none in source or package.json.
- Token issuance in this service (jwt.sign) that would imply a login flow: none.
- A named identity provider (auth0, okta, cognito, keycloak, OIDC, JWKS) in source, package.json or infra/main.tf: none; the issuer is unknown, only JWT_PUBLIC_KEY from the environment.
- infra/main.tf has manage_master_user_password = true; that is the RDS master credential held in Secrets Manager, not a user password handled by the application.

**What an auditor samples.** An auditor typically asks how passwords are stored and for the password policy, and may ask to see the hashing configuration.

<a id="acc-004"></a>
### ACC-004 · Sessions and tokens are verified and expire

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.5

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers identifying and authenticating users before access, which includes rejecting forged and expired credentials.
- ISO 27001 A.8.5: Secure authentication: authentication mechanisms resist forged and replayed credentials, and sessions end.

</details>

**Finding.** The one place that accepts a token, requireAuth in src/middleware/auth.js, verifies the signature with jwt.verify against a public key, pins algorithms to ['RS256'], checks the audience, and does not set ignoreExpiration, so a token whose exp has passed is rejected. The application issues no tokens and sets no cookies or sessions. Tokens are issued, and their lifetime set, by a party outside the repository: nothing in the tree shows that issued tokens carry an expiry, and requireAuth sets no maxAge and does not require an exp claim, so a token issued without exp would be accepted indefinitely. No issuer is checked either. Verification of what the repository can show is sound, but a bounded lifetime cannot be established from the tree.

**Evidence**

1. `src/middleware/auth.js:11-18` · sha256 `b21b5d6c811d`

   ````js
     try {
       req.user = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
         algorithms: ['RS256'],
         audience: 'ledgerly-api',
       });
     } catch (err) {
       return res.status(401).json({ error: 'unauthenticated' });
     }
   ````

2. Searched and found nothing: no line matches `/jwt\.sign|jwt\.decode|ignoreExpiration|maxAge|expiresIn/i` in `src/*.js`, `src/*/*.js` (8 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/cookie|session/i` in `src/*.js`, `src/*/*.js` (8 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- jwt.decode or any other path that reads a token without verifying it: none.
- ignoreExpiration or an algorithm list that includes 'none' or is taken from the token: none; algorithms is the fixed list ['RS256'].
- Token issuance (jwt.sign, expiresIn) in this service: none, so the lifetime of tokens is set elsewhere and is not visible.
- A maxAge option or an explicit check that the exp claim is present: none; expiry is enforced only if the issuer includes exp.
- An issuer check or a named identity provider or JWKS endpoint: none in source or infra/main.tf.
- Session cookies (Secure, HttpOnly, SameSite): the application uses none.
- Separate from this check: /api/admin/reports accepts requests with no token at all; that is reported under ACC-001.

**What an auditor samples.** An auditor typically asks for session timeout settings and how tokens are validated, and may test with an expired token.

<a id="acc-005"></a>
### ACC-005 · Authentication endpoints are protected against brute force

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.5

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers logical access security measures that protect authentication from attack.
- SOC 2 CC6.6: The criterion covers protection against threats from sources outside the system boundary.
- ISO 27001 A.8.5: Secure authentication: the log-on procedure protects against repeated guessing.

</details>

**Finding.** The application has no endpoint where a credential is guessed. The routes registered from src/app.js are GET /health, GET /api/users/me, GET and POST /api/invoices, and GET /api/admin/reports/revenue and /customers; none is a login, token-issue, password-reset or one-time-code endpoint, and the service only verifies bearer tokens issued elsewhere (requireAuth in src/middleware/auth.js). There is also no rate limiting anywhere in the application code, package.json or infra/main.tf, and no gateway or WAF is defined in the tree, so the control for the real credential endpoints, wherever they are, cannot be judged here.

**Evidence**

1. `src/app.js:15-18` · sha256 `66a7a9038f21`

   ````js
     app.use('/health', health);
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

2. `src/middleware/auth.js:12` · sha256 `9901e2cd7d43`

   ````js
       req.user = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
   ````

3. Searched and found nothing: no line matches `/login|signin|sign-in|/token|forgot|reset|otp|mfa|verify.?code/i` in `src/*.js`, `src/*/*.js` (8 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/rate.?limit|throttle|limiter|lockout|attempts|waf|api_gateway|apigateway/i` in `src/*.js`, `src/*/*.js`, `package.json`, `infra/*.tf` (10 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Login, token-issue, password-reset or one-time-code routes in any router: none; every registered route is listed in the rationale.
- Token issuance in this service (jwt.sign): none.
- A rate-limit or lockout library (express-rate-limit, express-slow-down, rate-limiter-flexible) in package.json or source: none.
- WAF rate rules or API gateway throttling in infra/main.tf: none; it defines only KMS, RDS and S3 resources.
- A reference to an external gateway, WAF or identity provider that would hold the control: none; README.md says only that infra/ is applied by the platform team.

**What an auditor samples.** An auditor typically asks for lockout or throttling settings and may test repeated failed logins.

<a id="chg-001"></a>
### CHG-001 · Changes to the default branch require review before merge

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.32, A.8.4

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers authorizing and approving changes before they are implemented; a required review on the default branch is an approval step for every change.
- ISO 27001 A.8.32: Change management: changes follow a controlled procedure that includes approval.
- ISO 27001 A.8.4: Access to source code: write access to the default branch is restricted, so that code changes only by a reviewed merge.

</details>

**Finding.** The repository holds only a supporting signal: CODEOWNERS assigns @ledgerly/backend to everything and @ledgerly/platform to /infra/ and /.github/, which names reviewers but does not make review mandatory. The only Terraform file, infra/main.tf, declares the hashicorp/aws provider and AWS resources only; it has no github provider, github_branch_protection, github_repository_ruleset or required_approving_review_count. The GitHub API collector was not requested for this run, so the branch settings of main are not available. The one workflow, .github/workflows/ci.yml, has contents: read permission and no push step, so nothing shows a direct push to main either.

**Evidence**

1. `CODEOWNERS:1-3` · sha256 `f26f7fa3187e`

   ````
   *           @ledgerly/backend
   /infra/     @ledgerly/platform
   /.github/   @ledgerly/platform
   ````

2. Searched and found nothing: no line matches `/github_branch_protection|github_repository_ruleset|required_approving_review_count|integrations/github/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

3. Searched and found nothing: no file matches `.github/rulesets/*`, `.github/settings.yml`, `.github/settings.yaml`, `.github/branch-protection*` (15 file(s) in the repository, checked by the validator).

4. Searched and found nothing: no line matches `/git push|contents:\s*write/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml` (1 file(s) searched by the validator).

5. `.github/workflows/ci.yml:9-10` · sha256 `893e619df25e`

   ````yaml
   permissions:
     contents: read
   ````

**Looked for and not found, or ruled out**

- Branch protection or ruleset from the GitHub API: collector unavailable (not requested for this run).
- An IaC resource managing repository settings (github_branch_protection, github_repository_ruleset, github provider): none in infra/main.tf, the only .tf file.
- Exported ruleset JSON or a probot settings file under .github/: not present.
- CI that pushes directly to main (git push, contents: write): not present in .github/workflows/ci.yml.
- Pull request template: not present; it would only be a supporting signal.

**What an auditor samples.** An auditor typically takes a sample of merged changes from the audit period and asks for the pull request, the approval by someone other than the author, and the passing checks for each. A screenshot or export of the branch protection settings supports the sample.

<a id="chg-002"></a>
### CHG-002 · Merges to the default branch require passing CI checks

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.32

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing and approving changes before they are implemented; a required check makes the test result a condition of the merge.
- ISO 27001 A.8.32: Change management: changes pass defined tests before they are put into use.

</details>

**Finding.** CI exists: .github/workflows/ci.yml runs the job `test` (npm ci, npm test) on pull requests to main and on pushes to main. Nothing in the tree makes that job a required status check: infra/main.tf holds AWS resources only, with no required_status_checks, github_branch_protection or github_repository_ruleset. The GitHub API collector was not requested for this run, so whether `test` blocks a merge cannot be established from this evidence.

**Evidence**

1. `.github/workflows/ci.yml:3-7` · sha256 `ea6da06f7bc6`

   ````yaml
   on:
     pull_request:
       branches: [main]
     push:
       branches: [main]
   ````

2. `.github/workflows/ci.yml:12-22` · sha256 `7d21ac5730d3`

   ````yaml
   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm test
   ````

3. Searched and found nothing: no line matches `/required_status_checks|github_branch_protection|github_repository_ruleset/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

4. Searched and found nothing: no file matches `.github/rulesets/*`, `.github/settings.yml`, `.github/settings.yaml` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- Required status checks from the GitHub API: collector unavailable (not requested for this run).
- An IaC resource listing required status checks: none in infra/main.tf, the only .tf file.
- Exported ruleset JSON or a settings file under .github/: not present.
- Other CI systems (.gitlab-ci.yml, .circleci, Jenkinsfile, azure-pipelines.yml, bitbucket-pipelines.yml): not present; ci.yml is the only CI configuration.
- Administrator exemption: cannot be assessed without the branch settings.

**What an auditor samples.** An auditor typically samples merged changes and asks for the check results at the time of merge, and for the branch protection settings that make them mandatory.

<a id="chg-003"></a>
### CHG-003 · Production deployments run from the CI/CD pipeline

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.32

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers implementing changes through a controlled process; a pipeline-only deployment is the mechanism that keeps unapproved changes out of production.
- ISO 27001 A.8.32: Change management: changes reach production only through the controlled procedure.

</details>

**Finding.** The tree has no deployment configuration for the service. The only workflow, .github/workflows/ci.yml, has one job, `test`, that runs npm ci and npm test with contents: read and no deploy step, environment, cloud credentials or OIDC permission. There is no Dockerfile, deploy or release script, Makefile, Procfile or platform manifest, and package.json has only `start` and `test` scripts. infra/main.tf defines production AWS resources (ledgerly-prod) but no pipeline applies it, and README.md says only that it 'is applied by the platform team' without saying how or from where, which is neither a pipeline job nor a documented manual deploy procedure. Deployment is therefore defined outside this repository, and neither the pass nor the fail criteria can be shown.

**Evidence**

1. `.github/workflows/ci.yml:12-22` · sha256 `7d21ac5730d3`

   ````yaml
   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm test
   ````

2. Searched and found nothing: no line matches `/deploy|release|environment:|terraform|kubectl|helm|gcloud|aws-actions|aws (ecs|lambda|s3)|id-token|secrets\./i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml` (1 file(s) searched by the validator).

3. Searched and found nothing: no file matches `**/deploy*`, `**/release*`, `Makefile`, `**/Makefile`, `Dockerfile`, `**/Dockerfile`, `docker-compose*.yml`, `Procfile`, `fly.toml`, `render.yaml`, `vercel.json`, `netlify.toml`, `app.yaml`, `scripts/*`, `bin/*`, `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `bitbucket-pipelines.yml` (15 file(s) in the repository, checked by the validator).

4. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

5. `README.md:11` · sha256 `5a61b962594a`

   ````
   Infrastructure lives in `infra/` and is applied by the platform team.
   ````

6. Searched and found nothing: no line matches `/aws_ecs|aws_lambda|aws_apprunner|aws_instance|aws_eks|aws_codedeploy|aws_codepipeline|local-exec/i` in `**/*.tf` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A pipeline job that deploys to production (deploy/release step, environment, cloud login, OIDC id-token, pipeline secrets): not present in ci.yml, the only workflow.
- Deploy or release scripts, Makefile targets, Dockerfile, Procfile or platform manifests (fly, render, vercel, netlify, app.yaml): not present.
- npm scripts that deploy: package.json has only start and test.
- Documented manual production deploy steps: README.md has none; its only related sentence says infra/ is applied by the platform team, without a procedure. This leaves open that Terraform is applied outside a pipeline, but the tree does not show it.
- Compute or delivery resources in Terraform that would show how the service is run (ECS, Lambda, App Runner, EC2, CodeDeploy, local-exec): none; infra/main.tf holds only KMS, RDS and S3.
- Reusable workflows or scripts called from outside the repository: none referenced.

**What an auditor samples.** An auditor typically asks how code reaches production and who can deploy, then matches a sample of production deployments to approved changes.

<a id="cry-002"></a>
### CRY-002 · Inbound traffic is served over TLS

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.7, CC6.6 · ISO 27001: A.8.24, A.8.20

<details><summary>Why these controls</summary>

- SOC 2 CC6.7: The criterion covers protecting information during transmission.
- SOC 2 CC6.6: The criterion covers logical access security measures at the system boundary.
- ISO 27001 A.8.24: Use of cryptography: information in transit is protected by encryption.
- ISO 27001 A.8.20: Networks security: information in networks is protected.

</details>

**Finding.** The tree does not define a public entry point. infra/main.tf declares only a KMS key, an RDS instance and an S3 bucket with its encryption and public access block: no load balancer, listener, CDN, API gateway, ingress or certificate. The application starts in src/server.js with Express's plain HTTP `listen` on PORT, and src/app.js sets no HSTS header and no `trust proxy`. Where and how TLS terminates cannot be read from the repository, which is the packet's stated inconclusive case rather than a failure.

**Evidence**

1. `src/server.js:5-9` · sha256 `ac76ef6bbae6`

   ````js
   const port = Number(process.env.PORT || 8080);
   
   createApp().listen(port, () => {
     console.log(`ledgerly-api listening on ${port}`);
   });
   ````

2. Searched and found nothing: no line matches `/aws_lb|aws_alb|aws_elb|cloudfront|api_gateway|apigatewayv2|listener|ingress|certificate/i` in `**/*.tf`, `.github/**/*.{yml,yaml}` (2 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/https\.createServer|createSecureServer|helmet|Strict-Transport-Security|hsts|trust proxy/i` in `src/**/*.js` (8 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Load balancer, listener, CloudFront, API Gateway, ACM certificate or ssl_policy resources in Terraform: none.
- Kubernetes ingress, Helm, compose or Dockerfile that would define the entry point: no such files in the tree; the only YAML is the CI workflow, which runs tests and deploys nothing.
- Application-level TLS (https.createServer, http2 createSecureServer): not used; src/server.js calls Express `listen`, which is plain HTTP.
- HSTS header, helmet, or `trust proxy`: none in src/app.js or elsewhere under src/.
- README says infrastructure is applied by the platform team, which suggests the entry point is defined elsewhere; that is not evidence either way.

**What an auditor samples.** An auditor typically asks for the TLS configuration of each public endpoint, often as a scan report.

<a id="dat-001"></a>
### DAT-001 · A deletion path exists for user data

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: C1.2, P4.3 · ISO 27001: A.8.10

<details><summary>Why these controls</summary>

- SOC 2 C1.2: The criterion covers disposing of confidential information.
- SOC 2 P4.3: The criterion covers secure disposal of personal information.
- ISO 27001 A.8.10: Information deletion: information is deleted when it is no longer required.

</details>

**Finding.** The API reads personal data (email, name) from a `users` table in `src/routes/users.js` and `src/routes/admin-reports.js`, and the tree declares the PostgreSQL instance and a receipts bucket in `infra/main.tf`. No route, job or command in the tree deletes or anonymises anything: the only write statement in the application is the invoice INSERT in `src/routes/invoices.js`. The tree also contains no statement that creates or updates a user, and no schema or migration, so user records are written by a component outside this repository (the README describes this API as sitting behind the Ledgerly web app). Whether that component also deletes them cannot be read from here, so the pass criteria are not met and the fail criteria cannot be settled either. If this repository is the only code that touches the database, this is a failure.

**Evidence**

1. `src/routes/users.js:10` · sha256 `50d06ad7a301`

   ````js
       const { rows } = await db.query('SELECT id, email, name FROM users WHERE id = $1', [req.user.sub]);
   ````

2. `src/routes/admin-reports.js:22` · sha256 `6c0a623c1b19`

   ````js
       const { rows } = await db.query('SELECT id, email, name, org_id, created_at FROM users ORDER BY created_at DESC');
   ````

3. `src/routes/invoices.js:27` · sha256 `277dff2ff435`

   ````js
         'INSERT INTO invoices (org_id, number, total_cents, status) VALUES ($1, $2, $3, $4) RETURNING id',
   ````

4. `README.md:3` · sha256 `a5c28a931fd4`

   ````
   Invoicing API behind the Ledgerly web app. Express on Node.js, PostgreSQL on RDS, receipts in S3.
   ````

5. Searched and found nothing: no line matches `/DELETE FROM|\.delete\(|\.destroy\(|\.remove\(|delete_?user|delete_?account|anonymi[sz]e|erase|purge|gdpr|deleted_at|soft.?delete|DeleteObject/i` in `src/**/*.js`, `test/**/*.js`, `**/*.sql` (9 file(s) searched by the validator).

6. Searched and found nothing: no line matches `/INSERT INTO users|UPDATE users/i` in `src/**/*.js`, `test/**/*.js`, `**/*.sql` (9 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A DELETE route on /api/users or an account-deletion handler: none; `src/routes/users.js` defines only GET /me.
- A SQL DELETE or anonymising UPDATE anywhere in src/: none.
- A scheduled job, CLI command or package.json script for erasure: none; package.json has only `start` and `test`, and the only workflow is `.github/workflows/ci.yml` (npm ci, npm test).
- Schema or migration files with ON DELETE CASCADE: there are no .sql files or migrations in the tree.
- Deletion of receipt objects from the S3 bucket `ledgerly-prod-receipts`: no code in the tree reads or writes S3 at all.
- Code that creates users (INSERT/UPDATE on users): none, which is why ownership of the user lifecycle cannot be attributed to this repository.
- A document that says which service owns account deletion: none; README.md does not mention it.

**What an auditor samples.** An auditor typically asks for the deletion procedure and for a sample of completed deletion requests.

<a id="dat-003"></a>
### DAT-003 · Non-production environments do not use production data

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.33, A.8.11

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion's points of focus include protecting confidential and personal information during development and testing.
- ISO 27001 A.8.33: Test information: information used for testing is selected and protected.
- ISO 27001 A.8.11: Data masking: data is masked where real values are not needed.

</details>

**Finding.** The tree has no seed scripts, fixtures, factories or environment tooling, so it does not show where non-production data comes from. The only test file, `test/auth.test.js`, exercises authentication failures and the health route and uses no data set. `infra/main.tf` defines production resources only (`ledgerly-prod`, `ledgerly-prod-receipts`), and no script, workflow or document copies, dumps or restores a database. Nothing meets the fail criteria, and the pass criteria need a visible synthetic source, which is absent.

**Evidence**

1. Searched and found nothing: no file matches `**/seed*`, `**/seeds/**`, `**/fixtures/**`, `**/factories/**`, `**/testdata/**`, `**/*.fixture.*`, `**/mock*/**` (15 file(s) in the repository, checked by the validator).

2. Searched and found nothing: no line matches `/pg_dump|pg_restore|mysqldump|mongodump|snapshot_identifier|restore_to_point_in_time|anonymi[sz]e|mask|faker|scrub/i` in `**/*.{sh,sql,py,js,ts,yml,yaml,md,tf}`, `Makefile`, `**/Makefile` (12 file(s) searched by the validator).

3. `test/auth.test.js:13-16` · sha256 `c4977e1dce5b`

   ````js
   test('users require a bearer token', async () => {
     const res = await request(createApp()).get('/api/users/me');
     assert.strictEqual(res.status, 401);
   });
   ````

4. `infra/main.tf:30` · sha256 `90e7a3422f21`

   ````hcl
     identifier                  = "ledgerly-prod"
   ````

**Looked for and not found, or ruled out**

- Seed scripts, fixtures, factories or mock data directories: none in the tree.
- A dump, restore or snapshot-copy script (shell, Makefile, SQL, workflow step): none; there are no .sh files or Makefile, and `ci.yml` runs only npm ci and npm test.
- Terraform that restores a non-production database from a production snapshot (snapshot_identifier, restore_to_point_in_time): none; the only database resource is `ledgerly-prod`.
- Non-production configuration (.env files, docker-compose, staging tfvars or workspaces) that points at production stores: no such files exist; `src/db.js` takes DATABASE_URL from the environment, whose value is not in the tree.
- Real personal data in test files: `test/auth.test.js` contains no personal data.
- A document describing how staging or developer data is produced: README.md does not cover it.

**What an auditor samples.** An auditor typically asks what data is used in test environments and how production data is kept out or masked.

<a id="inf-001"></a>
### INF-001 · IAM policies in infrastructure code follow least privilege

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.2, A.8.3

<details><summary>Why these controls</summary>

- SOC 2 CC6.3: The criterion covers authorizing access based on roles with consideration of least privilege.
- SOC 2 CC6.1: The criterion covers logical access security over infrastructure.
- ISO 27001 A.8.2: Privileged access rights: privileged rights are restricted and allocated narrowly.
- ISO 27001 A.8.3: Information access restriction: access by workloads is limited to what they need.

</details>

**Finding.** The only infrastructure code in the tree is infra/main.tf, which declares an AWS provider, a KMS key (aws_kms_key.data, no explicit key policy), an RDS instance and an S3 bucket with its encryption and public access block. It declares no IAM roles, policies, policy documents, attachments or trust policies, so there is nothing to judge for least privilege. The criteria state that a tree with no IAM resources is inconclusive, not a pass: identities and policies are managed elsewhere.

**Evidence**

1. Searched and found nothing: no line matches `/aws_iam_|google_project_iam|google_service_account|azurerm_role_assignment/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

2. Searched and found nothing: no line matches `/assume_role_policy|Principal|AdministratorAccess|PowerUserAccess|\bpolicy\s*=/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

3. `infra/main.tf:24-27` · sha256 `45a867c2f7ec`

   ````hcl
   resource "aws_kms_key" "data" {
     description         = "Ledgerly data at rest"
     enable_key_rotation = true
   }
   ````

**Looked for and not found, or ruled out**

- IAM roles, policies, policy documents and attachments in any .tf file: none (infra/main.tf is the only Terraform file).
- Inline resource policies (KMS key policy, S3 bucket policy) with wildcard principals or actions: none declared; the KMS key uses the default key policy.
- Other IaC formats (CloudFormation, CDK, Pulumi, Kubernetes manifests, policy JSON files): none in the tree; the only JSON files are package.json and package-lock.json.
- Cloud role assumption in .github/workflows/ci.yml (OIDC role, cloud credentials): none; the workflow only runs npm ci and npm test with contents: read.

**What an auditor samples.** An auditor typically asks for the list of roles with administrative rights and the justification for each.

<a id="inf-004"></a>
### INF-004 · Infrastructure state is stored remotely, encrypted and locked

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.9

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers protecting information assets; infrastructure state holds resource details and often secrets.
- ISO 27001 A.8.9: Configuration management: configuration records are stored and protected from unauthorized change.

</details>

**Finding.** The terraform block in infra/main.tf sets only required_version and required_providers; it declares no backend and no cloud block, so the state location, its encryption and its locking are not stated in the tree. No state file, backup or .terraform directory is committed, so the fail criteria are not met either. With no backend declared and no state committed, the criteria make this inconclusive: state is local by default or supplied at run time, and neither can be settled from the repository. The only CI workflow does not run Terraform, so no backend configuration is passed there.

**Evidence**

1. `infra/main.tf:1-9` · sha256 `5d6a1433ef67`

   ````hcl
   terraform {
     required_version = ">= 1.6"
     required_providers {
       aws = {
         source  = "hashicorp/aws"
         version = "~> 5.80"
       }
     }
   }
   ````

2. Searched and found nothing: no line matches `/backend\s+"|cloud\s*\{|dynamodb_table|use_lockfile|encrypt\s*=/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

3. Searched and found nothing: no file matches `**/*.tfstate`, `**/*.tfstate.backup`, `**/*.tfstate.*`, `**/.terraform/**` (15 file(s) in the repository, checked by the validator).

4. Searched and found nothing: no file matches `**/*.tfbackend`, `**/backend.hcl`, `**/terragrunt.hcl`, `**/*.tfvars` (15 file(s) in the repository, checked by the validator).

5. Searched and found nothing: no line matches `/terraform|tofu|backend-config/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A backend or cloud block in any Terraform file: none.
- Partial backend configuration files (*.tfbackend, backend.hcl), Terragrunt or tfvars files: none.
- A wrapper or CI step passing -backend-config: .github/workflows/ci.yml only runs npm ci and npm test; no Terraform invocation exists in the repository.
- Committed state (*.tfstate, backups, .terraform/): none.
- A .gitignore excluding state files: the repository has no .gitignore, so nothing prevents a local state file from being committed later.
- The kms_key_id match from the collector (infra/main.tf:39) is the RDS storage key, not state encryption.

**What an auditor samples.** An auditor typically asks where infrastructure state is kept and who can read or change it.

<a id="log-002"></a>
### LOG-002 · Logs do not contain secrets or request credentials

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: C1.1 · ISO 27001: A.8.15, A.8.11

<details><summary>Why these controls</summary>

- SOC 2 C1.1: The criterion covers identifying and protecting confidential information; logs are a place where it leaks.
- ISO 27001 A.8.15: Logging: logs are protected and do not expose sensitive information.
- ISO 27001 A.8.11: Data masking: sensitive values are masked where they would otherwise be exposed.

</details>

**Finding.** No log call in the tree writes a password, token, authorization header, or a request, body or header object directly: the only two calls are the startup console.log in src/server.js (port number) and console.error(err) in the error handler of src/app.js. No redaction is configured. The second call writes the whole error object, and what that object carries is decided by code that is not in the repository: errors forwarded from express.json() (registered on line 13) and from pg. Whether a body-parser parse error or a pg error carries the raw request body or submitted values as properties cannot be read from this tree (no node_modules, and package-lock.json has no entry to inspect), so the pass criteria cannot be confirmed and the fail criteria cannot be shown from the code.

**Evidence**

1. `src/app.js:20-23` · sha256 `8078f6af13ea`

   ````js
     app.use((err, req, res, next) => {
       console.error(err);
       res.status(500).json({ error: 'internal_error' });
     });
   ````

2. `src/app.js:13` · sha256 `ddb2589a1ec5`

   ````js
     app.use(express.json({ limit: '100kb' }));
   ````

3. `src/server.js:7-9` · sha256 `eee2574adf06`

   ````js
   createApp().listen(port, () => {
     console.log(`ledgerly-api listening on ${port}`);
   });
   ````

4. Searched and found nothing: no line matches `/console\.[a-z]+\(.*(req\b|request|body|headers|password|token|authorization|secret|cookie)/i` in `src/**/*.js` (8 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/redact|mask|scrub|sanitize|censor/i` in `src/**/*.js`, `package.json` (9 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Every log call in src/: two exist, both read; neither takes req, req.body or req.headers as an argument.
- Request-logging middleware (morgan, pino-http, express-winston): none registered or in package.json.
- Logger redaction configuration: none; logging is bare console.
- What console.error(err) can print: the error objects come from express.json() and pg, whose source is not in the tree. To my knowledge body-parser attaches the raw body text to its JSON parse error as a `body` property, which console.error would print for a malformed request body; this could not be confirmed here because the library is not in the repository and the reviewer does not run code. It should be checked before this is treated as passing.
- The catch in requireAuth (src/middleware/auth.js line 16) discards the jwt error and does not log the token.
- DATABASE_URL and JWT_PUBLIC_KEY are read from the environment and never passed to a log call.

**What an auditor samples.** An auditor typically asks who can read logs and whether logs contain sensitive data, and may inspect a sample of log entries.

<a id="log-003"></a>
### LOG-003 · Cloud audit logging is enabled in infrastructure code

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.15

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers monitoring infrastructure for anomalies; an audit trail is the record that monitoring reads.
- ISO 27001 A.8.15: Logging: activity on infrastructure is recorded and the records are protected.

</details>

**Finding.** infra/main.tf is the only Terraform file and it defines workload resources only: a KMS key, the RDS instance ledgerly-prod, and the receipts S3 bucket with its encryption and public access block. It defines no account-level resource (no IAM account settings, organization, or account baseline) and no audit trail, so the account's CloudTrail would be defined elsewhere and cannot be read here. This is the packet's inconclusive condition, not the fail condition, which requires the tree to manage the account baseline.

**Evidence**

1. `infra/main.tf:24-30` · sha256 `7cd43893e788`

   ````hcl
   resource "aws_kms_key" "data" {
     description         = "Ledgerly data at rest"
     enable_key_rotation = true
   }
   
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
   ````

2. `infra/main.tf:46-48` · sha256 `01f9c2f65ddf`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   ````

3. Searched and found nothing: no line matches `/aws_cloudtrail|aws_config_configuration_recorder|aws_guardduty|aws_flow_log/i` in `**/*.tf` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/aws_iam_account|aws_organizations|aws_account|aws_iam_(user|group)/i` in `**/*.tf` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- An account-level audit trail (aws_cloudtrail, Config recorder, GuardDuty): none in infra/main.tf.
- Account-level resources that would make this tree the account baseline: none.
- Other infrastructure files (other .tf, modules, CloudFormation, CDK, Pulumi): infra/main.tf is the only infrastructure file in the repository.
- Access logs on the resources that are defined, which the signals mention but the pass and fail criteria do not decide: aws_db_instance.main sets no enabled_cloudwatch_logs_exports and the receipts bucket has no aws_s3_bucket_logging.
- README.md says infra/ is applied by the platform team; it does not say where the account baseline lives.

**What an auditor samples.** An auditor typically asks for the audit trail configuration of each cloud account and for evidence that the logs cannot be altered.

<a id="log-005"></a>
### LOG-005 · Log retention is defined

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.15

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers analysing anomalies to determine whether they are security events; that analysis needs logs kept long enough.
- ISO 27001 A.8.15: Logging: logs are stored and kept for a defined period.

</details>

**Finding.** infra/main.tf declares no log destination: no CloudWatch log group, no log bucket or sink, and no retention setting. The application logs only to stdout and stderr through console, so its logs are collected by whatever platform runs it, which is not configured in this tree. With no declared destination there is nothing to judge retention on, which is the packet's inconclusive condition.

**Evidence**

1. Searched and found nothing: no line matches `/aws_cloudwatch_log_group|retention_in_days|retention_days|lifecycle_rule|expiration|aws_s3_bucket_logging/i` in `**/*.tf` (1 file(s) searched by the validator).

2. `infra/main.tf:46-48` · sha256 `01f9c2f65ddf`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   ````

3. `src/app.js:21` · sha256 `dc3ffad69bac`

   ````js
       console.error(err);
   ````

**Looked for and not found, or ruled out**

- CloudWatch log groups or other log sinks in Terraform: none.
- Whether the one bucket that is declared is a log destination: aws_s3_bucket.receipts stores receipts, not logs, and nothing writes logs to it.
- Log exports from the database (enabled_cloudwatch_logs_exports), which would create log groups implicitly: not set on aws_db_instance.main.
- A log shipper or agent configuration in the repository (fluent-bit, vector, cloudwatch agent): none.
- backup_retention_period = 14 on the database is backup retention, not log retention, and was not counted.

**What an auditor samples.** An auditor typically asks for the log retention policy and for the settings that implement it.

<a id="sdl-003"></a>
### SDL-003 · Production and non-production environments are separate

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.31

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing changes before implementation; a separate environment is where that testing can happen without touching production.
- ISO 27001 A.8.31: Separation of development, test and production environments.

</details>

**Finding.** infra/main.tf defines exactly one environment: a database `ledgerly-prod` and a bucket `ledgerly-prod-receipts`, with no backend block, workspace, environment variable or tfvars file. No non-production environment is defined, so the pass criteria are not met, but nothing shows shared use either: no configuration points a non-production deployment at these resources, the application reads its database only from DATABASE_URL, and the CI tests do not connect to a database. README.md says infrastructure is applied by the platform team, so where testing happens and how environments are created is outside the tree; this is the packet's inconclusive condition.

**Evidence**

1. `infra/main.tf:29-30` · sha256 `ab819deef3da`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
   ````

2. `infra/main.tf:46-48` · sha256 `01f9c2f65ddf`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   ````

3. `src/db.js:5-8` · sha256 `adafb933b845`

   ````js
   const pool = new Pool({
     connectionString: process.env.DATABASE_URL,
     ssl: { rejectUnauthorized: true },
   });
   ````

4. `README.md:11` · sha256 `5a61b962594a`

   ````
   Infrastructure lives in `infra/` and is applied by the platform team.
   ````

5. Searched and found nothing: no line matches `/backend\s+"|workspace|var\.env|staging|sandbox|preprod|\bdev\b|\bqa\b/i` in `**/*.tf` (1 file(s) searched by the validator).

6. Searched and found nothing: no file matches `**/*.tfvars`, `**/environments/**`, `**/envs/**`, `**/overlays/**`, `**/.env.*`, `**/values-*.{yml,yaml}`, `**/config/*.{json,yml,yaml,toml}` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- A second environment in Terraform (staging/dev resources, per-environment modules, workspaces, a backend with per-environment state keys): none; infra/ holds only main.tf with hard-coded prod names.
- Per-environment variable files or directories (*.tfvars, environments/, envs/, .env.*): none exist.
- Evidence of shared use that would make this a failure (a CI or non-production config with the production DATABASE_URL or bucket, a deploy job that tests against prod): the workflow has no deploy step, no secrets and no env block, and test/auth.test.js exercises only routes that return before any query.
- Application configuration selecting resources per environment: src/db.js reads only DATABASE_URL and no NODE_ENV or environment switch exists in src/.
- Terraform state location: no backend block, so state handling is decided by whoever applies it and is not visible in the tree.

**What an auditor samples.** An auditor typically asks for the list of environments, how they are separated, and who has access to each.

<a id="sec-002"></a>
### SEC-002 · Secrets are supplied from a secret store at run time

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.24

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include managing credentials for infrastructure and software and protecting encryption keys.
- ISO 27001 A.5.17: Authentication information: secrets are distributed and stored through a controlled mechanism.
- ISO 27001 A.8.24: Use of cryptography: keys and secrets are managed through their life cycle.

</details>

**Finding.** Half of the mechanism is in the tree. src/db.js and src/middleware/auth.js read DATABASE_URL and JWT_PUBLIC_KEY from the environment, and infra/main.tf has RDS keep the master password in Secrets Manager (manage_master_user_password = true); no production value is committed. But infra/main.tf defines no workload (no ECS task, Lambda, EC2, Kubernetes or other compute resource) and nothing else in the tree is a deployment manifest, so nothing shows how DATABASE_URL or JWT_PUBLIC_KEY reach the running process or that the managed secret is what is injected. README.md says infrastructure is applied by the platform team, so deployment is configured outside this repository.

**Evidence**

1. `src/db.js:6` · sha256 `1b2a4b2804c1`

   ````js
     connectionString: process.env.DATABASE_URL,
   ````

2. `src/middleware/auth.js:12` · sha256 `9901e2cd7d43`

   ````js
       req.user = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
   ````

3. `infra/main.tf:36-37` · sha256 `c69b7a105c06`

   ````hcl
     username                    = "ledgerly"
     manage_master_user_password = true
   ````

4. `README.md:11` · sha256 `5a61b962594a`

   ````
   Infrastructure lives in `infra/` and is applied by the platform team.
   ````

5. Searched and found nothing: no line matches `/aws_ecs|aws_lambda|aws_instance|aws_apprunner|aws_secretsmanager|aws_ssm_parameter|secretKeyRef|valueFrom|DATABASE_URL|JWT_PUBLIC_KEY/i` in `infra/**` (1 file(s) searched by the validator).

6. Searched and found nothing: no file matches `**/Dockerfile`, `**/docker-compose*.{yml,yaml}`, `**/Procfile`, `**/*.tfvars`, `**/.env`, `**/.env.*`, `k8s/**`, `deploy/**`, `helm/**` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- A compute resource or task definition in Terraform that injects secrets into the workload: none; main.tf has only KMS, RDS and S3 resources.
- A deployment step in CI: .github/workflows/ci.yml only runs npm ci and npm test, with no deploy job.
- Dockerfile, compose file, Kubernetes or Helm manifests, Procfile: none exist.
- A secret manager client in application code (GetSecretValue and similar): none; the application only reads process.env.
- Committed environment or secrets files carrying production values: none, so the fail criteria are not met.
- Any definition of where JWT_PUBLIC_KEY comes from: not found anywhere in the tree.

**What an auditor samples.** An auditor typically asks where secrets are stored, who can read them, and how they are rotated.

<a id="vul-002"></a>
### VUL-002 · Container images are pinned and scanned

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC7.1 · ISO 27001: A.8.8

<details><summary>Why these controls</summary>

- SOC 2 CC7.1: The criterion covers detection procedures that identify susceptibility to newly discovered vulnerabilities, here in the images that run in production.
- ISO 27001 A.8.8: Management of technical vulnerabilities: vulnerabilities in deployed components are identified.

</details>

**Finding.** The repository contains no Dockerfile, so there are no container images to check.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for image scan results and for how findings above a severity threshold are handled.

<a id="bck-001"></a>
### BCK-001 · Databases have automated backups with a retention period

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: A1.2 · ISO 27001: A.8.13

<details><summary>Why these controls</summary>

- SOC 2 A1.2: The criterion covers data backup processes and recovery infrastructure.
- ISO 27001 A.8.13: Information backup: backup copies are taken and kept according to a defined rule.

</details>

**Finding.** infra/main.tf is the only infrastructure file in the tree and declares exactly one database, aws_db_instance.main (identifier ledgerly-prod). It sets backup_retention_period = 14 explicitly, which enables RDS automated backups with a retention above the 7-day minimum. deletion_protection = true and skip_final_snapshot = false additionally guard against loss on delete. No other database resource (cluster, DynamoDB, cache, DocumentDB) is declared anywhere in the tree.

**Evidence**

1. `infra/main.tf:29-31` · sha256 `bc73d52ada6b`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
     engine                      = "postgres"
   ````

2. `infra/main.tf:40-43` · sha256 `2c875a843ce1`

   ````hcl
     backup_retention_period     = 14
     deletion_protection         = true
     publicly_accessible         = false
     skip_final_snapshot         = false
   ````

3. Searched and found nothing: no line matches `/resource\s+"(aws_rds_cluster|aws_dynamodb_table|aws_docdb_cluster|aws_elasticache_\w+|aws_redshift_cluster|aws_neptune_cluster)"/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Other database resources besides aws_db_instance.main (aws_rds_cluster, aws_dynamodb_table, aws_docdb_cluster, ElastiCache, Redshift, Neptune): none declared.
- Other infrastructure files (additional *.tf, *.tf.json, *.tfvars, Terraform modules, CloudFormation/CDK/Pulumi/Helm): none exist; infra/main.tf is the only one and it calls no modules.
- A later override of the retention (second resource block, variable, or tfvars setting it to 0): none; the value is a literal 14.
- An aws_backup_plan / aws_backup_selection: none declared, and none is needed because the instance sets its own retention.
- Explicit backup_window or a final_snapshot_identifier: not set. Not required by the pass criteria; note that skip_final_snapshot = false without final_snapshot_identifier makes a destroy fail rather than lose data.
- Point-in-time recovery: no separate setting exists for aws_db_instance; it follows from automated backups being on.

**Independent verification (upheld).** I listed every file in the tree (15 files, none untracked): infra/main.tf is the only infrastructure-as-code file, with no modules, tfvars, CloudFormation, compose or Kubernetes manifests that could declare another database or override settings. It declares one database, aws_db_instance.main, with a literal backup_retention_period = 14 (not a variable, so no default or tfvars can lower it), plus deletion_protection = true and skip_final_snapshot = false; there is no replicate_source_db, lifecycle block or later resource that undoes this. The only other data references are the application's pg pool against DATABASE_URL and the README stating PostgreSQL on RDS, which match that single instance. RDS automated backups with non-zero retention include point-in-time recovery, so the pass criteria (automated backups, explicit retention of at least 7 days, every declared database) are met.

1. `infra/main.tf:29-44` · sha256 `0af4c3785629`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
     engine                      = "postgres"
     engine_version              = "16.4"
     instance_class              = "db.t4g.medium"
     allocated_storage           = 100
     db_subnet_group_name        = var.db_subnet_group
     username                    = "ledgerly"
     manage_master_user_password = true
     storage_encrypted           = true
     kms_key_id                  = aws_kms_key.data.arn
     backup_retention_period     = 14
     deletion_protection         = true
     publicly_accessible         = false
     skip_final_snapshot         = false
   }
   ````

2. Searched and found nothing: no line matches `/backup_retention_period\s*=\s*0\b|replicate_source_db|resource\s+"aws_(rds_cluster|dynamodb_table|docdb_cluster|elasticache_\w+|redshift_cluster|neptune_cluster|memorydb_cluster|lightsail_database|opensearch_domain)"|AWS::(RDS|DynamoDB)::/i` in `**/*.tf`, `**/*.tf.json`, `**/*.tfvars`, `**/*.{yml,yaml}` (2 file(s) searched by the validator).

3. `README.md:3` · sha256 `a5c28a931fd4`

   ````
   Invoicing API behind the Ledgerly web app. Express on Node.js, PostgreSQL on RDS, receipts in S3.
   ````

**What an auditor samples.** An auditor typically asks for the backup configuration of each production data store and for evidence of a successful restore test.

<a id="cry-001"></a>
### CRY-001 · Data stores defined in infrastructure code are encrypted at rest

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.24

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include using encryption to protect data at rest and protecting the keys.
- ISO 27001 A.8.24: Use of cryptography: cryptography, including key management, is applied to protect stored information.

</details>

**Finding.** infra/main.tf is the only Terraform file and declares two data stores. aws_db_instance.main sets storage_encrypted = true with kms_key_id pointing at aws_kms_key.data. aws_s3_bucket.receipts has an aws_s3_bucket_server_side_encryption_configuration that applies aws:kms with the same key (S3 also encrypts by default and nothing turns that off). The key is a KMS resource referenced by ARN, not key material in the configuration, and no module creates data stores out of sight.

**Evidence**

1. `infra/main.tf:29` · sha256 `0e843f930d0f`

   ````hcl
   resource "aws_db_instance" "main" {
   ````

2. `infra/main.tf:38-39` · sha256 `0f688a2fbf78`

   ````hcl
     storage_encrypted           = true
     kms_key_id                  = aws_kms_key.data.arn
   ````

3. `infra/main.tf:46-59` · sha256 `fe6c663a26ba`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   
   resource "aws_s3_bucket_server_side_encryption_configuration" "receipts" {
     bucket = aws_s3_bucket.receipts.id
   
     rule {
       apply_server_side_encryption_by_default {
         sse_algorithm     = "aws:kms"
         kms_master_key_id = aws_kms_key.data.arn
       }
     }
   }
   ````

4. Searched and found nothing: no line matches `/^\s*module\s+"/i` in `**/*.tf` (1 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/resource\s+"aws_(ebs_volume|dynamodb_table|efs_file_system|elasticache|sqs_queue|sns_topic|redshift|rds_cluster|db_snapshot|opensearch|kinesis)/i` in `**/*.tf` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Module blocks that could create data stores from source outside the repository: none; the only `source` line is the hashicorp/aws provider.
- Other data store resource types (EBS, DynamoDB, EFS, ElastiCache, SQS, SNS, Redshift, Aurora, OpenSearch, Kinesis): none declared; the file holds five resources in total (KMS key, DB instance, bucket, bucket SSE configuration, bucket public access block).
- Other infrastructure code (additional .tf files, .tfvars, CloudFormation, Kubernetes or compose YAML, Dockerfiles): none in the tree; infra/main.tf is the only infrastructure file.
- Key material written into configuration: none; both stores reference aws_kms_key.data.arn.
- RDS automated backups (backup_retention_period = 14) are not a separate resource; they inherit the instance's encryption.

**Independent verification (upheld).** I read infra/main.tf in full and listed every tracked file: it is the only infrastructure code in the repository (no other Terraform, CloudFormation, Kubernetes or compose files). It declares exactly two data stores. aws_db_instance.main sets storage_encrypted = true with a KMS key ARN, and aws_s3_bucket.receipts has an SSE configuration bound to that same bucket using aws:kms with the same key; no later line, override or variable undoes either. The key is an aws_kms_key resource with rotation enabled, no key material is in the configuration, and there are no modules or resource types beyond the KMS key, the DB instance and the three S3 resources.

1. `infra/main.tf:24-27` · sha256 `45a867c2f7ec`

   ````hcl
   resource "aws_kms_key" "data" {
     description         = "Ledgerly data at rest"
     enable_key_rotation = true
   }
   ````

2. Searched and found nothing: no line matches `/resource\s+"(?!aws_(kms_key|db_instance|s3_bucket|s3_bucket_server_side_encryption_configuration|s3_bucket_public_access_block)")/i` in `**/*.tf` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/storage_encrypted\s*=\s*false|sse_algorithm\s*=\s*"(?!aws:kms")/i` in `**/*.tf` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/AWS::|PersistentVolume|azurerm_|google_|volumes:/i` in `**/*.{yml,yaml,json,hcl,tfvars}` (3 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for the encryption settings of each production data store, as configuration or as a console export, and for how keys are managed.

<a id="cry-003"></a>
### CRY-003 · Connections to data stores and services verify TLS

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.7 · ISO 27001: A.8.24

<details><summary>Why these controls</summary>

- SOC 2 CC6.7: The criterion covers protecting information during transmission between system components.
- ISO 27001 A.8.24: Use of cryptography: information in transit between components is protected by encryption.

</details>

**Finding.** The only client connection the tree configures is the PostgreSQL pool in src/db.js, which every route module reaches through `require('../db')`. It is created with `ssl: { rejectUnauthorized: true }`, so TLS with certificate verification is set explicitly in code rather than left to the environment. Nothing in the tree disables TLS or verification, and package.json has no other data store or HTTP client dependency (express, jsonwebtoken and pg only). JWT verification in src/middleware/auth.js uses a public key from the environment and makes no network call.

**Evidence**

1. `src/db.js:5-8` · sha256 `adafb933b845`

   ````js
   const pool = new Pool({
     connectionString: process.env.DATABASE_URL,
     ssl: { rejectUnauthorized: true },
   });
   ````

2. `package.json:11-15` · sha256 `de9ea39eb23f`

   ````json
     "dependencies": {
       "express": "4.21.2",
       "jsonwebtoken": "9.0.2",
       "pg": "8.13.1"
     },
   ````

3. Searched and found nothing: no line matches `/rejectUnauthorized\s*:\s*false|sslmode=|NODE_TLS_REJECT_UNAUTHORIZED|ssl\s*[:=]\s*false|--insecure/i` in `src/**/*.js`, `test/**/*.js`, `infra/**/*.tf`, `.github/**/*.yml`, `package.json`, `README.md` (13 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/http://|redis|amqp|mongodb|createClient\(|createConnection\(|fetch\(|axios|https?\.request/i` in `src/**/*.js`, `package.json` (9 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Other pools or clients (a second `new Pool`, redis, queue, MongoDB, outbound HTTP via fetch/axios/http.request): none; src/db.js is the only client and all three DB-using routes import it.
- An S3 client for the receipts bucket declared in infra: no AWS SDK in package.json and no S3 call in src/.
- Any setting that disables verification (rejectUnauthorized false, sslmode=disable, NODE_TLS_REJECT_UNAUTHORIZED, --insecure) in code, CI, or docs: none.
- .env files or committed connection strings: none in the tree, so no plain-text scheme or sslmode is committed.
- Residual risk, not provable from the tree: the pg library merges options parsed from the connection string over the config object, so a DATABASE_URL value carrying sslmode=disable or sslmode=no-verify could override the `ssl` setting at runtime. The value is not in the repository. node_modules is absent, so this library behaviour was not confirmed from source here.
- Server-side enforcement (an aws_db_parameter_group with rds.force_ssl): not declared in infra/main.tf; the instance uses the default parameter group. This is a signal, not part of the pass criteria.

**Independent verification (upheld).** I read every tracked file (src, test, infra/main.tf, CI workflow, README, package.json) looking for a second client connection or anything that switches TLS or verification off, and found none: the pg pool in src/db.js is the only outbound connection the tree configures, it sets ssl with rejectUnauthorized true, and no other module opens a socket, reads another URL/host variable, or uses an AWS/S3, cache, queue or HTTP client. Two caveats do not overturn the verdict under the stated criteria but should be known. First, node-postgres lets ssl parameters in the connection string override the ssl object, so a DATABASE_URL carrying sslmode=disable or sslmode=no-verify would undo line 7; that value is not in the tree, and the check only calls this inconclusive when no code sets TLS explicitly, which is not the case here. Second, the infrastructure does not itself require encrypted connections: infra/main.tf attaches no parameter group setting rds.force_ssl to the RDS instance and no aws:SecureTransport bucket policy, so enforcement rests on the client and on the engine's default parameter group rather than on anything in the repository.

1. `src/db.js:5-8` · sha256 `adafb933b845`

   ````js
   const pool = new Pool({
     connectionString: process.env.DATABASE_URL,
     ssl: { rejectUnauthorized: true },
   });
   ````

2. Searched and found nothing: no line matches `/sslmode|no-verify|verify\s*=\s*false|InsecureSkipVerify|checkServerIdentity|NODE_EXTRA_CA_CERTS|strict-ssl|secureProtocol|minVersion/i` in `src/**/*.js`, `test/**/*.js`, `infra/**/*.tf`, `.github/**/*.yml`, `package.json`, `README.md` (13 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/require\('(net|tls|http|https|dgram|child_process)'\)|aws-sdk|@aws-sdk|S3Client|new Client\(/i` in `src/**/*.js` (8 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/parameter_group|force_ssl|SecureTransport/i` in `infra/**/*.tf` (1 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks how connections between the application and its data stores are encrypted, and for the data store settings that require it.

<a id="cry-004"></a>
### CRY-004 · No weak cryptographic algorithms are used for security purposes

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.24

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include using encryption to protect data; a weak algorithm does not provide that protection.
- ISO 27001 A.8.24: Use of cryptography: algorithms and their use follow rules that provide effective protection.

</details>

**Finding.** The only cryptography in the code is JWT verification in src/middleware/auth.js, which calls jsonwebtoken's `verify` with a public key and pins `algorithms: ['RS256']` (RSA signature over SHA-256), so weaker or symmetric algorithms and `none` are not accepted. The code issues no tokens, hashes nothing, encrypts nothing and generates no random identifiers or secrets; package.json lists jsonwebtoken as the only crypto-related dependency. No weak primitive (MD5, SHA-1, DES, RC4, ECB, Math.random) appears anywhere under src/.

**Evidence**

1. `src/middleware/auth.js:12-15` · sha256 `9cdb3bd75966`

   ````js
       req.user = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
         algorithms: ['RS256'],
         audience: 'ledgerly-api',
       });
   ````

2. `package.json:11-15` · sha256 `de9ea39eb23f`

   ````json
     "dependencies": {
       "express": "4.21.2",
       "jsonwebtoken": "9.0.2",
       "pg": "8.13.1"
     },
   ````

3. Searched and found nothing: no line matches `/md5|sha1|\bdes\b|3des|rc4|ecb|createCipher|Math\.random/i` in `src/**/*.js` (8 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/createHash|createHmac|randomBytes|randomUUID|jwt\.sign|HS256/i` in `src/**/*.js` (8 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Weak hashes or ciphers (MD5, SHA-1, DES, 3DES, RC4, ECB, createCipher) anywhere under src/: none.
- Non-cryptographic randomness (Math.random) for tokens, ids or secrets: none; ids come from the database (INSERT ... RETURNING id in src/routes/invoices.js).
- Use of Node's crypto module (createHash, createHmac, createCipheriv, randomBytes, randomUUID): none.
- Token issuing (jwt.sign) or a symmetric/unpinned JWT algorithm: none; the code only verifies, with RS256 pinned.
- Password hashing: the code stores and checks no passwords; the users queries read id, email and name only.
- The size and origin of the RSA key behind JWT_PUBLIC_KEY are set outside the repository and could not be checked.

**Independent verification (upheld).** I read every tracked file (8 under src/, the test, package.json, the lockfile, infra/main.tf and the CI workflow) looking for cryptography the reviewer did not cite. The only cryptographic call in application code is jwt.verify in src/middleware/auth.js, pinned to RS256 with no override or fallback path; no file imports node's crypto module, issues tokens, hashes, encrypts or generates random values, and route identifiers come from the database (RETURNING id), not from application-side randomness. Outside src/, the database client enforces certificate validation and the Terraform uses KMS-backed encryption with key rotation, so nothing there introduces a weak primitive either. I found no counterexample to the verdict.

1. Searched and found nothing: no line matches `/require\(['"](node:)?crypto['"]\)|createCipher|createHash|Math\.random|md5|sha-?1\b|rc4|aes-[0-9]+-ecb/i` in `**/*.js`, `**/*.tf`, `**/*.yml` (11 file(s) searched by the validator).

2. `src/db.js:5-8` · sha256 `adafb933b845`

   ````js
   const pool = new Pool({
     connectionString: process.env.DATABASE_URL,
     ssl: { rejectUnauthorized: true },
   });
   ````

3. `infra/main.tf:54-57` · sha256 `f26013303794`

   ````hcl
       apply_server_side_encryption_by_default {
         sse_algorithm     = "aws:kms"
         kms_master_key_id = aws_kms_key.data.arn
       }
   ````

**What an auditor samples.** An auditor typically asks for the cryptography policy and the list of algorithms in use.

<a id="cry-005"></a>
### CRY-005 · Encryption keys are managed and rotated

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.24

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include protecting encryption keys during generation, storage, use and destruction.
- ISO 27001 A.8.24: Use of cryptography: key management, including rotation, is defined and applied.

</details>

**Finding.** infra/main.tf declares one customer-managed key, aws_kms_key.data, with enable_key_rotation = true. It is the key both data stores use. The tree contains no key policy at all: no `policy` argument on the key, no aws_kms_key_policy, no grant and no IAM resource, so nothing in the repository grants key use to a wildcard principal and the key gets the provider's default policy (account root only).

**Evidence**

1. `infra/main.tf:24-27` · sha256 `45a867c2f7ec`

   ````hcl
   resource "aws_kms_key" "data" {
     description         = "Ledgerly data at rest"
     enable_key_rotation = true
   }
   ````

2. Searched and found nothing: no line matches `/aws_kms_key_policy|^\s*policy\s*=|Principal|aws_kms_grant|aws_iam/i` in `**/*.tf` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A second customer-managed key (another aws_kms_key, aws_kms_replica_key, or external key) without rotation: none; aws_kms_key.data is the only key resource.
- A key policy with a wildcard principal (inline `policy`, aws_kms_key_policy, aws_iam_policy_document, kms:* grants): none exist in the tree; the only `policy` match is block_public_policy on the S3 public access block.
- aws_kms_grant or IAM policies granting key use: none declared; who may use the key through IAM is defined outside this repository.
- Rotation period: not set, so the provider default (yearly) applies; the criteria require only that automatic rotation is enabled.
- Other Terraform files or modules that could declare keys: none; infra/main.tf is the only .tf file and it has no module blocks.

**Independent verification (upheld).** I read infra/main.tf in full and listed every tracked file: it is the only infrastructure file in the tree, and it declares exactly one customer-managed key, aws_kms_key.data, with enable_key_rotation = true and no later override. Both consumers (the RDS instance's kms_key_id and the S3 bucket's kms_master_key_id) point at that key, and the key has no policy argument, no aws_kms_key_policy, no grant and no IAM resource, so no key policy in the tree names a wildcard principal. A search of the non-Terraform files (workflow, JSON, JS, README) found no other key declaration or key policy in another format. The RDS master password uses manage_master_user_password with no key named, which is a provider-managed key and outside the criteria.

1. `infra/main.tf:39` · sha256 `5fcd5f7ec985`

   ````hcl
     kms_key_id                  = aws_kms_key.data.arn
   ````

2. `infra/main.tf:55-56` · sha256 `514aa90f04c2`

   ````hcl
         sse_algorithm     = "aws:kms"
         kms_master_key_id = aws_kms_key.data.arn
   ````

3. Searched and found nothing: no line matches `/enable_key_rotation\s*=\s*false|customer_master_key_spec|aws_kms_external_key|aws_kms_replica_key|"\*"/i` in `**/*.tf` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/kms|Principal|key_?rotation/i` in `**/*.{yml,yaml,json,js,md}`, `CODEOWNERS` (14 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for the key inventory, the rotation settings, and who can administer and use each key.

<a id="inf-002"></a>
### INF-002 · Object storage is not publicly accessible

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.3

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers restricting logical access to protected information assets.
- SOC 2 CC6.6: The criterion covers protection against threats from outside the system boundary.
- ISO 27001 A.8.3: Information access restriction: stored information is not available to unauthorized parties.

</details>

**Finding.** infra/main.tf declares one bucket, aws_s3_bucket.receipts (ledgerly-prod-receipts), which holds application data (receipts). aws_s3_bucket_public_access_block.receipts is bound to that bucket's id and sets all four settings (block_public_acls, block_public_policy, ignore_public_acls, restrict_public_buckets) to true. No bucket policy, ACL resource, acl argument or wildcard principal exists anywhere in the Terraform tree, so every declared bucket blocks public access explicitly and nothing grants access to all principals.

**Evidence**

1. `infra/main.tf:46-48` · sha256 `01f9c2f65ddf`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   ````

2. `infra/main.tf:61-67` · sha256 `597a62b486f3`

   ````hcl
   resource "aws_s3_bucket_public_access_block" "receipts" {
     bucket                  = aws_s3_bucket.receipts.id
     block_public_acls       = true
     block_public_policy     = true
     ignore_public_acls      = true
     restrict_public_buckets = true
   }
   ````

3. Searched and found nothing: no line matches `/aws_s3_bucket_policy|aws_s3_bucket_acl|acl\s*=|public-read|Principal|aws_s3_bucket_website/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A second bucket without a public access block: none; aws_s3_bucket.receipts at infra/main.tf:46 is the only bucket resource and infra/main.tf the only Terraform file.
- Bucket policy (aws_s3_bucket_policy) or ACL (aws_s3_bucket_acl, acl argument, public-read) granting access to everyone: none.
- A public access block setting turned off: all four are true.
- Buckets declared in other IaC formats or modules: no modules and no other IaC files in the tree.
- Out of scope of this check but noted: no object ownership control, versioning or access logging is declared for the bucket.

**Independent verification (upheld).** I read infra/main.tf in full and searched the whole tree for other bucket declarations, other infrastructure-as-code formats, and application code that could set object or bucket ACLs. The only bucket is aws_s3_bucket.receipts, and its aws_s3_bucket_public_access_block is bound to that bucket's id with all four settings true; no later resource, override, count/for_each or variable undoes it. There is no bucket policy, ACL resource, acl argument, wildcard principal or website configuration anywhere, no second bucket resource, and no S3 client code in src/ that could grant a public ACL at runtime. The single Terraform file is the only infrastructure code in the repository (no CloudFormation, CDK, Pulumi or serverless definitions), so no uncited instance exists.

1. `infra/main.tf:61-67` · sha256 `597a62b486f3`

   ````hcl
   resource "aws_s3_bucket_public_access_block" "receipts" {
     bucket                  = aws_s3_bucket.receipts.id
     block_public_acls       = true
     block_public_policy     = true
     ignore_public_acls      = true
     restrict_public_buckets = true
   }
   ````

2. Searched and found nothing: no line matches `/aws_s3_bucket_policy|aws_s3_bucket_acl|aws_s3_bucket_ownership_controls|aws_s3_bucket_website|aws_s3_access_point|AWS::S3::|public-read|"Principal"|google_storage_bucket|azurerm_storage/i` in `**/*.tf`, `**/*.tf.json`, `**/*.tfvars`, `**/*.yml`, `**/*.yaml`, `**/*.json` (4 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/(block_public_acls|block_public_policy|ignore_public_acls|restrict_public_buckets)\s*=\s*(false|var\.|local\.)/i` in `infra/**/*.tf` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/client-s3|aws-sdk|PutObjectAcl|PutBucketAcl|PutBucketPolicy|public-read|\bACL\b/i` in `src/**/*.js`, `test/**/*.js`, `package.json` (10 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for the access settings of each storage bucket, as configuration or as output of a cloud posture tool.

<a id="inf-003"></a>
### INF-003 · Network access to data stores and administration ports is restricted

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.6, CC6.1 · ISO 27001: A.8.20, A.8.22

<details><summary>Why these controls</summary>

- SOC 2 CC6.6: The criterion covers logical access security measures against threats from outside the system boundary.
- SOC 2 CC6.1: The criterion's points of focus include network segmentation and managing points of access.
- ISO 27001 A.8.20: Networks security: networks are controlled to protect the systems on them.
- ISO 27001 A.8.22: Segregation of networks: data stores are separated from public networks.

</details>

**Finding.** The only data store declared is aws_db_instance.main (ledgerly-prod, PostgreSQL) in infra/main.tf, and it sets publicly_accessible = false explicitly. No cache or other database resource is declared, and the tree contains no security group, firewall rule, ingress block or CIDR range at all, so no rule opens SSH, RDP or a database port to the internet. The public access setting is stated, so the inconclusive condition (unstated setting with the network defined outside the tree) does not apply, although the subnet group comes from a variable and the instance's security groups are not declared here.

**Evidence**

1. `infra/main.tf:29-44` · sha256 `0af4c3785629`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
     engine                      = "postgres"
     engine_version              = "16.4"
     instance_class              = "db.t4g.medium"
     allocated_storage           = 100
     db_subnet_group_name        = var.db_subnet_group
     username                    = "ledgerly"
     manage_master_user_password = true
     storage_encrypted           = true
     kms_key_id                  = aws_kms_key.data.arn
     backup_retention_period     = 14
     deletion_protection         = true
     publicly_accessible         = false
     skip_final_snapshot         = false
   }
   ````

2. Searched and found nothing: no line matches `/aws_security_group|aws_vpc_security_group|ingress|cidr_blocks|0\.0\.0\.0/0|::/0|from_port|to_port/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/aws_elasticache|aws_rds_cluster|aws_redshift|aws_docdb|aws_opensearch|aws_memorydb|aws_instance/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Other databases or caches (ElastiCache, Aurora cluster, Redshift, DocumentDB, OpenSearch, MemoryDB): none declared.
- Security group or firewall rules opening 22, 3389 or 5432 to 0.0.0.0/0 or ::/0: no security group, ingress or CIDR appears in the tree.
- Private subnet placement: db_subnet_group_name comes from var.db_subnet_group (infra/main.tf:20-22, no default), so the subnets are defined outside the tree and their privacy cannot be confirmed from the repository.
- vpc_security_group_ids on the RDS instance: not set, so the VPC's default security group applies and its rules are not in the repository. This is a residual limit on what the repository proves, not a fail under the packet's criteria.
- Compute instances with public IPs exposing admin ports (aws_instance, associate_public_ip_address): none declared.

**Independent verification (upheld).** I listed every tracked file and read infra/main.tf in full: it is the only infrastructure file in the tree (no other Terraform, no compose, Kubernetes or CloudFormation files), and it declares one data store, aws_db_instance.main, with publicly_accessible = false and no later override. The file contains no security group, firewall rule, ingress block or CIDR range, and a tree-wide search found no 0.0.0.0/0 or ::/0 and no cache or second database. The only other storage resource is an S3 bucket with all four public access blocks enabled. The inconclusive condition does not apply because the public access setting is stated, though the subnet group comes from a variable and the instance's security groups are not declared in the tree, so the private-subnet signal cannot be confirmed from the repository.

1. `infra/main.tf:42` · sha256 `bf6086f184a5`

   ````hcl
     publicly_accessible         = false
   ````

2. `infra/main.tf:61-67` · sha256 `597a62b486f3`

   ````hcl
   resource "aws_s3_bucket_public_access_block" "receipts" {
     bucket                  = aws_s3_bucket.receipts.id
     block_public_acls       = true
     block_public_policy     = true
     ignore_public_acls      = true
     restrict_public_buckets = true
   }
   ````

3. Searched and found nothing: no line matches `/0\.0\.0\.0/0|::/0|publicly_accessible\s*[=:]\s*"?true|vpc_security_group_ids|elasticache|redis|mongo/i` in `**/*.tf`, `**/*.tf.json`, `**/*.{yml,yaml}`, `**/*.json` (4 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/./i` in `**/docker-compose*.{yml,yaml}`, `**/compose*.{yml,yaml}`, `**/*.tfvars`, `**/Dockerfile*` (0 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for a network diagram and the firewall rules for production data stores.

<a id="sdl-001"></a>
### SDL-001 · Automated tests run in CI on every proposed change

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.25, A.8.32

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing changes before they are implemented.
- ISO 27001 A.8.25: Secure development life cycle: testing is a defined step of the development process for every change.
- ISO 27001 A.8.32: Change management: changes are tested before they are put into use.

</details>

**Finding.** The only workflow, .github/workflows/ci.yml, is triggered by pull_request (and push) on branch main and its single job `test` runs `npm ci` then `npm test`. package.json defines `test` as `node --test`, the Node built-in test runner, which discovers test/auth.test.js; that file holds three real node:test cases with assertions against the Express app. The step has no continue-on-error and no `|| true`, so a failing test fails the job. Nothing is delegated to a script or reusable workflow outside the tree.

**Evidence**

1. `.github/workflows/ci.yml:3-7` · sha256 `ea6da06f7bc6`

   ````yaml
   on:
     pull_request:
       branches: [main]
     push:
       branches: [main]
   ````

2. `.github/workflows/ci.yml:21-22` · sha256 `298c9fdbfb5b`

   ````yaml
         - run: npm ci
         - run: npm test
   ````

3. `package.json:9` · sha256 `5409898c8c5b`

   ````json
       "test": "node --test"
   ````

4. `test/auth.test.js:13-16` · sha256 `c4977e1dce5b`

   ````js
   test('users require a bearer token', async () => {
     const res = await request(createApp()).get('/api/users/me');
     assert.strictEqual(res.status, 401);
   });
   ````

5. Searched and found nothing: no line matches `/continue-on-error|\|\| true|if:\s*false/i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- continue-on-error, `|| true` or a disabled step in the workflow: none found.
- Reusable workflows or external scripts (`uses: ./...`, `workflow_call`, shell scripts): none; the job only uses actions/checkout and actions/setup-node plus two inline run steps.
- Placeholder test command (e.g. `echo "no test specified"`): the script is `node --test`, and test/auth.test.js is under the directory the runner discovers.
- Other CI systems (.gitlab-ci.yml, .circleci, Jenkinsfile, azure/bitbucket pipelines): none exist; ci.yml is the only CI configuration.
- That `main` is the default branch cannot be read from the tree itself; the workflow targets only `main` and no other branch is referenced anywhere in the repository.
- Test coverage is narrow (auth and health only; no test of invoice creation), but the criteria ask only that real tests exist and run.

**Independent verification (upheld).** I read the whole tree independently: .github/workflows/ci.yml is the only CI file, the checked-out default branch is main, and the workflow triggers on pull_request to main with no path or branch filter that would skip changes. Its single job runs `npm ci` then `npm test` as plain run steps with no continue-on-error, `|| true`, job-level `if`, or reusable workflow, so a failing test fails the job. package.json maps `test` to `node --test` on Node 22, whose default discovery picks up test/auth.test.js, which contains three real assertions against the Express app (not a placeholder). I did not run anything, and I did not check that package-lock.json is in sync with package.json; a broken `npm ci` would fail the job loudly rather than pass silently, so it does not change the verdict.

1. `.github/workflows/ci.yml:12-22` · sha256 `7d21ac5730d3`

   ````yaml
   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm test
   ````

2. `test/auth.test.js:8-11` · sha256 `05d3a180c073`

   ````js
   test('health is public', async () => {
     const res = await request(createApp()).get('/health');
     assert.strictEqual(res.status, 200);
   });
   ````

3. `test/auth.test.js:18-21` · sha256 `2b0a4e0d67ad`

   ````js
   test('invoices reject a malformed token', async () => {
     const res = await request(createApp()).get('/api/invoices').set('authorization', 'Bearer not-a-token');
     assert.strictEqual(res.status, 401);
   });
   ````

4. Searched and found nothing: no line matches `/workflow_call|uses:\s*\S+\.ya?ml|paths-ignore|paths:|branches-ignore|^\s*if:/i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/\.skip\(|\.todo\(|skip:\s*true|todo:\s*true|process\.exit/i` in `test/**/*.js` (1 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for the CI configuration and for the test results attached to a sample of merged changes.

<a id="sdl-004"></a>
### SDL-004 · Request input is validated at the API boundary

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: PI1.2 · ISO 27001: A.8.28, A.8.26

<details><summary>Why these controls</summary>

- SOC 2 PI1.2: The criterion covers controls over system inputs, including their completeness and accuracy.
- ISO 27001 A.8.28: Secure coding: input is validated before it is used.
- ISO 27001 A.8.26: Application security requirements: the application enforces its input requirements.

</details>

**Finding.** Tracing from src/server.js to createApp in src/app.js, four routers are mounted; the only handler registered with a state-changing method is `router.post('/')` in src/routes/invoices.js. It reads `number` and `total_cents` from req.body and returns 400 `invalid_invoice` unless `number` is a string and `total_cents` is a non-negative integer, before the INSERT; the org id comes from the verified token (req.user.org), not from the client. Every other route (health, users/me, invoices list, admin reports) is a GET that reads no body, query or path parameter. No validation is delegated to a layer outside the repository.

**Evidence**

1. `src/routes/invoices.js:20-29` · sha256 `bc72e83a851a`

   ````js
   router.post('/', async (req, res, next) => {
     try {
       const { number, total_cents: totalCents } = req.body;
       if (typeof number !== 'string' || !Number.isInteger(totalCents) || totalCents < 0) {
         return res.status(400).json({ error: 'invalid_invoice' });
       }
       const { rows } = await db.query(
         'INSERT INTO invoices (org_id, number, total_cents, status) VALUES ($1, $2, $3, $4) RETURNING id',
         [req.user.org, number, totalCents, 'draft'],
       );
   ````

2. `src/app.js:13-18` · sha256 `e7f0ce4adc95`

   ````js
     app.use(express.json({ limit: '100kb' }));
   
     app.use('/health', health);
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

3. Searched and found nothing: no line matches `/\.(put|patch|delete|all)\(/i` in `src/**/*.js` (8 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/req\.(query|params)/i` in `src/**/*.js` (8 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Other state-changing routes (put, patch, delete, all, or a second post): none in src/; the only match for .post( is invoices.js line 20.
- GET handlers that change state or take client input: all five GET handlers run SELECTs only (or return a constant) and none reads req.query, req.params or req.body.
- Use of req.body anywhere else: only invoices.js line 22.
- Completeness of the explicit checks: type and range are checked for both fields; there is no length or format limit on `number` (an empty string passes) beyond the 100kb body limit. The criteria ask for type and shape validation, which is present.
- Unknown extra body fields: ignored by the destructuring and never passed on.
- No schema library is installed (package.json has express, jsonwebtoken, pg); validation is by explicit checks, which the criteria allow.

**Independent verification (upheld).** I read every file under src/ independently: app.js mounts four routers and src/ registers exactly one non-GET handler, POST /api/invoices; no put/patch/delete/all handler, no req.query/req.params/req.cookies use, and no app-level route exists. That handler rejects with 400 before the INSERT unless `number` is a string and `total_cents` is a non-negative integer, the remaining inserted values come from the verified JWT (req.user.org) and a literal, and the query is parameterised; with express 4.21.2 a missing or non-JSON body yields `{}` and is rejected by the same check. The GET handlers take no client input beyond the token and change no state, and nothing in infra/ or the README delegates validation to a gateway. Residual weakness that does not meet the fail criteria (type and shape are validated): `number` has no length or emptiness bound and `total_cents` has no upper bound, so an oversized integer would reach the database and surface as a 500 rather than a 400.

1. `src/routes/invoices.js:22-25` · sha256 `100757e971bc`

   ````js
       const { number, total_cents: totalCents } = req.body;
       if (typeof number !== 'string' || !Number.isInteger(totalCents) || totalCents < 0) {
         return res.status(400).json({ error: 'invalid_invoice' });
       }
   ````

2. `package.json:12` · sha256 `92d41a2fa665`

   ````json
       "express": "4.21.2",
   ````

3. Searched and found nothing: no line matches `/req\.(cookies|headers|files|rawBody)/i` in `src/**/*.js` (8 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/\b(app|server)\.(post|put|patch|delete|all)\(/i` in `src/**/*.js` (8 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/\b(UPDATE|DELETE FROM|UPSERT|TRUNCATE|DROP)\b/i` in `src/**/*.js` (8 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks how the application protects against malformed and malicious input, and reviews the secure coding standard and a penetration test report.

<a id="sdl-005"></a>
### SDL-005 · Database queries are parameterized

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: ISO 27001: A.8.28

<details><summary>Why these controls</summary>

- ISO 27001 A.8.28: Secure coding: queries are built in a way that prevents injection.

</details>

**Finding.** All database access goes through `db.query(text, params)` in src/db.js, which forwards to pg's `pool.query` with a separate parameter array. There are five call sites (admin-reports.js lines 10 and 22, invoices.js lines 10 and 26, users.js line 10); each passes a constant single-quoted SQL string, with every value bound through $n placeholders, and the one query without parameters has no variable part. No query text is built by concatenation or template interpolation, there are no dynamic identifiers, and the only template literal in src/ is a log message in server.js.

**Evidence**

1. `src/db.js:10` · sha256 `15c98e46519d`

   ````js
   module.exports = { query: (text, params) => pool.query(text, params) };
   ````

2. `src/routes/invoices.js:10-13` · sha256 `ead691c56ae1`

   ````js
       const { rows } = await db.query(
         'SELECT id, number, total_cents, status FROM invoices WHERE org_id = $1 ORDER BY issued_at DESC LIMIT 100',
         [req.user.org],
       );
   ````

3. `src/routes/invoices.js:26-29` · sha256 `1c2b0d3b8f65`

   ````js
       const { rows } = await db.query(
         'INSERT INTO invoices (org_id, number, total_cents, status) VALUES ($1, $2, $3, $4) RETURNING id',
         [req.user.org, number, totalCents, 'draft'],
       );
   ````

4. `src/routes/users.js:10` · sha256 `50d06ad7a301`

   ````js
       const { rows } = await db.query('SELECT id, email, name FROM users WHERE id = $1', [req.user.sub]);
   ````

5. `src/routes/admin-reports.js:10-13` · sha256 `bba657e95df5`

   ````js
       const { rows } = await db.query(
         'SELECT org_id, date_trunc($1, issued_at) AS period, sum(total_cents) AS total_cents FROM invoices GROUP BY 1, 2 ORDER BY 2 DESC',
         ['month'],
       );
   ````

6. `src/routes/admin-reports.js:22` · sha256 `6c0a623c1b19`

   ````js
       const { rows } = await db.query('SELECT id, email, name, org_id, created_at FROM users ORDER BY created_at DESC');
   ````

7. Searched and found nothing: no line matches `/(SELECT|INSERT|UPDATE|DELETE)\b.*(\$\{|" ?\+|' ?\+)/i` in `src/**/*.js` (8 file(s) searched by the validator).

8. Searched and found nothing: no line matches `/`/i` in `src/routes/**/*.js`, `src/db.js`, `src/middleware/**/*.js`, `src/app.js` (7 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Query calls outside the candidates: searched src/ for .query(, pool., and other pg client use; the five db.query call sites plus the wrapper in db.js are all of them.
- SQL assembled in a variable before the call (concatenation, template literals, multi-line builders): none; every first argument is a single string literal, and no backtick appears in any file that touches the database.
- Dynamic identifiers (table, column, sort order from the request): none; all ORDER BY and GROUP BY clauses are fixed text.
- Query helpers or generated code outside the repository: none; pg is used directly and no ORM or query builder is installed.
- Not part of this check, noted only: src/app.js mounts /api/admin/reports without requireAuth. That is an access-control matter for another check and does not affect parameterization.

**Independent verification (upheld).** I read every tracked source file (src/db.js, app.js, server.js, middleware/auth.js and all four route files) instead of the cited lines only, and searched the whole repository for other database entry points. The only database client is pg, reached solely through the db.query(text, params) wrapper, and there are exactly five call sites: each passes a constant single-quoted SQL literal, with request-derived values (req.user.org, req.user.sub, number, totalCents) bound through $n placeholders. No query text is concatenated, interpolated or formatted, there are no dynamic identifiers or sort orders, health.js and auth.js issue no queries, and package.json declares no ORM, query builder or second driver that could hide a query path. The one template literal in src/ is the startup log line in server.js.

1. `src/db.js:3` · sha256 `5184e72b4554`

   ````js
   const { Pool } = require('pg');
   ````

2. `src/routes/invoices.js:22` · sha256 `54e18e90f603`

   ````js
       const { number, total_cents: totalCents } = req.body;
   ````

3. `src/server.js:8` · sha256 `3f4d96040783`

   ````js
     console.log(`ledgerly-api listening on ${port}`);
   ````

4. Searched and found nothing: no line matches `/(pool|client)\.(query|connect)\(|\.raw\(|\.execute\(|util\.format|\.concat\(|\.replace\(/i` in `src/routes/**/*.js`, `src/middleware/**/*.js`, `src/app.js`, `src/server.js`, `test/**/*.js` (8 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/require\('(knex|sequelize|mysql2?|sqlite3|better-sqlite3|typeorm|@prisma/client|pg-format|mongodb|mongoose)'\)/i` in `src/**/*.js` (8 file(s) searched by the validator).

6. Searched and found nothing: no line matches `/req\.(query|params)\b/i` in `src/routes/**/*.js` (4 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for the secure coding standard and for evidence that injection is tested for, such as a penetration test report.

<a id="sec-001"></a>
### SEC-001 · No credentials are hardcoded in the tree

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.4

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include protecting credentials and encryption keys.
- ISO 27001 A.5.17: Authentication information: secrets are not exposed to people who can read the source.
- ISO 27001 A.8.4: Access to source code: the source does not carry information that grants access to other systems.

</details>

**Finding.** All 15 tracked files were read in full. No key, token, password, private key or connection string with a password appears as a literal. The application takes its database connection string from process.env.DATABASE_URL (src/db.js) and its JWT verification key from process.env.JWT_PUBLIC_KEY (src/middleware/auth.js), and infra/main.tf sets only a username on the RDS instance and delegates the master password to AWS with manage_master_user_password. The only token-like literal is 'Bearer not-a-token' in test/auth.test.js, an obviously fake test value. Only the working tree was read; git history is not covered.

**Evidence**

1. `src/db.js:5-8` · sha256 `adafb933b845`

   ````js
   const pool = new Pool({
     connectionString: process.env.DATABASE_URL,
     ssl: { rejectUnauthorized: true },
   });
   ````

2. `src/middleware/auth.js:12` · sha256 `9901e2cd7d43`

   ````js
       req.user = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
   ````

3. `infra/main.tf:36-37` · sha256 `c69b7a105c06`

   ````hcl
     username                    = "ledgerly"
     manage_master_user_password = true
   ````

4. `test/auth.test.js:19` · sha256 `ecf1c03d807f`

   ````js
     const res = await request(createApp()).get('/api/invoices').set('authorization', 'Bearer not-a-token');
   ````

5. Searched and found nothing: no file matches `**/.env`, `**/.env.*`, `**/*.pem`, `**/*.key`, `**/*.p12`, `**/*.pfx`, `**/id_rsa`, `**/id_ed25519`, `**/credentials.json`, `**/*.tfvars` (15 file(s) in the repository, checked by the validator).

6. Searched and found nothing: no line matches `/AKIA[0-9A-Z]{16}|BEGIN [A-Z ]*PRIVATE KEY|ghp_[A-Za-z0-9]{36}|github_pat_|xox[baprs]-|sk_live_|(postgres(ql)?|mysql|mongodb|redis|amqp):///i` in `src/**`, `test/**`, `infra/**`, `.github/**`, `package.json`, `package-lock.json`, `README.md`, `CODEOWNERS` (15 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Committed .env, key, certificate, credentials and .tfvars files: none exist.
- Registry auth tokens or non-public registry URLs in package-lock.json: the only resolved URL is registry.npmjs.org, with no credentials.
- Inline credentials in .github/workflows/ci.yml: the workflow has no env, with-token or secrets values at all.
- Terraform variables with secret defaults: the only default is the region "eu-north-1"; the provider block has no access_key or secret_key.
- Dotfiles at the repository root other than .github: none (no .npmrc, no .env).
- Git history was not examined; a credential committed and later removed would not be seen.

**Independent verification (upheld).** I read all 15 files in the working tree myself (there are no untracked, ignored or hidden files besides .git) and searched for credential-shaped literals, long high-entropy strings and non-ASCII content. No key, token, password, private key or connection string with a password appears: the CI workflow uses no secrets or env values, package-lock.json resolves only to the public npm registry with no auth, the Terraform provider block sets only a region and the RDS instance has no password argument, and the only other environment read is PORT. The database URL and JWT key come from process.env and the RDS master password is delegated to AWS, as the reviewer cited. Only the working tree was read; git history is out of scope for this check.

1. `infra/main.tf:11-13` · sha256 `ca47fa27e600`

   ````hcl
   provider "aws" {
     region = var.region
   }
   ````

2. `.github/workflows/ci.yml:21-22` · sha256 `298c9fdbfb5b`

   ````yaml
         - run: npm ci
         - run: npm test
   ````

3. `src/server.js:5` · sha256 `3c60b0aab99d`

   ````js
   const port = Number(process.env.PORT || 8080);
   ````

4. Searched and found nothing: no line matches `/(password|passwd|secret|api[_-]?key|access[_-]?key|token)\s*[:=]\s*["'][^"']+["']/i` in `**/*` (15 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/[A-Za-z0-9+/=]{32,}|_authToken|://[^/\s:@]+:[^/\s@]+@/i` in `**/*` (15 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks how secrets are kept out of source code and for the output of a secret scanning tool over the repository and its history.

<a id="sec-004"></a>
### SEC-004 · CI and infrastructure code take secrets from protected variables

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.5.17

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include managing credentials for infrastructure and software.
- ISO 27001 A.5.17: Authentication information: secrets used by automation are stored and passed through a protected mechanism.

</details>

**Finding.** The one CI workflow, .github/workflows/ci.yml, uses no credential at all: it has read-only contents permission, triggers on pull_request and push (not pull_request_target), and its steps are two pinned-by-tag public actions plus npm ci and npm test from this repository, with no env, token or secrets input and no reusable workflow. In infra/main.tf the aws provider block sets only the region, so credentials come from the ambient environment, and the single credential the infrastructure handles, the RDS master password, is generated and held by AWS through manage_master_user_password rather than a variable. The two Terraform variables (region, db_subnet_group) are not secrets, and the only default is the region. No credential is written inline in either place.

**Evidence**

1. `.github/workflows/ci.yml:3-22` · sha256 `62581828984e`

   ````yaml
   on:
     pull_request:
       branches: [main]
     push:
       branches: [main]
   
   permissions:
     contents: read
   
   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm test
   ````

2. `infra/main.tf:11-22` · sha256 `b76c2199412f`

   ````hcl
   provider "aws" {
     region = var.region
   }
   
   variable "region" {
     type    = string
     default = "eu-north-1"
   }
   
   variable "db_subnet_group" {
     type = string
   }
   ````

3. `infra/main.tf:36-37` · sha256 `c69b7a105c06`

   ````hcl
     username                    = "ledgerly"
     manage_master_user_password = true
   ````

4. Searched and found nothing: no line matches `/access_key|secret_key|[^_]password\s*=|token\s*=/i` in `infra/**` (1 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/pull_request_target|secrets\.|password:|token:|AWS_SECRET_ACCESS_KEY|echo /i` in `.github/**` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Inline credentials in the workflow (env blocks, with: token, registry auth): none.
- pull_request_target or a checkout of fork code with secrets available: the workflow uses pull_request and references no secrets.
- Steps that print secrets: there are no echo steps and no secrets to print.
- Reusable workflows or scripts outside the repository: none; the run steps call package.json scripts in this tree (npm test is node --test).
- Static AWS keys in the provider block or a backend block with credentials: the provider sets only region and there is no backend block.
- Terraform variables carrying secrets with a default, or a password argument on the RDS instance: none; the master password is AWS-managed.
- Other Terraform or CI files beyond infra/main.tf and ci.yml: none exist, and there are no .tfvars files.
- The check passes largely because CI and infrastructure code handle almost no credentials; there is no deploy job whose credential handling could be assessed.

**Independent verification (upheld).** I listed every file in the repository: the only CI file is .github/workflows/ci.yml and the only infrastructure file is infra/main.tf, with no tfvars, env files, other CI systems or untracked files. The workflow has no env or secrets block, no expression of any kind, no reusable or local workflow call, and triggers only on pull_request and push; its two run steps are npm ci and npm test, and package.json defines test as node --test with no install hooks. main.tf declares no secret-bearing variable, its aws provider block sets only the region, and the RDS master password is delegated to AWS with manage_master_user_password, so there is no inline credential and no secret default. I found no counterexample to the verified verdict.

1. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

2. `infra/main.tf:11-13` · sha256 `ca47fa27e600`

   ````hcl
   provider "aws" {
     region = var.region
   }
   ````

3. Searched and found nothing: no line matches `/^\s*(env|secrets)\s*:|\$\{\{|workflow_call|uses:\s*\S+/\.github/workflows/|uses:\s*\.//i` in `.github/**` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/variable\s+"[^"]*(password|secret|token|key|credential)/i` in `infra/**` (1 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/(access_key|secret_key|token|profile|shared_credentials_files?|assume_role)\s*[={]|[^_]password\s*=/i` in `infra/**` (1 file(s) searched by the validator).

6. Searched and found nothing: no line matches `/AKIA[0-9A-Z]{16}|-----BEGIN|ghp_[A-Za-z0-9]{20,}|xox[abp]-/i` in `.github/**`, `infra/**`, `package.json` (3 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks who can read pipeline secrets and how the pipeline authenticates to the cloud provider.

## Control matrix

Controls that at least one check maps to. A control takes the weakest verdict of its checks.

### SOC 2 (Trust Services Criteria)

| Control | Topic | Code evidence | Checks |
|---|---|---|---|
| CC6.1 | Logical access to systems and data | **Failed** | [ACC-001](#acc-001), [ACC-002](#acc-002), [ACC-003](#acc-003), [ACC-004](#acc-004), [ACC-005](#acc-005), [CRY-001](#cry-001), [CRY-004](#cry-004), [CRY-005](#cry-005), [INF-001](#inf-001), [INF-002](#inf-002), [INF-003](#inf-003), [INF-004](#inf-004), [SEC-001](#sec-001), [SEC-002](#sec-002), [SEC-003](#sec-003), [SEC-004](#sec-004) |
| CC6.3 | Role-based access and least privilege | **Failed** | [ACC-002](#acc-002), [INF-001](#inf-001) |
| CC6.6 | Protection against threats from outside the system boundary | **Inconclusive** | [ACC-005](#acc-005), [CRY-002](#cry-002), [INF-002](#inf-002), [INF-003](#inf-003) |
| CC6.7 | Protecting information in transmission and movement | **Inconclusive** | [CRY-002](#cry-002), [CRY-003](#cry-003) |
| CC7.1 | Detecting vulnerabilities and configuration changes | **Failed** | [VUL-001](#vul-001), [VUL-002](#vul-002), [VUL-003](#vul-003) |
| CC7.2 | Monitoring for anomalies and security events | **Failed** | [LOG-001](#log-001), [LOG-003](#log-003), [LOG-004](#log-004), [LOG-005](#log-005) |
| CC8.1 | Authorizing, testing and approving changes | **Failed** | [CHG-001](#chg-001), [CHG-002](#chg-002), [CHG-003](#chg-003), [DAT-003](#dat-003), [SDL-001](#sdl-001), [SDL-002](#sdl-002), [SDL-003](#sdl-003) |

### ISO/IEC 27001:2022 (Annex A)

| Control | Topic | Code evidence | Checks |
|---|---|---|---|
| A.5.17 | Authentication information | **Failed** | [ACC-003](#acc-003), [SEC-001](#sec-001), [SEC-002](#sec-002), [SEC-003](#sec-003), [SEC-004](#sec-004) |
| A.8.2 | Privileged access rights | **Failed** | [ACC-002](#acc-002), [INF-001](#inf-001) |
| A.8.3 | Restricting access to information | **Failed** | [ACC-001](#acc-001), [ACC-002](#acc-002), [INF-001](#inf-001), [INF-002](#inf-002) |
| A.8.4 | Access to source code | **Inconclusive** | [CHG-001](#chg-001), [SEC-001](#sec-001) |
| A.8.5 | Secure authentication | **Failed** | [ACC-001](#acc-001), [ACC-003](#acc-003), [ACC-004](#acc-004), [ACC-005](#acc-005) |
| A.8.8 | Managing technical vulnerabilities | **Failed** | [VUL-001](#vul-001), [VUL-002](#vul-002), [VUL-003](#vul-003) |
| A.8.9 | Configuration management | **Failed** | [INF-004](#inf-004), [VUL-003](#vul-003) |
| A.8.10 | Information deletion | **Failed** | [DAT-001](#dat-001), [DAT-002](#dat-002) |
| A.8.11 | Data masking | **Inconclusive** | [DAT-003](#dat-003), [LOG-002](#log-002) |
| A.8.12 | Data leakage prevention | **Failed** | [SEC-003](#sec-003) |
| A.8.13 | Information backup | **Failed** | [BCK-001](#bck-001), [BCK-002](#bck-002) |
| A.8.14 | Redundancy of processing facilities | **Failed** | [BCK-003](#bck-003) |
| A.8.15 | Logging | **Failed** | [LOG-001](#log-001), [LOG-002](#log-002), [LOG-003](#log-003), [LOG-005](#log-005) |
| A.8.16 | Monitoring activities | **Failed** | [LOG-004](#log-004) |
| A.8.20 | Network security | **Inconclusive** | [CRY-002](#cry-002), [INF-003](#inf-003) |
| A.8.22 | Segregation of networks | **Verified** | [INF-003](#inf-003) |
| A.8.24 | Use of cryptography | **Inconclusive** | [CRY-001](#cry-001), [CRY-002](#cry-002), [CRY-003](#cry-003), [CRY-004](#cry-004), [CRY-005](#cry-005), [SEC-002](#sec-002) |
| A.8.25 | Secure development life cycle | **Verified** | [SDL-001](#sdl-001) |
| A.8.26 | Application security requirements | **Verified** | [SDL-004](#sdl-004) |
| A.8.28 | Secure coding | **Failed** | [SDL-002](#sdl-002), [SDL-004](#sdl-004), [SDL-005](#sdl-005) |
| A.8.29 | Security testing in development and acceptance | **Failed** | [SDL-002](#sdl-002) |
| A.8.31 | Separation of development, test and production | **Inconclusive** | [SDL-003](#sdl-003) |
| A.8.32 | Change management | **Inconclusive** | [CHG-001](#chg-001), [CHG-002](#chg-002), [CHG-003](#chg-003), [SDL-001](#sdl-001) |
| A.8.33 | Test information | **Inconclusive** | [DAT-003](#dat-003) |

## Outside the repository

These controls cannot be proven from source code. They are not failures. An auditor would ask for the evidence listed.

### SOC 2 (Trust Services Criteria)

| Control | Topic | Evidence an auditor would ask for |
|---|---|---|
| CC1.1 | Integrity and ethical values | Code of conduct, signed acknowledgements from staff, and records of how breaches were handled. |
| CC1.2 | Board oversight | Board or oversight body charter, and minutes showing that security and internal control were reviewed. |
| CC1.3 | Structure and reporting lines | Organization chart and documented security roles and responsibilities. |
| CC1.4 | Competent people | Job descriptions, hiring and background check records, and training records for a sample of staff. |
| CC1.5 | Accountability for control duties | Performance review records and policy acknowledgements showing that people are held to their control responsibilities. |
| CC2.1 | Quality of information used for control | Descriptions of the data sources that controls rely on, and how their completeness and accuracy are checked. |
| CC2.2 | Internal communication | Published policies, security awareness communication, and the channel staff use to report concerns. |
| CC2.3 | Communication with outside parties | Customer-facing commitments (terms, security page, status page) and the process for notifying customers of incidents and changes. |
| CC3.1 | Objectives for risk assessment | Documented security objectives and service commitments against which risk is assessed. |
| CC3.2 | Risk identification and analysis | Risk assessment method and the current risk register with owners and ratings. |
| CC3.3 | Fraud risk | Risk assessment entries that consider fraud, including misuse of privileged access. |
| CC3.4 | Changes that affect internal control | Records showing that the risk assessment was revisited after significant business, technology or vendor changes. |
| CC4.1 | Ongoing and separate evaluations | Internal audit reports, control testing results, penetration test reports and continuous monitoring output. |
| CC4.2 | Reporting control deficiencies | Tracked deficiencies with owners and remediation dates, and evidence that management reviewed them. |
| CC5.1 | Selecting control activities | The control matrix that links risks to the controls chosen to mitigate them. |
| CC5.2 | General controls over technology | The description of technology general controls (access, change, operations) and who owns each. |
| CC5.3 | Policies and procedures | Approved policies and procedures, their review history, and staff acknowledgements. |
| CC6.2 | Registering and authorizing users | Access request and approval records for a sample of new users, and the joiner process. |
| CC6.4 | Physical access | Physical access lists and logs for offices and data centres, or the provider's assurance report. |
| CC6.5 | Disposal of physical assets | Device and media disposal records, including wipe or destruction certificates. |
| CC6.8 | Unauthorized and malicious software | Endpoint protection coverage reports and the rules for who may install software on production systems. |
| CC7.3 | Evaluating security events | Triage records showing how events were assessed and which became incidents. |
| CC7.4 | Incident response | The incident response plan and the records of incidents handled in the period. |
| CC7.5 | Recovery from incidents | Post-incident reviews and evidence that recovery actions and improvements were completed. |
| CC9.1 | Mitigating business disruption risk | Business continuity plan, risk treatment for disruption scenarios, and insurance where relevant. |
| CC9.2 | Vendor and partner risk | Vendor inventory, due diligence and review records, and security terms in contracts. |

### ISO/IEC 27001:2022 (Annex A)

| Control | Topic | Evidence an auditor would ask for |
|---|---|---|
| A.5.1 | Information security policies | The approved policy set, its review dates, and how it is communicated. |
| A.5.2 | Security roles and responsibilities | Documented roles and the people assigned to them. |
| A.5.3 | Segregation of duties | The analysis of conflicting duties and how they are separated or compensated. |
| A.5.4 | Management responsibilities | Evidence that management requires staff to follow the security policies, such as objectives and communications. |
| A.5.5 | Contact with authorities | The list of authorities to contact and who is responsible for doing so. |
| A.5.6 | Contact with special interest groups | Memberships and subscriptions to security forums and advisories. |
| A.5.7 | Threat intelligence | Threat intelligence sources and records of how the information was used. |
| A.5.8 | Security in project management | Project templates or records that show security requirements and risk were considered. |
| A.5.9 | Inventory of information and assets | The asset inventory with owners. |
| A.5.10 | Acceptable use | The acceptable use policy and staff acknowledgements. |
| A.5.11 | Return of assets | Offboarding records showing that assets were returned. |
| A.5.12 | Classification of information | The classification scheme and examples of classified information. |
| A.5.13 | Labelling of information | The labelling procedure and examples of labelled documents or data. |
| A.5.14 | Information transfer | Transfer rules and agreements, and the approved transfer channels. |
| A.5.15 | Access control rules | The access control policy and the rules derived from it. |
| A.5.16 | Identity management | Joiner, mover and leaver records, and the identity provider's user list. |
| A.5.18 | Access rights | Access provisioning records and periodic access review results. |
| A.5.19 | Security in supplier relationships | The supplier security policy and supplier risk assessments. |
| A.5.20 | Security in supplier agreements | Contracts with security and data protection clauses for a sample of suppliers. |
| A.5.21 | Security in the ICT supply chain | Requirements passed down the supply chain and how critical components are assessed. |
| A.5.22 | Monitoring and review of supplier services | Supplier review records, including assurance reports received. |
| A.5.23 | Security for use of cloud services | The cloud service policy, the shared responsibility analysis, and provider assurance reports. |
| A.5.24 | Incident management planning | The incident response plan, roles, and contact lists. |
| A.5.25 | Assessment of security events | Triage criteria and records of how events were classified. |
| A.5.26 | Response to incidents | Incident records with timeline and actions. |
| A.5.27 | Learning from incidents | Post-incident reviews and the improvements that followed. |
| A.5.28 | Collection of evidence | The procedure for preserving evidence, and examples of its use. |
| A.5.29 | Security during disruption | Continuity plans that state how security is maintained during a disruption. |
| A.5.30 | ICT readiness for business continuity | Recovery objectives, continuity plans, and the results of continuity tests. |
| A.5.31 | Legal, regulatory and contractual requirements | The register of applicable requirements and how each is met. |
| A.5.32 | Intellectual property rights | Licence inventory and the procedure for use of third-party software and content. |
| A.5.33 | Protection of records | The records retention schedule and how records are protected. |
| A.5.34 | Privacy and protection of personal data | The privacy programme: records of processing, impact assessments, and data subject request handling. |
| A.5.35 | Independent review of information security | Internal audit or external review reports. |
| A.5.36 | Compliance with policies and standards | Results of compliance checks and the follow-up of deviations. |
| A.5.37 | Documented operating procedures | Runbooks and operating procedures for the systems in scope. |
| A.6.1 | Screening | Background verification records for a sample of new hires, and the screening policy. |
| A.6.2 | Terms of employment | Employment contracts or contractor agreements that state information security responsibilities. |
| A.6.3 | Security awareness and training | Training content, completion records per person, and the schedule for refreshers. |
| A.6.4 | Disciplinary process | The documented process for handling security policy violations. |
| A.6.5 | Responsibilities after employment ends or changes | Offboarding checklists and contract clauses that continue after termination. |
| A.6.6 | Confidentiality agreements | Signed non-disclosure agreements for a sample of staff and contractors. |
| A.6.7 | Remote working | Remote working policy and device management records showing the required safeguards. |
| A.6.8 | Reporting security events | The reporting channel, and a sample of events that staff reported through it. |
| A.7.1 | Physical security perimeters | Site plans, or the data centre or cloud provider's assurance report where facilities are outsourced. |
| A.7.2 | Physical entry | Entry control records and visitor logs, or the provider's assurance report. |
| A.7.3 | Securing offices, rooms and facilities | Description of office security measures and inspection records. |
| A.7.4 | Physical security monitoring | Alarm or camera coverage records, or the provider's assurance report. |
| A.7.5 | Physical and environmental threats | Site risk assessment covering fire, flood and similar events, and the protections in place. |
| A.7.6 | Working in secure areas | Rules for secure areas and records that they are applied. |
| A.7.7 | Clear desk and clear screen | The policy, screen lock settings from device management, and spot check records. |
| A.7.8 | Equipment siting and protection | Description of where equipment is placed and how it is protected. |
| A.7.9 | Assets off premises | Policy for devices used off site, and device encryption status from device management. |
| A.7.10 | Storage media | Media handling procedure, and records of media transport and disposal. |
| A.7.11 | Supporting utilities | Power and connectivity resilience records, or the provider's assurance report. |
| A.7.12 | Cabling security | Description of cabling protection, or the provider's assurance report. |
| A.7.13 | Equipment maintenance | Maintenance records for equipment the organization operates. |
| A.7.14 | Secure disposal or re-use of equipment | Disposal and wipe records or certificates for retired devices. |
| A.8.1 | User endpoint devices | Device management reports showing encryption, screen lock and patch status of staff devices. |
| A.8.7 | Protection against malware | Endpoint protection coverage and alert handling records. |
| A.8.17 | Clock synchronization | The time source configuration of systems, or the cloud provider's statement where time is managed. |
| A.8.18 | Use of privileged utility programs | The list of privileged utilities, who may use them, and usage logs. |
| A.8.19 | Installation of software on operational systems | The rules for installing software on production systems and records of who did. |
| A.8.21 | Security of network services | Service agreements and security features of the network services in use. |
| A.8.23 | Web filtering | The web filtering configuration applied to staff devices or networks. |
| A.8.27 | Secure architecture and engineering principles | The documented engineering principles and design reviews that applied them. |
| A.8.30 | Outsourced development | Contracts and oversight records for development done by third parties. |
| A.8.34 | Protecting systems during audit testing | Agreements on the scope and timing of audit tests and the access granted for them. |

## No check yet

The catalog has no check for these controls yet, and they are not yet classified as outside the repository. `coverage.csv` lists every control.

- **ISO/IEC 27001:2022 (Annex A)** (1): A.8.6

## How this report was produced

1. A script inventoried the repository, detected the stack, and selected the checks. No agent chose what to cover.
2. Scripts collected evidence candidates for each check with file and pattern searches.
3. One reviewer agent per check domain read the code and gave each check a verdict with citations.
4. A script compared every citation with the working tree. A quote that does not match the cited file is rejected, and so is a "nothing found" claim that the script can disprove by running the search.
5. A second agent, which took no part in the review, received each verified or failed verdict and tried to disprove it. Only verdicts it upheld are reported as verified or failed; the rest are inconclusive.
6. A script merged the results and wrote this report. `evidence-manifest.json` holds the SHA-256 of every cited snippet.
