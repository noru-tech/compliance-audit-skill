# Compliance readiness summary: healthchecks

> **This is a readiness signal. It is not an audit opinion, an attestation, or a certification.**
> It reports what the source code of one repository proves about a fixed list of checks.
> Only an independent auditor can conclude that a control is met.

`healthchecks` at commit `e668112d968a` · run-1, 2026-12-13 · compliance-audit 0.1.0

**40 checks: 8 verified, 10 failed, 22 inconclusive.**

| Framework | Controls | Assessed from code | Verified | Failed | Inconclusive | Outside the repository | No check yet |
|---|---:|---:|---:|---:|---:|---:|---:|
| SOC 2 (Trust Services Criteria) | 33 | 7 | 0 | 5 | 2 | 26 | 0 |
| ISO/IEC 27001:2022 (Annex A) | 93 | 24 | 1 | 10 | 13 | 68 | 1 |
| FedRAMP 20x (Key Security Indicators) | 46 | 18 | 1 | 6 | 11 | 21 | 7 |

A control takes the weakest verdict of its checks, so one failed check fails every control it maps to. Controls outside the repository are not failures. `coverage.csv` lists every control.

## Failed (10)

### [ACC-004](REPORT.md#acc-004) · Sessions and tokens are verified and expire

The application authenticates browsers with Django session cookies (SessionMiddleware and AuthenticationMiddleware in hc/settings.py). Nothing in hc/settings.py, hc/local_settings.py.example, the docker directory or the configuration docs sets SESSION_COOKIE_SECURE, and it cannot be supplied through an environment variable, so the session cookie is issued with Django's default of no Secure flag. […]

- Evidence: [`hc/settings.py:139-151`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L139-L151), [`hc/accounts/views.py:151-158`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L151-L158), [`docker/Dockerfile:45-46`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L45-L46), and 2 more, 1 search that found nothing
- Fix: Set SESSION_COOKIE_SECURE = True (and CSRF_COOKIE_SECURE = True) in hc/settings.py, for example whenever SITE_ROOT starts with https://, or read it from an environment variable that defaults to True, so the shipped configuration issues Secure cookies without relying on local_settings.py.
- Controls: SOC 2: CC6.1 · ISO 27001: A.8.5

### [CRY-003](REPORT.md#cry-003) · Connections to data stores and services verify TLS

hc/settings.py configures the PostgreSQL connection with sslmode taken from DB_SSLMODE and an explicit code default of "prefer", and docker/.env.example ships DB_SSLMODE=prefer. In libpq, "prefer" does not require TLS (it falls back to plain text) and never verifies the server certificate, so the tree's configured database connection does not use TLS with certificate verification. […]

- Evidence: [`hc/settings.py:221-239`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L221-L239), [`hc/settings.py:242-253`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L242-L253), [`docker/.env.example:17-25`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/.env.example#L17-L25), 1 search that found nothing
- Fix: In hc/settings.py change the PostgreSQL default to os.getenv("DB_SSLMODE", "verify-full") (with an sslrootcert option, e.g. from DB_SSLROOTCERT), set DB_SSLMODE=verify-full in docker/.env.example, and add equivalent "ssl_mode": "VERIFY_IDENTITY" / ssl ca OPTIONS to the MySQL branch.
- Controls: SOC 2: CC6.7 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN, KSI-SVC-VCM

### [CRY-004](REPORT.md#cry-004) · No weak cryptographic algorithms are used for security purposes

hc/lib/badges.py signs badge URLs with HMAC-SHA1 (base64_hmac(..., algorithm="sha1")), truncated to 8 characters, and hc/api/views.py badge() uses check_signature() as the only gate before returning a project's check status to an unauthenticated caller; that is SHA-1 used for signing. […]

- Evidence: [`hc/lib/badges.py:103-105`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/lib/badges.py#L103-L105), [`hc/lib/badges.py:111`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/lib/badges.py#L111), [`hc/api/views.py:761-762`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L761-L762), and 2 more
- Fix: Switch hc/lib/badges.py to algorithm="sha256" (accepting old SHA-1 signatures during a transition, since badge URLs are embedded externally), and compute Check.unique_key and the TokenBucket keys with hashlib.sha256 (or HMAC-SHA256 with SECRET_KEY), keeping a compatibility lookup for existing unique_key values.
- Controls: SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN

### [LOG-001](REPORT.md#log-001) · Security-relevant actions are recorded in an audit log

Password login fails in PasswordLoginForm.clean (hc/accounts/forms.py) by raising a ValidationError with no log call, and the backends in hc/accounts/backends.py return None silently; nothing in the tree subscribes to Django's user_login_failed signal. […]

- Evidence: [`hc/accounts/forms.py:108-110`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/forms.py#L108-L110), [`hc/accounts/backends.py:59-60`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/backends.py#L59-L60), [`hc/accounts/admin.py:210-213`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/admin.py#L210-L213), and 2 more, 2 searches that found nothing
- Fix: Add a receiver for django.contrib.auth.signals.user_login_failed (and log in PasswordLoginForm.clean / the token and 2FA failure paths) that logs the attempted email and time, and add a logger call or self.log_change/LogEntry record naming request.user, the action and the target user to each custom admin action in […]
- Controls: SOC 2: CC7.2 · ISO 27001: A.8.15 · FedRAMP 20x: KSI-MLA-LET

### [LOG-002](REPORT.md#log-002) · Logs do not contain secrets or request credentials

manage.py wraps every management command and, on any exception, logs the full command line (' '.join(sys.argv)) to the 'django' logger. The createsuperuser command in hc/accounts/management/commands/createsuperuser.py accepts the account password as a --password/--pass argument, so a failure in that command (for example a database error in _make_user) writes the plaintext password into the log record. […]

- Evidence: [`manage.py:11-16`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/manage.py#L11-L16), [`hc/accounts/management/commands/createsuperuser.py:45-50`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/management/commands/createsuperuser.py#L45-L50), [`hc/accounts/management/commands/createsuperuser.py:85-86`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/management/commands/createsuperuser.py#L85-L86), and 2 more, 1 search that found nothing
- Fix: In manage.py log only the command name (sys.argv[1]) instead of the joined argv, or strip the value following --password/--pass before logging; in add_webauthn log the exception without form.cleaned_data.
- Controls: SOC 2: C1.1 · ISO 27001: A.8.15, A.8.11

### [SDL-002](REPORT.md#sdl-002) · Static security analysis runs in CI

The repository has four workflows: `tests.yml` and `coverage.yml` run the Django test suite, `mypy.yml` runs `mypy --strict`, and `publish_docker_image.yml` builds and pushes an image on release. Mypy is a type checker and has no security rules, and no workflow runs CodeQL, Semgrep, Bandit, a security lint plugin, SonarQube or any similar tool, nor uploads SARIF results. […]

- Evidence: [`.github/workflows/mypy.yml:27-28`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/mypy.yml#L27-L28), 3 searches that found nothing
- Fix: Add a workflow triggered on `pull_request` to `master` that runs a security static analyzer over the Python code, for example `github/codeql-action` (init + analyze for `python`, which uploads to code scanning) or `bandit -r hc` as a failing step.
- Controls: SOC 2: CC8.1 · ISO 27001: A.8.29, A.8.28 · FedRAMP 20x: KSI-CMT-VTD

### [SDL-004](REPORT.md#sdl-004) · Request input is validated at the API boundary

Most state-changing handlers validate input: the JSON API validates bodies with the strict pydantic `Spec` model in `hc/api/views.py`, and the views in `hc/accounts/views.py`, `hc/front/views.py` and the integrations use Django forms, typed URL converters or allow-lists and reject invalid input. At least two handlers do not. […]

- Evidence: [`hc/integrations/pd/views.py:74-82`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/pd/views.py#L74-L82), [`hc/api/views.py:214-226`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L214-L226), [`hc/api/views.py:255`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L255), and 1 more
- Fix: In `hc/integrations/pd/views.py::add_complete`, parse `config` with a pydantic model (account.name: str, integration_keys: list of {name: str with max length, integration_key: str}) and return 400 on `ValidationError`/`ValueError`. […]
- Controls: SOC 2: PI1.2 · ISO 27001: A.8.28, A.8.26

### [SEC-003](REPORT.md#sec-003) · Secret scanning guards the repository

No secret scanning tool is configured in the tree. The four workflows under .github/workflows (tests.yml, coverage.yml, mypy.yml, publish_docker_image.yml) run tests, coverage, mypy and an image publish; none invokes gitleaks, trufflehog, detect-secrets, ggshield or a similar scanner. […]

- Evidence: [`.github/workflows/tests.yml:53-59`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L53-L59), [`.github/workflows/mypy.yml:27-28`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/mypy.yml#L27-L28), [`.gitignore:4-8`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.gitignore#L4-L8), 3 searches that found nothing
- Fix: Add a secret scanning job that runs on every pull request and push, for example a gitleaks step in a workflow under .github/workflows triggered on pull_request and push to master, without continue-on-error so a finding fails the job. […]
- Controls: SOC 2: CC6.1 · ISO 27001: A.8.12, A.5.17

### [VUL-001](REPORT.md#vul-001) · Dependency updates are automated and versions are locked

The repository uses three ecosystems: Python (requirements.txt, requirements-dev.txt), Docker (docker/Dockerfile, docker/docker-compose.yml) and GitHub Actions (.github/workflows). No Dependabot or Renovate configuration exists in the tree, and none of the four workflows has a schedule trigger or runs a dependency audit tool, so no ecosystem is covered by an automated update or advisory mechanism. […]

- Evidence: [`requirements-dev.txt:8-10`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/requirements-dev.txt#L8-L10), [`docker/Dockerfile:15`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L15), [`.github/workflows/tests.yml:3-7`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L3-L7), 3 searches that found nothing
- Fix: Add .github/dependabot.yml with entries for the pip, docker (directory /docker) and github-actions ecosystems, and commit a lockfile for the Python dependencies (for example pip-compile --generate-hashes output or uv.lock covering requirements.txt, requirements-dev.txt and the extra packages installed in […]
- Controls: SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON

### [VUL-002](REPORT.md#vul-002) · Container images are pinned and scanned

The only Dockerfile, docker/Dockerfile, pins both stages to python:3.14.11-slim-trixie, and docker/docker-compose.yml uses postgres:16, so the pinning half of the criteria is met (the only latest reference is a commented-out line in the compose file). […]

- Evidence: [`.github/workflows/publish_docker_image.yml:36-46`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/publish_docker_image.yml#L36-L46), [`docker/Dockerfile:1`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L1), [`docker/Dockerfile:24`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L24), 2 searches that found nothing
- Fix: Add a scan step to .github/workflows/publish_docker_image.yml (for example aquasecurity/trivy-action or docker/scout-action against the built image, with a failing exit code on high/critical findings or SARIF upload) before the image is pushed.
- Controls: SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON, KSI-SVC-VRI

## Inconclusive (22)

A person has to look: the evidence was partial, it is outside the repository, or the two agents did not agree.

| Check | What it checks | Why |
|---|---|---|
| [BCK-001](REPORT.md#bck-001) | Databases have automated backups with a retention period | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [BCK-002](REPORT.md#bck-002) | Stored objects are protected against accidental deletion | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [BCK-003](REPORT.md#bck-003) | Production data stores are redundant across zones | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [CHG-001](REPORT.md#chg-001) | Changes to the default branch require review before merge | The packet states the GitHub API collector was not requested for this run, so branch protection and rulesets on `master` are not available, and the tree has no IaC that manages repository settings […] |
| [CHG-002](REPORT.md#chg-002) | Merges to the default branch require passing CI checks | CI exists: `.github/workflows/tests.yml`, `mypy.yml` and `coverage.yml` all run on pull requests targeting `master`. […] |
| [CHG-003](REPORT.md#chg-003) | Production deployments run from the CI/CD pipeline | The tree has no production deployment configuration. The only release-related pipeline job, `push_to_registry` in `.github/workflows/publish_docker_image.yml`, runs on a published release or manual […] |
| [CRY-001](REPORT.md#cry-001) | Data stores defined in infrastructure code are encrypted at rest | The repository contains no Terraform, so encryption at rest of its data stores cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [CRY-002](REPORT.md#cry-002) | Inbound traffic is served over TLS | The only entry point the tree defines is the Docker setup: docker/run.sh starts gunicorn, docker/gunicorn.conf.py binds it to a plain port with no certfile/keyfile, and docker/docker-compose.yml […] |
| [CRY-005](REPORT.md#cry-005) | Encryption keys are managed and rotated | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [DAT-001](REPORT.md#dat-001) | A deletion path exists for user data | The application stores personal data (Django User email, Subscription.invoice_email, Ping.remote_addr, channel values) and has real deletion paths: the `close` view in hc/accounts/views.py and the […] |
| [DAT-002](REPORT.md#dat-002) | Retention limits are enforced on stored data | Retention is enforced in code for some stores and not for others. Check.prune() in hc/api/models.py runs on every 100th ping and deletes pings beyond the owner's ping_log_limit (default 100), their […] |
| [DAT-003](REPORT.md#dat-003) | Non-production environments do not use production data | The only non-production data source the tree shows is the test suite: hc/test.py builds its users inline with invented values (alice@example.org, bob@example.org, charlie@example.org), and […] |
| [INF-001](REPORT.md#inf-001) | IAM policies in infrastructure code follow least privilege | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [INF-002](REPORT.md#inf-002) | Object storage is not publicly accessible | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [INF-003](REPORT.md#inf-003) | Network access to data stores and administration ports is restricted | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [INF-004](REPORT.md#inf-004) | Infrastructure state is stored remotely, encrypted and locked | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [LOG-003](REPORT.md#log-003) | Cloud audit logging is enabled in infrastructure code | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [LOG-004](REPORT.md#log-004) | Alerts are defined for security and availability signals | The tree holds no alert rule, alarm or monitor resource: there is no Terraform, and docker/docker-compose.yml and the GitHub workflows define no alerting. […] |
| [LOG-005](REPORT.md#log-005) | Log retention is defined | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |
| [SDL-003](REPORT.md#sdl-003) | Production and non-production environments are separate | The tree contains no infrastructure code and defines no named environments: the only deployment artefact is `docker/docker-compose.yml`, a single self-hosting stack with one Postgres service […] |
| [SEC-002](REPORT.md#sec-002) | Secrets are supplied from a secret store at run time | The application side is in place: hc/settings.py reads every credential through envsecret(), which takes the value from an environment variable or from a file path given in <NAME>_FILE, and no […] |
| [VUL-003](REPORT.md#vul-003) | Infrastructure code is scanned for misconfiguration | The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet. |

## Verified (8)

| Check | What it checks | Controls |
|---|---|---|
| [ACC-001](REPORT.md#acc-001) | Every non-public route requires authentication | SOC 2: CC6.1 · ISO 27001: A.8.5, A.8.3 · FedRAMP 20x: KSI-IAM-ELP |
| [ACC-002](REPORT.md#acc-002) | Privileged routes enforce authorization | SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.3, A.8.2 · FedRAMP 20x: KSI-IAM-ELP |
| [ACC-003](REPORT.md#acc-003) | Passwords are stored with an adaptive hash | SOC 2: CC6.1 · ISO 27001: A.8.5, A.5.17 |
| [ACC-005](REPORT.md#acc-005) | Authentication endpoints are protected against brute force | SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.5 · FedRAMP 20x: KSI-CNA-RVP |
| [SDL-001](REPORT.md#sdl-001) | Automated tests run in CI on every proposed change | SOC 2: CC8.1 · ISO 27001: A.8.25, A.8.32 · FedRAMP 20x: KSI-CMT-VTD |
| [SDL-005](REPORT.md#sdl-005) | Database queries are parameterized | ISO 27001: A.8.28 |
| [SEC-001](REPORT.md#sec-001) | No credentials are hardcoded in the tree | SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.4 · FedRAMP 20x: KSI-SVC-ASM |
| [SEC-004](REPORT.md#sec-004) | CI and infrastructure code take secrets from protected variables | SOC 2: CC6.1 · ISO 27001: A.5.17 · FedRAMP 20x: KSI-SVC-ASM |

The evidence for every check, the full findings, the verifier's reasoning and the controls outside the repository are in [REPORT.md](REPORT.md).
