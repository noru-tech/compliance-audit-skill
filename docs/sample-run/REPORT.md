# Compliance readiness report: ledgerly-api

> **This is a readiness signal. It is not an audit opinion, an attestation, or a certification.**
> It reports what the source code of one repository proves about a fixed list of checks.
> Only an independent auditor can conclude that a control is met.

## Scope

| | |
|---|---|
| Repository | `ledgerly-api` at commit `d4a70d1b8148` |
| Run | run-1, 2026-12-13, compliance-audit 0.1.0 |
| Detected stack | github_actions, node, terraform, web_service (15 files) |
| Checks | 5 |
| Evidence sources | Repository files |

How much of each framework a repository can show:

| Framework | Controls in scope | Assessed from code in this run | Outside the repository | No check yet |
|---|---:|---:|---:|---:|
| SOC 2 (Trust Services Criteria) | 33 | 3 (9%) | 14 (42%) | 16 (48%) |
| ISO/IEC 27001:2022 (Annex A) | 93 | 7 (8%) | 22 (24%) | 64 (69%) |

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
| SOC 2 (Trust Services Criteria) | 0 | 2 | 1 | 14 | 16 |
| ISO/IEC 27001:2022 (Annex A) | 2 | 3 | 2 | 22 | 64 |

| Check | What it checks | Verdict | Independent verifier | Controls |
|---|---|---|---|---|
| [ACC-001](#acc-001) | Every non-public route requires authentication | **Failed** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.5, A.8.3 |
| [VUL-001](#vul-001) | Dependency updates are automated and versions are locked | **Failed** | upheld | SOC 2: CC7.1 · ISO 27001: A.8.8 |
| [CHG-001](#chg-001) | Changes to the default branch require review before merge | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.32, A.8.4 |
| [CRY-001](#cry-001) | Data stores defined in infrastructure code are encrypted at rest | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.24 |
| [SDL-001](#sdl-001) | Automated tests run in CI on every proposed change | **Verified** | upheld | SOC 2: CC8.1 · ISO 27001: A.8.25, A.8.32 |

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

**Finding.** src/server.js starts the app from createApp() in src/app.js, which mounts four routers. /api/users and /api/invoices are mounted behind requireAuth (src/middleware/auth.js), which returns 401 when the Bearer token is missing or fails jwt.verify, and /health is public by design. /api/admin/reports is mounted with no middleware, and src/routes/admin-reports.js applies none itself, so GET /api/admin/reports/revenue (revenue per organization) and GET /api/admin/reports/customers (id, email, name and org of every user) are reachable without a credential. requireRole is defined in the middleware but never used on any route. Nothing in the tree configures a gateway or proxy that would enforce authentication in front of the service.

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

3. `src/routes/admin-reports.js:8-14` · sha256 `8eb2796ed84e`

   ````js
   router.get('/revenue', async (req, res, next) => {
     try {
       const { rows } = await db.query(
         'SELECT org_id, date_trunc($1, issued_at) AS period, sum(total_cents) AS total_cents FROM invoices GROUP BY 1, 2 ORDER BY 2 DESC',
         ['month'],
       );
       return res.json({ revenue: rows });
   ````

4. Searched and found nothing: no line matches `/requireAuth|requireRole|authorization|req\.user|jwt/i` in `src/routes/admin-reports.js` (1 file(s) searched by the validator).

5. `src/server.js:7` · sha256 `43d1a61ea5e5`

   ````js
   createApp().listen(port, () => {
   ````

**Looked for and not found, or ruled out**

- A global app.use(requireAuth) before the routers in src/app.js: not present; the only global middleware is express.json.
- Router-level or handler-level auth inside src/routes/admin-reports.js (router.use, requireAuth, requireRole, a req.user check): none; the file never references auth or req.user.
- Whether requireAuth itself can fall through: it cannot; both the missing-token branch and the jwt.verify catch return 401 (src/middleware/auth.js lines 8-18), so the protected routers are covered.
- Other entry points or dynamically registered routes: src/server.js is the only entry point and calls createApp(); all four routers are statically required, and no other file registers routes.
- Authentication enforced outside the app (API gateway, identity-aware proxy, service mesh, load balancer authorizer): infra/main.tf defines only a KMS key, an RDS instance and an S3 bucket; the README and CI workflow mention none.
- Whether the admin report routes could be public by design: they return per-organization revenue and every user's email and name across organizations, which is non-public data.
- requireRole usage anywhere: exported from src/middleware/auth.js but not imported by any route or by src/app.js.

**Independent verification (upheld).** I traced every mount from src/server.js through createApp() in src/app.js and looked for an authentication control the reviewer could have missed: a global app.use, a router-level router.use, a per-handler guard in src/routes/admin-reports.js, or a gateway or proxy in infra/. There is none: the only app-level middleware before the routers is express.json, requireAuth is attached per mount to /api/users and /api/invoices only, no router calls router.use, and requireRole is defined but never referenced outside src/middleware/auth.js. infra/main.tf declares only a KMS key, an RDS instance and an S3 bucket, with no API gateway, load balancer or authorizer, and the app enforcing JWT itself on the sibling routers shows the service is the enforcement point. Both admin handlers return non-public data (revenue per organization; id, email and name of every user), so they are not public by design and the fail criteria are met.

1. `src/app.js:13-18` · sha256 `e7f0ce4adc95`

   ````js
     app.use(express.json({ limit: '100kb' }));
   
     app.use('/health', health);
     app.use('/api/users', requireAuth, users);
     app.use('/api/invoices', requireAuth, invoices);
     app.use('/api/admin/reports', adminReports);
   ````

2. Searched and found nothing: no line matches `/router\.use\(|app\.all\(|app\.use\(\s*requireAuth/i` in `src/**/*.js` (8 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/requireRole/i` in `src/app.js`, `src/server.js`, `src/routes/**/*.js` (6 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/api_gateway|apigateway|aws_lb|aws_alb|authorizer|cognito|oidc|authenticate|waf/i` in `infra/**/*.tf`, `.github/**/*.yml` (2 file(s) searched by the validator).

**Remediation.** In src/app.js, import requireRole and mount the router as app.use('/api/admin/reports', requireAuth, requireRole('admin'), adminReports); so both report routes reject unauthenticated (401) and non-admin (403) requests.

**What an auditor samples.** An auditor typically asks how access to the application is restricted to authenticated users, then tests a sample of endpoints or reviews a penetration test report that did.

<a id="vul-001"></a>
### VUL-001 · Dependency updates are automated and versions are locked

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.1 · ISO 27001: A.8.8

<details><summary>Why these controls</summary>

- SOC 2 CC7.1: The criterion covers procedures that identify susceptibility to newly discovered vulnerabilities.
- ISO 27001 A.8.8: Management of technical vulnerabilities: information about vulnerabilities in components is obtained and acted on.

</details>

**Finding.** The repository uses two package ecosystems: npm (package.json, locked by package-lock.json) and Terraform (infra/main.tf pins the hashicorp/aws provider with the range "~> 5.80"). No Dependabot or Renovate configuration exists anywhere in the tree, and the only CI workflow, .github/workflows/ci.yml, runs on pull_request and push only, with the steps `npm ci` and `npm test`: it has no schedule trigger and no dependency audit step. So neither ecosystem is covered by an automated update or advisory mechanism configured in the tree. In addition, the Terraform manifest has no committed .terraform.lock.hcl. The README, CODEOWNERS and workflow do not refer to a mechanism configured elsewhere, so the fail criteria apply rather than the inconclusive condition.

**Evidence**

1. Searched and found nothing: no file matches `.github/dependabot.yml`, `.github/dependabot.yaml`, `renovate.json`, `renovate.json5`, `.renovaterc`, `.renovaterc.json`, `.github/renovate.json`, `.github/renovate.json5`, `.gitlab/renovate.json` (15 file(s) in the repository, checked by the validator).

2. Searched and found nothing: no line matches `/npm audit|pnpm audit|yarn audit|osv-scanner|trivy|snyk|grype|schedule:|cron/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml`, `.gitlab-ci.yml` (1 file(s) searched by the validator).

3. Searched and found nothing: no file matches `.terraform.lock.hcl`, `**/.terraform.lock.hcl` (15 file(s) in the repository, checked by the validator).

4. Searched and found nothing: no line matches `/renovate|dependabot/i` in `README.md`, `CODEOWNERS`, `package.json`, `.github/**/*`, `infra/**/*` (5 file(s) searched by the validator).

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

- Dependabot configuration (.github/dependabot.yml or .yaml): not found; .github contains only workflows/ci.yml.
- Renovate configuration under any of its usual names (renovate.json, renovate.json5, .renovaterc, .renovaterc.json, .github/ and .gitlab/ variants) or a "renovate" key in package.json: not found.
- A scheduled CI job running a dependency audit (npm audit, osv-scanner, trivy, snyk, grype): ci.yml is the only workflow, it has no schedule trigger and no audit step.
- Other CI systems (.gitlab-ci.yml, other workflow files): none in the tree.
- A committed .terraform.lock.hcl for infra/main.tf: not found anywhere in the tree.
- A reference to a mechanism configured outside the tree (organization-wide Renovate preset, Dependabot security updates in repository settings): no mention of Renovate, Dependabot, audits or vulnerability scanning in README.md, CODEOWNERS, package.json, the workflow or infra/. README.md says only that infrastructure is applied by the platform team.
- npm lockfile: package-lock.json is committed and matches package.json (lockfileVersion 3), so the npm lockfile part of the criteria is met.
- Other ecosystems (Dockerfile, Python, Go): no such manifests in the tree. GitHub Actions versions in ci.yml (actions/checkout@v4, actions/setup-node@v4) are likewise not covered by any update mechanism.

**Independent verification (upheld).** I listed all 15 tracked files and searched the whole tree (not only the reviewer's globs) for any update or advisory mechanism under another name: Dependabot, Renovate, audit scanners, or a scheduled workflow. None exists; the single workflow, ci.yml, triggers only on pull_request and push and runs only npm ci and npm test. npm has a lockfile, but infra/main.tf declares a ranged hashicorp/aws provider with no committed .terraform.lock.hcl, and there is no .gitignore or other file hiding one. README.md, CODEOWNERS and package.json make no reference to a mechanism configured outside the tree, so the inconclusive condition does not apply and the fail criteria are met on both grounds.

1. Searched and found nothing: no line matches `/renovate|dependabot|npm audit|osv-scanner|snyk|trivy|grype|schedule:|cron/i` in `**/*`, `.github/**/*` (15 file(s) searched by the validator).

2. Searched and found nothing: no file matches `**/.terraform.lock.hcl`, `.terraform.lock.hcl`, `**/renovate.json*`, `.github/dependabot.y*ml`, `.github/workflows/*audit*`, `.github/workflows/*schedul*` (15 file(s) in the repository, checked by the validator).

3. `.github/workflows/ci.yml:21-22` · sha256 `298c9fdbfb5b`

   ````yaml
         - run: npm ci
         - run: npm test
   ````

4. `infra/main.tf:6` · sha256 `49387943e2f7`

   ````hcl
         version = "~> 5.80"
   ````

**Remediation.** Add .github/dependabot.yml with update entries for the `npm` ecosystem at `/` and the `terraform` ecosystem at `/infra` (optionally `github-actions` at `/`), and commit infra/.terraform.lock.hcl produced by `terraform init`.

**What an auditor samples.** An auditor typically asks how vulnerabilities in third-party components are identified and within what time they are fixed, then samples dependency alerts and the changes that closed them.

<a id="chg-001"></a>
### CHG-001 · Changes to the default branch require review before merge

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.32, A.8.4

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers authorizing and approving changes before they are implemented; a required review on the default branch is an approval step for every change.
- ISO 27001 A.8.32: Change management: changes follow a controlled procedure that includes approval.
- ISO 27001 A.8.4: Access to source code: write access to the default branch is restricted, so that code changes only by a reviewed merge.

</details>

**Finding.** The repository holds only supporting signals. CODEOWNERS names @ledgerly/backend for all paths and @ledgerly/platform for /infra/ and /.github/, which covers the application and infrastructure paths, but it only names reviewers and does not make review mandatory. infra/main.tf uses only the hashicorp/aws provider and defines no github_branch_protection or github_repository_ruleset resource, and the GitHub API collector was not requested for this run, so the branch settings of main are not available from either source. Nothing meets the fail criteria either: .github/workflows/ci.yml runs with contents: read and only runs npm ci and npm test, with no push to the default branch.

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

4. `.github/workflows/ci.yml:9-10` · sha256 `893e619df25e`

   ````yaml
   permissions:
     contents: read
   ````

5. Searched and found nothing: no line matches `/git push|contents:\s*write/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A GitHub API branch protection or ruleset response for main: not available, the packet says the github_api collector was not requested for this run.
- An IaC resource managing repository settings (github_branch_protection, github_repository_ruleset, required_approving_review_count, required_pull_request_reviews) in any .tf file: none; infra/main.tf is the only Terraform file and declares only the AWS provider.
- Repository-settings-as-code in other forms (.github/settings.yml, ruleset JSON under .github/rulesets, Pulumi or other IaC): none; .github contains only workflows/ci.yml.
- CI that pushes directly to the default branch (git push, contents: write, a release or auto-commit workflow): none; ci.yml is the only workflow and has read-only permissions.
- A second CODEOWNERS file in .github/ or docs/ that would take precedence over the root one: none.
- Statements about required review in README.md or a pull request template: none found, and they would not be evidence of enforcement in any case.

**What an auditor samples.** An auditor typically takes a sample of merged changes from the audit period and asks for the pull request, the approval by someone other than the author, and the passing checks for each. A screenshot or export of the branch protection settings supports the sample.

<a id="cry-001"></a>
### CRY-001 · Data stores defined in infrastructure code are encrypted at rest

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.24

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include using encryption to protect data at rest and protecting the keys.
- ISO 27001 A.8.24: Use of cryptography: cryptography, including key management, is applied to protect stored information.

</details>

**Finding.** infra/main.tf is the only infrastructure file in the repository and declares two data stores. aws_db_instance.main sets storage_encrypted = true with kms_key_id = aws_kms_key.data.arn (lines 38-39). aws_s3_bucket.receipts is covered by aws_s3_bucket_server_side_encryption_configuration.receipts, which is bound to that bucket's id and applies sse_algorithm "aws:kms" with kms_master_key_id = aws_kms_key.data.arn (lines 50-59). The key is an aws_kms_key resource with rotation enabled, referenced by ARN; no key material is written into the configuration, and the database master password is managed by the provider (manage_master_user_password = true) rather than set inline. No module blocks exist, so no data store settings are hidden outside the repository.

**Evidence**

1. `infra/main.tf:24-27` · sha256 `45a867c2f7ec`

   ````hcl
   resource "aws_kms_key" "data" {
     description         = "Ledgerly data at rest"
     enable_key_rotation = true
   }
   ````

2. `infra/main.tf:29` · sha256 `0e843f930d0f`

   ````hcl
   resource "aws_db_instance" "main" {
   ````

3. `infra/main.tf:37-39` · sha256 `e6658f7adb1d`

   ````hcl
     manage_master_user_password = true
     storage_encrypted           = true
     kms_key_id                  = aws_kms_key.data.arn
   ````

4. `infra/main.tf:46-48` · sha256 `01f9c2f65ddf`

   ````hcl
   resource "aws_s3_bucket" "receipts" {
     bucket = "ledgerly-prod-receipts"
   }
   ````

5. `infra/main.tf:50-59` · sha256 `6ca62b989c6a`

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

6. Searched and found nothing: no line matches `/^\s*module\s+"/i` in `**/*.tf` (1 file(s) searched by the validator).

7. Searched and found nothing: no line matches `/storage_encrypted\s*=\s*false|sse_algorithm\s*=\s*"none"/i` in `**/*.tf` (1 file(s) searched by the validator).

8. Searched and found nothing: no line matches `/resource\s+"(aws_rds_cluster|aws_ebs_volume|aws_dynamodb_table|aws_efs_file_system|aws_elasticache|aws_sqs_queue|aws_sns_topic|aws_redshift_cluster|aws_instance|aws_launch_template|aws_opensearch_domain|aws_kinesis|aws_docdb|aws_neptune|aws_msk|aws_cloudwatch_log_group)/i` in `**/*.tf` (1 file(s) searched by the validator).

9. Searched and found nothing: no file matches `**/*.tf.json`, `**/*.tfvars`, `**/*.hcl`, `**/*.bicep`, `**/docker-compose*.{yml,yaml}`, `**/Pulumi.{yml,yaml}`, `**/cdk.json`, `**/serverless.{yml,yaml}`, `**/template.{yml,yaml,json}`, `**/*.template.{yml,yaml,json}` (15 file(s) in the repository, checked by the validator).

10. Searched and found nothing: no line matches `/AWSTemplateFormatVersion|AWS::(S3|RDS|DynamoDB|SQS|EFS)::|kind:\s*(PersistentVolume|StatefulSet)/i` in `**/*.{yml,yaml,json}` (3 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Every resource block in infra/main.tf was enumerated (aws_kms_key.data, aws_db_instance.main, aws_s3_bucket.receipts, its SSE configuration and its public access block); only the DB instance and the bucket are data stores.
- Looked for other data store resource types in Terraform (RDS clusters, EBS volumes, EC2 instances/launch templates with disks, DynamoDB, EFS, ElastiCache, SQS, SNS, Redshift, OpenSearch, Kinesis, DocumentDB, Neptune, MSK, CloudWatch log groups): none declared.
- Looked for module blocks whose source is outside the repository: none; the only `source =` line is the hashicorp/aws provider requirement.
- Looked for other infrastructure code (Terraform JSON, tfvars, Terragrunt/HCL, Bicep, CloudFormation, CDK, Pulumi, Serverless, docker-compose, Kubernetes volumes): none; the only YAML is .github/workflows/ci.yml, which declares no data store or service container.
- Looked for anything that switches encryption off or overrides the bucket's encryption (storage_encrypted = false, a second SSE configuration, a count/for_each that could skip the SSE resource): none.
- Looked for keys or secrets written into configuration: none; the KMS key is referenced by ARN and the DB password is provider-managed.
- Not assessed because outside the criteria and the repository: whether the deployed resources match this configuration, RDS automated backups/snapshots (they inherit the instance's encryption), and Terraform state storage (no backend block is declared, so no state bucket is defined in this repository).
- The only variable feeding a data store is var.db_subnet_group (network placement); no variable can change an encryption setting.

**Independent verification (upheld).** I listed every file in the repository (15, tracked and untracked) and read infra/main.tf in full; it is the only infrastructure file, and neither the CI workflow nor the application code declares a data store. The file declares exactly five resources: a KMS key, one RDS instance, one S3 bucket and that bucket's encryption and public-access-block resources, with no module or data blocks and no second database, disk, queue or bucket. The RDS instance sets storage_encrypted = true with a KMS key ARN, and the only bucket is bound by id to an aws:kms server-side encryption configuration; nothing later in the file overrides either setting, and no key material or password is written inline. I found no counterexample to the verified verdict.

1. Searched and found nothing: no line matches `/^\s*resource\s+"(?!aws_kms_key"|aws_db_instance"|aws_s3_bucket"|aws_s3_bucket_server_side_encryption_configuration"|aws_s3_bucket_public_access_block")/i` in `**/*.tf` (1 file(s) searched by the validator).

2. Searched and found nothing: no line matches `/^\s*(module|data)\s+"/i` in `**/*.tf` (1 file(s) searched by the validator).

3. `infra/main.tf:38-39` · sha256 `0f688a2fbf78`

   ````hcl
     storage_encrypted           = true
     kms_key_id                  = aws_kms_key.data.arn
   ````

4. `infra/main.tf:51` · sha256 `d926d86daa3a`

   ````hcl
     bucket = aws_s3_bucket.receipts.id
   ````

5. Searched and found nothing: no line matches `/^\s*(password|secret_key|access_key)\s*=/i` in `**/*.tf` (1 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for the encryption settings of each production data store, as configuration or as a console export, and for how keys are managed.

<a id="sdl-001"></a>
### SDL-001 · Automated tests run in CI on every proposed change

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.25, A.8.32

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing changes before they are implemented.
- ISO 27001 A.8.25: Secure development life cycle: testing is a defined step of the development process for every change.
- ISO 27001 A.8.32: Change management: changes are tested before they are put into use.

</details>

**Finding.** The only CI configuration, .github/workflows/ci.yml, is triggered by pull_request to main (the repository's only branch) and its single job `test` runs `npm ci` then `npm test` with no job- or step-level condition, path filter, continue-on-error or '|| true'. package.json defines `test` as `node --test`, the Node.js built-in runner, which discovers files under test/ and exits non-zero on a failing test, so it is not a placeholder. test/auth.test.js contains three node:test cases with real assertions against createApp() from src/app.js. The workflow delegates to no external script or reusable workflow; the only actions used are checkout and setup-node.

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

4. `test/auth.test.js:13-16` · sha256 `c4977e1dce5b`

   ````js
   test('users require a bearer token', async () => {
     const res = await request(createApp()).get('/api/users/me');
     assert.strictEqual(res.status, 401);
   });
   ````

5. Searched and found nothing: no line matches `/continue-on-error|\|\| true|\|\| exit 0/i` in `.github/workflows/*.{yml,yaml}`, `package.json` (2 file(s) searched by the validator).

6. Searched and found nothing: no line matches `/^\s*if:|paths(-ignore)?:|workflow_call|uses:\s*\.//i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Silent-failure escapes on the test step or job (continue-on-error, '|| true', '|| exit 0'): none in the workflow or package.json.
- Conditions that would skip the test job for some pull requests (job/step `if:`, `paths`/`paths-ignore` filters): none; the job runs for every pull request targeting main.
- Delegation to a reusable workflow or a script outside the repository: none; steps are actions/checkout, actions/setup-node, `npm ci`, `npm test`.
- Other CI systems (.gitlab-ci.yml, .circleci/config.yml, Jenkinsfile, azure-pipelines.yml, bitbucket-pipelines.yml) or further workflow files: none exist; ci.yml is the only CI configuration.
- Placeholder test command (echo, exit 0, 'no test specified'): ruled out; the script is `node --test` and no pretest/posttest script or runner config overrides it.
- Whether `node --test` finds the test file: test/auth.test.js sits in the test/ directory and matches the *.test.js name pattern that the Node 22 runner discovers by default; the tests were not executed, per the reviewer rules.
- Default branch name: `main` is the only branch in the local checkout; the hosting platform's default-branch setting is not readable from the repository.
- Test breadth is thin (one file, three cases; no test covers /api/admin/reports), but the criteria require only that real tests exist and are run.
- Whether the result blocks merging is out of scope here (CHG-001).

**Independent verification (upheld).** I read every tracked file independently: .github/workflows/ci.yml is the only CI configuration (no other workflow, reusable workflow, composite action or CI system config exists), it triggers on pull_request to main (the only branch), and its single job runs `npm ci` then `npm test` with no `if:`, path filter, continue-on-error, shell override or `|| true`. package.json maps `test` to `node --test` with no pre/post test hooks that could mask the exit code, and test/auth.test.js sits in the default discovery directory, holds three node:test cases with real assertions against createApp() from src/app.js, and uses no skip/todo/only markers. The one caveat I found is that package-lock.json lists only the four direct dependencies with no transitive entries or integrity hashes, so `npm ci` may not install cleanly; that would fail the job loudly before the test step rather than let it pass silently, so it does not meet any fail criterion, and I did not run the code to confirm it.

1. `.github/workflows/ci.yml:21-22` · sha256 `298c9fdbfb5b`

   ````yaml
         - run: npm ci
         - run: npm test
   ````

2. `test/auth.test.js:18-21` · sha256 `2b0a4e0d67ad`

   ````js
   test('invoices reject a malformed token', async () => {
     const res = await request(createApp()).get('/api/invoices').set('authorization', 'Bearer not-a-token');
     assert.strictEqual(res.status, 401);
   });
   ````

3. `src/app.js:28` · sha256 `f816ea906618`

   ````js
   module.exports = { createApp };
   ````

4. Searched and found nothing: no line matches `/\.skip\(|\.todo\(|\.only\(|skip:\s*true|todo:\s*true/i` in `test/**/*.js` (1 file(s) searched by the validator).

5. Searched and found nothing: no line matches `/"(pretest|posttest)"\s*:/i` in `package.json` (1 file(s) searched by the validator).

6. Searched and found nothing: no line matches `/shell:|working-directory:|branches-ignore|pull_request_target|set \+e/i` in `.github/workflows/*.{yml,yaml}` (1 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks for the CI configuration and for the test results attached to a sample of merged changes.

## Control matrix

Controls that at least one check maps to. A control takes the weakest verdict of its checks.

### SOC 2 (Trust Services Criteria)

| Control | Topic | Code evidence | Checks |
|---|---|---|---|
| CC6.1 | Logical access to systems and data | **Failed** | [ACC-001](#acc-001), [CRY-001](#cry-001) |
| CC7.1 | Detecting vulnerabilities and configuration changes | **Failed** | [VUL-001](#vul-001) |
| CC8.1 | Authorizing, testing and approving changes | **Inconclusive** | [CHG-001](#chg-001), [SDL-001](#sdl-001) |

### ISO/IEC 27001:2022 (Annex A)

| Control | Topic | Code evidence | Checks |
|---|---|---|---|
| A.8.3 | Restricting access to information | **Failed** | [ACC-001](#acc-001) |
| A.8.4 | Access to source code | **Inconclusive** | [CHG-001](#chg-001) |
| A.8.5 | Secure authentication | **Failed** | [ACC-001](#acc-001) |
| A.8.8 | Managing technical vulnerabilities | **Failed** | [VUL-001](#vul-001) |
| A.8.24 | Use of cryptography | **Verified** | [CRY-001](#cry-001) |
| A.8.25 | Secure development life cycle | **Verified** | [SDL-001](#sdl-001) |
| A.8.32 | Change management | **Inconclusive** | [CHG-001](#chg-001), [SDL-001](#sdl-001) |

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

### ISO/IEC 27001:2022 (Annex A)

| Control | Topic | Evidence an auditor would ask for |
|---|---|---|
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

## No check yet

The catalog has no check for these controls yet, and they are not yet classified as outside the repository. `coverage.csv` lists every control.

- **SOC 2 (Trust Services Criteria)** (16): CC5.1, CC5.2, CC5.3, CC6.2, CC6.3, CC6.4, CC6.5, CC6.6, CC6.7, CC6.8, CC7.2, CC7.3, CC7.4, CC7.5, CC9.1, CC9.2
- **ISO/IEC 27001:2022 (Annex A)** (64): A.5.1, A.5.2, A.5.3, A.5.4, A.5.5, A.5.6, A.5.7, A.5.8, A.5.9, A.5.10, A.5.11, A.5.12, A.5.13, A.5.14, A.5.15, A.5.16, A.5.17, A.5.18, A.5.19, A.5.20, A.5.21, A.5.22, A.5.23, A.5.24, A.5.25, A.5.26, A.5.27, A.5.28, A.5.29, A.5.30, A.5.31, A.5.32, A.5.33, A.5.34, A.5.35, A.5.36, A.5.37, A.8.1, A.8.2, A.8.6, A.8.7, A.8.9, A.8.10, A.8.11, A.8.12, A.8.13, A.8.14, A.8.15, A.8.16, A.8.17, A.8.18, A.8.19, A.8.20, A.8.21, A.8.22, A.8.23, A.8.26, A.8.27, A.8.28, A.8.29, A.8.30, A.8.31, A.8.33, A.8.34

## How this report was produced

1. A script inventoried the repository, detected the stack, and selected the checks. No agent chose what to cover.
2. Scripts collected evidence candidates for each check with file and pattern searches.
3. One reviewer agent per check domain read the code and gave each check a verdict with citations.
4. A script compared every citation with the working tree. A quote that does not match the cited file is rejected, and so is a "nothing found" claim that the script can disprove by running the search.
5. A second agent, which took no part in the review, received each verified or failed verdict and tried to disprove it. Only verdicts it upheld are reported as verified or failed; the rest are inconclusive.
6. A script merged the results and wrote this report. `evidence-manifest.json` holds the SHA-256 of every cited snippet.
