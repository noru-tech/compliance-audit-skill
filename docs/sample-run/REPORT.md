# Compliance readiness report: ledgerly-api

> **This is a readiness signal. It is not an audit opinion, an attestation, or a certification.**
> It reports what the source code of one repository proves about a fixed list of checks.
> Only an independent auditor can conclude that a control is met.

## Scope

| | |
|---|---|
| Repository | `ledgerly-api` at commit `f184955ff3df` |
| Run | run-1, 2026-12-13, compliance-audit 0.1.0 |
| Detected stack | github_actions, node, terraform, web_service (15 files) |
| Checks | 40 |
| Evidence sources | Repository files |

How much of each framework a repository can show:

| Framework | Controls in scope | Assessed from code in this run | Outside the repository | No check yet |
|---|---:|---:|---:|---:|
| SOC 2 (Trust Services Criteria) | 33 | 7 (21%) | 26 (79%) | 0 (0%) |
| ISO/IEC 27001:2022 (Annex A) | 93 | 24 (26%) | 68 (73%) | 1 (1%) |
| FedRAMP 20x (Key Security Indicators) | 46 | 18 (39%) | 21 (46%) | 7 (15%) |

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
| ISO/IEC 27001:2022 (Annex A) | 2 | 14 | 8 | 68 | 1 |
| FedRAMP 20x (Key Security Indicators) | 2 | 9 | 7 | 21 | 7 |

| Check | What it checks | Verdict | Independent verifier | Controls |
|---|---|---|---|---|
| [ACC-001](#acc-001) | Every non-public route requires authentication | **Failed** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.5, A.8.3 · FedRAMP 20x: KSI-IAM-ELP |
| [ACC-002](#acc-002) | Privileged routes enforce authorization | **Failed** | upheld | SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.3, A.8.2 · FedRAMP 20x: KSI-IAM-ELP |
| [BCK-002](#bck-002) | Stored objects are protected against accidental deletion | **Failed** | upheld | SOC 2: A1.2 · ISO 27001: A.8.13 · FedRAMP 20x: KSI-RPL-ABO |
| [BCK-003](#bck-003) | Production data stores are redundant across zones | **Failed** | upheld | SOC 2: A1.2 · ISO 27001: A.8.14 · FedRAMP 20x: KSI-CNA-OFA |
| [DAT-001](#dat-001) | A deletion path exists for user data | **Failed** | upheld | SOC 2: C1.2, P4.3 · ISO 27001: A.8.10 · FedRAMP 20x: KSI-SVC-RUD |
| [DAT-002](#dat-002) | Retention limits are enforced on stored data | **Failed** | upheld | SOC 2: C1.2, P4.2 · ISO 27001: A.8.10 |
| [LOG-001](#log-001) | Security-relevant actions are recorded in an audit log | **Failed** | upheld | SOC 2: CC7.2 · ISO 27001: A.8.15 · FedRAMP 20x: KSI-MLA-LET |
| [LOG-004](#log-004) | Alerts are defined for security and availability signals | **Failed** | upheld | SOC 2: CC7.2 · ISO 27001: A.8.16 · FedRAMP 20x: KSI-MLA-RVL |
| [SDL-002](#sdl-002) | Static security analysis runs in CI | **Failed** | upheld | SOC 2: CC8.1 · ISO 27001: A.8.29, A.8.28 · FedRAMP 20x: KSI-CMT-VTD |
| [SEC-003](#sec-003) | Secret scanning guards the repository | **Failed** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.12, A.5.17 |
| [VUL-001](#vul-001) | Dependency updates are automated and versions are locked | **Failed** | upheld | SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON |
| [VUL-003](#vul-003) | Infrastructure code is scanned for misconfiguration | **Failed** | upheld | SOC 2: CC7.1 · ISO 27001: A.8.9, A.8.8 · FedRAMP 20x: KSI-MLA-EVC |
| [ACC-003](#acc-003) | Passwords are stored with an adaptive hash | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.8.5, A.5.17 |
| [ACC-005](#acc-005) | Authentication endpoints are protected against brute force | **Inconclusive** | not run | SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.5 · FedRAMP 20x: KSI-CNA-RVP |
| [CHG-001](#chg-001) | Changes to the default branch require review before merge | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.32, A.8.4 |
| [CHG-002](#chg-002) | Merges to the default branch require passing CI checks | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.32 · FedRAMP 20x: KSI-CMT-VTD |
| [CHG-003](#chg-003) | Production deployments run from the CI/CD pipeline | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.32 · FedRAMP 20x: KSI-CMT-RMV |
| [CRY-002](#cry-002) | Inbound traffic is served over TLS | **Inconclusive** | not run | SOC 2: CC6.7, CC6.6 · ISO 27001: A.8.24, A.8.20 · FedRAMP 20x: KSI-SVC-SIN |
| [DAT-003](#dat-003) | Non-production environments do not use production data | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.33, A.8.11 |
| [INF-001](#inf-001) | IAM policies in infrastructure code follow least privilege | **Inconclusive** | not run | SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.2, A.8.3 · FedRAMP 20x: KSI-IAM-ELP |
| [INF-004](#inf-004) | Infrastructure state is stored remotely, encrypted and locked | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.8.9 |
| [LOG-002](#log-002) | Logs do not contain secrets or request credentials | **Inconclusive** | not run | SOC 2: C1.1 · ISO 27001: A.8.15, A.8.11 |
| [LOG-003](#log-003) | Cloud audit logging is enabled in infrastructure code | **Inconclusive** | not run | SOC 2: CC7.2 · ISO 27001: A.8.15 · FedRAMP 20x: KSI-CMT-LMC, KSI-MLA-OSM |
| [LOG-005](#log-005) | Log retention is defined | **Inconclusive** | not run | SOC 2: CC7.2 · ISO 27001: A.8.15 |
| [SDL-001](#sdl-001) | Automated tests run in CI on every proposed change | **Inconclusive** | inconclusive | SOC 2: CC8.1 · ISO 27001: A.8.25, A.8.32 · FedRAMP 20x: KSI-CMT-VTD |
| [SDL-003](#sdl-003) | Production and non-production environments are separate | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.31 |
| [SEC-002](#sec-002) | Secrets are supplied from a secret store at run time | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.24 · FedRAMP 20x: KSI-SVC-ASM |
| [VUL-002](#vul-002) | Container images are pinned and scanned | **Inconclusive** | not run | SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON, KSI-SVC-VRI |
| [ACC-004](#acc-004) | Sessions and tokens are verified and expire | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.5 |
| [BCK-001](#bck-001) | Databases have automated backups with a retention period | **Verified** | upheld | SOC 2: A1.2 · ISO 27001: A.8.13 · FedRAMP 20x: KSI-RPL-ABO |
| [CRY-001](#cry-001) | Data stores defined in infrastructure code are encrypted at rest | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN |
| [CRY-003](#cry-003) | Connections to data stores and services verify TLS | **Verified** | upheld | SOC 2: CC6.7 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN, KSI-SVC-VCM |
| [CRY-004](#cry-004) | No weak cryptographic algorithms are used for security purposes | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN |
| [CRY-005](#cry-005) | Encryption keys are managed and rotated | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-ASM |
| [INF-002](#inf-002) | Object storage is not publicly accessible | **Verified** | upheld | SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.3 · FedRAMP 20x: KSI-SVC-SIN |
| [INF-003](#inf-003) | Network access to data stores and administration ports is restricted | **Verified** | upheld | SOC 2: CC6.6, CC6.1 · ISO 27001: A.8.20, A.8.22 · FedRAMP 20x: KSI-CNA-RNT |
| [SDL-004](#sdl-004) | Request input is validated at the API boundary | **Verified** | upheld | SOC 2: PI1.2 · ISO 27001: A.8.28, A.8.26 |
| [SDL-005](#sdl-005) | Database queries are parameterized | **Verified** | upheld | ISO 27001: A.8.28 |
| [SEC-001](#sec-001) | No credentials are hardcoded in the tree | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.4 · FedRAMP 20x: KSI-SVC-ASM |
| [SEC-004](#sec-004) | CI and infrastructure code take secrets from protected variables | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.5.17 · FedRAMP 20x: KSI-SVC-ASM |

## Checks

<a id="acc-001"></a>
### ACC-001 · Every non-public route requires authentication

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.5, A.8.3 · FedRAMP 20x: KSI-IAM-ELP

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers logical access security over protected information assets, including identifying and authenticating users before access.
- ISO 27001 A.8.5: Secure authentication: users are authenticated before they reach the application's data.
- ISO 27001 A.8.3: Information access restriction: access to information through the application is limited to authorized users.
- FedRAMP 20x KSI-IAM-ELP: The indicator asks that each user can reach only the resources they need; a route that serves data without authentication gives access to anyone.

</details>

**Finding.** src/server.js starts the app from createApp() in src/app.js, which mounts four routers. requireAuth (src/middleware/auth.js) rejects missing or invalid bearer tokens with 401 and is passed on the /api/users and /api/invoices mounts, but the /api/admin/reports mount has no middleware, and src/routes/admin-reports.js applies none itself. GET /api/admin/reports/revenue (invoice totals per organization) and GET /api/admin/reports/customers (id, email, name and org of every user) are therefore reachable without any credential. /health returns only a static status and is public by design.

**Evidence**

1. `src/app.js:15-18` · sha256 `66a7a9038f21`

   ````js
     app.use('/health', health);
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

2. `src/routes/admin-reports.js:8-13` · sha256 `c8c9981834f2`

   ````js
   router.get('/revenue', async (req, res, next) => {
     try {
       const { rows } = await db.query(
         'SELECT org_id, date_trunc($1, issued_at) AS period, sum(total_cents) AS total_cents FROM invoices GROUP BY 1, 2 ORDER BY 2 DESC',
         ['month'],
       );
   ````

3. `src/routes/admin-reports.js:20-23` · sha256 `76dd3fb3e8d6`

   ````js
   router.get('/customers', async (req, res, next) => {
     try {
       const { rows } = await db.query('SELECT id, email, name, org_id, created_at FROM users ORDER BY created_at DESC');
       return res.json({ customers: rows });
   ````

4. `src/middleware/auth.js:5-20` · sha256 `b184ca5ef783`

   ````js
   function requireAuth(req, res, next) {
     const header = req.get('authorization') || '';
     const [scheme, token] = header.split(' ');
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
     return next();
   }
   ````

5. Searched and found nothing: no line matches `/requireAuth|requireRole|authorization|jwt/i` in `src/routes/admin-reports.js` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A global app.use(requireAuth) before the mounts: none; the only global middleware in src/app.js is express.json and the error handler.
- Authentication inside src/routes/admin-reports.js (router.use or per-handler): none.
- A gateway, proxy or WAF in front of the service that would authenticate: infra/main.tf defines only KMS, RDS and S3 resources; nothing else in the tree refers to one.
- Other entry points or dynamically registered routes: src/server.js is the only entry point and all four mounts are static.
- test/auth.test.js covers /health, /api/users/me and /api/invoices only; no test asserts that the admin reports reject unauthenticated requests.

**Independent verification (upheld).** I traced src/server.js to createApp() in src/app.js and read every mount: there is no global app.use(requireAuth), and /api/admin/reports is mounted with the router alone while /api/users and /api/invoices get requireAuth. src/routes/admin-reports.js imports only express and the db module, has no router.use, and its two GET handlers query invoice totals per organization and every user's id, email, name and org, which is non-public data and not public by design. I looked for the control at another level: requireAuth and requireRole are referenced nowhere outside src/middleware/auth.js and src/app.js, and infra/main.tf, the README and the CI workflow describe no gateway, proxy or other external authentication layer in front of the service, so the inconclusive condition does not apply. I could not disprove the failed verdict.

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

3. Searched and found nothing: no line matches `/router\.use|require\(['"]\.\./middleware/i` in `src/routes/admin-reports.js` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/gateway|proxy|ingress|authorizer|load_balancer|aws_lb|cognito|service.?mesh/i` in `infra/**`, `README.md`, `.github/**` (3 file(s) searched by the validator).

**Remediation.** In src/app.js mount the router with authentication: app.use('/api/admin/reports', requireAuth, requireRole('admin'), adminReports); (import requireRole from ./middleware/auth), and add a test that an unauthenticated request to it gets 401.

**What an auditor samples.** An auditor typically asks how access to the application is restricted to authenticated users, then tests a sample of endpoints or reviews a penetration test report that did.

<a id="acc-002"></a>
### ACC-002 · Privileged routes enforce authorization

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.3, A.8.2 · FedRAMP 20x: KSI-IAM-ELP

<details><summary>Why these controls</summary>

- SOC 2 CC6.3: The criterion covers authorizing access to data and functions based on roles and responsibilities, with least privilege.
- SOC 2 CC6.1: The criterion covers restricting logical access to protected information assets.
- ISO 27001 A.8.3: Information access restriction: access to information and functions is restricted to those authorized.
- ISO 27001 A.8.2: Privileged access rights: privileged functions are restricted.
- FedRAMP 20x KSI-IAM-ELP: The indicator asks that each user can reach only the resources they need; role checks on privileged routes are how the application enforces that.

</details>

**Finding.** The admin reports router is mounted in src/app.js with neither requireAuth nor requireRole, and its two handlers query invoices and users across all organizations with no org filter and no role or ownership check, so organization-wide data is reachable by anyone. requireRole is defined and exported in src/middleware/auth.js but is never called anywhere. The ordinary routes are scoped correctly from the verified token: invoices by req.user.org, users by req.user.sub.

**Evidence**

1. `src/app.js:18` · sha256 `47a559f9e64d`

   ````js
     app.use('/api/admin/reports', adminReports);
   ````

2. `src/routes/admin-reports.js:10-13` · sha256 `bba657e95df5`

   ````js
       const { rows } = await db.query(
         'SELECT org_id, date_trunc($1, issued_at) AS period, sum(total_cents) AS total_cents FROM invoices GROUP BY 1, 2 ORDER BY 2 DESC',
         ['month'],
       );
   ````

3. `src/routes/admin-reports.js:22` · sha256 `6c0a623c1b19`

   ````js
       const { rows } = await db.query('SELECT id, email, name, org_id, created_at FROM users ORDER BY created_at DESC');
   ````

4. `src/middleware/auth.js:22-29` · sha256 `f2a1fe3767a4`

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

5. Searched and found nothing: no line matches `/requireRole|roles|isAdmin/i` in `src/app.js`, `src/routes/*.js` (5 file(s) searched by the validator).

6. `src/routes/invoices.js:10-13` · sha256 `ead691c56ae1`

   ````js
       const { rows } = await db.query(
         'SELECT id, number, total_cents, status FROM invoices WHERE org_id = $1 ORDER BY issued_at DESC LIMIT 100',
         [req.user.org],
       );
   ````

7. `src/routes/users.js:10` · sha256 `50d06ad7a301`

   ````js
       const { rows } = await db.query('SELECT id, email, name FROM users WHERE id = $1', [req.user.sub]);
   ````

**Looked for and not found, or ruled out**

- Any call site of requireRole: none outside its definition and export in src/middleware/auth.js.
- An inline role or ownership check inside the admin report handlers (req.user.roles, an org filter in the SQL): none; the handlers never read req.user.
- A tenant or user identifier taken from client input in invoices.js or users.js: none; org_id comes from req.user.org and the user id from req.user.sub, and the request body supplies only number, total_cents, email and name.
- An external policy engine or gateway rule for authorization: nothing in the tree refers to one.

**Independent verification (upheld).** I read every file under src/ and looked for a control the reviewer could have missed: a global or router-level middleware, a check inside the handlers, or a network restriction in infra/. There is none. app.js registers no app-wide auth middleware, the admin reports router is the only /api mount without requireAuth, the router file imports only express and db and its two handlers run cross-organization queries with no reference to req.user, and infra/main.tf, the README and the test contain nothing about admin routes or ingress restriction. requireRole appears only at its definition and export. The fail criteria are met: privileged, organization-wide data is reachable by anyone.

1. `src/app.js:15-18` · sha256 `66a7a9038f21`

   ````js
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

3. Searched and found nothing: no line matches `/req\.user|requireAuth|requireRole|authorization|router\.use/i` in `src/routes/admin-reports.js` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/app\.use\(\s*requireAuth|requireRole/i` in `src/app.js`, `src/server.js` (2 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/admin|ingress|internal/i` in `infra/**`, `README.md`, `.github/**` (3 file(s) searched by the validator).

**Remediation.** Mount the router as app.use('/api/admin/reports', requireAuth, requireRole('admin'), adminReports) in src/app.js so both report routes require an authenticated caller holding the admin role.

**What an auditor samples.** An auditor typically asks for the role model, who holds privileged roles, and tests that a user without a role cannot reach a privileged function.

<a id="bck-002"></a>
### BCK-002 · Stored objects are protected against accidental deletion

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: A1.2 · ISO 27001: A.8.13 · FedRAMP 20x: KSI-RPL-ABO

<details><summary>Why these controls</summary>

- SOC 2 A1.2: The criterion covers data backup processes and recovery infrastructure.
- ISO 27001 A.8.13: Information backup: stored information can be recovered after loss.
- FedRAMP 20x KSI-RPL-ABO: The indicator is about backups that match the recovery objectives; versioning or replication of stored objects is the backup mechanism for object storage.

</details>

**Finding.** infra/main.tf declares one bucket, aws_s3_bucket.receipts (ledgerly-prod-receipts), and README.md states that the service keeps receipts in S3, so the bucket holds application data. The only resources attached to it are aws_s3_bucket_server_side_encryption_configuration.receipts and aws_s3_bucket_public_access_block.receipts. There is no aws_s3_bucket_versioning resource, no inline versioning block, no replication configuration, no object lock and no AWS Backup plan or selection anywhere in the tree, and S3 versioning is off by default. That meets the fail criteria: versioning absent and nothing else in the tree protects the objects.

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

3. Searched and found nothing: no line matches `/versioning|replication|object_lock|aws_backup/i` in `**/*.tf` (1 file(s) searched by the validator).

4. Searched and found nothing: no file matches `**/*.tf.json`, `**/*.tfvars`, `**/*.tfvars.json` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- aws_s3_bucket_versioning resource or inline versioning block for the receipts bucket: not found.
- aws_s3_bucket_replication_configuration (cross-region or same-region replication): not found.
- aws_backup_plan / aws_backup_selection / aws_backup_vault covering the bucket: not found.
- Object lock (object_lock_enabled or aws_s3_bucket_object_lock_configuration): not found.
- A Terraform module or another IaC file (tf.json, tfvars, CloudFormation) that could configure the bucket elsewhere in the tree: none; infra/main.tf is the only infrastructure file.
- Whether the bucket might not hold application data: ruled out by the bucket name and the README statement. Note that no code under src/ reads or writes S3, so the classification rests on the README and the resource name.
- Lifecycle rules that delete current versions: no aws_s3_bucket_lifecycle_configuration is declared, so nothing expires objects, but nothing protects them either.
- README.md says infrastructure is applied by the platform team; it does not say that versioning or backup is configured outside the repository, so there is no evidence of an external control.

**Independent verification (upheld).** I read the whole tree (15 tracked files); infra/main.tf is the only infrastructure code and it declares one bucket, aws_s3_bucket.receipts, which README.md identifies as the store for receipts, so it holds application data. The file ends at line 67 and the only resources that reference the bucket are the encryption configuration and the public access block; there is no versioning resource or inline block, no replication, no object lock, no AWS Backup plan and no module or other IaC format (CloudFormation, CDK, Pulumi, extra .tf files) that could add one. The only backup setting in the tree, backup_retention_period = 14, belongs to the RDS instance and does not cover S3 objects. A search of every file outside infra/main.tf for versioning, replication, backup or bucket terms matched only the README line, so I found no missed control and the fail criteria are met.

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

3. Searched and found nothing: no line matches `/versioning|replication_configuration|aws_s3_bucket_replication|object_lock|aws_backup_|lifecycle_configuration/i` in `**/*.tf`, `**/*.tf.json`, `**/*.yml`, `**/*.yaml`, `**/*.json`, `**/*.js` (13 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/^\s*module\s+"/i` in `**/*.tf` (1 file(s) searched by the validator).

**Remediation.** Add an aws_s3_bucket_versioning resource for aws_s3_bucket.receipts with versioning_configuration { status = "Enabled" } in infra/main.tf (or cover the bucket with replication or an AWS Backup plan declared in the tree).

**What an auditor samples.** An auditor typically asks how object data is protected against deletion and for a restore example.

<a id="bck-003"></a>
### BCK-003 · Production data stores are redundant across zones

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: A1.2 · ISO 27001: A.8.14 · FedRAMP 20x: KSI-CNA-OFA

<details><summary>Why these controls</summary>

- SOC 2 A1.2: The criterion covers recovery infrastructure and environmental protections that keep the system available.
- ISO 27001 A.8.14: Redundancy of information processing facilities: facilities have enough redundancy to meet availability needs.
- FedRAMP 20x KSI-CNA-OFA: The indicator asks that resources are set up for high availability and rapid recovery; redundancy across zones is a direct sign of that.

</details>

**Finding.** The only database in infra/main.tf is aws_db_instance.main with identifier ledgerly-prod, which marks it as production. The resource block (lines 29-44) does not set multi_az, and for aws_db_instance the default is a single instance in a single availability zone. No read replica (replicate_source_db), no aws_rds_cluster and no other standby is declared anywhere in the tree. That meets the fail criteria: a production database declared as a single instance with the redundancy setting unset where the default is off.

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

2. Searched and found nothing: no line matches `/multi_az|replica|aws_rds_cluster|availability_zone|standby/i` in `**/*.tf` (1 file(s) searched by the validator).

3. Searched and found nothing: no file matches `**/*.tf.json`, `**/*.tfvars`, `**/*.tfvars.json` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- multi_az = true on aws_db_instance.main: not set anywhere.
- A read replica (a second aws_db_instance with replicate_source_db): not found.
- An Aurora or Multi-AZ DB cluster (aws_rds_cluster, aws_rds_cluster_instance): not found.
- A tfvars file, tf.json file or module that could set the redundancy outside main.tf: none in the repository.
- Whether the database is evidently not production (which would make the check inconclusive): ruled out by identifier = "ledgerly-prod".
- db_subnet_group_name comes from var.db_subnet_group; a subnet group spanning several zones only allows multi-AZ placement, it does not create a standby.
- Redundancy of the stateless workload (the signals mention it): no compute resource is declared in the tree; the pass criteria concern databases only.

**Independent verification (upheld).** I read infra/main.tf in full and listed every file in the tree looking for a redundancy control the reviewer missed: a multi_az setting, a read replica, an RDS/Aurora cluster, a module or variable that could set it, or other infrastructure code (CloudFormation, Helm, additional Terraform). infra/main.tf is the only infrastructure file, it declares one database, aws_db_instance.main with identifier ledgerly-prod, and that block sets neither multi_az nor any replica or cluster; the AWS provider default for multi_az is false, so it is a single instance in one zone. The README confirms this RDS PostgreSQL instance is the application's database, and nothing marks it as non-production (the sibling bucket is also named ledgerly-prod-receipts). The fail criteria are met and I found nothing that contradicts the verdict.

1. `infra/main.tf:29-30` · sha256 `ab819deef3da`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
   ````

2. `README.md:3` · sha256 `a5c28a931fd4`

   ````
   Invoicing API behind the Ledgerly web app. Express on Node.js, PostgreSQL on RDS, receipts in S3.
   ````

3. Searched and found nothing: no line matches `/multi_az|multi-az|multiaz|replicate_source_db|aws_rds_cluster|aurora|standby/i` in `**/*.tf`, `**/*.tf.json`, `**/*.tfvars`, `**/*.yml`, `**/*.yaml`, `**/*.json` (4 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/^\s*module\s+"/i` in `**/*.tf` (1 file(s) searched by the validator).

**Remediation.** Set multi_az = true on aws_db_instance.main in infra/main.tf.

**What an auditor samples.** An auditor typically asks for the availability design of production data stores and the recovery objectives it is meant to meet.

<a id="dat-001"></a>
### DAT-001 · A deletion path exists for user data

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: C1.2, P4.3 · ISO 27001: A.8.10 · FedRAMP 20x: KSI-SVC-RUD

<details><summary>Why these controls</summary>

- SOC 2 C1.2: The criterion covers disposing of confidential information.
- SOC 2 P4.3: The criterion covers secure disposal of personal information.
- ISO 27001 A.8.10: Information deletion: information is deleted when it is no longer required.
- FedRAMP 20x KSI-SVC-RUD: The indicator asks that unwanted customer data can be removed promptly on request; a deletion path in the code is the capability it depends on.

</details>

**Finding.** The application stores personal data: src/routes/users.js writes email and name into the users table (PUT /api/users/me) and src/routes/admin-reports.js reads id, email, name and org_id from it. Every route mounted in src/app.js was read (health, users, invoices, admin-reports); they issue only SELECT and INSERT ... ON CONFLICT DO UPDATE statements. No route, job, script or SQL file in the tree deletes or anonymises a user's or a tenant's data, and there is not even a soft-delete flag. That meets the fail criteria: personal data is stored and no code path deletes or anonymises it.

**Evidence**

1. `src/routes/users.js:27-31` · sha256 `be3f22e41823`

   ````js
       const { rows } = await db.query(
         'INSERT INTO users (id, email, name) VALUES ($1, $2, $3) ' +
           'ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, name = EXCLUDED.name RETURNING id, email, name',
         [req.user.sub, email, name],
       );
   ````

2. `src/app.js:15-18` · sha256 `66a7a9038f21`

   ````js
     app.use('/health', health);
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

3. Searched and found nothing: no line matches `/DELETE FROM|\.delete\(|\.destroy\(|\.remove\(|deleteUser|delete_user|deleteAccount|delete_account/i` in `**/*.{js,cjs,mjs,ts,tsx,sql,py,go,sh}` (9 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/anonymi[sz]e|erase|purge|gdpr|forgotten|deleted_at|soft.?delete|ON DELETE CASCADE|DeleteObject|TRUNCATE|DROP TABLE/i` in `**/*.{js,cjs,mjs,ts,tsx,sql,py,go,sh}` (9 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A DELETE route on the users router (router.delete) or any other router: none; users.js defines only GET /me and PUT /me.
- A tenant/organisation deletion path covering invoices (org_id): none; invoices.js defines only GET / and POST /.
- A background job, CLI command or package.json script that erases data: package.json has only start and test; there is no jobs or scripts directory.
- SQL migrations or schema files with ON DELETE CASCADE or a clean-up procedure: the tree contains no .sql file.
- Deletion of receipt objects in the S3 bucket ledgerly-prod-receipts declared in infra/main.tf: no application code touches S3 at all, and no DeleteObject call exists.
- Evidence that another service handles deletion: nothing in README.md or the code refers to one, so the inconclusive condition does not apply.

**Independent verification (upheld).** I read every tracked file (15 in total: all of src/, test/, infra/main.tf, the CI workflow, README, package.json) looking for a deletion or anonymisation path the reviewer missed. The users table holds email and name (written by PUT /api/users/me, listed by GET /api/admin/reports/customers), and the only SQL in the tree is SELECT, INSERT and an upsert; there is no DELETE/UPDATE-to-null statement, no job, script, migration or package.json command, and no soft-delete flag. The infrastructure adds no compensating control: the Terraform has no S3 lifecycle or expiration rule for the receipts bucket and nothing that removes rows. Nothing in the repository (README, config, code) says another service handles deletion, so the inconclusive condition is not met and the fail criteria are satisfied. One observation that does not change the verdict: users.org_id and created_at are read but never written here, so some other writer to that table may exist outside the repository, but there is no evidence it deletes anything.

1. `src/routes/admin-reports.js:22` · sha256 `6c0a623c1b19`

   ````js
       const { rows } = await db.query('SELECT id, email, name, org_id, created_at FROM users ORDER BY created_at DESC');
   ````

2. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

3. Searched and found nothing: no line matches `/delete|anonymi[sz]|erase|purge|truncate|router\.(delete|patch)|SET\s+(email|name)\s*=\s*(NULL|'')/i` in `**/*.{js,json,md,yml,yaml,tf,sql,sh}`, `CODEOWNERS` (15 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/lifecycle|expiration|expire|noncurrent_version/i` in `**/*.tf` (1 file(s) searched by the validator).

**Remediation.** Add an authenticated deletion path (for example DELETE /api/users/me in src/routes/users.js, plus an organisation-level equivalent) that removes or irreversibly anonymises the users row (email, name) and the related personal data in every other store, including the user's or tenant's objects in the receipts bucket.

**What an auditor samples.** An auditor typically asks for the deletion procedure and for a sample of completed deletion requests.

<a id="dat-002"></a>
### DAT-002 · Retention limits are enforced on stored data

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: C1.2, P4.2 · ISO 27001: A.8.10

<details><summary>Why these controls</summary>

- SOC 2 C1.2: The criterion covers disposing of confidential information once it is no longer needed.
- SOC 2 P4.2: The criterion covers retaining personal information only as long as its purpose requires.
- ISO 27001 A.8.10: Information deletion: information is not kept longer than required.

</details>

**Finding.** infra/main.tf declares two stores that accumulate personal or confidential data: the RDS instance ledgerly-prod, which holds the users table (email, name) and invoices written by src/routes, and the S3 bucket ledgerly-prod-receipts, which README.md says holds receipts. The bucket has only encryption and public-access-block resources; there is no aws_s3_bucket_lifecycle_configuration or lifecycle rule. The application has no time-to-live column, scheduled clean-up job or cron workflow. The only retention setting in the tree is backup_retention_period = 14 on the database, which bounds automated backups and not the live data in either store, so the fail criteria are met.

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

3. `infra/main.tf:40` · sha256 `b79608fb5513`

   ````hcl
     backup_retention_period     = 14
   ````

4. Searched and found nothing: no line matches `/aws_s3_bucket_lifecycle_configuration|lifecycle_rule|lifecycle|expiration|ttl|time_to_live|retention_in_days|retention_policy|delete_after/i` in `**/*.tf` (1 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/cron|schedule|retention|expire|cleanup|clean_up|purge|prune|ttl|older than|INTERVAL/i` in `**/*.{js,cjs,mjs,ts,tsx,sql,py,go,sh}`, `.github/workflows/*.{yml,yaml}` (10 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A lifecycle or expiration rule on the receipts bucket, in main.tf or another .tf file: none; infra/ contains only main.tf and it has no lifecycle resource.
- A scheduled clean-up job in the application (setInterval, cron library, worker): none; src/ contains only the HTTP server and four routers, and package.json has no scheduler dependency.
- A scheduled GitHub Actions workflow: .github/workflows/ci.yml triggers only on pull_request and push.
- A time-to-live or expires_at column, or SQL clean-up: the tree has no .sql file and no query references such a column.
- Log stores (CloudWatch log groups) with retention_in_days: none are declared in the tree, so none can be judged.
- backup_retention_period = 14 on aws_db_instance.main: considered and ruled out as a limit on stored data, because it only sets how long automated backups are kept.
- Whether receipts and invoices must be kept for a statutory period, and whether retention is enforced by another system: the tree does not say; the verdict rests on the absence of any limit for any declared store, including the users table.

**Independent verification (upheld).** I read every tracked file looking for a retention control the reviewer missed: a lifecycle resource under another name, a TTL, a delete path in the application, or a scheduled workflow. infra/main.tf is the only Terraform file and attaches only encryption and a public-access block to the receipts bucket; the application has no DELETE statement, delete route or S3 delete call, and the only workflow (ci.yml) runs on pull_request and push with no schedule. The tree does show what the data is (receipts in S3 per the README, users.email/name and invoices in RDS), so the inconclusive condition does not apply, and the README's note that the platform team applies infra/ says who runs Terraform, not that retention is enforced elsewhere. backup_retention_period = 14 limits backups only, so the fail criteria are met.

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

2. `src/routes/users.js:28` · sha256 `38b0ebebddf4`

   ````js
         'INSERT INTO users (id, email, name) VALUES ($1, $2, $3) ' +
   ````

3. Searched and found nothing: no line matches `/DELETE FROM|\.delete\(|DeleteObject|TRUNCATE|DROP TABLE/i` in `src/**/*.js`, `test/**/*.js`, `infra/**/*.tf` (10 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/schedule|cron/i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

**Remediation.** Add an aws_s3_bucket_lifecycle_configuration for aws_s3_bucket.receipts with an expiration matching the retention period for receipts, and add a scheduled clean-up job (or time-to-live) for personal data in the users table that is no longer needed.

**What an auditor samples.** An auditor typically asks for the retention schedule and for the settings or jobs that enforce it.

<a id="log-001"></a>
### LOG-001 · Security-relevant actions are recorded in an audit log

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.15 · FedRAMP 20x: KSI-MLA-LET

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers monitoring system components for anomalies that indicate malicious acts; that monitoring depends on these events being recorded.
- ISO 27001 A.8.15: Logging: activities, exceptions and security events are recorded.
- FedRAMP 20x KSI-MLA-LET: The indicator asks that the event types to be logged are defined and that the logging happens; audit log calls on security-relevant actions show which events the application records.

</details>

**Finding.** The application has exactly two log calls: the startup message in src/server.js and console.error(err) in the 500 error handler in src/app.js. requireAuth in src/middleware/auth.js returns 401 on a missing or invalid bearer token on both branches without writing any record, so authentication failures are not logged. The administrative routes mounted at /api/admin/reports (src/routes/admin-reports.js, GET /revenue and GET /customers) have no log call on their path, and no logging middleware is registered in createApp. Nothing in the tree delegates these events to an identity provider or gateway log.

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

4. Searched and found nothing: no line matches `/console\.|logger|audit|\blog\(/i` in `src/middleware/*.js`, `src/routes/*.js`, `src/db.js` (6 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/morgan|pino|winston|bunyan|express-winston/i` in `src/**/*.js`, `package.json` (9 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Looked for a log call on either 401 branch of requireAuth: none.
- Looked for a log call in requireRole's 403 branch: none (requireRole is also not used by any route).
- Looked for a log call in either handler of src/routes/admin-reports.js, or a logging middleware in front of the /api/admin/reports mount: none. The mount also carries no requireAuth or requireRole, so there is no actor to record; that is an access-control matter outside this check but it means the admin path cannot identify who called it.
- Looked for a request or audit logging library in package.json and src (morgan, pino, winston, bunyan): none.
- Looked for an audit table write in the database queries (INSERT into an audit or event table): none; the only INSERT/UPSERT statements target invoices and users.
- Looked for a reference to an identity provider, API gateway or platform access log in README.md, infra/main.tf and .github/workflows/ci.yml that would make this inconclusive: none.
- No login, role-change or credential-change endpoints exist; tokens are issued elsewhere. The failure rests on the unlogged 401 responses and the unlogged admin routes.

**Independent verification (upheld).** I read every source file, the Terraform and the README looking for a logging control the reviewer missed: a global middleware, a shared logger, a logging dependency, or a gateway/identity-provider log that the events are delegated to. The only log calls in the tree are the startup console.log in src/server.js and console.error(err) in the 500 handler in src/app.js; createApp registers no request or audit logging middleware. requireAuth returns 401 on both failure branches, and requireRole returns 403, without writing a record, and the /api/admin/reports routes are mounted with no middleware and contain no log call. infra/main.tf defines only KMS, RDS and S3 resources (no gateway, load balancer access log, CloudWatch or CloudTrail), so nothing in the tree delegates these events to a platform, and the fail criteria are met.

1. `src/app.js:20-23` · sha256 `8078f6af13ea`

   ````js
     app.use((err, req, res, next) => {
       console.error(err);
       res.status(500).json({ error: 'internal_error' });
     });
   ````

2. `src/middleware/auth.js:24-26` · sha256 `ae52b3e6b36a`

   ````js
       if (!req.user || !Array.isArray(req.user.roles) || !req.user.roles.includes(role)) {
         return res.status(403).json({ error: 'forbidden' });
       }
   ````

3. Searched and found nothing: no line matches `/audit|logger|console\.(info|warn|debug)/i` in `src/**/*.js` (8 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/cloudwatch|cloudtrail|access_log|aws_lb|api_gateway|cognito|log_group|morgan|pino|winston/i` in `infra/**/*.tf`, `README.md`, `package.json`, `.github/workflows/*.yml` (4 file(s) searched by the validator).

**Remediation.** Add a structured log call (actor or 'anonymous', action, path, outcome, time) to both 401 branches of requireAuth and the 403 branch of requireRole, and put requireAuth plus an audit-logging middleware in front of /api/admin/reports so each admin request writes a record that names req.user.sub and the report accessed.

**What an auditor samples.** An auditor typically asks which events are logged, then asks for log entries for a sample of administrative actions and failed logins.

<a id="log-004"></a>
### LOG-004 · Alerts are defined for security and availability signals

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.16 · FedRAMP 20x: KSI-MLA-RVL

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers monitoring system components and analysing anomalies; alerts are how anomalies reach a person.
- ISO 27001 A.8.16: Monitoring activities: systems are monitored for anomalous behaviour and action is taken.
- FedRAMP 20x KSI-MLA-RVL: The indicator asks that logs are reviewed persistently; alert rules defined in code are automated review of the signals they cover.

</details>

**Finding.** The tree holds the production workload (the Express API in src/) and its production infrastructure (infra/main.tf: the ledgerly-prod RDS instance and the ledgerly-prod-receipts bucket) and defines no alert of any kind. There is no CloudWatch alarm, SNS topic or other notification destination in the Terraform, no monitoring or alerting configuration in any YAML or JSON file, and no monitoring client among the dependencies in package.json. Nothing in the tree references an external monitoring product, so the inconclusive condition does not apply.

**Evidence**

1. `infra/main.tf:29-30` · sha256 `ab819deef3da`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
   ````

2. `package.json:11-15` · sha256 `de9ea39eb23f`

   ````json
     "dependencies": {
       "express": "4.21.2",
       "jsonwebtoken": "9.0.2",
       "pg": "8.13.1"
     },
   ````

3. Searched and found nothing: no line matches `/alarm|alert|sns_topic|monitor|pagerduty|opsgenie|notification_channels/i` in `**/*.tf`, `**/*.{yml,yaml}`, `.github/workflows/*.yml` (2 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/sentry|datadog|dd-trace|newrelic|opentelemetry|prom-client|prometheus|honeycomb|bugsnag|rollbar|grafana/i` in `src/**/*.js`, `package.json`, `README.md`, `**/*.tf`, `.github/workflows/*.yml` (12 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Looked for alarm or alert resources in Terraform (aws_cloudwatch_metric_alarm, aws_sns_topic, alarm_actions, composite alarms): none.
- Looked for monitoring configuration outside Terraform (Prometheus rules, Alertmanager, Grafana, Datadog monitor definitions) in any YAML or JSON file: none; the only YAML file is the CI workflow, which only runs tests.
- Looked for a monitoring or error-reporting client in package.json and src (Sentry, Datadog, New Relic, OpenTelemetry, prom-client): none, so there is no reference to an external monitoring product that would make this inconclusive.
- Looked for a notification destination (SNS, PagerDuty, Opsgenie, email or chat webhook): none.
- The Terraform does not define the compute that runs the API; the verdict rests on the production database and bucket being defined here with no alert, and on the application code carrying no monitoring integration.

**Independent verification (upheld).** I read every tracked file (15 files: src/, test/, infra/main.tf, the one CI workflow, README, CODEOWNERS, package manifests) looking for an alert under another name or at another level. infra/main.tf is the only infrastructure file and holds only a KMS key, the ledgerly-prod RDS instance and the receipts bucket with its encryption and public access block; it has no alarm, metric filter, event rule, topic or other notification resource, and the CI workflow only runs tests. The README says the infrastructure lives in infra/, and nothing in the tree references a monitoring product or an alert destination held elsewhere, so the inconclusive condition does not apply. One caveat that does not change the verdict: the Terraform does not define the API's compute, so alerts could exist wherever that is defined, but the tree gives no sign of such a place.

1. `README.md:11` · sha256 `5a61b962594a`

   ````
   Infrastructure lives in `infra/` and is applied by the platform team.
   ````

2. Searched and found nothing: no line matches `/alarm|alert|sns|pagerduty|opsgenie|cloudwatch|metric|slack|webhook|on-?call|uptime|statuspage|event_rule|guardduty|securityhub/i` in `**/*.tf`, `**/*.{yml,yaml,json,md}`, `src/**/*.js`, `CODEOWNERS` (14 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/resource\s+"aws_(cloudwatch|sns|cloudtrail|guardduty|securityhub|config|budgets|route53_health)/i` in `**/*.tf` (1 file(s) searched by the validator).

**Remediation.** Add to infra/main.tf an aws_sns_topic with a subscription to the on-call destination and at least one aws_cloudwatch_metric_alarm with alarm_actions pointing at it that covers the production workload's availability or errors (for example RDS CPU/free storage/connections for ledgerly-prod and the API's 5xx rate).

**What an auditor samples.** An auditor typically asks for the alert definitions, who receives them, and a sample of alerts with their follow-up.

<a id="sdl-002"></a>
### SDL-002 · Static security analysis runs in CI

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.29, A.8.28 · FedRAMP 20x: KSI-CMT-VTD

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing changes before they are implemented; static security analysis is a test applied to every proposed change.
- ISO 27001 A.8.29: Security testing in development and acceptance: security testing is part of the development process.
- ISO 27001 A.8.28: Secure coding: automated analysis enforces secure coding rules.
- FedRAMP 20x KSI-CMT-VTD: The indicator asks for automated validation of changes; static security analysis in CI is a validation step.

</details>

**Finding.** The only CI workflow, .github/workflows/ci.yml, has a single job that checks out, sets up Node, and runs `npm ci` and `npm test`; no step runs a static analysis tool and nothing is uploaded to code scanning. package.json has no lint or scan script and no security lint dependency, and there is no CodeQL, Semgrep, Sonar or ESLint configuration anywhere in the tree. Nothing in the repository refers to static analysis being configured elsewhere, so the inconclusive condition (analysis referred to but configured outside the tree) is not met. The Terraform in infra/ is likewise not scanned.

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

2. `package.json:7-18` · sha256 `8809920f6ba9`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
     "dependencies": {
       "express": "4.21.2",
       "jsonwebtoken": "9.0.2",
       "pg": "8.13.1"
     },
     "devDependencies": {
       "supertest": "7.0.0"
     }
   ````

3. Searched and found nothing: no line matches `/codeql|semgrep|gosec|bandit|sonar|snyk|eslint|brakeman|staticcheck|sarif|njsscan|trivy|checkov|tfsec/i` in `.github/workflows/*.{yml,yaml}`, `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `bitbucket-pipelines.yml` (1 file(s) searched by the validator).

4. Searched and found nothing: no file matches `.semgrep.yml`, `.semgrep/**`, `.github/codeql/**`, `sonar-project.properties`, `**/.eslintrc*`, `**/eslint.config.*`, `.pre-commit-config.yaml` (15 file(s) in the repository, checked by the validator).

5. Searched and found nothing: no line matches `/eslint|semgrep|sonar|snyk|njsscan|codeql/i` in `package.json` (1 file(s) searched by the validator).

6. Searched and found nothing: no line matches `/codeql|code scanning|semgrep|sonar|snyk|static analysis|sast/i` in `README.md`, `CODEOWNERS` (2 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Searched the workflow for CodeQL, Semgrep, Sonar, Snyk, ESLint, njsscan, SARIF upload, and IaC scanners (trivy, checkov, tfsec): no match.
- Looked for scanner configuration files (.semgrep.yml, .github/codeql/, sonar-project.properties, ESLint configs, pre-commit config): none exist.
- Looked in package.json for a lint/scan script or a security lint plugin: only `start` and `test` scripts; dependencies are express, jsonwebtoken, pg, supertest.
- Looked in README.md and CODEOWNERS for a reference to GitHub default CodeQL setup or an organization-level scanner that would make this inconclusive: no reference. Default CodeQL setup enabled in repository settings would not be visible in the tree, and cannot be ruled out from the repository alone.

**Independent verification (upheld).** I listed every tracked file (15 files) and read the only CI definition, .github/workflows/ci.yml, in full: its single job runs checkout, setup-node, `npm ci` and `npm test`, and `npm test` is `node --test`, which runs no analyser. A search of the whole tree (not just CI files, README and CODEOWNERS) for static analysis tools, linters, SARIF or code scanning found nothing, so there is no control under another name, no other CI system, and no reference to analysis configured outside the tree that would make the check inconclusive. The fail criterion 'No CI job runs a static security analysis tool' is met.

1. `.github/workflows/ci.yml:21-22` · sha256 `298c9fdbfb5b`

   ````yaml
         - run: npm ci
         - run: npm test
   ````

2. `package.json:9` · sha256 `5409898c8c5b`

   ````json
       "test": "node --test"
   ````

3. Searched and found nothing: no line matches `/codeql|semgrep|gosec|bandit|sonar|snyk|eslint|sarif|trivy|checkov|tfsec|static analysis|sast|code scanning|lint|biome|njsscan/i` in `**/*` (15 file(s) searched by the validator).

4. Searched and found nothing: no file matches `.gitlab-ci.yml`, `.circleci/**`, `Jenkinsfile`, `azure-pipelines.yml`, `bitbucket-pipelines.yml`, `.pre-commit-config.yaml`, `.husky/**`, `Makefile`, `.github/codeql/**`, `.github/dependabot.yml` (15 file(s) in the repository, checked by the validator).

**Remediation.** Add a job to .github/workflows/ci.yml (or a separate workflow triggered by pull_request to main) that runs a static analysis tool with security rules over the JavaScript code, for example github/codeql-action init/analyze with `languages: javascript` and `security-events: write`, or Semgrep with a security ruleset that fails the job on findings, without continue-on-error.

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

**Finding.** No secret scanning tool is configured anywhere in the tree. The only CI workflow, .github/workflows/ci.yml, has a single job that checks out, installs and runs npm test; package.json has only start and test scripts and no hook tooling; there is no pre-commit, husky or lefthook configuration and no scanner config file. Nothing in the tree refers to a scanner configured elsewhere (no mention of GitHub secret scanning or push protection), so the inconclusive condition does not apply. There is also no .gitignore, so nothing excludes environment or key files.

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

2. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

3. Searched and found nothing: no line matches `/gitleaks|trufflehog|detect-secrets|ggshield|gitguardian|git-secrets|secretlint|secret.scanning|push protection/i` in `.github/workflows/*.{yml,yaml}`, `package.json`, `README.md`, `CODEOWNERS`, `infra/**/*.tf` (5 file(s) searched by the validator).

4. Searched and found nothing: no file matches `.gitleaks.toml`, `.gitleaksignore`, `.secrets.baseline`, `.trufflehog*`, `.secretlintrc*`, `.pre-commit-config.yaml`, `.husky/**`, `lefthook.{yml,yaml}`, `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile` (15 file(s) in the repository, checked by the validator).

5. Searched and found nothing: no file matches `.gitignore`, `**/.gitignore` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- A scanner step in any CI system (GitHub Actions, GitLab, CircleCI, Jenkins, Azure, Bitbucket): only .github/workflows/ci.yml exists and it has no such step.
- A pre-commit hook (.pre-commit-config.yaml, .husky/, lefthook, a package.json prepare script): none.
- Scanner configuration or baseline files (.gitleaks.toml, .secrets.baseline, .trufflehog*, .secretlintrc*): none.
- A scanner among devDependencies in package.json: only supertest.
- A reference in README.md or elsewhere to scanning configured outside the repository, which would make this inconclusive: none.
- A .gitignore excluding .env and key files: no .gitignore exists.

**Independent verification (upheld).** I listed every tracked file in the tree (15 files: src, test, infra/main.tf, README.md, CODEOWNERS, package.json, package-lock.json and one workflow) and searched all of them, not only the reviewer's five, for scanner names, hook tooling and any reference to secret scanning or push protection configured elsewhere; nothing matched. The only workflow, .github/workflows/ci.yml, has one job whose steps are checkout, setup-node, npm ci and npm test, and package.json has no hook tooling or prepare script, so no secret scanner runs in CI or as a pre-commit hook. Since no file refers to a scanner configured outside the tree, the inconclusive condition does not apply and the fail criteria are met.

1. Searched and found nothing: no line matches `/gitleaks|trufflehog|detect-secrets|ggshield|gitguardian|git-secrets|secretlint|secret.?scan|push protection|pre-commit|husky|lefthook/i` in `**/*`, `.github/**/*`, `.*` (15 file(s) searched by the validator).

2. `.github/workflows/ci.yml:3-7` · sha256 `ea6da06f7bc6`

   ````yaml
   on:
     pull_request:
       branches: [main]
     push:
       branches: [main]
   ````

3. `.github/workflows/ci.yml:21-22` · sha256 `298c9fdbfb5b`

   ````yaml
         - run: npm ci
         - run: npm test
   ````

**Remediation.** Add a secret scanning step to .github/workflows/ci.yml that runs on every pull request and push and fails the job on a finding (for example a gitleaks step without continue-on-error), and add a .gitignore that excludes .env files, key files, *.tfvars and Terraform state.

**What an auditor samples.** An auditor typically asks for the secret scanning configuration and for how alerts were handled in the period.

<a id="vul-001"></a>
### VUL-001 · Dependency updates are automated and versions are locked

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON

<details><summary>Why these controls</summary>

- SOC 2 CC7.1: The criterion covers procedures that identify susceptibility to newly discovered vulnerabilities.
- ISO 27001 A.8.8: Management of technical vulnerabilities: information about vulnerabilities in components is obtained and acted on.
- FedRAMP 20x KSI-SCR-MON: The indicator asks that third-party software is monitored automatically for upstream vulnerabilities; automated dependency updates and alerts are such a mechanism.

</details>

**Finding.** The repository uses two package ecosystems: npm (package.json, with a committed package-lock.json) and Terraform (infra/main.tf, which pins the hashicorp/aws provider with a range constraint). No Dependabot or Renovate configuration exists anywhere in the tree, and the only workflow, .github/workflows/ci.yml, runs on pull_request and push only (no schedule) and runs just `npm ci` and `npm test`, with no dependency audit step. In addition, infra/main.tf has no committed .terraform.lock.hcl, so the Terraform manifest has no lockfile. Nothing in the tree refers to a mechanism configured elsewhere, so this meets the fail criteria rather than the inconclusive condition.

**Evidence**

1. Searched and found nothing: no file matches `.github/dependabot.yml`, `.github/dependabot.yaml`, `renovate.json`, `renovate.json5`, `.renovaterc`, `.renovaterc.json`, `.github/renovate.json`, `.github/renovate.json5`, `.gitlab/renovate.json` (15 file(s) in the repository, checked by the validator).

2. Searched and found nothing: no line matches `/npm audit|pnpm audit|yarn audit|osv-scanner|trivy|snyk|grype|schedule:|cron/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml`, `.gitlab-ci.yml` (1 file(s) searched by the validator).

3. Searched and found nothing: no file matches `.terraform.lock.hcl`, `**/.terraform.lock.hcl` (15 file(s) in the repository, checked by the validator).

4. Searched and found nothing: no line matches `/renovate|dependabot/i` in `README.md`, `CODEOWNERS`, `package.json`, `.github/**` (4 file(s) searched by the validator).

5. `.github/workflows/ci.yml:3-7` · sha256 `ea6da06f7bc6`

   ````yaml
   on:
     pull_request:
       branches: [main]
     push:
       branches: [main]
   ````

6. `.github/workflows/ci.yml:21-22` · sha256 `298c9fdbfb5b`

   ````yaml
         - run: npm ci
         - run: npm test
   ````

7. `infra/main.tf:3-8` · sha256 `a7f92026211e`

   ````hcl
     required_providers {
       aws = {
         source  = "hashicorp/aws"
         version = "~> 5.80"
       }
     }
   ````

**Looked for and not found, or ruled out**

- Dependabot or Renovate configuration under any of the usual names and locations: none found.
- A scheduled CI job running a dependency audit (npm audit, osv-scanner, trivy, snyk, grype): the single workflow has no schedule trigger and no audit step.
- An audit script in package.json scripts: only start and test exist.
- A Terraform dependency lockfile (.terraform.lock.hcl) at the root or under infra/: none found.
- A reference in README.md, CODEOWNERS or .github to an external mechanism (organization Renovate preset, Dependabot enabled in repository settings): none found, so inconclusive does not apply.
- npm lockfile: package-lock.json is committed and matches package.json, so the npm lockfile part is met.
- Other ecosystems (Dockerfile, Python, Go manifests): none in the tree; GitHub Actions versions in ci.yml are also not covered by any update mechanism.

**Independent verification (upheld).** I listed every file in the tree (15 files, including dotfiles) and looked for the control under other names and locations: any Dependabot or Renovate file, any second workflow, any scheduled or audit step, any Terraform lockfile, and any mention of a mechanism configured outside the repository. None exists. The only workflow, .github/workflows/ci.yml, triggers on pull_request and push and runs only `npm ci` and `npm test`; npm has a committed package-lock.json but no update or advisory mechanism, and infra/main.tf declares the hashicorp/aws provider with a range constraint and has no .terraform.lock.hcl. A tree-wide search for renovate, dependabot, audit and scanner names returns nothing in README.md, CODEOWNERS, package.json or anywhere else, so the inconclusive condition (a reference to a mechanism configured elsewhere) does not apply and the fail criteria are met on both grounds.

1. Searched and found nothing: no line matches `/renovate|dependabot|npm audit|osv-scanner|snyk|trivy|grype|schedule:|cron/i` in `**/*` (15 file(s) searched by the validator).

2. Searched and found nothing: no file matches `**/.terraform.lock.hcl`, `**/dependabot.{yml,yaml}`, `**/renovate.{json,json5}`, `**/.renovaterc*` (15 file(s) in the repository, checked by the validator).

3. `.github/workflows/ci.yml:12-22` · sha256 `7d21ac5730d3`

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

4. `infra/main.tf:1-9` · sha256 `5d6a1433ef67`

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

**Remediation.** Add .github/dependabot.yml with update entries for the npm ecosystem (directory /) and the terraform ecosystem (directory /infra), and commit infra/.terraform.lock.hcl generated by terraform init.

**What an auditor samples.** An auditor typically asks how vulnerabilities in third-party components are identified and within what time they are fixed, then samples dependency alerts and the changes that closed them.

<a id="vul-003"></a>
### VUL-003 · Infrastructure code is scanned for misconfiguration

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.1 · ISO 27001: A.8.9, A.8.8 · FedRAMP 20x: KSI-MLA-EVC

<details><summary>Why these controls</summary>

- SOC 2 CC7.1: The criterion covers detecting changes to configurations that introduce new vulnerabilities.
- ISO 27001 A.8.9: Configuration management: security configurations are defined and checked.
- ISO 27001 A.8.8: Management of technical vulnerabilities: weaknesses in configuration are identified.
- FedRAMP 20x KSI-MLA-EVC: The indicator asks that configuration, especially infrastructure as code, is evaluated and tested persistently; a misconfiguration scanner in CI does this.

</details>

**Finding.** The tree contains infrastructure code in infra/main.tf (an AWS KMS key, an RDS instance and S3 resources). The only CI workflow, .github/workflows/ci.yml, has a single job `test` whose run steps are `npm ci` and `npm test`; no step runs tfsec, Checkov, Trivy, Terrascan, KICS or any other misconfiguration scanner. There is no other CI system configuration, no pre-commit configuration and no scanner configuration file, and nothing in the tree references an external platform that does the scanning. This meets the fail criteria.

**Evidence**

1. Searched and found nothing: no line matches `/tfsec|checkov|trivy|terrascan|kics|tflint|conftest|sentinel|snyk/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml`, `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `bitbucket-pipelines.yml`, `.pre-commit-config.yaml` (1 file(s) searched by the validator).

2. Searched and found nothing: no file matches `.tfsec/**`, `.checkov.yml`, `.checkov.yaml`, `.tflint.hcl`, `**/*.rego`, `.trivyignore`, `.pre-commit-config.yaml` (15 file(s) in the repository, checked by the validator).

3. Searched and found nothing: no line matches `/tfsec|checkov|trivy|terrascan|kics|sentinel|terraform cloud|app\.terraform\.io|spacelift|atlantis/i` in `README.md`, `CODEOWNERS`, `package.json`, `infra/**` (4 file(s) searched by the validator).

4. `.github/workflows/ci.yml:12-22` · sha256 `7d21ac5730d3`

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

5. `infra/main.tf:29-31` · sha256 `bc73d52ada6b`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
     engine                      = "postgres"
   ````

**Looked for and not found, or ruled out**

- An infrastructure scanner step (tfsec, Checkov, Trivy config, Terrascan, KICS, tflint, conftest) in any workflow: none; ci.yml is the only workflow and runs only npm ci and npm test.
- Other CI systems (GitLab CI, CircleCI, Jenkins, Azure Pipelines, Bitbucket Pipelines) and pre-commit hooks: no configuration files exist.
- Scanner configuration or policy files (.tfsec, .checkov.yml, .tflint.hcl, rego policies, .trivyignore): none.
- A scan run through a package.json script invoked by npm test: the test script is `node --test`, which does not scan infrastructure.
- A reference to an external platform that scans (a Terraform Cloud backend or cloud block in infra/main.tf, Sentinel, Spacelift, Atlantis, a README mention): none found, so inconclusive does not apply.
- README.md line 11 says infrastructure is 'applied by the platform team'; this names who applies it, not a scanning platform or policy check, so it was not treated as a reference to external scanning.

**Independent verification (upheld).** I listed every file in the tree (15 tracked files) and read the only CI configuration, .github/workflows/ci.yml: its single job runs `npm ci` and `npm test`, and `npm test` is `node --test`, so no scanner is reached indirectly through a package script. No file anywhere in the tree mentions tfsec, Checkov, Trivy, Terrascan, KICS, tflint, conftest, Sentinel, Snyk, SARIF or a managed Terraform service, and infra/main.tf has no `cloud` or `backend` block pointing at one. The README says only that infra/ is "applied by the platform team", which names no scanning platform and so does not meet the inconclusive condition. infra/main.tf is real Terraform (KMS, RDS, S3), so the fail criteria hold.

1. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

2. `README.md:11` · sha256 `5a61b962594a`

   ````
   Infrastructure lives in `infra/` and is applied by the platform team.
   ````

3. Searched and found nothing: no line matches `/tfsec|checkov|trivy|terrascan|kics|tflint|conftest|sentinel|snyk|sarif|semgrep|app\.terraform\.io|terraform cloud|spacelift|atlantis|scalr|env0/i` in `**/*` (15 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/^\s*(cloud|backend)\s/i` in `infra/**` (1 file(s) searched by the validator).

**Remediation.** Add a step or job to .github/workflows/ci.yml, which already runs on pull_request to main, that runs a misconfiguration scanner over infra/ (for example Checkov or `trivy config infra`) and fails on findings.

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

**Finding.** The application does not handle passwords itself: it only verifies RS256 bearer tokens issued elsewhere, using a public key from JWT_PUBLIC_KEY (src/middleware/auth.js). No source file mentions a password, no hashing library is a dependency, and the users table is written with id, email and name only (src/routes/users.js). The tree does not name the issuer of the tokens, so how that system stores passwords cannot be judged here.

**Evidence**

1. `src/middleware/auth.js:12-15` · sha256 `9cdb3bd75966`

   ````js
       req.user = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
         algorithms: ['RS256'],
         audience: 'ledgerly-api',
       });
   ````

2. `src/routes/users.js:27-31` · sha256 `be3f22e41823`

   ````js
       const { rows } = await db.query(
         'INSERT INTO users (id, email, name) VALUES ($1, $2, $3) ' +
           'ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, name = EXCLUDED.name RETURNING id, email, name',
         [req.user.sub, email, name],
       );
   ````

3. `package.json:11-15` · sha256 `de9ea39eb23f`

   ````json
     "dependencies": {
       "express": "4.21.2",
       "jsonwebtoken": "9.0.2",
       "pg": "8.13.1"
     },
   ````

4. Searched and found nothing: no line matches `/password|passwd|pwd/i` in `**/*.js` (9 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/bcrypt|argon2|scrypt|pbkdf2|createHash/i` in `**/*.js`, `package.json` (10 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Login, registration or password-change handlers: none; the only routes are /health, /api/users/me, /api/invoices and /api/admin/reports/*.
- A password or hash column in any SQL statement: none.
- An identity provider SDK or configuration that would name where passwords are handled (auth0, okta, cognito, oidc, jwks): none in source or package.json.
- infra/main.tf line 37 (manage_master_user_password) concerns the RDS master credential, not user passwords.

**What an auditor samples.** An auditor typically asks how passwords are stored and for the password policy, and may ask to see the hashing configuration.

<a id="acc-005"></a>
### ACC-005 · Authentication endpoints are protected against brute force

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.5 · FedRAMP 20x: KSI-CNA-RVP

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers logical access security measures that protect authentication from attack.
- SOC 2 CC6.6: The criterion covers protection against threats from sources outside the system boundary.
- ISO 27001 A.8.5: Secure authentication: the log-on procedure protects against repeated guessing.
- FedRAMP 20x KSI-CNA-RVP: The indicator covers protection against denial of service and other unwanted activity; rate limits and lockouts on sign-in endpoints are such a protection.

</details>

**Finding.** The application has no endpoint where a credential is guessed: its routes are /health, /api/users/me, /api/invoices and /api/admin/reports/*, and it only verifies bearer tokens issued elsewhere (src/middleware/auth.js). There is no login, token-issue, password-reset or one-time-code route to rate limit. The tree contains no rate limiting, lockout or WAF rule in application code, dependencies or infra/main.tf, and does not describe the token issuer, so brute-force protection at the point where credentials are actually guessed cannot be assessed from this repository.

**Evidence**

1. `src/app.js:15-18` · sha256 `66a7a9038f21`

   ````js
     app.use('/health', health);
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

2. `src/middleware/auth.js:11-18` · sha256 `b21b5d6c811d`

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

3. Searched and found nothing: no line matches `/\.(get|post|put|patch|delete|all)\(['"][^'"]*(login|signin|sign-in|token|password|reset|forgot|otp|mfa|code)/i` in `**/*.js` (9 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/rate.?limit|throttl|limiter|lockout|attempts|wafv2|rate_based/i` in `**/*.js`, `**/*.tf`, `package.json` (11 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Login, token, password-reset, OTP or MFA routes in any router: none.
- express-rate-limit, express-slow-down or a similar dependency in package.json: none.
- AWS WAF rate rules or API gateway throttling in infra/main.tf: none; it defines only KMS, RDS and S3.
- A reference to an external gateway, WAF or identity provider configuration: none; README.md only says infra is applied by the platform team.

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

**Finding.** The repository holds only a supporting signal: a root CODEOWNERS file whose patterns cover all paths, including /infra/ and /.github/. CODEOWNERS names reviewers but does not make review mandatory. The only Terraform file, infra/main.tf, declares the AWS provider alone and has no github_branch_protection or github_repository_ruleset resource, and the GitHub API collector was not available for this run, so the branch settings for main cannot be read. Nothing in .github/workflows/ci.yml pushes to the default branch, so the fail criteria are not met either.

**Evidence**

1. `CODEOWNERS:1-3` · sha256 `f26f7fa3187e`

   ````
   *           @ledgerly/backend
   /infra/     @ledgerly/platform
   /.github/   @ledgerly/platform
   ````

2. `infra/main.tf:3-8` · sha256 `a7f92026211e`

   ````hcl
     required_providers {
       aws = {
         source  = "hashicorp/aws"
         version = "~> 5.80"
       }
     }
   ````

3. Searched and found nothing: no line matches `/github_branch_protection|github_repository_ruleset|required_approving_review_count|required_pull_request_reviews/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/git push|contents:\s*write/i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Branch protection or ruleset response from the GitHub API: collector not requested for this run, so not available.
- IaC resource managing repository settings (github provider, github_branch_protection, github_repository_ruleset, required_approving_review_count): searched all .tf files, only infra/main.tf exists and it uses the aws provider only.
- Repository-settings files outside Terraform (.github/settings.yml, .github/rulesets/*.json): none exist; .github holds only workflows/ci.yml.
- CI steps that push directly to main (git push, contents: write permission): none; ci.yml has permissions contents: read and only runs npm ci and npm test.
- Pull request template: none present.

**What an auditor samples.** An auditor typically takes a sample of merged changes from the audit period and asks for the pull request, the approval by someone other than the author, and the passing checks for each. A screenshot or export of the branch protection settings supports the sample.

<a id="chg-002"></a>
### CHG-002 · Merges to the default branch require passing CI checks

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.32 · FedRAMP 20x: KSI-CMT-VTD

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing and approving changes before they are implemented; a required check makes the test result a condition of the merge.
- ISO 27001 A.8.32: Change management: changes pass defined tests before they are put into use.
- FedRAMP 20x KSI-CMT-VTD: The indicator asks for automated testing and validation of changes throughout deployment; required CI checks before merge are the first stage of that.

</details>

**Finding.** CI exists: .github/workflows/ci.yml runs a `test` job (npm ci, npm test) on pull requests to main and on pushes to main. A workflow alone does not block a merge, and whether `test` is a required status check cannot be established: infra/main.tf has no github_branch_protection or github_repository_ruleset resource and no required_status_checks setting, and the GitHub API collector was not available for this run. This matches the inconclusive condition (CI exists, branch settings unavailable from the API or IaC).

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

**Looked for and not found, or ruled out**

- Required status checks from the GitHub API (branch protection or ruleset on main): collector not requested for this run, so not available.
- IaC resource listing required status checks: searched all .tf files; infra/main.tf contains only AWS resources (KMS key, RDS instance, S3 bucket).
- Repository-settings files outside Terraform (.github/settings.yml, .github/rulesets/*.json): none exist.
- Other CI systems (.gitlab-ci.yml, .circleci/config.yml, Jenkinsfile, azure-pipelines.yml, bitbucket-pipelines.yml): none; ci.yml is the only CI configuration.
- Administrator exemption: cannot be assessed without the branch settings.

**What an auditor samples.** An auditor typically samples merged changes and asks for the check results at the time of merge, and for the branch protection settings that make them mandatory.

<a id="chg-003"></a>
### CHG-003 · Production deployments run from the CI/CD pipeline

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.32 · FedRAMP 20x: KSI-CMT-RMV

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers implementing changes through a controlled process; a pipeline-only deployment is the mechanism that keeps unapproved changes out of production.
- ISO 27001 A.8.32: Change management: changes reach production only through the controlled procedure.
- FedRAMP 20x KSI-CMT-RMV: The indicator asks that changes are made by redeploying version-controlled resources rather than by direct modification; a deployment pipeline that builds from the repository does this.

</details>

**Finding.** The tree has no deployment configuration for the application. The only pipeline, .github/workflows/ci.yml, has a single `test` job that runs npm ci and npm test with read-only permissions and no deploy step, environment, or cloud credentials. There is no deploy script, Makefile, Procfile, Dockerfile or platform manifest, and package.json has only `start` and `test` scripts. infra/main.tf defines production resources (ledgerly-prod RDS, ledgerly-prod-receipts bucket) but nothing in the repository applies it; README.md says only that it 'is applied by the platform team', which does not state whether that happens from a pipeline or from a workstation, so neither the pass nor the fail criteria can be established from the tree.

**Evidence**

1. `.github/workflows/ci.yml:9-22` · sha256 `4e19b22167c5`

   ````yaml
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

2. `README.md:11` · sha256 `5a61b962594a`

   ````
   Infrastructure lives in `infra/` and is applied by the platform team.
   ````

3. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

4. Searched and found nothing: no line matches `/deploy|release|environment:|terraform|kubectl|helm|gcloud|aws |id-token/i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

5. Searched and found nothing: no file matches `**/deploy*`, `**/release*`, `Makefile`, `**/Makefile`, `Procfile`, `Dockerfile`, `**/Dockerfile`, `fly.toml`, `render.yaml`, `vercel.json`, `netlify.toml`, `app.yaml`, `**/*.sh` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- A pipeline job that deploys to production (deploy/release job, environment:, terraform apply, kubectl, helm, cloud CLI, OIDC id-token): none in ci.yml, the only workflow.
- Deploy scripts or local deploy targets (deploy*/release* files, Makefile, shell scripts, Procfile, Dockerfile, platform manifests): none exist in the tree.
- Documented manual deploy steps: README.md has no deploy instructions; its only related line says infra/ 'is applied by the platform team' without saying how, which is not enough to meet the fail criteria.
- How infra/main.tf is applied: no workflow runs terraform and no backend or wrapper script is present; the route is outside the repository.
- npm scripts that deploy: package.json has only start and test.
- Reusable workflows or external scripts called by the pipeline: none; ci.yml uses only actions/checkout and actions/setup-node.

**What an auditor samples.** An auditor typically asks how code reaches production and who can deploy, then matches a sample of production deployments to approved changes.

<a id="cry-002"></a>
### CRY-002 · Inbound traffic is served over TLS

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.7, CC6.6 · ISO 27001: A.8.24, A.8.20 · FedRAMP 20x: KSI-SVC-SIN

<details><summary>Why these controls</summary>

- SOC 2 CC6.7: The criterion covers protecting information during transmission.
- SOC 2 CC6.6: The criterion covers logical access security measures at the system boundary.
- ISO 27001 A.8.24: Use of cryptography: information in transit is protected by encryption.
- ISO 27001 A.8.20: Networks security: information in networks is protected.
- FedRAMP 20x KSI-SVC-SIN: The indicator asks that information is encrypted or otherwise secured from unwanted access; TLS on inbound traffic protects it in transit.

</details>

**Finding.** The tree does not define the public entry point. infra/main.tf declares only a KMS key, an RDS instance and an S3 bucket: no load balancer, listener, API gateway, CDN or ingress. src/server.js starts the Express app with a plain app.listen on PORT (default 8080), and the application sets neither HSTS nor 'trust proxy', so where and how TLS terminates cannot be read from the repository. Per the packet this is the inconclusive case, not a failure.

**Evidence**

1. `src/server.js:5-9` · sha256 `ac76ef6bbae6`

   ````js
   const port = Number(process.env.PORT || 8080);
   
   createApp().listen(port, () => {
     console.log(`ledgerly-api listening on ${port}`);
   });
   ````

2. Searched and found nothing: no line matches `/aws_lb|aws_alb|aws_elb|aws_cloudfront|aws_api_gateway|aws_apigatewayv2|ingress|listener/i` in `**/*.tf` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/https\.createServer|createSecureServer|Strict-Transport-Security|helmet|trust proxy/i` in `**/*.{js,cjs,mjs,ts,tsx}` (9 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Load balancer, listener, API gateway, CloudFront or ingress resources in Terraform: none.
- Kubernetes, Compose, Dockerfile or serverless manifests that could define the entry point: none in the repository.
- Application-terminated TLS (https.createServer, createSecureServer): not used; src/server.js listens over plain HTTP.
- HSTS header, helmet, or 'trust proxy' in src/app.js: none set.
- README.md says infrastructure is applied by the platform team; the compute and network layer in front of the app is not in this tree.

**What an auditor samples.** An auditor typically asks for the TLS configuration of each public endpoint, often as a scan report.

<a id="dat-003"></a>
### DAT-003 · Non-production environments do not use production data

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.33, A.8.11

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion's points of focus include protecting confidential and personal information during development and testing.
- ISO 27001 A.8.33: Test information: information used for testing is selected and protected.
- ISO 27001 A.8.11: Data masking: data is masked where real values are not needed.

</details>

**Finding.** The tree has no seed scripts, fixtures, factories, migrations, environment files or environment tooling, so where non-production data comes from cannot be read. The only test file, test/auth.test.js, calls createApp() and checks status codes for unauthenticated requests without loading any data. infra/main.tf defines only production resources (identifier ledgerly-prod, bucket ledgerly-prod-receipts) and no non-production environment, and no script or document copies, dumps or restores production data. Nothing meets the fail criteria, but the pass criteria need a visible synthetic data source, which is not there.

**Evidence**

1. `test/auth.test.js:13-16` · sha256 `c4977e1dce5b`

   ````js
   test('users require a bearer token', async () => {
     const res = await request(createApp()).get('/api/users/me');
     assert.strictEqual(res.status, 401);
   });
   ````

2. `infra/main.tf:29-30` · sha256 `ab819deef3da`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
   ````

3. Searched and found nothing: no file matches `**/seed*`, `**/seeds/**`, `**/fixtures/**`, `**/factories/**`, `**/testdata/**`, `**/*.fixture.*`, `**/mock*/**`, `**/*.sql`, `**/*.sh`, `**/Makefile`, `Makefile` (15 file(s) in the repository, checked by the validator).

4. Searched and found nothing: no line matches `/pg_dump|pg_restore|mysqldump|mongodump|restore|snapshot_identifier|anonymi[sz]e|mask|faker|scrub|staging/i` in `**/*.{sh,sql,py,js,ts,yml,yaml,md,tf}`, `Makefile`, `**/Makefile` (12 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Seed scripts, fixtures, factories or mock data directories: none exist.
- Scripts or CI steps that dump, snapshot or restore the production database (pg_dump, pg_restore, snapshot_identifier, restore_to_point_in_time): none; the tree has no shell scripts or Makefile and ci.yml only runs npm ci and npm test.
- Non-production configuration pointing at production stores (.env files, docker-compose, per-environment tfvars or workspaces): none exist; src/db.js reads DATABASE_URL from the environment and its value is not in the tree.
- Documentation describing how development or staging data is obtained: README.md covers only npm commands and says infra is applied by the platform team.
- Real personal data embedded in tests: test/auth.test.js contains no personal data.

**What an auditor samples.** An auditor typically asks what data is used in test environments and how production data is kept out or masked.

<a id="inf-001"></a>
### INF-001 · IAM policies in infrastructure code follow least privilege

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.2, A.8.3 · FedRAMP 20x: KSI-IAM-ELP

<details><summary>Why these controls</summary>

- SOC 2 CC6.3: The criterion covers authorizing access based on roles with consideration of least privilege.
- SOC 2 CC6.1: The criterion covers logical access security over infrastructure.
- ISO 27001 A.8.2: Privileged access rights: privileged rights are restricted and allocated narrowly.
- ISO 27001 A.8.3: Information access restriction: access by workloads is limited to what they need.
- FedRAMP 20x KSI-IAM-ELP: The indicator asks that each user or device can reach only the resources it needs; least-privilege IAM policies in infrastructure code enforce that for cloud identities.

</details>

**Finding.** The only infrastructure file in the tree is infra/main.tf, and it declares a KMS key, an RDS instance, an S3 bucket, its encryption configuration and its public access block. It declares no IAM role, policy, policy document, attachment or trust policy, and no resource policy with a Principal. The criteria state that a tree with no IAM resources is inconclusive, not a pass: identities and policies for this workload are managed outside the repository.

**Evidence**

1. Searched and found nothing: no line matches `/aws_iam_|google_project_iam|google_service_account|azurerm_role_assignment/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

2. Searched and found nothing: no line matches `/AdministratorAccess|PowerUserAccess|"?Principal"?\s*[:=]|assume_role_policy|"?Statement"?\s*[:=]/i` in `**/*.tf`, `**/*.tf.json`, `**/*.json`, `**/*.yml`, `**/*.yaml` (4 file(s) searched by the validator).

3. `infra/main.tf:24-27` · sha256 `45a867c2f7ec`

   ````hcl
   resource "aws_kms_key" "data" {
     description         = "Ledgerly data at rest"
     enable_key_rotation = true
   }
   ````

**Looked for and not found, or ruled out**

- Looked for aws_iam_role, aws_iam_policy, aws_iam_role_policy, aws_iam_policy_document, policy attachments and the GCP/Azure equivalents in every .tf file: none declared.
- Looked for JSON or YAML policy documents (Statement, Principal, assume_role_policy) outside Terraform, including CloudFormation-style templates: none.
- Looked for other infrastructure directories or modules (the tree has only infra/main.tf, no module blocks): none.
- Checked whether aws_kms_key.data sets a key policy with a wildcard principal: it sets no policy argument, so the provider default applies and nothing is declared in the tree.
- Checked whether the S3 bucket has an aws_s3_bucket_policy with a principal: none declared.
- Checked .github/workflows/ci.yml for a cloud role assumption (OIDC role, access keys): the workflow only runs npm ci and npm test.

**What an auditor samples.** An auditor typically asks for the list of roles with administrative rights and the justification for each.

<a id="inf-004"></a>
### INF-004 · Infrastructure state is stored remotely, encrypted and locked

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.9

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers protecting information assets; infrastructure state holds resource details and often secrets.
- ISO 27001 A.8.9: Configuration management: configuration records are stored and protected from unauthorized change.

</details>

**Finding.** The terraform block in infra/main.tf sets only required_version and required_providers: it declares no backend block and no cloud block, so the tree does not say where state is stored, whether it is encrypted, or whether it is locked. No .tfstate file, backup or .terraform directory is committed, and no wrapper (Terragrunt, backend config file, CI step) in the tree supplies a backend. That is the stated inconclusive condition: state location is supplied outside the repository, or Terraform runs with local state that is not committed.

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

2. Searched and found nothing: no line matches `/backend\s+"|cloud\s*\{|encrypt\s*=|dynamodb_table|use_lockfile/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

3. Searched and found nothing: no file matches `**/*.tfstate`, `**/*.tfstate.backup`, `**/*.tfstate.*`, `**/.terraform/**` (15 file(s) in the repository, checked by the validator).

4. Searched and found nothing: no file matches `**/terragrunt.hcl`, `**/*.tfbackend`, `**/backend.hcl`, `**/*.tfvars` (15 file(s) in the repository, checked by the validator).

5. Searched and found nothing: no line matches `/terraform|tofu|terragrunt|backend-config/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Looked for a backend or cloud block in every .tf and .tf.json file: none. The one kms_key_id match in the candidates is the RDS storage key (infra/main.tf line 39), not a state backend setting.
- Looked for committed state: no *.tfstate, *.tfstate.backup or .terraform/ directory in the working tree.
- Looked for a wrapper that supplies the backend at run time (terragrunt.hcl, *.tfbackend, backend.hcl, -backend-config in CI): none; .github/workflows/ci.yml only runs npm ci and npm test and never invokes Terraform.
- Looked for a .gitignore that would keep local state out of the repository: there is none, so nothing in the tree prevents a state file from being committed later.
- Did not inspect git history for a state file committed and later removed; the criteria concern the tree.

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

**Finding.** There are two log calls. console.log in src/server.js writes only the port. console.error(err) in the error handler in src/app.js writes the whole error object, which is request-derived: errors raised by express.json() (registered on line 13) and by the pg driver reach it through next(err). No log call names a password, token, header or req.body directly, and no redaction exists. Whether the logged error object carries the request body depends on the properties that express 4.21.2's body parser and pg 8.13.1 attach to their errors; that code is not in the tree (no node_modules, and the lockfile only records versions), so what is written cannot be read here. Note for the caller: the body parser shipped with express 4 is commonly understood to attach the raw request body to JSON parse errors as an enumerable `body` property, which console.error would print in full; if that is confirmed against the installed dependency, this check fails.

**Evidence**

1. `src/app.js:13` · sha256 `ddb2589a1ec5`

   ````js
     app.use(express.json({ limit: '100kb' }));
   ````

2. `src/app.js:20-23` · sha256 `8078f6af13ea`

   ````js
     app.use((err, req, res, next) => {
       console.error(err);
       res.status(500).json({ error: 'internal_error' });
     });
   ````

3. `src/server.js:8` · sha256 `3f4d96040783`

   ````js
     console.log(`ledgerly-api listening on ${port}`);
   ````

4. Searched and found nothing: no line matches `/redact|mask|scrub|sanitize|censor/i` in `src/**/*.js`, `package.json` (9 file(s) searched by the validator).

5. Searched and found nothing: no file matches `node_modules/**` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- Read every log call in src (two in total); neither takes req, req.body, req.headers or the authorization header as an argument.
- Checked whether the JWT or the verification error is logged in requireAuth: it is not; the catch block discards the error and it never reaches the error handler.
- Traced which errors reach console.error(err): body-parse errors from express.json(), and database errors forwarded by next(err) in users.js, invoices.js and admin-reports.js. Both are built by dependencies whose source is not in the repository.
- Looked for a logger configuration with redaction, or any redaction helper: none.
- Looked for request-logging middleware (morgan, pino-http, express-winston) that would log headers: none.
- Looked for node_modules to read the body parser's error construction: not present in the tree.
- Database connection string is read from the environment and never logged.

**What an auditor samples.** An auditor typically asks who can read logs and whether logs contain sensitive data, and may inspect a sample of log entries.

<a id="log-003"></a>
### LOG-003 · Cloud audit logging is enabled in infrastructure code

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.15 · FedRAMP 20x: KSI-CMT-LMC, KSI-MLA-OSM

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers monitoring infrastructure for anomalies; an audit trail is the record that monitoring reads.
- ISO 27001 A.8.15: Logging: activity on infrastructure is recorded and the records are protected.
- FedRAMP 20x KSI-CMT-LMC: The indicator asks that modifications to the service are logged and monitored; cloud audit logging records changes to cloud resources.
- FedRAMP 20x KSI-MLA-OSM: The indicator asks for centralized, tamper-resistant logging of events and changes; a cloud audit trail with integrity protection is part of that capability.

</details>

**Finding.** infra/main.tf is the only Terraform file and it defines workload resources only: a KMS key, the ledgerly-prod RDS instance, and the receipts S3 bucket with its encryption and public-access block. It defines no audit trail (no aws_cloudtrail, Config recorder, GuardDuty or flow log) and no account-level resources (no IAM account settings, organizations or account resources), so the account baseline and its audit trail would be managed elsewhere and cannot be read here. That matches the inconclusive condition rather than the fail criteria, which require the tree to manage the account's baseline. Separately, the access-log signal is not met for the resources that are here: the RDS instance sets no enabled_cloudwatch_logs_exports and the S3 bucket has no aws_s3_bucket_logging.

**Evidence**

1. `infra/main.tf:24-27` · sha256 `45a867c2f7ec`

   ````hcl
   resource "aws_kms_key" "data" {
     description         = "Ledgerly data at rest"
     enable_key_rotation = true
   }
   ````

2. `infra/main.tf:29-31` · sha256 `bc73d52ada6b`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
     engine                      = "postgres"
   ````

3. `infra/main.tf:46-48` · sha256 `01f9c2f65ddf`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   ````

4. Searched and found nothing: no line matches `/cloudtrail|audit|flow_log|guardduty|config_configuration_recorder/i` in `**/*.tf` (1 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/aws_iam|aws_organizations|aws_account/i` in `**/*.tf` (1 file(s) searched by the validator).

6. Searched and found nothing: no line matches `/access_logs|aws_s3_bucket_logging|enabled_cloudwatch_logs_exports|logging/i` in `**/*.tf` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Looked for an account-level audit trail (aws_cloudtrail, AWS Config recorder, GuardDuty, VPC flow logs): none.
- Looked for account-level resources that would show this tree manages the account baseline (aws_iam_account_*, aws_organizations_*, aws_account_*, IAM users or groups): none, so the fail criteria do not apply.
- Looked for other Terraform files, modules or other IaC formats (CloudFormation, CDK, Pulumi) elsewhere in the tree: infra/main.tf is the only infrastructure file and it calls no modules.
- Looked for access logging on the resources that are defined: aws_db_instance.main has no enabled_cloudwatch_logs_exports and aws_s3_bucket.receipts has no aws_s3_bucket_logging.
- README.md says infra/ is applied by the platform team but names no other repository or account-baseline configuration.

**What an auditor samples.** An auditor typically asks for the audit trail configuration of each cloud account and for evidence that the logs cannot be altered.

<a id="log-005"></a>
### LOG-005 · Log retention is defined

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.15

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers analysing anomalies to determine whether they are security events; that analysis needs logs kept long enough.
- ISO 27001 A.8.15: Logging: logs are stored and kept for a defined period.

</details>

**Finding.** infra/main.tf declares no log destination: no CloudWatch log group, no log bucket, no sink, and no retention setting of any kind. The only bucket, aws_s3_bucket.receipts, stores receipts (per README.md) and is not a log destination; the RDS instance exports no logs. The application writes to stdout/stderr through console, so its logs would be collected by a platform or agent configured outside this repository, and their retention cannot be read here.

**Evidence**

1. `infra/main.tf:46-48` · sha256 `01f9c2f65ddf`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   ````

2. `src/app.js:21` · sha256 `dc3ffad69bac`

   ````js
       console.error(err);
   ````

3. Searched and found nothing: no line matches `/log_group|retention_in_days|retention_days|logging|cloudwatch|lifecycle|expiration/i` in `**/*.tf` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Looked for aws_cloudwatch_log_group or any retention_in_days setting: none.
- Looked for a bucket used as a log target (aws_s3_bucket_logging, a bucket named for logs, lifecycle or expiration rules): none; the only bucket is the receipts bucket.
- Looked for RDS log exports (enabled_cloudwatch_logs_exports) that would create log groups implicitly at the provider default retention: none.
- Looked for log shipping configuration elsewhere in the tree (agent config, Dockerfile, compose or deployment manifests): none exist.
- backup_retention_period = 14 on the RDS instance is backup retention, not log retention, and was not counted.

**What an auditor samples.** An auditor typically asks for the log retention policy and for the settings that implement it.

<a id="sdl-001"></a>
### SDL-001 · Automated tests run in CI on every proposed change

**Inconclusive** · reviewer: verified · independent verifier: inconclusive  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.25, A.8.32 · FedRAMP 20x: KSI-CMT-VTD

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing changes before they are implemented.
- ISO 27001 A.8.25: Secure development life cycle: testing is a defined step of the development process for every change.
- ISO 27001 A.8.32: Change management: changes are tested before they are put into use.
- FedRAMP 20x KSI-CMT-VTD: The indicator asks for automated testing and validation of changes; tests that run in CI on every proposed change are that automation.

</details>

**Finding.** .github/workflows/ci.yml is triggered by pull_request to main and its only job, `test`, runs `npm ci` then `npm test` with no continue-on-error and no `|| true`. package.json defines `test` as `node --test`, the Node built-in runner, which discovers test/auth.test.js; that file holds three real node:test cases with assertions against createApp(). The workflow uses only in-tree steps and public setup actions, so nothing it runs is hidden outside the repository.

> The reviewer said "verified". The independent verifier could not settle it, so the verdict is reported as inconclusive.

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

3. `package.json:7-10` · sha256 `a47e68959876`

   ````json
     "scripts": {
       "start": "node src/server.js",
       "test": "node --test"
     },
   ````

4. `test/auth.test.js:3-16` · sha256 `6f33a98b3f21`

   ````js
   const test = require('node:test');
   const assert = require('node:assert');
   const request = require('supertest');
   const { createApp } = require('../src/app');
   
   test('health is public', async () => {
     const res = await request(createApp()).get('/health');
     assert.strictEqual(res.status, 200);
   });
   
   test('users require a bearer token', async () => {
     const res = await request(createApp()).get('/api/users/me');
     assert.strictEqual(res.status, 401);
   });
   ````

5. Searched and found nothing: no line matches `/continue-on-error|\|\| true/i` in `.github/workflows/*.{yml,yaml}`, `package.json` (2 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Looked for continue-on-error or `|| true` in the workflow and in package.json scripts: none.
- Looked for a job-level or step-level `if:` that would skip the test step on pull requests: the job has no conditions.
- Checked whether `npm test` is a placeholder (echo / exit 0): it is `node --test`, which runs test/auth.test.js.
- Looked for other CI systems or reusable workflows that could replace this one: ci.yml is the only CI file and calls no reusable workflow.
- Test coverage is narrow (only authentication and health; no test of invoices POST or users PUT), but the criteria ask only that real tests exist and run.
- Whether the result blocks merging is out of scope here (CHG-001).

**Independent verification (inconclusive).** I confirmed independently that .github/workflows/ci.yml is the only workflow, that its test job runs `npm ci` and `npm test` with no continue-on-error, `|| true` or conditional, that `npm test` is `node --test`, and that test/auth.test.js holds three real assertions against createApp() with supertest present in the lockfile. What no cited line settles is the 'default branch' part of the pass criteria: the workflow only triggers for pull requests targeting `main`, while the repository's only branch and HEAD is `master` (single 'import' commit, no remote, no `main` ref), and nothing in the tree names the default branch. If the hosted default branch is `main` the verdict holds; if it is `master`, as the checkout suggests, the workflow never runs on proposed changes and the check fails. The default branch is a hosting setting that is not in the repository, so I can neither confirm nor refute the verdict.

1. `.github/workflows/ci.yml:4-5` · sha256 `68f0acf45fc0`

   ````yaml
     pull_request:
       branches: [main]
   ````

2. Searched and found nothing: no line matches `/master|branches-ignore|paths(-ignore)?:|if:/i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for the CI configuration and for the test results attached to a sample of merged changes.

<a id="sdl-003"></a>
### SDL-003 · Production and non-production environments are separate

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.31

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing changes before implementation; a separate environment is where that testing can happen without touching production.
- ISO 27001 A.8.31: Separation of development, test and production environments.

</details>

**Finding.** infra/main.tf defines exactly one environment: an RDS instance `ledgerly-prod` and a bucket `ledgerly-prod-receipts`, with no backend block, no workspace reference, no environment variable and no tfvars files. The application takes its database from a single DATABASE_URL (src/db.js) and no file names a staging, development or test environment. The tree therefore shows neither a separate non-production environment (pass) nor non-production use of production resources (fail), and README.md says infrastructure is applied by the platform team, so where testing happens is not shown in the repository. CI tests in test/auth.test.js never reach the database, so they do not show shared use either.

**Evidence**

1. `infra/main.tf:29-31` · sha256 `bc73d52ada6b`

   ````hcl
   resource "aws_db_instance" "main" {
     identifier                  = "ledgerly-prod"
     engine                      = "postgres"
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

5. Searched and found nothing: no file matches `**/*.tfvars`, `**/environments/**`, `**/envs/**`, `**/overlays/**`, `**/.env*`, `**/values-*.{yml,yaml}`, `**/docker-compose*.{yml,yaml}` (15 file(s) in the repository, checked by the validator).

6. Searched and found nothing: no line matches `/backend\s+"|terraform\.workspace|var\.env/i` in `**/*.tf` (1 file(s) searched by the validator).

7. Searched and found nothing: no line matches `/\b(staging|stage|preprod|pre-prod|sandbox|development|dev|qa)\b/i` in `**/*.tf`, `.github/workflows/*.{yml,yaml}`, `README.md`, `package.json`, `src/**/*.js` (12 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Looked for per-environment variable files, environment directories, overlays, .env files, Helm values and docker-compose files: none exist.
- Looked in Terraform for a backend block, terraform.workspace or an environment variable that would separate state per environment: none; state location is not defined in the tree at all.
- Searched Terraform, the workflow, README, package.json and src for staging/dev/sandbox/qa/preprod names: no match; `prod` is the only environment name present.
- Checked whether CI or tests are pointed at the production database or bucket (which would be a fail): ci.yml sets no DATABASE_URL or AWS credentials, and the three tests are rejected by auth or served by /health before any query.
- Checked the application for environment-specific resource selection: src/db.js reads one DATABASE_URL with no per-environment branching, so separation, if any, is decided by deployment configuration outside the repository.

**What an auditor samples.** An auditor typically asks for the list of environments, how they are separated, and who has access to each.

<a id="sec-002"></a>
### SEC-002 · Secrets are supplied from a secret store at run time

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.24 · FedRAMP 20x: KSI-SVC-ASM

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include managing credentials for infrastructure and software and protecting encryption keys.
- ISO 27001 A.5.17: Authentication information: secrets are distributed and stored through a controlled mechanism.
- ISO 27001 A.8.24: Use of cryptography: keys and secrets are managed through their life cycle.
- FedRAMP 20x KSI-SVC-ASM: The indicator asks that secrets are managed and protected through automation; loading them from a secret store at run time is that management.

</details>

**Finding.** The application reads its credentials from the environment: DATABASE_URL in src/db.js and JWT_PUBLIC_KEY in src/middleware/auth.js, and no production value is committed. infra/main.tf lets RDS manage the master password (manage_master_user_password = true), so that credential lives in a secret manager, but the tree defines no workload at all: no compute resource, task definition, container or deployment manifest, and nothing that reads the managed secret and injects it as DATABASE_URL. The README says infrastructure is applied by the platform team, so how the running process gets its environment is configured outside this repository. That is the packet's inconclusive condition.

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

4. `README.md:11` · sha256 `5a61b962594a`

   ````
   Infrastructure lives in `infra/` and is applied by the platform team.
   ````

5. Searched and found nothing: no line matches `/aws_ecs|aws_lambda|aws_instance|aws_apprunner|aws_secretsmanager|aws_ssm_parameter|kubernetes/i` in `infra/**/*.tf` (1 file(s) searched by the validator).

6. Searched and found nothing: no file matches `**/Dockerfile*`, `**/docker-compose*.{yml,yaml}`, `**/k8s/**`, `**/helm/**`, `**/.env`, `**/.env.*`, `**/*.tfvars`, `**/secrets.{yml,yaml,json}` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- A workload definition (ECS task, Lambda, EC2, App Runner, Kubernetes manifest, Dockerfile, compose file) that would show DATABASE_URL and JWT_PUBLIC_KEY being injected: none in the tree.
- A Terraform data source or resource that reads the RDS-managed secret (aws_secretsmanager_*, master_user_secret) and passes it on: none.
- A secret manager client in application code (GetSecretValue or similar): none; package.json depends only on express, jsonwebtoken and pg.
- A deployment job in .github/workflows/ci.yml that sets the environment: the workflow only runs npm ci and npm test.
- Committed environment or secrets files that would make this a failure: none exist.

**What an auditor samples.** An auditor typically asks where secrets are stored, who can read them, and how they are rotated.

<a id="vul-002"></a>
### VUL-002 · Container images are pinned and scanned

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON, KSI-SVC-VRI

<details><summary>Why these controls</summary>

- SOC 2 CC7.1: The criterion covers detection procedures that identify susceptibility to newly discovered vulnerabilities, here in the images that run in production.
- ISO 27001 A.8.8: Management of technical vulnerabilities: vulnerabilities in deployed components are identified.
- FedRAMP 20x KSI-SCR-MON: The indicator asks that third-party software is monitored automatically for upstream vulnerabilities; image scanning does this for base images.
- FedRAMP 20x KSI-SVC-VRI: The indicator asks for cryptographic validation of resource integrity; pinning an image by digest is such a validation.

</details>

**Finding.** The repository contains no Dockerfile, so there are no container images to check.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for image scan results and for how findings above a severity threshold are handled.

<a id="acc-004"></a>
### ACC-004 · Sessions and tokens are verified and expire

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.5

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers identifying and authenticating users before access, which includes rejecting forged and expired credentials.
- ISO 27001 A.8.5: Secure authentication: authentication mechanisms resist forged and replayed credentials, and sessions end.

</details>

**Finding.** The only place that accepts a credential is requireAuth in src/middleware/auth.js: it calls jwt.verify with the algorithm list fixed to ['RS256'], a public key and an audience, and returns 401 on any verification error. jsonwebtoken's verify rejects a token whose exp has passed unless ignoreExpiration is set, and that option does not appear in the tree. The application issues no tokens (no jwt.sign) and sets no cookies or sessions, so the issuance and cookie parts of the criteria have nothing to apply to. Caveat, recorded under gaps: verify does not demand that an exp claim is present, and the issuer's token lifetime is not in the repository.

**Evidence**

1. `src/middleware/auth.js:8-19` · sha256 `01afe2a0a5cc`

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
     return next();
   ````

2. Searched and found nothing: no line matches `/ignoreExpiration|jwt\.(decode|sign)/i` in `**/*.js` (9 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/cookie|session/i` in `**/*.js` (9 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- jwt.decode or any unverified read of a token: none.
- ignoreExpiration, or an algorithms list containing 'none' or an HS* algorithm alongside the public key: none; the list is ['RS256'] only.
- Token issuance (jwt.sign, expiresIn): none; tokens are issued outside the repository, so their lifetime cannot be confirmed from the tree.
- A maxAge option or an explicit check that the exp claim exists: none. A token that the issuer signed without exp would be accepted indefinitely; this is not one of the listed fail criteria but is worth hardening.
- Cookies or server-side sessions (cookie-parser, express-session, res.cookie): none in source or package.json.
- node_modules is not in the tree, so the expiry behaviour rests on the documented default of jsonwebtoken 9.0.2 (pinned in package.json), not on library code read here.
- The /api/admin/reports mount accepts no token at all; that is an ACC-001/ACC-002 failure, not a verification defect.

**Independent verification (upheld).** I read every source file looking for a second place that accepts a credential, a decode without verification, an option that weakens verification, or any issued token or cookie, and found none. requireAuth is the only consumer of jsonwebtoken (pinned at 9.0.2): it fixes algorithms to ['RS256'], which rules out 'none' and HS256 key confusion, fails closed with 401 on any error including a missing key, and rejects a token whose exp has passed because ignoreExpiration is never set. No route reads a token, key or cookie from a query string, header or cookie jar, and the repository never signs a token or sets a cookie, so the issuance and cookie parts of the criteria have nothing to apply to. Two limits remain that the criteria as written do not turn into a failure: verify sets no maxAge and does not require an exp claim, so the bound on token lifetime rests on an issuer outside the repository; and /api/admin/reports is mounted without requireAuth, which is a missing-authentication matter and not a place that accepts a token.

1. `src/app.js:16-18` · sha256 `868d4ff5b3e7`

   ````js
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

2. `package.json:13` · sha256 `8f245128eaa2`

   ````json
       "jsonwebtoken": "9.0.2",
   ````

3. Searched and found nothing: no line matches `/req\.(query|headers|cookies)|x-api-key|api[-_]?key|passport|express-jwt|jose/i` in `**/*.js` (9 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/ignoreExpiration|ignoreNotBefore|clockTolerance|maxAge|complete\s*:/i` in `**/*.js` (9 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for session timeout settings and how tokens are validated, and may test with an expired token.

<a id="bck-001"></a>
### BCK-001 · Databases have automated backups with a retention period

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: A1.2 · ISO 27001: A.8.13 · FedRAMP 20x: KSI-RPL-ABO

<details><summary>Why these controls</summary>

- SOC 2 A1.2: The criterion covers data backup processes and recovery infrastructure.
- ISO 27001 A.8.13: Information backup: backup copies are taken and kept according to a defined rule.
- FedRAMP 20x KSI-RPL-ABO: The indicator is about backups that match the recovery objectives; automated backups with a retention period are the mechanism it relies on. The objectives themselves are outside the repository.

</details>

**Finding.** infra/main.tf is the only Terraform file in the repository and declares exactly one database, aws_db_instance.main (identifier ledgerly-prod). It sets backup_retention_period = 14 on the resource itself, which enables RDS automated backups with an explicit retention above the 7-day minimum. deletion_protection = true and skip_final_snapshot = false also guard against loss on delete. No other database resource (cluster, DynamoDB, ElastiCache, DocumentDB) is declared, so every declared database meets the criteria.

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

3. Searched and found nothing: no line matches `/aws_rds_cluster|aws_dynamodb_table|aws_docdb_cluster|aws_elasticache|aws_redshift|aws_neptune/i` in `**/*.tf` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Other database resources in the tree (aws_rds_cluster, aws_dynamodb_table, aws_docdb_cluster, aws_elasticache_*, Redshift, Neptune): none declared; infra/main.tf is the only .tf file.
- Other infrastructure-as-code that could declare a database (*.tf.json, *.tfvars, CloudFormation or Kubernetes manifests, Terraform modules): none in the repository.
- A second definition overriding the retention (a variable, a tfvars file, a module call): none; the value is a literal 14.
- Point-in-time recovery: not a separate setting on aws_db_instance; it follows from automated backups being on. Not required by the pass criteria.
- An aws_backup_plan / aws_backup_selection: none declared, and not needed because the instance sets its own retention.
- A tested restore is not provable from the repository and is not part of the pass criteria.

**Independent verification (upheld).** I listed every file in the repository: infra/main.tf is the only infrastructure file (no other Terraform, CloudFormation, Helm, Compose or Kubernetes manifests), and it declares one database, aws_db_instance.main, with backup_retention_period = 14, which enables RDS automated backups with an explicit retention above the 7-day minimum. Nothing in the file undoes this: the retention is a literal rather than a variable that could be overridden, there is no replica, second instance, cluster or other data store type, and no lifecycle or override block. The application code (src/db.js) connects to a single PostgreSQL database via DATABASE_URL, consistent with the README's description of one RDS PostgreSQL database, so no undeclared-in-tree second database is implied. Deletion protection and a final snapshot are also set on the instance.

1. `infra/main.tf:40` · sha256 `b79608fb5513`

   ````hcl
     backup_retention_period     = 14
   ````

2. Searched and found nothing: no line matches `/backup_retention_period\s*=\s*(0|[1-6])\s*$|replicate_source_db|aws_rds_cluster|aws_dynamodb_table|aws_docdb|aws_elasticache|aws_redshift|aws_neptune|aws_opensearch|aws_memorydb|aws_lightsail_database/i` in `**/*.tf` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/AWS::RDS|AWS::DynamoDB|image:\s*(postgres|mysql|mongo|redis)|mongodb://|redis:///i` in `**/*.{yml,yaml,json,js}` (12 file(s) searched by the validator).

4. `README.md:3` · sha256 `a5c28a931fd4`

   ````
   Invoicing API behind the Ledgerly web app. Express on Node.js, PostgreSQL on RDS, receipts in S3.
   ````

**What an auditor samples.** An auditor typically asks for the backup configuration of each production data store and for evidence of a successful restore test.

<a id="cry-001"></a>
### CRY-001 · Data stores defined in infrastructure code are encrypted at rest

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include using encryption to protect data at rest and protecting the keys.
- ISO 27001 A.8.24: Use of cryptography: cryptography, including key management, is applied to protect stored information.
- FedRAMP 20x KSI-SVC-SIN: The indicator asks that information is encrypted or otherwise secured from unwanted access; encryption at rest on data stores is part of that.

</details>

**Finding.** infra/main.tf is the only Terraform file and declares two data stores. aws_db_instance.main sets storage_encrypted = true with kms_key_id pointing at aws_kms_key.data. aws_s3_bucket.receipts has an aws_s3_bucket_server_side_encryption_configuration that applies aws:kms with the same key (and S3 encrypts by default in any case; nothing turns it off). The key is a KMS resource referenced by ARN, not key material written into the configuration, and no module is used that could hide further stores.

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

3. `infra/main.tf:46-48` · sha256 `01f9c2f65ddf`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   ````

4. `infra/main.tf:50-59` · sha256 `6ca62b989c6a`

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
   ````

5. Searched and found nothing: no line matches `/^\s*module\s+"/i` in `**/*.tf` (1 file(s) searched by the validator).

6. Searched and found nothing: no line matches `/aws_ebs_volume|aws_dynamodb_table|aws_efs_file_system|aws_elasticache|aws_sqs_queue|aws_redshift|aws_rds_cluster|aws_sns_topic|aws_opensearch/i` in `**/*.tf` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Other data store resource types (EBS, DynamoDB, EFS, ElastiCache, SQS, Redshift, Aurora, SNS, OpenSearch): none declared in any .tf file.
- Module blocks whose source is outside the repository: none; the only 'source' line is the hashicorp/aws provider.
- Other infrastructure formats (CloudFormation, Kubernetes, Compose, Pulumi): the repository contains only infra/main.tf and one CI workflow.
- Hard-coded key material in configuration: none; both stores reference aws_kms_key.data.arn.
- RDS automated backups and snapshots: they inherit the instance's encryption; no separate snapshot or replica resource is declared.

**Independent verification (upheld).** I read infra/main.tf in full (67 lines) and listed every file in the repository: it is the only infrastructure-as-code file (no other .tf, CloudFormation, Kubernetes, compose or Pulumi files) and it declares no module blocks. Its only data stores are aws_db_instance.main, which sets storage_encrypted = true with a KMS key ARN, and aws_s3_bucket.receipts, whose server-side encryption configuration targets that same bucket with aws:kms and the same key. The key is an aws_kms_key resource with rotation enabled, no key material is written in the configuration, and no later line or override turns encryption off. I found no uncited data store and nothing that undoes the cited settings.

1. `infra/main.tf:24-27` · sha256 `45a867c2f7ec`

   ````hcl
   resource "aws_kms_key" "data" {
     description         = "Ledgerly data at rest"
     enable_key_rotation = true
   }
   ````

2. Searched and found nothing: no line matches `/storage_encrypted\s*=\s*false|sse_algorithm\s*=\s*"none"|encrypted\s*=\s*false/i` in `**/*.tf` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/resource\s+"aws_(ebs_volume|instance|launch_template|dynamodb_table|efs_file_system|elasticache_\w+|sqs_queue|sns_topic|rds_cluster|redshift_\w+|opensearch_\w+|kinesis_\w+|msk_\w+|docdb_\w+|neptune_\w+|db_snapshot|backup_vault|cloudwatch_log_group|ecr_repository|secretsmanager_secret)"/i` in `**/*.tf` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/AWSTemplateFormatVersion|AWS::(RDS|S3|DynamoDB|SQS|EC2)::|kind:\s*(PersistentVolume|StatefulSet)/i` in `**/*.{yml,yaml,json}` (3 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for the encryption settings of each production data store, as configuration or as a console export, and for how keys are managed.

<a id="cry-003"></a>
### CRY-003 · Connections to data stores and services verify TLS

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.7 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN, KSI-SVC-VCM

<details><summary>Why these controls</summary>

- SOC 2 CC6.7: The criterion covers protecting information during transmission between system components.
- ISO 27001 A.8.24: Use of cryptography: information in transit between components is protected by encryption.
- FedRAMP 20x KSI-SVC-SIN: The indicator asks that information is encrypted or otherwise secured; TLS between components protects it in transit.
- FedRAMP 20x KSI-SVC-VCM: The indicator asks that the authenticity and integrity of communications between resources is validated automatically; certificate verification on client connections does this.

</details>

**Finding.** The only client connection the tree configures is the pg Pool in src/db.js, which every route module uses through db.query. It sets ssl: { rejectUnauthorized: true }, so TLS is on with certificate verification. No code or configuration disables TLS or verification, there is no plain-text URL to a remote host, and no other data store or outbound service client exists in src/. One limit: the host comes from DATABASE_URL, whose value is not in the tree; see gaps.

**Evidence**

1. `src/db.js:5-8` · sha256 `adafb933b845`

   ````js
   const pool = new Pool({
     connectionString: process.env.DATABASE_URL,
     ssl: { rejectUnauthorized: true },
   });
   ````

2. Searched and found nothing: no line matches `/rejectUnauthorized\s*:\s*false|sslmode=|NODE_TLS_REJECT_UNAUTHORIZED|http://|--insecure/i` in `**/*` (15 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/createClient\(|createConnection\(|MongoClient|fetch\(|axios|require\('(node:)?https?'\)/i` in `**/*.{js,cjs,mjs,ts,tsx}` (9 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- DATABASE_URL value is not in the tree (no .env file, not set in CI or Terraform). In pg, parameters in the connection string (for example sslmode=disable) take precedence over the ssl option in code, so the deployed value could weaken this; nothing in the tree does so.
- Server-side enforcement: aws_db_instance.main has no parameter_group_name and no rds.force_ssl setting in Terraform, so the tree does not show the database rejecting unencrypted connections. The pass criteria concern client connections, so this did not change the verdict.
- A custom CA bundle (ssl.ca) is not set; verification relies on Node's default trust store.
- Other clients (Redis, queues, S3 SDK, outbound HTTP): none in src/; package.json dependencies are express, jsonwebtoken and pg only.
- TLS-disabling flags in CI (.github/workflows/ci.yml) or package.json scripts: none.

**Independent verification (upheld).** I read all 15 files in the tree looking for a second client, an override or a disabled check. The only data store or service client is the pg Pool in src/db.js, which sets ssl with rejectUnauthorized true; package.json declares only express, jsonwebtoken and pg, so there is no S3, cache, queue or HTTP client despite the README mentioning S3, and nothing in src/, the CI workflow or infra/ sets sslmode, NODE_TLS_REJECT_UNAUTHORIZED, rejectUnauthorized false or a plain-text remote URL. Two limits do not overturn the verdict but should be known: pg 8.x lets ssl parameters in the connection string override the ssl object, so a DATABASE_URL carrying sslmode=no-verify or sslmode=disable (value not in the tree) would undo line 7; and infra/main.tf attaches no parameter group setting rds.force_ssl to the RDS instance, so the server-side requirement rests on the engine default rather than on anything the tree states. Because the code sets TLS explicitly, the inconclusive condition does not apply.

1. `package.json:11-15` · sha256 `de9ea39eb23f`

   ````json
     "dependencies": {
       "express": "4.21.2",
       "jsonwebtoken": "9.0.2",
       "pg": "8.13.1"
     },
   ````

2. Searched and found nothing: no line matches `/rejectUnauthorized\s*:\s*false|sslmode|NODE_TLS_REJECT_UNAUTHORIZED|InsecureSkipVerify|verify\s*=\s*False|strictSSL|checkServerIdentity|ssl\s*:\s*false/i` in `**/*` (15 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/redis|amqp|mongodb|kafka|memcache|aws-sdk|@aws-sdk|nodemailer|smtp|new Client\(/i` in `**/*.{js,cjs,mjs,ts,json,yml,yaml,tf}` (13 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/parameter_group|force_ssl|ca_cert_identifier/i` in `**/*.tf` (1 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks how connections between the application and its data stores are encrypted, and for the data store settings that require it.

<a id="cry-004"></a>
### CRY-004 · No weak cryptographic algorithms are used for security purposes

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include using encryption to protect data; a weak algorithm does not provide that protection.
- ISO 27001 A.8.24: Use of cryptography: algorithms and their use follow rules that provide effective protection.
- FedRAMP 20x KSI-SVC-SIN: The indicator asks that information is encrypted or otherwise secured; a weak algorithm used for a security purpose undermines that.

</details>

**Finding.** The only cryptography used for a security purpose is JWT verification in src/middleware/auth.js: jwt.verify with a public key and the algorithm list pinned to RS256 (RSA with SHA-256), which also rules out 'none' and HMAC algorithm confusion. The code does no hashing, encryption or token generation of its own: it never imports Node's crypto module, and package.json lists jsonwebtoken as the only cryptographic dependency. No weak primitive or non-cryptographic random source appears in src/ or test/.

**Evidence**

1. `src/middleware/auth.js:12-15` · sha256 `9cdb3bd75966`

   ````js
       req.user = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
         algorithms: ['RS256'],
         audience: 'ledgerly-api',
       });
   ````

2. `package.json:12-16` · sha256 `01bb8897d1d9`

   ````json
       "express": "4.21.2",
       "jsonwebtoken": "9.0.2",
       "pg": "8.13.1"
     },
     "devDependencies": {
   ````

3. Searched and found nothing: no line matches `/md5|sha1|Math\.random|createCipher|createHash|createHmac|randomBytes|randomUUID/i` in `**/*.{js,cjs,mjs,ts,tsx}` (9 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/require\('(node:)?crypto'\)|jwt\.sign/i` in `**/*.{js,cjs,mjs,ts,tsx}` (9 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- MD5, SHA-1, DES, 3DES, RC4, ECB, createCipher: no occurrence in any source file.
- Math.random or other non-cryptographic randomness for tokens or identifiers: none; the code generates no tokens or identifiers (jwt.sign is never called, and row ids come from the database).
- Direct use of Node's crypto module: none.
- Password hashing: the code stores no passwords; authentication is by externally issued JWT.
- The strength of the RSA key behind JWT_PUBLIC_KEY is set outside the repository and cannot be read.

**Independent verification (upheld).** I read all 15 tracked files (src, test, infra, CI, manifests) looking for cryptography the reviewer did not cite. The only application-level cryptography is the RS256-pinned jwt.verify in src/middleware/auth.js; no file imports crypto, signs tokens, hashes, encrypts or generates random identifiers (user ids come from the verified token's sub claim). Beyond the reviewer's JS-only search, I searched every file type, including Terraform and the lockfile, for MD5, SHA-1, DES, 3DES, RC4, ECB and Math.random and found none; the infrastructure uses KMS-backed encryption and the database connection uses TLS with certificate verification. I found nothing that contradicts the verdict.

1. Searched and found nothing: no line matches `/md5|sha-?1|\bdes\b|3des|rc4|ecb|Math\.random|createCipher/i` in `**/*` (15 file(s) searched by the validator).

2. `infra/main.tf:55-56` · sha256 `514aa90f04c2`

   ````hcl
         sse_algorithm     = "aws:kms"
         kms_master_key_id = aws_kms_key.data.arn
   ````

3. `src/db.js:7` · sha256 `9324e8b8c6d8`

   ````js
     ssl: { rejectUnauthorized: true },
   ````

4. `src/routes/users.js:30` · sha256 `b1c4b5abb210`

   ````js
         [req.user.sub, email, name],
   ````

**What an auditor samples.** An auditor typically asks for the cryptography policy and the list of algorithms in use.

<a id="cry-005"></a>
### CRY-005 · Encryption keys are managed and rotated

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-ASM

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include protecting encryption keys during generation, storage, use and destruction.
- ISO 27001 A.8.24: Use of cryptography: key management, including rotation, is defined and applied.
- FedRAMP 20x KSI-SVC-ASM: The indicator asks for automated management, protection and rotation of keys; managed keys with rotation enabled in infrastructure code show it.

</details>

**Finding.** The tree declares one customer-managed key, aws_kms_key.data in infra/main.tf, with enable_key_rotation = true. It has no policy argument and there is no aws_kms_key_policy resource, so no key policy in the tree grants use to a wildcard principal; the key keeps the provider's default policy, which delegates to the owning account. Both encrypted stores (RDS and S3) use this key.

**Evidence**

1. `infra/main.tf:24-27` · sha256 `45a867c2f7ec`

   ````hcl
   resource "aws_kms_key" "data" {
     description         = "Ledgerly data at rest"
     enable_key_rotation = true
   }
   ````

2. Searched and found nothing: no line matches `/aws_kms_key_policy|^\s*policy\s*=|Principal|kms:/i` in `**/*.tf` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/google_kms_crypto_key|azurerm_key_vault_key|aws_kms_external_key|aws_kms_replica_key/i` in `**/*.tf` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Other key resources (external, replica, GCP or Azure keys): none declared.
- Key policy with a wildcard principal, inline or as aws_kms_key_policy: no policy of any kind is declared for the key.
- IAM policies or grants on the key (aws_iam_policy, aws_kms_grant): none in the tree; who may use the key is governed by the default key policy plus IAM defined elsewhere.
- Rotation period: rotation_period_in_days is unset, so the AWS default (365 days) applies.
- The JWT signing key pair is managed outside the repository and is not an infrastructure key in scope of this check.

**Independent verification (upheld).** I read the whole tree independently: the only infrastructure code is infra/main.tf, and it declares exactly one customer-managed key, aws_kms_key.data, with enable_key_rotation = true. Nothing later in the file overrides it: the key is a default symmetric key (no key spec or usage argument that would make rotation unsupported), has no policy argument, and there is no aws_kms_key_policy or aws_kms_grant resource, so no key policy in the tree names a wildcard principal. A search of every file outside infra/ for KMS or other IaC formats (CloudFormation, CDK, Pulumi, Serverless, tf.json) found no further key declarations. Both consumers of the key (RDS and the S3 default encryption rule) reference this same rotated key.

1. `infra/main.tf:24-27` · sha256 `45a867c2f7ec`

   ````hcl
   resource "aws_kms_key" "data" {
     description         = "Ledgerly data at rest"
     enable_key_rotation = true
   }
   ````

2. Searched and found nothing: no line matches `/aws_kms_grant|customer_master_key_spec|key_usage|enable_key_rotation\s*=\s*false|rotation_period_in_days/i` in `**/*.tf`, `**/*.tf.json`, `**/*.tfvars` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/AWS::KMS::Key|aws_kms_key|kms\.Key\(|EnableKeyRotation/i` in `**/*.{yml,yaml,json,js,ts}` (12 file(s) searched by the validator).

4. `infra/main.tf:55-56` · sha256 `514aa90f04c2`

   ````hcl
         sse_algorithm     = "aws:kms"
         kms_master_key_id = aws_kms_key.data.arn
   ````

**What an auditor samples.** An auditor typically asks for the key inventory, the rotation settings, and who can administer and use each key.

<a id="inf-002"></a>
### INF-002 · Object storage is not publicly accessible

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.3 · FedRAMP 20x: KSI-SVC-SIN

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers restricting logical access to protected information assets.
- SOC 2 CC6.6: The criterion covers protection against threats from outside the system boundary.
- ISO 27001 A.8.3: Information access restriction: stored information is not available to unauthorized parties.
- FedRAMP 20x KSI-SVC-SIN: The indicator asks that information is secured from unwanted access; blocking public access to object storage is such a safeguard.

</details>

**Finding.** infra/main.tf declares one bucket, aws_s3_bucket.receipts (ledgerly-prod-receipts), which holds application data (receipts). aws_s3_bucket_public_access_block.receipts is bound to that bucket by aws_s3_bucket.receipts.id and sets all four settings (block_public_acls, block_public_policy, ignore_public_acls, restrict_public_buckets) to true. The tree declares no bucket policy, no ACL resource and no acl argument, so nothing grants access to all principals.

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

3. Searched and found nothing: no line matches `/aws_s3_bucket_policy|aws_s3_bucket_acl|acl\s*=|public-read|Principal|aws_s3_bucket_website|aws_s3_access_point/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/google_storage_bucket|azurerm_storage_account|azurerm_storage_container|allUsers|allAuthenticatedUsers/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Looked for a second bucket in any .tf file (AWS, GCP or Azure resource types): only aws_s3_bucket.receipts exists, and it is the one the public access block covers.
- Looked for aws_s3_bucket_policy, aws_s3_bucket_acl, an inline acl argument, or a policy with a Principal: none.
- Checked that the public access block references the declared bucket and not another one: bucket = aws_s3_bucket.receipts.id.
- Looked for a public access block setting set to false: all four are true.
- Looked for buckets created outside Terraform (SDK createBucket calls, CI steps, CloudFormation): none found in src/ or .github/workflows/ci.yml.
- Not provable from the repository: whether the deployed bucket matches this configuration, and account-level settings.

**Independent verification (upheld).** I read every non-source file in the tree looking for a second bucket, a policy, an ACL, or a setting that undoes the public access block. infra/main.tf is the only infrastructure file and declares exactly one bucket, aws_s3_bucket.receipts, whose aws_s3_bucket_public_access_block has all four settings set to true and is bound to that bucket by reference. No other storage resource, bucket policy, ACL, website configuration, access point, module or CloudFormation/CDK/serverless definition exists in the tree, and the application code and CI workflow contain no S3 ACL or bucket-policy calls. I found no counterexample to the verified verdict.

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

2. Searched and found nothing: no line matches `/^\s*module\s+"|aws_s3_bucket_ownership_controls|aws_s3_bucket_cors_configuration|aws_iam_policy_document|aws_cloudfront/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/PutBucketPolicy|PutBucketAcl|PutObjectAcl|PutPublicAccessBlock|public-read|s3api|aws s3 /i` in `src/**/*.js`, `.github/**/*.{yml,yaml}`, `package.json` (10 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/AWS::S3::Bucket|s3\.Bucket\(|google_storage_bucket|azurerm_storage/i` in `**/*.{yml,yaml,json,ts,js}` (12 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for the access settings of each storage bucket, as configuration or as output of a cloud posture tool.

<a id="inf-003"></a>
### INF-003 · Network access to data stores and administration ports is restricted

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.6, CC6.1 · ISO 27001: A.8.20, A.8.22 · FedRAMP 20x: KSI-CNA-RNT

<details><summary>Why these controls</summary>

- SOC 2 CC6.6: The criterion covers logical access security measures against threats from outside the system boundary.
- SOC 2 CC6.1: The criterion's points of focus include network segmentation and managing points of access.
- ISO 27001 A.8.20: Networks security: networks are controlled to protect the systems on them.
- ISO 27001 A.8.22: Segregation of networks: data stores are separated from public networks.
- FedRAMP 20x KSI-CNA-RNT: The indicator asks that resources are configured to limit inbound and outbound network traffic; firewall rules on data stores and administration ports are that configuration.

</details>

**Finding.** The only data store declared in the tree is aws_db_instance.main in infra/main.tf, and it states publicly_accessible = false. No cache or other database resource is declared. The tree contains no security group, security group rule, firewall rule or CIDR at all, so no rule in the tree opens SSH, RDP or a database port to 0.0.0.0/0 or ::/0. Both parts of the pass criteria are met as written; the inconclusive condition does not apply because the instance states its public access setting. Note that the subnet group comes from the variable db_subnet_group and no vpc_security_group_ids is set, so the security groups that actually govern the instance are defined outside the tree and are not covered by this verdict.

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

2. Searched and found nothing: no line matches `/0\.0\.0\.0/0|::/0|cidr_blocks|ingress|from_port|to_port|source_ranges|aws_security_group|google_compute_firewall|azurerm_network_security/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/aws_elasticache|aws_rds_cluster|aws_redshift|aws_docdb|aws_neptune|aws_opensearch|aws_elasticsearch|aws_memorydb|google_sql|google_redis|azurerm_(postgresql|mysql|mssql|redis|cosmosdb)/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/aws_instance|assign_public_ip|associate_public_ip_address|aws_network_acl/i` in `**/*.tf`, `**/*.tf.json` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Looked for other databases and caches (RDS clusters, ElastiCache, MemoryDB, Redshift, DocumentDB, OpenSearch, GCP and Azure equivalents): none declared; aws_db_instance.main is the only data store.
- Looked for security groups, security group rules, network ACLs, firewall rules and any CIDR including 0.0.0.0/0 and ::/0 in every .tf file: none.
- Looked for compute instances with public IPs that would expose an administration port: none declared.
- aws_db_instance.main sets no vpc_security_group_ids, so the instance takes the default security group of the VPC behind var.db_subnet_group; that group and the subnets (private or public) are defined outside the tree and could not be read.
- var.db_subnet_group has no default and no tfvars file is committed, so the subnet placement signal (data stores in private subnets) cannot be confirmed from the repository.
- Looked for infrastructure outside infra/ (other .tf, .tf.json, CloudFormation or CI deploy steps): none.

**Independent verification (upheld).** I listed every tracked file and read infra/main.tf in full: it is the only infrastructure file (no other Terraform, CloudFormation, Kubernetes or compose files exist), and its only data store is aws_db_instance.main, which sets publicly_accessible = false with no later override. No cache or second database is declared, and no security group, firewall rule or CIDR appears anywhere in the tree, including outside .tf files, so nothing opens SSH, RDP or a database port to the internet. The pass criteria are met as written, and the inconclusive condition does not apply because the instance states its public access setting. As the reviewer notes, the subnet group is a variable and no vpc_security_group_ids is set, so the instance's actual subnets and security groups are defined outside the tree and are not settled by this verdict.

1. `infra/main.tf:42` · sha256 `bf6086f184a5`

   ````hcl
     publicly_accessible         = false
   ````

2. Searched and found nothing: no line matches `/0\.0\.0\.0/0|::/0|AWS::(RDS|EC2|ElastiCache)|hostPort|type:\s*LoadBalancer|publicly_accessible\s*=\s*true/i` in `**/*.{yml,yaml,json,js,md,tf}` (14 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/vpc_security_group_ids|aws_security_group|aws_vpc_security_group|aws_elasticache|aws_rds_cluster/i` in `**/*.tf` (1 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for a network diagram and the firewall rules for production data stores.

<a id="sdl-004"></a>
### SDL-004 · Request input is validated at the API boundary

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: PI1.2 · ISO 27001: A.8.28, A.8.26

<details><summary>Why these controls</summary>

- SOC 2 PI1.2: The criterion covers controls over system inputs, including their completeness and accuracy.
- ISO 27001 A.8.28: Secure coding: input is validated before it is used.
- ISO 27001 A.8.26: Application security requirements: the application enforces its input requirements.

</details>

**Finding.** src/app.js mounts four routers; the only state-changing handlers in the tree are POST /api/invoices (src/routes/invoices.js) and PUT /api/users/me (src/routes/users.js), the other routes being GET handlers that read no body, query or path parameters. The invoices handler checks that `number` is a string and `total_cents` is a non-negative integer and returns 400 before the INSERT; the users handler checks `email` (string, at most 254 characters, pattern) and `name` (string, 1 to 200 characters) and returns 400 before the upsert. Only the validated fields are passed on, the remaining values (org_id, id, status) come from the verified token or a constant, and express.json with a 100kb limit parses the body. Both handlers therefore validate type and shape with explicit checks that reject invalid input.

**Evidence**

1. `src/app.js:13-18` · sha256 `e7f0ce4adc95`

   ````js
     app.use(express.json({ limit: '100kb' }));
   
     app.use('/health', health);
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

2. `src/routes/invoices.js:20-29` · sha256 `bc72e83a851a`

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

3. `src/routes/users.js:18-31` · sha256 `4b4635c95d5d`

   ````js
   router.put('/me', async (req, res, next) => {
     try {
       const { email, name } = req.body ?? {};
       if (typeof email !== 'string' || email.length > 254 || !/^[^@\s]+@[^@\s]+$/.test(email)) {
         return res.status(400).json({ error: 'invalid_email' });
       }
       if (typeof name !== 'string' || name.length === 0 || name.length > 200) {
         return res.status(400).json({ error: 'invalid_name' });
       }
       const { rows } = await db.query(
         'INSERT INTO users (id, email, name) VALUES ($1, $2, $3) ' +
           'ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, name = EXCLUDED.name RETURNING id, email, name',
         [req.user.sub, email, name],
       );
   ````

4. Searched and found nothing: no line matches `/\.(patch|delete)\(|router\.all\(|req\.(query|params)/i` in `src/**/*.js` (8 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Searched src for other state-changing routes (patch, delete, router.all) and for any use of req.query or req.params: none, so the two handlers are the complete set.
- Checked that only validated fields reach the query: both handlers destructure named fields and pass those alone, so extra body properties are dropped.
- Invoice `number` has a type check but no length, emptiness or format rule, and `total_cents` has no upper bound (Number.isInteger accepts values above the Postgres integer range). This is weaker than the users handler but still a type and range check that rejects invalid input, which is what the criteria ask; noted as a hardening point.
- invoices.js destructures req.body without the `?? {}` guard used in users.js; with express.json mounted in Express 4.21.2 req.body is always an object, and a throw would go to the error handler rather than to storage.
- No schema library (zod, joi, ajv) is in package.json; validation is by explicit checks, which the criteria allow.
- Looked for a validation layer outside the repository (API gateway request models) in infra/main.tf: none defined.

**Independent verification (upheld).** I read every file under src/ (app.js, server.js, db.js, middleware/auth.js and the four routers) looking for a state-changing route the reviewer missed or a path around the checks. The only non-GET handlers are POST /api/invoices and PUT /api/users/me; no other router is mounted, there are no patch/delete/all/use handlers in the routers, and no handler reads req.query, req.params or headers into a query. Both handlers run explicit type checks (and range or length checks) that return 400 before the only db.query call, and only the checked values plus token-derived or constant values are bound as parameters. Minor gaps do not meet the fail criteria: the invoice number has no length or empty-string rule and total_cents has no upper bound (bounded only by the 100kb body limit and the database), and the invoices handler destructures req.body without a fallback, which with Express 4.21.2 and express.json is an object or, at worst, throws into the catch and returns 500 without reaching the query.

1. Searched and found nothing: no line matches `/router\.(post|put|patch|delete|all|use)\((?!'/'|'/me')/i` in `src/**/*.js` (8 file(s) searched by the validator).

2. Searched and found nothing: no line matches `/req\.(query|params|cookies|headers)/i` in `src/**/*.js` (8 file(s) searched by the validator).

3. `src/routes/invoices.js:23-25` · sha256 `a067e817649a`

   ````js
       if (typeof number !== 'string' || !Number.isInteger(totalCents) || totalCents < 0) {
         return res.status(400).json({ error: 'invalid_invoice' });
       }
   ````

4. `src/routes/admin-reports.js:8` · sha256 `2346b70b5c69`

   ````js
   router.get('/revenue', async (req, res, next) => {
   ````

**What an auditor samples.** An auditor typically asks how the application protects against malformed and malicious input, and reviews the secure coding standard and a penetration test report.

<a id="sdl-005"></a>
### SDL-005 · Database queries are parameterized

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: ISO 27001: A.8.28

<details><summary>Why these controls</summary>

- ISO 27001 A.8.28: Secure coding: queries are built in a way that prevents injection.

</details>

**Finding.** All database access goes through src/db.js, which forwards `(text, params)` to pg's pool.query, and there are six call sites across admin-reports.js, invoices.js and users.js. Every query text is a constant string literal and every value (req.user.org, req.user.sub, the request body fields, 'month', 'draft') is passed in the params array as $1..$4 placeholders; one query has no values at all. The single `+` flagged by the collector in users.js joins two constant literals, not a variable. There are no dynamic identifiers, sort orders or template literals in any query.

**Evidence**

1. `src/db.js:10` · sha256 `15c98e46519d`

   ````js
   module.exports = { query: (text, params) => pool.query(text, params) };
   ````

2. `src/routes/admin-reports.js:10-13` · sha256 `bba657e95df5`

   ````js
       const { rows } = await db.query(
         'SELECT org_id, date_trunc($1, issued_at) AS period, sum(total_cents) AS total_cents FROM invoices GROUP BY 1, 2 ORDER BY 2 DESC',
         ['month'],
       );
   ````

3. `src/routes/admin-reports.js:22` · sha256 `6c0a623c1b19`

   ````js
       const { rows } = await db.query('SELECT id, email, name, org_id, created_at FROM users ORDER BY created_at DESC');
   ````

4. `src/routes/invoices.js:10-13` · sha256 `ead691c56ae1`

   ````js
       const { rows } = await db.query(
         'SELECT id, number, total_cents, status FROM invoices WHERE org_id = $1 ORDER BY issued_at DESC LIMIT 100',
         [req.user.org],
       );
   ````

5. `src/routes/invoices.js:26-29` · sha256 `1c2b0d3b8f65`

   ````js
       const { rows } = await db.query(
         'INSERT INTO invoices (org_id, number, total_cents, status) VALUES ($1, $2, $3, $4) RETURNING id',
         [req.user.org, number, totalCents, 'draft'],
       );
   ````

6. `src/routes/users.js:10` · sha256 `50d06ad7a301`

   ````js
       const { rows } = await db.query('SELECT id, email, name FROM users WHERE id = $1', [req.user.sub]);
   ````

7. `src/routes/users.js:27-31` · sha256 `be3f22e41823`

   ````js
       const { rows } = await db.query(
         'INSERT INTO users (id, email, name) VALUES ($1, $2, $3) ' +
           'ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, name = EXCLUDED.name RETURNING id, email, name',
         [req.user.sub, email, name],
       );
   ````

8. Searched and found nothing: no line matches `/\$\{.*\}.*(select|insert|update|delete)|(select|insert|update|delete)\b.*\$\{/i` in `src/**/*.js` (8 file(s) searched by the validator).

9. Searched and found nothing: no line matches `/require\('pg'\)|pool\.|\.connect\(|client\.query/i` in `src/routes/*.js`, `src/middleware/*.js`, `src/app.js`, `src/server.js` (7 file(s) searched by the validator).

10. Searched and found nothing: no line matches `/prisma|sequelize|typeorm|drizzle|knex|mongoose/i` in `package.json` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Read every db.query call site (two in admin-reports.js, two in invoices.js, two in users.js): all use constant text with placeholders.
- Checked the string concatenation in src/routes/users.js lines 28-29: both operands are string literals, no request data.
- Searched src for template-literal interpolation in SQL: none.
- Searched src for database access that bypasses src/db.js (direct pool or client use outside db.js, connect calls): the only `pool.` use is in db.js itself, on the line cited.
- Looked for an ORM or query builder in package.json: none; pg with bound parameters is the only mechanism.
- Looked for dynamic identifiers (table, column or ORDER BY built from input): every ORDER BY and GROUP BY is fixed text.
- Not part of this check: /api/admin/reports is mounted in src/app.js without requireAuth, which belongs to the access control checks.

**Independent verification (upheld).** I read every file under src/ and test/ independently and enumerated all database access: only src/db.js requires pg, it exposes a single query(text, params) wrapper, and only the three route files (users, invoices, admin-reports) import it, giving exactly the six call sites the reviewer cited. In each, the query text is a string literal (the one `+` in users.js joins two literals) and every request-derived value (req.user.sub, req.user.org, email, name, number, totalCents) is passed in the params array against $n placeholders. No call passes a variable as the query text, the only template literal in src/ is a console.log in server.js, and there are no dynamic identifiers, sort orders or other query helpers, ORMs or generated code. I found no counterexample to the pass criteria.

1. Searched and found nothing: no line matches `/\.query\(\s*[a-z_`]/i` in `src/routes/*.js`, `src/middleware/*.js`, `src/app.js`, `src/server.js`, `test/**/*.js` (8 file(s) searched by the validator).

2. Searched and found nothing: no line matches `/`/i` in `src/routes/*.js`, `src/db.js`, `src/middleware/*.js`, `src/app.js` (7 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/require\(['"](\.\.?/)+db['"]\)|require\(['"]pg['"]\)/i` in `src/middleware/*.js`, `src/app.js`, `src/server.js`, `src/routes/health.js`, `test/**/*.js` (5 file(s) searched by the validator).

4. `src/routes/users.js:20` · sha256 `d2f48831d9f7`

   ````js
       const { email, name } = req.body ?? {};
   ````

5. `src/routes/invoices.js:22` · sha256 `54e18e90f603`

   ````js
       const { number, total_cents: totalCents } = req.body;
   ````

**What an auditor samples.** An auditor typically asks for the secure coding standard and for evidence that injection is tested for, such as a penetration test report.

<a id="sec-001"></a>
### SEC-001 · No credentials are hardcoded in the tree

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.4 · FedRAMP 20x: KSI-SVC-ASM

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include protecting credentials and encryption keys.
- ISO 27001 A.5.17: Authentication information: secrets are not exposed to people who can read the source.
- ISO 27001 A.8.4: Access to source code: the source does not carry information that grants access to other systems.
- FedRAMP 20x KSI-SVC-ASM: The indicator asks that secrets are managed and protected through automation; a credential hardcoded in the tree is outside any such management.

</details>

**Finding.** Every file in the working tree was read (CI workflow, infra/main.tf, package.json, all of src/ and test/). No literal key, password, token, private key or connection string with a password appears. The database connection string is read from process.env.DATABASE_URL in src/db.js, the JWT verification key from process.env.JWT_PUBLIC_KEY in src/middleware/auth.js, and the RDS master password is not written in infra/main.tf but delegated to AWS with manage_master_user_password. The only token-like literal is 'Bearer not-a-token' in test/auth.test.js, an obviously fake test value. Git history is not covered.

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

6. Searched and found nothing: no line matches `/AKIA[0-9A-Z]{16}|BEGIN [A-Z ]*PRIVATE KEY|ghp_[A-Za-z0-9]{36}|github_pat_|xox[baprs]-|sk_live_/i` in `src/**/*.js`, `test/**/*.js`, `infra/*.tf`, `.github/workflows/*.yml`, `package.json`, `README.md` (13 file(s) searched by the validator).

7. Searched and found nothing: no line matches `/(postgres(ql)?|mysql|mongodb|redis|amqp):///i` in `src/**/*.js`, `test/**/*.js`, `infra/*.tf`, `.github/workflows/*.yml`, `package.json`, `README.md` (13 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Private key, .env, .tfvars and credential files anywhere in the tree: none exist.
- Provider credentials (access_key / secret_key) in the aws provider block of infra/main.tf: the block sets only region.
- A literal password on aws_db_instance.main: none; username 'ledgerly' is an account name, not a credential.
- Inline env values or tokens in .github/workflows/ci.yml: the workflow has no env block and no secret references.
- package-lock.json was not read line by line; the collector's credential patterns covered it with no match, and it is expected to carry only registry URLs and integrity hashes.
- Git history is outside this check: only the working tree was read.

**Independent verification (upheld).** I listed all 15 files in the working tree (tracked and untracked, including dotfiles) and read every one, including package-lock.json, CODEOWNERS and README.md, which the reviewer's content searches partly omitted. No literal key, password, token, private key or credentialed connection string appears anywhere: the CI workflow uses no secrets or env values, infra/main.tf has no access keys or password argument and its provider block sets only the region, and the lockfile's URLs point at the public npm registry without embedded credentials. Credentials are supplied from the environment (DATABASE_URL, JWT_PUBLIC_KEY) and by RDS-managed master password, and no .env, key or tfvars file is committed. The only token-like literal is the obviously fake 'Bearer not-a-token' test value; git history was not examined, as the check excludes it.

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

3. Searched and found nothing: no line matches `/(password|passwd|secret|api[_-]?key|access_key|_authToken)\s*[:=]\s*["'][^"']+["']/i` in `**/*`, `.github/**/*` (15 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/://[^/\s:@]+:[^/\s@]+@/i` in `**/*`, `.github/**/*` (15 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/AKIA[0-9A-Z]{16}|BEGIN [A-Z ]*PRIVATE KEY|eyJ[A-Za-z0-9_-]{10,}\.|secrets\./i` in `**/*`, `.github/**/*` (15 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks how secrets are kept out of source code and for the output of a secret scanning tool over the repository and its history.

<a id="sec-004"></a>
### SEC-004 · CI and infrastructure code take secrets from protected variables

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.5.17 · FedRAMP 20x: KSI-SVC-ASM

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include managing credentials for infrastructure and software.
- ISO 27001 A.5.17: Authentication information: secrets used by automation are stored and passed through a protected mechanism.
- FedRAMP 20x KSI-SVC-ASM: The indicator asks that secrets are managed and protected through automation; pipelines and infrastructure code that take secrets from protected variables follow it.

</details>

**Finding.** Neither the CI workflow nor the infrastructure code carries a credential inline. .github/workflows/ci.yml runs on pull_request and push with contents: read, uses no secrets, has no env values, does not use pull_request_target and calls no reusable workflow or external script. In infra/main.tf the aws provider block sets only region (no access or secret key), the two variables (region, db_subnet_group) are not secrets, and the one credential the code needs, the RDS master password, is managed by AWS through manage_master_user_password instead of being written or defaulted. How Terraform itself authenticates to AWS is not in the tree (the README says the platform team applies it), which is outside what the criteria ask of the code.

**Evidence**

1. `.github/workflows/ci.yml:3-10` · sha256 `9472b6acfe63`

   ````yaml
   on:
     pull_request:
       branches: [main]
     push:
       branches: [main]
   
   permissions:
     contents: read
   ````

2. `.github/workflows/ci.yml:15-22` · sha256 `a821bfa6fde4`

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

3. `infra/main.tf:11-22` · sha256 `b76c2199412f`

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

4. `infra/main.tf:36-37` · sha256 `c69b7a105c06`

   ````hcl
     username                    = "ledgerly"
     manage_master_user_password = true
   ````

5. Searched and found nothing: no line matches `/secrets\.|pull_request_target|password:|token:|api[_-]?key:|AWS_SECRET_ACCESS_KEY|workflow_call|uses:\s*\S+/\.github/workflows//i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

6. Searched and found nothing: no line matches `/access_key|secret_key|\btoken\s*=|\bsecret\s*=|^\s*password\s*=/i` in `**/*.tf` (1 file(s) searched by the validator).

7. Searched and found nothing: no file matches `**/*.tfvars`, `**/*.tfvars.json`, `**/*.auto.tfvars` (15 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- Inline AWS keys in the provider block or elsewhere in infra/main.tf: none.
- A Terraform variable carrying a secret with a default value: the only default is the region name.
- A literal password argument on aws_db_instance.main: absent, replaced by manage_master_user_password.
- Committed .tfvars files supplying secret values: none.
- CI steps that echo secrets, use pull_request_target, or hand secrets to reusable workflows or scripts outside the repository: none; the workflow uses only actions/checkout and actions/setup-node and runs npm ci and npm test.
- Other CI systems or additional workflow files: .github/workflows/ci.yml is the only one.
- The pass is largely by absence of credentials: the tree shows no CI deploy job and no Terraform apply pipeline, so how AWS credentials reach whoever applies infra/ cannot be read here.

**Independent verification (upheld).** I read every tracked file independently (15 files; one workflow, one Terraform file, no tfvars, no other CI system, no deploy scripts). The only workflow, .github/workflows/ci.yml, triggers on pull_request and push with contents: read, uses no secrets or env values, and runs only first-party actions plus npm ci and npm test, where the test script is plain `node --test` with no credential in it. infra/main.tf has two non-secret variables, a provider block with only a region, and the RDS master password is delegated to AWS via manage_master_user_password, so no secret variable or inline credential exists. A repository-wide search for credential-shaped strings (AWS key ids, connection URLs with passwords, private keys, password/secret assignments) found nothing, and nothing in the workflow calls a reusable workflow or an out-of-repo script, so the inconclusive condition does not apply.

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

3. Searched and found nothing: no line matches `/sensitive\s*=|variable\s+"[^"]*(password|secret|token|key)[^"]*"/i` in `**/*.tf` (1 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/AKIA[0-9A-Z]{16}|postgres(ql)?://[^\s:]+:[^\s@]+@|BEGIN [A-Z ]*PRIVATE KEY/i` in `**/*.{yml,yaml,tf,json,js,md,sh,env}`, `**/.env*` (14 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/^\s*env:|\$\{\{\s*(secrets|vars)\.|pull_request_target|workflow_run|curl |\.sh\b/i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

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
| A.8.25 | Secure development life cycle | **Inconclusive** | [SDL-001](#sdl-001) |
| A.8.26 | Application security requirements | **Verified** | [SDL-004](#sdl-004) |
| A.8.28 | Secure coding | **Failed** | [SDL-002](#sdl-002), [SDL-004](#sdl-004), [SDL-005](#sdl-005) |
| A.8.29 | Security testing in development and acceptance | **Failed** | [SDL-002](#sdl-002) |
| A.8.31 | Separation of development, test and production | **Inconclusive** | [SDL-003](#sdl-003) |
| A.8.32 | Change management | **Inconclusive** | [CHG-001](#chg-001), [CHG-002](#chg-002), [CHG-003](#chg-003), [SDL-001](#sdl-001) |
| A.8.33 | Test information | **Inconclusive** | [DAT-003](#dat-003) |

### FedRAMP 20x (Key Security Indicators)

| Control | Topic | Code evidence | Checks |
|---|---|---|---|
| KSI-CMT-LMC | Logging Changes | **Inconclusive** | [LOG-003](#log-003) |
| KSI-CMT-RMV | Redeploying vs Modifying | **Inconclusive** | [CHG-003](#chg-003) |
| KSI-CMT-VTD | Validating Throughout Deployment | **Failed** | [CHG-002](#chg-002), [SDL-001](#sdl-001), [SDL-002](#sdl-002) |
| KSI-CNA-OFA | Optimizing for Availability | **Failed** | [BCK-003](#bck-003) |
| KSI-CNA-RNT | Restricting Network Traffic | **Verified** | [INF-003](#inf-003) |
| KSI-CNA-RVP | Reviewing Protections | **Inconclusive** | [ACC-005](#acc-005) |
| KSI-IAM-ELP | Ensuring Least Privilege | **Failed** | [ACC-001](#acc-001), [ACC-002](#acc-002), [INF-001](#inf-001) |
| KSI-MLA-EVC | Evaluating Configurations | **Failed** | [VUL-003](#vul-003) |
| KSI-MLA-LET | Logging Event Types | **Failed** | [LOG-001](#log-001) |
| KSI-MLA-OSM | Operating SIEM Capability | **Inconclusive** | [LOG-003](#log-003) |
| KSI-MLA-RVL | Reviewing Logs | **Failed** | [LOG-004](#log-004) |
| KSI-RPL-ABO | Aligning Backups with Objectives | **Failed** | [BCK-001](#bck-001), [BCK-002](#bck-002) |
| KSI-SCR-MON | Monitoring Supply Chain Risk | **Failed** | [VUL-001](#vul-001), [VUL-002](#vul-002) |
| KSI-SVC-ASM | Automating Secret Management | **Inconclusive** | [CRY-005](#cry-005), [SEC-001](#sec-001), [SEC-002](#sec-002), [SEC-004](#sec-004) |
| KSI-SVC-RUD | Removing Unwanted Data | **Failed** | [DAT-001](#dat-001) |
| KSI-SVC-SIN | Securing Information | **Inconclusive** | [CRY-001](#cry-001), [CRY-002](#cry-002), [CRY-003](#cry-003), [CRY-004](#cry-004), [INF-002](#inf-002) |
| KSI-SVC-VCM | Validating Communications | **Verified** | [CRY-003](#cry-003) |
| KSI-SVC-VRI | Validating Resource Integrity | **Inconclusive** | [VUL-002](#vul-002) |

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

### FedRAMP 20x (Key Security Indicators)

| Control | Topic | Evidence an auditor would ask for |
|---|---|---|
| KSI-CED-RAT | Reviewing All Training | Training content and completion records for all staff and for high-risk, engineering and response roles, and records of reviews of how well the training works. |
| KSI-CMT-RVP | Reviewing Change Procedures | The documented change management procedure and records of its periodic review. |
| KSI-CNA-IBP | Implementing Best Practices | Records comparing the configuration of third-party services against each provider's published guidance, for example benchmark or posture reports. |
| KSI-IAM-AAM | Automating Account Management | Identity provider configuration and provisioning records showing that accounts, roles and groups are created, changed and removed through automation. |
| KSI-IAM-APM | Adopting Passwordless Methods | Identity provider settings showing passwordless sign-in or phishing-resistant MFA, and the enrolment status of all users. |
| KSI-IAM-JIT | Authorizing Just-in-Time | Configuration and request records of just-in-time access for user and service accounts, and records of its review. |
| KSI-IAM-SUS | Responding to Suspicious Activity | Detection rules and response records showing that privileged accounts were disabled or secured after suspicious activity. |
| KSI-INR-AAR | Generating After Action Reports | After-action reports for past incidents and records showing that the lessons were acted on. |
| KSI-INR-RIR | Reviewing Incident Response Procedures | The incident response procedure and records of its review and exercises. |
| KSI-INR-RPI | Reviewing Past Incidents | Records of periodic review of past incidents for patterns. |
| KSI-MLA-ALA | Authorizing Log Access | Access settings on the logging platform, the list of who can read which logs, and records of access reviews. |
| KSI-PIY-RES | Reviewing Executive Support | Records showing leadership involvement in security goals, such as meeting minutes and approved plans. |
| KSI-PIY-RIS | Reviewing Investments in Security | Records of reviews of security spending and staffing against the security goals. |
| KSI-PIY-RSD | Reviewing Security in the SDLC | The secure development procedure, and records of reviews of how well security is built into the development life cycle. |
| KSI-PIY-RVD | Reviewing Vulnerability Disclosures | The published vulnerability disclosure policy, reports received, and records of reviews of the programme. |
| KSI-RPL-ARP | Aligning Recovery Plan | The recovery plan and records of its review against the recovery objectives. |
| KSI-RPL-RRO | Reviewing Recovery Objectives | Documented recovery time and recovery point objectives and records of their review. |
| KSI-RPL-TRC | Testing Recovery Capabilities | Records of recovery tests, with results measured against the recovery objectives. |
| KSI-SCR-MIT | Mitigating Supply Chain Risk | The supplier inventory, supplier risk assessments, and records of mitigation. |
| KSI-SVC-EIS | Evaluating and Improving Security | Records of periodic security evaluations of the service and of the improvements that followed. |
| KSI-SVC-PRR | Preventing Residual Risk | Post-change review records showing that leftover resources, accounts and data were found and removed. |

## No check yet

The catalog has no check for these controls yet, and they are not yet classified as outside the repository. `coverage.csv` lists every control.

- **ISO/IEC 27001:2022 (Annex A)** (1): A.8.6
- **FedRAMP 20x (Key Security Indicators)** (7): KSI-CNA-DFP, KSI-CNA-EIS, KSI-CNA-MAT, KSI-CNA-ULN, KSI-IAM-SNU, KSI-PIY-GIV, KSI-SVC-ACM

## How this report was produced

1. A script inventoried the repository, detected the stack, and selected the checks. No agent chose what to cover.
2. Scripts collected evidence candidates for each check with file and pattern searches.
3. One reviewer agent per check domain read the code and gave each check a verdict with citations.
4. A script compared every citation with the working tree. A quote that does not match the cited file is rejected, and so is a "nothing found" claim that the script can disprove by running the search.
5. A second agent, which took no part in the review, received each verified or failed verdict and tried to disprove it. Only verdicts it upheld are reported as verified or failed; the rest are inconclusive.
6. A script merged the results and wrote this report. `evidence-manifest.json` holds the SHA-256 of every cited snippet.
