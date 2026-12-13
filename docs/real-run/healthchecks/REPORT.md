# Compliance readiness report: healthchecks

> **This is a readiness signal. It is not an audit opinion, an attestation, or a certification.**
> It reports what the source code of one repository proves about a fixed list of checks.
> Only an independent auditor can conclude that a control is met.

## Scope

| | |
|---|---|
| Repository | `healthchecks` at commit `e668112d968a` |
| Run | run-1, 2026-12-13, compliance-audit 0.1.0 |
| Detected stack | docker, github_actions, python, web_service (1283 files) |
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
| ISO/IEC 27001:2022 (Annex A) | 1 | 10 | 13 | 68 | 1 |
| FedRAMP 20x (Key Security Indicators) | 1 | 6 | 11 | 21 | 7 |

| Check | What it checks | Verdict | Independent verifier | Controls |
|---|---|---|---|---|
| [ACC-004](#acc-004) | Sessions and tokens are verified and expire | **Failed** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.5 |
| [CRY-003](#cry-003) | Connections to data stores and services verify TLS | **Failed** | upheld | SOC 2: CC6.7 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN, KSI-SVC-VCM |
| [CRY-004](#cry-004) | No weak cryptographic algorithms are used for security purposes | **Failed** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN |
| [LOG-001](#log-001) | Security-relevant actions are recorded in an audit log | **Failed** | upheld | SOC 2: CC7.2 · ISO 27001: A.8.15 · FedRAMP 20x: KSI-MLA-LET |
| [LOG-002](#log-002) | Logs do not contain secrets or request credentials | **Failed** | upheld | SOC 2: C1.1 · ISO 27001: A.8.15, A.8.11 |
| [SDL-002](#sdl-002) | Static security analysis runs in CI | **Failed** | upheld | SOC 2: CC8.1 · ISO 27001: A.8.29, A.8.28 · FedRAMP 20x: KSI-CMT-VTD |
| [SDL-004](#sdl-004) | Request input is validated at the API boundary | **Failed** | upheld | SOC 2: PI1.2 · ISO 27001: A.8.28, A.8.26 |
| [SEC-003](#sec-003) | Secret scanning guards the repository | **Failed** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.12, A.5.17 |
| [VUL-001](#vul-001) | Dependency updates are automated and versions are locked | **Failed** | upheld | SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON |
| [VUL-002](#vul-002) | Container images are pinned and scanned | **Failed** | upheld | SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON, KSI-SVC-VRI |
| [BCK-001](#bck-001) | Databases have automated backups with a retention period | **Inconclusive** | not run | SOC 2: A1.2 · ISO 27001: A.8.13 · FedRAMP 20x: KSI-RPL-ABO |
| [BCK-002](#bck-002) | Stored objects are protected against accidental deletion | **Inconclusive** | not run | SOC 2: A1.2 · ISO 27001: A.8.13 · FedRAMP 20x: KSI-RPL-ABO |
| [BCK-003](#bck-003) | Production data stores are redundant across zones | **Inconclusive** | not run | SOC 2: A1.2 · ISO 27001: A.8.14 · FedRAMP 20x: KSI-CNA-OFA |
| [CHG-001](#chg-001) | Changes to the default branch require review before merge | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.32, A.8.4 |
| [CHG-002](#chg-002) | Merges to the default branch require passing CI checks | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.32 · FedRAMP 20x: KSI-CMT-VTD |
| [CHG-003](#chg-003) | Production deployments run from the CI/CD pipeline | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.32 · FedRAMP 20x: KSI-CMT-RMV |
| [CRY-001](#cry-001) | Data stores defined in infrastructure code are encrypted at rest | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN |
| [CRY-002](#cry-002) | Inbound traffic is served over TLS | **Inconclusive** | not run | SOC 2: CC6.7, CC6.6 · ISO 27001: A.8.24, A.8.20 · FedRAMP 20x: KSI-SVC-SIN |
| [CRY-005](#cry-005) | Encryption keys are managed and rotated | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-ASM |
| [DAT-001](#dat-001) | A deletion path exists for user data | **Inconclusive** | not run | SOC 2: C1.2, P4.3 · ISO 27001: A.8.10 · FedRAMP 20x: KSI-SVC-RUD |
| [DAT-002](#dat-002) | Retention limits are enforced on stored data | **Inconclusive** | not run | SOC 2: C1.2, P4.2 · ISO 27001: A.8.10 |
| [DAT-003](#dat-003) | Non-production environments do not use production data | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.33, A.8.11 |
| [INF-001](#inf-001) | IAM policies in infrastructure code follow least privilege | **Inconclusive** | not run | SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.2, A.8.3 · FedRAMP 20x: KSI-IAM-ELP |
| [INF-002](#inf-002) | Object storage is not publicly accessible | **Inconclusive** | not run | SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.3 · FedRAMP 20x: KSI-SVC-SIN |
| [INF-003](#inf-003) | Network access to data stores and administration ports is restricted | **Inconclusive** | not run | SOC 2: CC6.6, CC6.1 · ISO 27001: A.8.20, A.8.22 · FedRAMP 20x: KSI-CNA-RNT |
| [INF-004](#inf-004) | Infrastructure state is stored remotely, encrypted and locked | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.8.9 |
| [LOG-003](#log-003) | Cloud audit logging is enabled in infrastructure code | **Inconclusive** | not run | SOC 2: CC7.2 · ISO 27001: A.8.15 · FedRAMP 20x: KSI-CMT-LMC, KSI-MLA-OSM |
| [LOG-004](#log-004) | Alerts are defined for security and availability signals | **Inconclusive** | not run | SOC 2: CC7.2 · ISO 27001: A.8.16 · FedRAMP 20x: KSI-MLA-RVL |
| [LOG-005](#log-005) | Log retention is defined | **Inconclusive** | not run | SOC 2: CC7.2 · ISO 27001: A.8.15 |
| [SDL-003](#sdl-003) | Production and non-production environments are separate | **Inconclusive** | not run | SOC 2: CC8.1 · ISO 27001: A.8.31 |
| [SEC-002](#sec-002) | Secrets are supplied from a secret store at run time | **Inconclusive** | not run | SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.24 · FedRAMP 20x: KSI-SVC-ASM |
| [VUL-003](#vul-003) | Infrastructure code is scanned for misconfiguration | **Inconclusive** | not run | SOC 2: CC7.1 · ISO 27001: A.8.9, A.8.8 · FedRAMP 20x: KSI-MLA-EVC |
| [ACC-001](#acc-001) | Every non-public route requires authentication | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.5, A.8.3 · FedRAMP 20x: KSI-IAM-ELP |
| [ACC-002](#acc-002) | Privileged routes enforce authorization | **Verified** | upheld | SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.3, A.8.2 · FedRAMP 20x: KSI-IAM-ELP |
| [ACC-003](#acc-003) | Passwords are stored with an adaptive hash | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.8.5, A.5.17 |
| [ACC-005](#acc-005) | Authentication endpoints are protected against brute force | **Verified** | upheld | SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.5 · FedRAMP 20x: KSI-CNA-RVP |
| [SDL-001](#sdl-001) | Automated tests run in CI on every proposed change | **Verified** | upheld | SOC 2: CC8.1 · ISO 27001: A.8.25, A.8.32 · FedRAMP 20x: KSI-CMT-VTD |
| [SDL-005](#sdl-005) | Database queries are parameterized | **Verified** | upheld | ISO 27001: A.8.28 |
| [SEC-001](#sec-001) | No credentials are hardcoded in the tree | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.5.17, A.8.4 · FedRAMP 20x: KSI-SVC-ASM |
| [SEC-004](#sec-004) | CI and infrastructure code take secrets from protected variables | **Verified** | upheld | SOC 2: CC6.1 · ISO 27001: A.5.17 · FedRAMP 20x: KSI-SVC-ASM |

## Checks

<a id="acc-004"></a>
### ACC-004 · Sessions and tokens are verified and expire

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.5

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers identifying and authenticating users before access, which includes rejecting forged and expired credentials.
- ISO 27001 A.8.5: Secure authentication: authentication mechanisms resist forged and replayed credentials, and sessions end.

</details>

**Finding.** The application authenticates browsers with Django session cookies (SessionMiddleware and AuthenticationMiddleware in hc/settings.py). Nothing in hc/settings.py, hc/local_settings.py.example, the docker directory or the configuration docs sets SESSION_COOKIE_SECURE, and it cannot be supplied through an environment variable, so the session cookie is issued with Django's default of no Secure flag; the Docker image also deletes hc/local_settings.py at build time. The code itself reads settings.SESSION_COOKIE_SECURE when setting its own auto-login cookie, so that cookie is not Secure either. The other parts hold: signed login links expire (max_age=3600), sudo mode expires after 1800 seconds, signatures use Django's TimestampSigner, and HttpOnly/SameSite are left at Django's safe defaults.

**Evidence**

1. Searched and found nothing: no line matches `/SESSION_COOKIE/i` in `hc/settings.py`, `hc/local_settings.py.example`, `docker/*`, `templates/docs/*.md`, `README.md` (45 file(s) searched by the validator).

2. [`hc/settings.py:139-151`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L139-L151) · sha256 `712cbc5312d0`

   ````python
   MIDDLEWARE = [
       "django.middleware.security.SecurityMiddleware",
       "whitenoise.middleware.WhiteNoiseMiddleware",
       "django.contrib.sessions.middleware.SessionMiddleware",
       "hc.api.middleware.HealthMiddleware",
       "django.middleware.common.CommonMiddleware",
       "django.middleware.csrf.CsrfViewMiddleware",
       "django.contrib.auth.middleware.AuthenticationMiddleware",
       "hc.accounts.middleware.CustomHeaderMiddleware",
       "django.contrib.messages.middleware.MessageMiddleware",
       "django.middleware.clickjacking.XFrameOptionsMiddleware",
       "hc.accounts.middleware.TeamAccessMiddleware",
   ]
   ````

3. [`hc/accounts/views.py:151-158`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L151-L158) · sha256 `3ff6347420d8`

   ````python
       response.set_cookie(
           "auto-login",
           "1",
           max_age=300,
           httponly=True,
           samesite="Lax",
           secure=bool(settings.SESSION_COOKIE_SECURE),
       )
   ````

4. [`docker/Dockerfile:45-46`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L45-L46) · sha256 `1e649be9758e`

   ````
   RUN \
       rm -f /opt/healthchecks/hc/local_settings.py && \
   ````

5. [`hc/settings.py:451-453`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L451-L453) · sha256 `24d294890a54`

   ````python
   # Read additional configuration from hc/local_settings.py if it exists
   if (BASE_DIR / "hc/local_settings.py").exists():
       from .local_settings import *
   ````

6. [`hc/accounts/models.py:137-143`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/models.py#L137-L143) · sha256 `8c15aa4aa93a`

   ````python
       def check_token(self, token: str) -> bool:
           try:
               token = TimestampSigner().unsign(token, max_age=3600)
           except BadSignature:
               return False
   
           return check_password(token, self.token)
   ````

**Looked for and not found, or ruled out**

- Looked for SESSION_COOKIE_SECURE, SESSION_COOKIE_HTTPONLY, SESSION_COOKIE_SAMESITE and CSRF_COOKIE_SECURE anywhere outside tests: only hc/accounts/views.py reads SESSION_COOKIE_SECURE; nothing sets it.
- A deployment can set SESSION_COOKIE_SECURE = True in hc/local_settings.py, which hc/settings.py imports if present; that file is not in the repository and the Docker build removes it, so the tree does not show the flag being set.
- No JWT verification in the application: the only jwt use is jwt.encode with RS256 for outbound GitHub App calls (hc/integrations/github/client.py).
- Session lifetime is Django's default (no SESSION_COOKIE_AGE override found), which is bounded.
- Project API keys and ping keys have no expiry; they can only be revoked or regenerated in project settings (hc/accounts/views.py project()). Under the 'issued tokens never expire' clause this is a second, independent weakness.
- Notification and badge URLs carry long-lived secrets by design; delivery-status callbacks are limited to one hour (hc/api/views.py notification_status).

**Independent verification (upheld).** I searched the whole repository for a place that sets the session cookie's Secure flag under any name or level: settings, the Docker image and its env example, gunicorn config, run script, middleware and app configs. SESSION_COOKIE_SECURE appears only in test overrides and in the one read in hc/accounts/views.py; hc/settings.py never assigns it and has no generic env-to-setting mechanism (each setting is read by name, and only SECURE_PROXY_SSL_HEADER is read among the security settings), and no middleware rewrites cookies. The only way to set it is a hand-written hc/local_settings.py, which the example file does not mention and the Docker build deletes. Django's default is therefore in force, so the session cookie and the auto-login cookie are issued without Secure, which meets the fail criteria.

1. Searched and found nothing: no line matches `/(SESSION|CSRF)_COOKIE_SECURE/i` in `hc/*.py`, `hc/**/middleware.py`, `hc/**/apps.py`, `docker/**`, `hc/local_settings.py.example`, `*.md` (22 file(s) searched by the validator).

2. [`hc/settings.py:79-80`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L79-L80) · sha256 `b2495ef21733`

   ````python
   if v := os.getenv("SECURE_PROXY_SSL_HEADER"):
       SECURE_PROXY_SSL_HEADER = tuple(v.split(",", maxsplit=1))
   ````

**Remediation.** Set SESSION_COOKIE_SECURE = True (and CSRF_COOKIE_SECURE = True) in hc/settings.py, for example whenever SITE_ROOT starts with https://, or read it from an environment variable that defaults to True, so the shipped configuration issues Secure cookies without relying on local_settings.py.

**What an auditor samples.** An auditor typically asks for session timeout settings and how tokens are validated, and may test with an expired token.

<a id="cry-003"></a>
### CRY-003 · Connections to data stores and services verify TLS

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC6.7 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN, KSI-SVC-VCM

<details><summary>Why these controls</summary>

- SOC 2 CC6.7: The criterion covers protecting information during transmission between system components.
- ISO 27001 A.8.24: Use of cryptography: information in transit between components is protected by encryption.
- FedRAMP 20x KSI-SVC-SIN: The indicator asks that information is encrypted or otherwise secured; TLS between components protects it in transit.
- FedRAMP 20x KSI-SVC-VCM: The indicator asks that the authenticity and integrity of communications between resources is validated automatically; certificate verification on client connections does this.

</details>

**Finding.** hc/settings.py configures the PostgreSQL connection with sslmode taken from DB_SSLMODE and an explicit code default of "prefer", and docker/.env.example ships DB_SSLMODE=prefer. In libpq, "prefer" does not require TLS (it falls back to plain text) and never verifies the server certificate, so the tree's configured database connection does not use TLS with certificate verification. The MySQL/MariaDB branch sets no TLS options at all. The other clients are sound by default (S3_SECURE and EMAIL_USE_TLS default to True; hc/lib/curl.py never turns off peer or host verification), but the pass criteria require every configured connection to verify TLS, and the database default selects a mode without verification.

**Evidence**

1. [`hc/settings.py:221-239`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L221-L239) · sha256 `5ad671ca6a15`

   ````python
   if os.getenv("DB") == "postgres":
       DATABASES = {
           "default": {
               "ENGINE": "django.db.backends.postgresql",
               "HOST": os.getenv("DB_HOST", ""),
               "PORT": os.getenv("DB_PORT", ""),
               "NAME": os.getenv("DB_NAME", "hc"),
               "USER": os.getenv("DB_USER", "postgres"),
               "PASSWORD": envsecret("DB_PASSWORD", ""),
               "CONN_MAX_AGE": envint("DB_CONN_MAX_AGE", "0"),
               "TEST": {"CHARSET": "UTF8"},
               "OPTIONS": {
                   "application_name": "hc",
                   "sslmode": os.getenv("DB_SSLMODE", "prefer"),
                   "target_session_attrs": os.getenv(
                       "DB_TARGET_SESSION_ATTRS", "read-write"
                   ),
               },
           }
   ````

2. [`hc/settings.py:242-253`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L242-L253) · sha256 `c3a561cfcf2a`

   ````python
   if os.getenv("DB") in ["mysql", "mariadb"]:
       DATABASES = {
           "default": {
               "ENGINE": "django.db.backends.mysql",
               "HOST": os.getenv("DB_HOST", ""),
               "PORT": os.getenv("DB_PORT", ""),
               "NAME": os.getenv("DB_NAME", "hc"),
               "USER": os.getenv("DB_USER", "root"),
               "PASSWORD": envsecret("DB_PASSWORD", ""),
               "TEST": {"CHARSET": "UTF8"},
           }
       }
   ````

3. [`docker/.env.example:17-25`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/.env.example#L17-L25) · sha256 `778e22099644`

   ````
   # Database
   DB=postgres
   DB_CONN_MAX_AGE=0
   DB_HOST=db
   DB_NAME=hc
   DB_PASSWORD=fixme-postgres-password
   DB_PORT=5432
   DB_SSLMODE=prefer
   DB_TARGET_SESSION_ATTRS=read-write
   ````

4. Searched and found nothing: no line matches `/verify-full|verify-ca|sslrootcert|ssl_mode|ssl_ca/i` in `hc/settings.py`, `docker/**`, `docker/.env.example` (8 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- A setting anywhere in hc/settings.py or docker/ that requires verified TLS to the database (sslmode verify-full/verify-ca, sslrootcert, MySQL ssl_mode/ssl ca): not found.
- Explicit disabling of certificate verification in Python code (verify=False, SSL_VERIFYPEER/SSL_VERIFYHOST, CERT_NONE, _create_unverified_context): not found in hc/ or docker/; hc/lib/curl.py leaves libcurl verification at its defaults.
- S3 client (hc/lib/s3.py): Minio is created with secure=settings.S3_SECURE, default True in hc/settings.py line 349; it can be switched to plain HTTP by environment only.
- Outbound SMTP (hc/settings.py MAILERS): use_tls defaults to True via EMAIL_USE_TLS; can be turned off by environment only.
- Hard-coded http:// URLs to remote hosts outside tests: none; the remaining matches are docstrings, the default SITE_ROOT http://localhost:8000, a JSON schema identifier, and the container health check to 127.0.0.1.
- hc/lib/curl.py allows PROTO_HTTP because users can supply http:// webhook URLs for integrations; this is user-chosen destination data, not a connection the tree configures, and was not counted.
- Signal integration (hc/integrations/signal/transport.py) talks to signal-cli over a UNIX socket or, if SIGNAL_CLI_SOCKET contains host:port, a plain TCP socket without TLS; the value comes from the environment and is unset in docker/.env.example.
- statsd metrics (hc/lib/statsd.py) are sent over plain UDP when STATSD_HOST is set; unset by default.
- In the shipped docker-compose.yml the database is the co-located 'db' container (postgres:16 with no TLS configured), so with sslmode=prefer that connection runs in plain text on the compose network; whether production uses a remote database is not in the tree.

**Independent verification (upheld).** I searched the whole tree for a stricter database TLS setting applied elsewhere (another settings module, local_settings example, docker compose, run script) and found none: sslmode appears only at hc/settings.py:234 with the code default "prefer" and in docker/.env.example as DB_SSLMODE=prefer, and no file sets verify-full, verify-ca or sslrootcert. libpq's "prefer" silently falls back to plain text and never checks the server certificate, and the shipped compose file runs a stock postgres:16 service with no TLS configuration, so the configured non-test database connection is not a verified TLS connection. This is not the inconclusive case because the code itself sets the unverified mode as the explicit default rather than leaving it wholly to absent environment values. The mode is "prefer" rather than the literal "disable" named in the fail criteria, but it is a code-selected setting that leaves verification off, so the pass criteria cannot be met and the failed verdict stands.

1. [`hc/settings.py:234`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L234) · sha256 `81e97de9bc13`

   ````python
                   "sslmode": os.getenv("DB_SSLMODE", "prefer"),
   ````

2. [`docker/docker-compose.yml:5-11`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/docker-compose.yml#L5-L11) · sha256 `957a883e02de`

   ````yaml
     db:
       image: postgres:16
       volumes:
         - db-data:/var/lib/postgresql/data
       environment:
         - POSTGRES_DB=$DB_NAME
         - POSTGRES_PASSWORD=$DB_PASSWORD
   ````

3. Searched and found nothing: no line matches `/verify-full|verify-ca|sslrootcert/i` in `**/*.py`, `**/*.yml`, `**/*.yaml`, `**/*.example`, `**/*.sh`, `**/*.toml`, `**/*.cfg` (675 file(s) searched by the validator).

**Remediation.** In hc/settings.py change the PostgreSQL default to os.getenv("DB_SSLMODE", "verify-full") (with an sslrootcert option, e.g. from DB_SSLROOTCERT), set DB_SSLMODE=verify-full in docker/.env.example, and add equivalent "ssl_mode": "VERIFY_IDENTITY" / ssl ca OPTIONS to the MySQL branch.

**What an auditor samples.** An auditor typically asks how connections between the application and its data stores are encrypted, and for the data store settings that require it.

<a id="cry-004"></a>
### CRY-004 · No weak cryptographic algorithms are used for security purposes

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include using encryption to protect data; a weak algorithm does not provide that protection.
- ISO 27001 A.8.24: Use of cryptography: algorithms and their use follow rules that provide effective protection.
- FedRAMP 20x KSI-SVC-SIN: The indicator asks that information is encrypted or otherwise secured; a weak algorithm used for a security purpose undermines that.

</details>

**Finding.** hc/lib/badges.py signs badge URLs with HMAC-SHA1 (base64_hmac(..., algorithm="sha1")), truncated to 8 characters, and hc/api/views.py badge() uses check_signature() as the only gate before returning a project's check status to an unauthenticated caller; that is SHA-1 used for signing. hc/api/models.py Check.unique_key is a plain SHA-1 of half the secret check code and serves as the identifier that hides the ping code in read-only API responses and cloaked URLs, and TokenBucket hashes e-mail addresses, phone numbers and keys with SHA-1 plus SECRET_KEY. The fail criteria name SHA-1 for a security purpose. The rest is current: secrets.token_urlsafe / secrets.randbelow / uuid4 for tokens, HMAC-SHA256 for API keys and webhook signatures, RS256 JWTs, Argon2 as the first password hasher.

**Evidence**

1. [`hc/lib/badges.py:103-105`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/lib/badges.py#L103-L105) · sha256 `d81be46302d8`

   ````python
   def check_signature(badge_key: str, tag: str, sig: str) -> bool:
       ours = base64_hmac(str(badge_key), tag, settings.SECRET_KEY, algorithm="sha1")
       return ours[:8] == sig[:8]
   ````

2. [`hc/lib/badges.py:111`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/lib/badges.py#L111) · sha256 `543ade921f5a`

   ````python
       sig = base64_hmac(str(badge_key), tag, settings.SECRET_KEY, algorithm="sha1")[:8]
   ````

3. [`hc/api/views.py:761-762`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L761-L762) · sha256 `87f9a256444a`

   ````python
       if not check_signature(badge_key, tag, signature):
           return HttpResponseNotFound()
   ````

4. [`hc/api/models.py:431-434`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L431-L434) · sha256 `082678b21ddd`

   ````python
       @property
       def unique_key(self) -> str:
           code_half = self.code.hex[:16]
           return hashlib.sha1(code_half.encode()).hexdigest()
   ````

5. [`hc/api/models.py:1492-1493`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L1492-L1493) · sha256 `9ecfeb4969ea`

   ````python
           salted_encoded = (email + settings.SECRET_KEY).encode()
           hashed = hashlib.sha1(salted_encoded).hexdigest()
   ````

**Looked for and not found, or ruled out**

- MD5, DES, 3DES, RC4, ECB or createCipher in application code: none; the only MD5 is MD5PasswordHasher in hc/settings.py line 458, applied only when running 'manage.py test'.
- Non-cryptographic randomness for tokens or secrets: the only use of the random module outside tests is random.randrange in hc/accounts/models.py line 381, which jitters the report send time and is not a secret.
- Token and key generation: secrets.token_urlsafe (hc/accounts/models.py, integration OAuth state), secrets.randbelow (hc/accounts/decorators.py sudo code), uuid.uuid4 for check, channel and badge codes, pyotp.random_base32 for TOTP secrets; all cryptographic sources.
- Symmetric encryption with a fixed or reused IV: the code performs no encryption of its own (no cryptography/Fernet/AES calls in hc/).
- PASSWORD_HASHERS in hc/settings.py lists PBKDF2SHA1PasswordHasher third, after Argon2 and PBKDF2-SHA256, so it can only verify legacy hashes; noted but not the basis of the verdict.
- TOTP via pyotp.TOTP(...) in hc/accounts/views.py uses the library default digest (HMAC-SHA1 per RFC 6238); the digest is chosen by the dependency, not by this code.
- Whether the SHA-1 uses could be non-security (cache keys, ETags): the badge signature authorises access and unique_key conceals a secret, so the purpose is readable from the code; the TokenBucket hashes pseudonymise rate-limit keys and are the weakest of the three cases.

**Independent verification (upheld).** I read hc/lib/badges.py, the badge view and its routes, and every sha1/md5 use outside tests, looking for a stronger control or a non-security reading of the SHA-1 uses. The badge view carries only @never_cache and @cors, so the HMAC-SHA1 signature (truncated to 8 characters) is the sole gate on a project's status for anonymous callers; base64_hmac is used nowhere else and no SHA-256 variant of the badge signature exists. Check.unique_key is a bare SHA-1 of half the secret ping code and is what the read-only API returns in place of the uuid and ping_url, so it is an identifier that must not reveal the secret. Both are SHA-1 used for a security purpose, which the fail criteria name literally; the criteria do not exempt HMAC-SHA1, although it is not practically broken, so the finding is about the algorithm named, not a demonstrated forgery.

1. [`hc/api/views.py:749-753`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L749-L753) · sha256 `9f6b8d513ae9`

   ````python
   @never_cache
   @cors("GET")
   def badge(
       request: HttpRequest, badge_key: str, signature: str, tag: str, fmt: str
   ) -> HttpResponse:
   ````

2. [`hc/api/models.py:471-475`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L471-L475) · sha256 `073463034b11`

   ````python
           if readonly:
               result["unique_key"] = self.unique_key
           else:
               result["uuid"] = str(self.code)
               result["ping_url"] = settings.PING_ENDPOINT + str(self.code)
   ````

**Remediation.** Switch hc/lib/badges.py to algorithm="sha256" (accepting old SHA-1 signatures during a transition, since badge URLs are embedded externally), and compute Check.unique_key and the TokenBucket keys with hashlib.sha256 (or HMAC-SHA256 with SECRET_KEY), keeping a compatibility lookup for existing unique_key values.

**What an auditor samples.** An auditor typically asks for the cryptography policy and the list of algorithms in use.

<a id="log-001"></a>
### LOG-001 · Security-relevant actions are recorded in an audit log

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.15 · FedRAMP 20x: KSI-MLA-LET

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers monitoring system components for anomalies that indicate malicious acts; that monitoring depends on these events being recorded.
- ISO 27001 A.8.15: Logging: activities, exceptions and security events are recorded.
- FedRAMP 20x KSI-MLA-LET: The indicator asks that the event types to be logged are defined and that the logging happens; audit log calls on security-relevant actions show which events the application records.

</details>

**Finding.** Password login fails in PasswordLoginForm.clean (hc/accounts/forms.py) by raising a ValidationError with no log call, and the backends in hc/accounts/backends.py return None silently; nothing in the tree subscribes to Django's user_login_failed signal. Administrative operations in hc/accounts/admin.py (the 'login' action that signs a staff user in as another user, remove_totp, activate/deactivate, schedule_for_deletion) write no record either: custom admin actions call no logger and no LogEntry API, only message_user. The only logger call in hc/accounts is an exception log in add_webauthn (views.py:738), so team invites, role changes and project transfers in the project view are also unlogged. This meets the fail criteria: failed logins and administrative routes have no log call on their path.

**Evidence**

1. [`hc/accounts/forms.py:108-110`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/forms.py#L108-L110) · sha256 `0f0fe723e874`

   ````python
               self.user = authenticate(username=username, password=password)
               if self.user is None or not self.user.is_active:
                   raise forms.ValidationError("Incorrect email or password.")
   ````

2. [`hc/accounts/backends.py:59-60`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/backends.py#L59-L60) · sha256 `1c8fe0e0e83a`

   ````python
           if not user.check_password(password):
               return None
   ````

3. [`hc/accounts/admin.py:210-213`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/admin.py#L210-L213) · sha256 `21b481c40c4e`

   ````python
       def login(self, r: HttpRequest, qs: QuerySet[Profile]) -> HttpResponseRedirect:
           profile = qs.get()
           auth_login(r, profile.user, "hc.accounts.backends.EmailBackend")
           return redirect("hc-index")
   ````

4. [`hc/accounts/admin.py:227-234`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/admin.py#L227-L234) · sha256 `3f7f13b30d74`

   ````python
       @admin.action(description="Remove TOTP")
       def remove_totp(self, request: HttpRequest, qs: QuerySet[Profile]) -> None:
           for profile in qs:
               profile.totp = None
               profile.totp_created = None
               profile.save()
   
           self.message_user(request, f"Removed TOTP for {len(qs)} profile(s)")
   ````

5. [`hc/accounts/admin.py:340-346`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/admin.py#L340-L346) · sha256 `0f423cfc31e7`

   ````python
       def deactivate(self, request: HttpRequest, qs: QuerySet[User]) -> None:
           for user in qs:
               user.is_active = False
               user.set_unusable_password()
               user.save()
   
           self.message_user(request, f"{len(qs)} user(s) deactivated")
   ````

6. Searched and found nothing: no line matches `/user_login_failed|user_logged_in|LogEntry/i` in `**/*.py` (665 file(s) searched by the validator).

7. Searched and found nothing: no line matches `/logger\.|logging\./i` in `hc/accounts/forms.py`, `hc/accounts/backends.py`, `hc/accounts/admin.py`, `hc/accounts/middleware.py`, `hc/accounts/models.py` (5 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Receivers for Django auth signals (user_login_failed, user_logged_in) anywhere in *.py: none.
- Use of django.contrib.admin LogEntry / log_action in custom admin actions: none.
- Logger calls in hc/accounts forms, backends, admin, middleware, models: none; hc/accounts/views.py has one (line 738, WebAuthn verify exception only).
- A request-logging or audit middleware (collector 'request_loggers' pattern): no matches.
- The hc.logs.Handler in settings.LOGGING stores records in the database, but it only receives what is logged; it adds no audit events.
- Django's built-in ModelAdmin add/change/delete views record LogEntry rows inside the framework; this does not cover the custom actions or the login path.

**Independent verification (upheld).** I looked for the control under other names and at other levels: signal receivers, Django admin LogEntry helpers, logger calls in the auth path, the LOGGING setting, middleware, third-party audit packages in requirements.txt, and the gunicorn config. The failed-login path (PasswordLoginForm.clean -> authenticate -> EmailBackend/ProfileBackend) has no logger call and no receiver for Django's user_login_failed signal exists anywhere in the tree; the custom admin actions (login-as-user, remove_totp, activate/deactivate, schedule_for_deletion) only call message_user and never a LogEntry helper. The LOGGING setting only routes django.request errors and hc.* loggers to a database handler, and the sole logger call in hc/accounts is an exception log in the WebAuthn registration view; the gunicorn access log configured in docker/ records requests, not the actor or the action, so logging is not delegated to an external platform. The fail criteria are met and I found nothing that refutes the verdict.

1. Searched and found nothing: no line matches `/@receiver|log_addition|log_change|log_deletion|log_actions/i` in `**/*.py` (665 file(s) searched by the validator).

2. Searched and found nothing: no line matches `/logger\.|logging\./i` in `hc/accounts/admin.py`, `hc/accounts/forms.py`, `hc/accounts/backends.py`, `hc/accounts/middleware.py`, `hc/accounts/decorators.py` (5 file(s) searched by the validator).

3. [`hc/settings.py:196-199`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L196-L199) · sha256 `c56a59a75cb1`

   ````python
       "loggers": {
           "django.request": {"level": "ERROR", "handlers": ["db"]},
           "hc": {"level": "DEBUG", "handlers": ["db"]},
       },
   ````

4. [`hc/accounts/views.py:738`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L738) · sha256 `6819913ad894`

   ````python
               logger.exception("CreateHelper.verify failed, form: %s", form.cleaned_data)
   ````

5. [`hc/accounts/admin.py:236-239`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/admin.py#L236-L239) · sha256 `0908db3884e3`

   ````python
       def schedule_for_deletion(self, r: HttpRequest, qs: QuerySet[Profile]) -> None:
           for profile in qs:
               profile.schedule_for_deletion()
           self.message_user(r, f"{len(qs)} user(s) scheduled for deletion")
   ````

**Remediation.** Add a receiver for django.contrib.auth.signals.user_login_failed (and log in PasswordLoginForm.clean / the token and 2FA failure paths) that logs the attempted email and time, and add a logger call or self.log_change/LogEntry record naming request.user, the action and the target user to each custom admin action in hc/accounts/admin.py (login, remove_totp, activate, deactivate, schedule/unschedule_for_deletion) and to the invite, role and transfer branches of hc/accounts/views.py project().

**What an auditor samples.** An auditor typically asks which events are logged, then asks for log entries for a sample of administrative actions and failed logins.

<a id="log-002"></a>
### LOG-002 · Logs do not contain secrets or request credentials

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: C1.1 · ISO 27001: A.8.15, A.8.11

<details><summary>Why these controls</summary>

- SOC 2 C1.1: The criterion covers identifying and protecting confidential information; logs are a place where it leaks.
- ISO 27001 A.8.15: Logging: logs are protected and do not expose sensitive information.
- ISO 27001 A.8.11: Data masking: sensitive values are masked where they would otherwise be exposed.

</details>

**Finding.** manage.py wraps every management command and, on any exception, logs the full command line (' '.join(sys.argv)) to the 'django' logger. The createsuperuser command in hc/accounts/management/commands/createsuperuser.py accepts the account password as a --password/--pass argument, so a failure in that command (for example a database error in _make_user) writes the plaintext password into the log record. In addition, add_webauthn in hc/accounts/views.py logs the whole validated form (form.cleaned_data) when verification fails. settings.LOGGING defines only the hc.logs.Handler database handler with no filters, and no redaction is configured anywhere, so nothing sits between these calls and the stored record.

**Evidence**

1. [`manage.py:11-16`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/manage.py#L11-L16) · sha256 `bf908c80d7d2`

   ````python
       logger = logging.getLogger("django")
       try:
           execute_from_command_line(sys.argv)
       except Exception:
           msg = "Admin Command Error: %s"
           logger.exception(msg, " ".join(sys.argv))
   ````

2. [`hc/accounts/management/commands/createsuperuser.py:45-50`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/management/commands/createsuperuser.py#L45-L50) · sha256 `0497c2c978de`

   ````python
           parser.add_argument(
               "--password",
               "--pass",
               type=str,
               help="Password of the account. If this isn't provided or the value is invalid, will prompt for the password.",
           )
   ````

3. [`hc/accounts/management/commands/createsuperuser.py:85-86`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/management/commands/createsuperuser.py#L85-L86) · sha256 `d02dd0e0bbff`

   ````python
           user = _make_user(email)
           user.set_password(password)
   ````

4. [`hc/accounts/views.py:736-739`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L736-L739) · sha256 `e9bf8aa7b25e`

   ````python
               credential_bytes = helper.verify(state, form.cleaned_data["response"])
           except ValueError:
               logger.exception("CreateHelper.verify failed, form: %s", form.cleaned_data)
               return HttpResponseBadRequest()
   ````

5. [`hc/settings.py:187-200`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L187-L200) · sha256 `75d758e08055`

   ````python
   LOGGING = {
       "version": 1,
       "disable_existing_loggers": False,
       "handlers": {
           "db": {
               "level": "DEBUG",
               "class": "hc.logs.Handler",
           },
       },
       "loggers": {
           "django.request": {"level": "ERROR", "handlers": ["db"]},
           "hc": {"level": "DEBUG", "handlers": ["db"]},
       },
   }
   ````

6. Searched and found nothing: no line matches `/filter_parameters|redact|scrub|addFilter/i` in `hc/**/*.py`, `manage.py` (663 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Redaction configuration (logging filters, sensitive_variables, redact/scrub helpers): none; mask_key/mask_phone in hc/front/templatetags/hc_extras.py are template filters and are not used by logging.
- Request-logging middleware (morgan-style / LoggingMiddleware): none.
- The five transport debug logs (call, po, slack, sms, whatsapp) and signal/github/trello logs write third-party response bodies, not request credentials; not counted as failures.
- Discord, Slack and Pushbullet OAuth logs write the token-endpoint response only on the branch where it lacks an access_token / is not ok / fails validation; a token leak there could not be shown from the code.
- django.request ERROR records pass through hc.logs.Handler, which stores only the message and traceback, not the request object.
- The WebAuthn form body logged at views.py:738 is a registration response (name and attestation), not a password; cited as a whole-form log but the argv password is the deciding instance.

**Independent verification (upheld).** I read manage.py, the createsuperuser command, hc/logs/__init__.py, settings.LOGGING and every non-test log call, looking for redaction or a reason the cited code does not log a credential, and found none. manage.py logs the joined sys.argv on any exception that propagates, createsuperuser takes the password as a --password/--pass argument and queries the database after parsing it, so a database error puts the plaintext password in the log message; no filter or redaction exists anywhere. One detail of the reviewer's rationale is inaccurate: that record goes to the 'django' logger, which settings.LOGGING does not attach to the database handler, so it reaches Django's default handlers (console while DEBUG is on, which is the default here, or the admin email handler otherwise) and is not stored in the hc.logs table. The second cited call (add_webauthn) is weaker, since the logged form holds only a credential name and a WebAuthn attestation response, which is not a secret, but the manage.py call alone meets the fail criteria.

1. [`hc/accounts/management/commands/createsuperuser.py:26`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/management/commands/createsuperuser.py#L26) · sha256 `f8276e7dbc27`

   ````python
           if User.objects.filter(email=email).exists():
   ````

2. [`hc/settings.py:71`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L71) · sha256 `7c09e773e110`

   ````python
   DEBUG = envbool("DEBUG", "True")
   ````

3. [`hc/logs/__init__.py:21-27`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/logs/__init__.py#L21-L27) · sha256 `de1079e131d4`

   ````python
               Record.objects.create(
                   host=socket.gethostname(),
                   name=record.name,
                   level=record.levelno,
                   message=record.getMessage(),
                   traceback=traceback,
               )
   ````

**Remediation.** In manage.py log only the command name (sys.argv[1]) instead of the joined argv, or strip the value following --password/--pass before logging; in add_webauthn log the exception without form.cleaned_data.

**What an auditor samples.** An auditor typically asks who can read logs and whether logs contain sensitive data, and may inspect a sample of log entries.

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

**Finding.** The repository has four workflows: `tests.yml` and `coverage.yml` run the Django test suite, `mypy.yml` runs `mypy --strict`, and `publish_docker_image.yml` builds and pushes an image on release. Mypy is a type checker and has no security rules, and no workflow runs CodeQL, Semgrep, Bandit, a security lint plugin, SonarQube or any similar tool, nor uploads SARIF results. No static-analysis configuration file exists in the tree either, and nothing in the tree refers to an externally configured scanner, so this is a fail rather than inconclusive.

**Evidence**

1. Searched and found nothing: no line matches `/codeql|semgrep|bandit|sonar|snyk|sarif/i` in `.github/workflows/*.yml` (4 file(s) searched by the validator).

2. Searched and found nothing: no line matches `/ruff|pylint|flake8|gosec|brakeman|trivy|grype/i` in `.github/workflows/*.yml` (4 file(s) searched by the validator).

3. Searched and found nothing: no file matches `.semgrep.yml`, `.semgrep/**`, `.github/codeql/**`, `sonar-project.properties`, `.bandit`, `bandit.yml`, `pyproject.toml`, `setup.cfg`, `tox.ini`, `.pre-commit-config.yaml`, `.flake8`, `ruff.toml` (1283 file(s) in the repository, checked by the validator).

4. [`.github/workflows/mypy.yml:27-28`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/mypy.yml#L27-L28) · sha256 `79cd7df700be`

   ````yaml
               - name: Run Mypy
                 run: mypy --strict --show-traceback hc
   ````

**Looked for and not found, or ruled out**

- CodeQL, Semgrep, Bandit, SonarQube, Snyk Code, SARIF upload in any workflow: not found.
- Linters that can carry security rules (ruff with S rules, flake8-bandit, pylint) in workflows or config files (pyproject.toml, setup.cfg, tox.ini, .flake8, ruff.toml, .pre-commit-config.yaml): none of these files exist.
- Bandit or other SAST packages in requirements-dev.txt: only mypy, django-stubs and type stubs are listed.
- GitHub default CodeQL setup or an organization-level scanner would not appear in the tree; nothing in the tree (workflows, README badges, SECURITY.md was not relied on) refers to one, so it could not be credited.
- The `sbom: true` option in publish_docker_image.yml produces an SBOM attestation, which is not static security analysis of the code.

**Independent verification (upheld).** I read all four workflows independently: tests.yml and coverage.yml run `manage.py test`, mypy.yml runs `mypy --strict` (a type checker with no security rules), and publish_docker_image.yml only builds and pushes an image. No workflow line mentions a security scanner, linter, analysis step or SARIF upload, and no other CI system (GitLab CI, Travis, CircleCI, Jenkins, Azure Pipelines) or pre-commit/tox/pyproject config exists in the tree. requirements-dev.txt contains no static security analysis tool, and the only linter-like reference in the tree is CONTRIBUTING.md asking contributors to format code with ruff, which is a formatting instruction and is not run in CI. Nothing in the tree refers to an externally configured scanner (default CodeQL setup or an organization-level tool), so the inconclusive condition is not triggered and the fail criteria are met.

1. Searched and found nothing: no line matches `/security|scan|lint|analy/i` in `.github/workflows/*.yml` (4 file(s) searched by the validator).

2. Searched and found nothing: no line matches `/./i` in `.gitlab-ci.yml`, `.travis.yml`, `.circleci/**`, `Jenkinsfile`, `azure-pipelines.yml`, `.pre-commit-config.yaml`, `tox.ini`, `pyproject.toml`, `setup.cfg`, `Makefile` (0 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/bandit|semgrep|ruff|pylint|flake8|safety/i` in `requirements*.txt` (2 file(s) searched by the validator).

4. [`.github/workflows/tests.yml:59`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L59) · sha256 `0c620b7682f5`

   ````yaml
                 run: python manage.py test
   ````

5. [`CONTRIBUTING.md:24`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/CONTRIBUTING.md#L24) · sha256 `1d25df4b5759`

   ````
   * Format your Python code with [ruff](https://docs.astral.sh/ruff/).
   ````

**Remediation.** Add a workflow triggered on `pull_request` to `master` that runs a security static analyzer over the Python code, for example `github/codeql-action` (init + analyze for `python`, which uploads to code scanning) or `bandit -r hc` as a failing step.

**What an auditor samples.** An auditor typically asks which security testing is part of the development process and for the results on a sample of changes.

<a id="sdl-004"></a>
### SDL-004 · Request input is validated at the API boundary

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: PI1.2 · ISO 27001: A.8.28, A.8.26

<details><summary>Why these controls</summary>

- SOC 2 PI1.2: The criterion covers controls over system inputs, including their completeness and accuracy.
- ISO 27001 A.8.28: Secure coding: input is validated before it is used.
- ISO 27001 A.8.26: Application security requirements: the application enforces its input requirements.

</details>

**Finding.** Most state-changing handlers validate input: the JSON API validates bodies with the strict pydantic `Spec` model in `hc/api/views.py`, and the views in `hc/accounts/views.py`, `hc/front/views.py` and the integrations use Django forms, typed URL converters or allow-lists and reject invalid input. At least two handlers do not. `add_complete` in `hc/integrations/pd/views.py` runs `json.loads(request.GET["config"])` and writes `item["name"]`, `item["integration_key"]` and `doc["account"]["name"]` straight into new `Channel` rows with no schema, type or length check. `ping` in `hc/api/views.py` takes `X-Forwarded-For` and `X-Forwarded-Proto` from the request, never rejects an address that fails `valid_ip`, does not check the scheme at all, and passes both to `Check.ping`, which stores them in `Ping.remote_addr` and `Ping.scheme`. One unvalidated state-changing route is enough to meet the fail criteria.

**Evidence**

1. [`hc/integrations/pd/views.py:74-82`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/pd/views.py#L74-L82) · sha256 `e8d72844b45f`

   ````python
       doc = json.loads(request.GET["config"])
       for item in doc["integration_keys"]:
           channel = Channel(kind="pd", project=project)
           channel.name = item["name"]
           channel.value = json.dumps(
               {"service_key": item["integration_key"], "account": doc["account"]["name"]}
           )
           channel.save()
           channel.assign_all_checks()
   ````

2. [`hc/api/views.py:214-226`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L214-L226) · sha256 `7ef22d9c1a1c`

   ````python
       headers = request.META
       remote_addr = headers.get("HTTP_X_FORWARDED_FOR", headers["REMOTE_ADDR"])
       remote_addr = remote_addr.split(",")[0]
   
       # If remote_addr does not validate but appears to be in ipv4:port form
       # (like Azure App Service reports), then remove the port
       if not valid_ip(remote_addr):
           parts = remote_addr.split(".")
           if len(parts) == 4 and ":" in parts[-1]:
               remote_addr = remote_addr.split(":")[0]
   
       scheme = headers.get("HTTP_X_FORWARDED_PROTO", "http")
       method = headers["REQUEST_METHOD"]
   ````

3. [`hc/api/views.py:255`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L255) · sha256 `5d393d752dda`

   ````python
       check.ping(remote_addr, scheme, method, ua, body, action, rid, exitstatus)
   ````

4. [`hc/api/models.py:553-554`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L553-L554) · sha256 `79c1ddde42a8`

   ````python
               ping.remote_addr = remote_addr
               ping.scheme = scheme
   ````

**Looked for and not found, or ruled out**

- A schema for the PagerDuty `config` query parameter (pydantic model or form) anywhere in hc/integrations/pd: forms.py only defines the manual-entry form used by `add`; `add_complete` uses none. The `state` comparison in that view is a CSRF/OAuth check, not validation of `config`.
- Validation of the ping headers further down: `Check.ping` in hc/api/models.py truncates only `ua` to 200 characters; `remote_addr` and `scheme` are assigned as received. `GenericIPAddressField` and `CharField(max_length=10)` are not validated on `save()`.
- `ping_by_slug` with `?create=1` creates a Check with `name=slug, slug=slug`; the `slug` URL converter and the lowercase check constrain characters, but no length check against the 100-character fields was found.
- `notification_status` (hc/api/views.py) stores `request.POST["error"]` truncated to 200 characters and compares the Twilio status fields against fixed values; `bounces` requires a valid signed bounce id. These were treated as explicit checks, not as failures.
- `signal_captcha` (hc/integrations/signal/views.py) forwards raw `challenge` and `captcha` POST values to signal-cli; it is superuser-only and writes nothing to the application's storage, so it was not counted.
- Traced and found validated: create/update check API (`Spec.model_validate(..., strict=True)`), all account views (forms in hc/accounts/forms.py, allow-lists for key and theme actions), front views (forms in hc/front/forms.py, `is_valid_uuid_string` in `channels`), Telegram webhook (`TelegramCallback` pydantic model), integration add/edit views that call a form's `is_valid()`.
- Validation in a layer outside the repository (API gateway): nothing in the tree refers to one; the Django app is served directly by gunicorn in docker/run.sh.

**Independent verification (upheld).** I read hc/integrations/pd/views.py in full and looked for a control the reviewer missed on `add_complete`. The handler is routed (hc/integrations/pd/urls.py line 8) and checks only the session `state` token and project access before it parses the client-supplied `config` query parameter with `json.loads` and writes `item["name"]`, `item["integration_key"]` and `doc["account"]["name"]` into `Channel` rows; no form, schema, type or length check is applied, although the sibling `add` view in the same file does use `forms.AddPdForm`. `Channel.save()` does not run field validators, so the `max_length=100` on `Channel.name` is not an input check, and `Channel.value` is an unbounded TextField. That one state-changing route meets the fail criteria on its own. I also confirmed that `ping` in hc/api/views.py stores `X-Forwarded-Proto` unchecked and never rejects an address that fails `valid_ip`, but the verdict does not depend on it.

1. [`hc/integrations/pd/urls.py:8`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/pd/urls.py#L8) · sha256 `6c89afde8cb5`

   ````python
       path("integrations/add_pagerduty/", views.add_complete, name="hc-add-pd-complete"),
   ````

2. [`hc/integrations/pd/views.py:67-74`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/pd/views.py#L67-L74) · sha256 `91a1ec15ac4f`

   ````python
       state, code_str = request.session.pop("pagerduty")
       code = UUID(code_str)
       if request.GET.get("state") != state:
           return HttpResponseForbidden()
   
       project = _get_rw_project_for_user(request, code)
   
       doc = json.loads(request.GET["config"])
   ````

3. [`hc/integrations/pd/views.py:45-46`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/pd/views.py#L45-L46) · sha256 `99cabc7b4697`

   ````python
           form = forms.AddPdForm(request.POST)
           if form.is_valid():
   ````

**Remediation.** In `hc/integrations/pd/views.py::add_complete`, parse `config` with a pydantic model (account.name: str, integration_keys: list of {name: str with max length, integration_key: str}) and return 400 on `ValidationError`/`ValueError`. In `hc/api/views.py::ping`, reject or null out `remote_addr` when `valid_ip` fails after the port strip, and accept `scheme` only if it is `http` or `https`.

**What an auditor samples.** An auditor typically asks how the application protects against malformed and malicious input, and reviews the secure coding standard and a penetration test report.

<a id="sec-003"></a>
### SEC-003 · Secret scanning guards the repository

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.12, A.5.17

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include protecting credentials; scanning is the detective control that keeps them out of the source.
- ISO 27001 A.8.12: Data leakage prevention: a detective measure is applied where sensitive information could leak.
- ISO 27001 A.5.17: Authentication information: exposure of secrets is detected.

</details>

**Finding.** No secret scanning tool is configured in the tree. The four workflows under .github/workflows (tests.yml, coverage.yml, mypy.yml, publish_docker_image.yml) run tests, coverage, mypy and an image publish; none invokes gitleaks, trufflehog, detect-secrets, ggshield or a similar scanner. There is no .pre-commit-config.yaml and no scanner configuration or baseline file, and nothing in the repository refers to a scanner configured elsewhere, such as GitHub secret scanning or push protection. .gitignore does exclude .env and hc/local_settings.py, but that is not a scan.

**Evidence**

1. Searched and found nothing: no line matches `/gitleaks|trufflehog|detect-secrets|ggshield|gitguardian|git-secrets|secretlint/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml`, `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `bitbucket-pipelines.yml` (4 file(s) searched by the validator).

2. Searched and found nothing: no file matches `.pre-commit-config.yaml`, `.pre-commit-config.yml`, `.gitleaks.toml`, `.gitleaksignore`, `.secrets.baseline`, `.trufflehog*`, `.secretlintrc*`, `.husky/**`, `lefthook.yml`, `lefthook.yaml` (1283 file(s) in the repository, checked by the validator).

3. Searched and found nothing: no line matches `/gitleaks|trufflehog|detect-secrets|ggshield|gitguardian|git-secrets|secretlint/i` in `requirements*.txt`, `**/*.md`, `**/*.sh`, `**/*.toml`, `**/*.cfg`, `**/*.ini` (46 file(s) searched by the validator).

4. [`.github/workflows/tests.yml:53-59`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L53-L59) · sha256 `dff80fb9fd82`

   ````yaml
               - name: Run Tests
                 env:
                     DB: ${{ matrix.db }}
                     DB_USER: ${{ matrix.db_user }}
                     DB_PASSWORD: ${{ matrix.db_password }}
                     SECRET_KEY: dummy-key
                 run: python manage.py test
   ````

5. [`.github/workflows/mypy.yml:27-28`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/mypy.yml#L27-L28) · sha256 `79cd7df700be`

   ````yaml
               - name: Run Mypy
                 run: mypy --strict --show-traceback hc
   ````

6. [`.gitignore:4-8`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.gitignore#L4-L8) · sha256 `023793f6b50c`

   ````
   .env
   .venv
   .zed
   hc.sqlite
   hc/local_settings.py
   ````

**Looked for and not found, or ruled out**

- Scanner invocations in every CI file: read all four workflows in full; none runs a secret scanner.
- Pre-commit or other hook frameworks (.pre-commit-config.yaml, .husky, lefthook, package.json scripts): none present.
- Scanner configuration or baseline files (.gitleaks.toml, .secrets.baseline, .trufflehog*, .secretlintrc*): none present.
- Scanner packages in requirements.txt and requirements-dev.txt: none.
- A reference to scanning configured outside the tree (GitHub secret scanning, push protection, GitGuardian): searched README.md, CONTRIBUTING.md, SECURITY.md, docker/README.md and the rest of the tree; no mention, so the inconclusive condition does not apply. GitHub-side settings themselves cannot be read from source.
- Ignore rules: .gitignore covers .env and hc/local_settings.py but not key files (*.pem, *.key).

**Independent verification (upheld).** I looked for a scanner the reviewer could have missed: under another name, in a hook directory, in a multi-line workflow step, in dev dependencies, or referred to in the docs as configured elsewhere. The repository has exactly four workflows, and reading every `uses:` and `run:` step shows only checkout, Python and database setup, dependency install, tests, coverage, mypy and a Docker image build and push; none is a secret scanner. There is no pre-commit, husky or lefthook configuration, requirements-dev.txt lists no scanner, and a search of docs, YAML, config, shell and Docker files finds no mention of any scanner, of secret scanning or of push protection, so the inconclusive condition does not apply. The fail criterion (no secret scanning tool configured in the tree) is met.

1. Searched and found nothing: no line matches `/secret.{0,20}scan|scan.{0,20}secret|push protection|gitleaks|trufflehog|detect-secrets|ggshield|gitguardian|git-secrets|secretlint|talisman|pre-commit/i` in `**/*.md`, `**/*.yml`, `**/*.yaml`, `**/*.txt`, `**/*.toml`, `**/*.ini`, `**/*.cfg`, `**/*.json`, `**/*.sh`, `**/Dockerfile` (69 file(s) searched by the validator).

2. [`.github/workflows/mypy.yml:20-26`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/mypy.yml#L20-L26) · sha256 `099f606e7676`

   ````yaml
               - name: Install Dependencies
                 run: |
                     sudo apt-get update -qq
                     sudo apt-get install -y libcurl4-openssl-dev libpython3-dev libssl-dev
                     python -m pip install --upgrade pip
                     pip install -r requirements.txt -r requirements-dev.txt
                     touch hc/local_settings.py
   ````

**Remediation.** Add a secret scanning job that runs on every pull request and push, for example a gitleaks step in a workflow under .github/workflows triggered on pull_request and push to master, without continue-on-error so a finding fails the job. If GitHub secret scanning with push protection is already enabled for the repository, record that in the repository (for example in SECURITY.md) and supply the setting as evidence.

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

**Finding.** The repository uses three ecosystems: Python (requirements.txt, requirements-dev.txt), Docker (docker/Dockerfile, docker/docker-compose.yml) and GitHub Actions (.github/workflows). No Dependabot or Renovate configuration exists in the tree, and none of the four workflows has a schedule trigger or runs a dependency audit tool, so no ecosystem is covered by an automated update or advisory mechanism. No lockfile is committed either: requirements.txt pins direct dependencies with == but carries no transitive pins or hashes, requirements-dev.txt leaves types-Markdown, types-pycurl and types-pygments unpinned, and docker/Dockerfile installs apprise, gunicorn, mysqlclient and psycopg[c] with no version. Nothing in the tree refers to a mechanism configured elsewhere, so this meets the fail criteria rather than the inconclusive condition.

**Evidence**

1. Searched and found nothing: no file matches `.github/dependabot.yml`, `.github/dependabot.yaml`, `renovate.json`, `renovate.json5`, `.renovaterc`, `.renovaterc.json`, `.github/renovate.json`, `.github/renovate.json5`, `.gitlab/renovate.json` (1283 file(s) in the repository, checked by the validator).

2. Searched and found nothing: no line matches `/schedule:|cron:|pip-audit|osv-scanner|safety|trivy|snyk|grype|dependabot|renovate/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml` (4 file(s) searched by the validator).

3. Searched and found nothing: no file matches `**/poetry.lock`, `**/uv.lock`, `**/Pipfile.lock`, `**/pdm.lock`, `**/package-lock.json`, `**/yarn.lock`, `**/pnpm-lock.yaml` (1283 file(s) in the repository, checked by the validator).

4. [`requirements-dev.txt:8-10`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/requirements-dev.txt#L8-L10) · sha256 `7d3b0626880a`

   ````
   types-Markdown
   types-pycurl
   types-pygments
   ````

5. [`docker/Dockerfile:15`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L15) · sha256 `f006fe853ce0`

   ````
   RUN pip wheel --wheel-dir /wheels apprise gunicorn mysqlclient minio==7.2.20 "psycopg[c]" -r /tmp/requirements.txt
   ````

6. [`.github/workflows/tests.yml:3-7`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L3-L7) · sha256 `058f1f9c0ff0`

   ````yaml
   on:
       push:
           branches: [master]
       pull_request:
           branches: [master]
   ````

**Looked for and not found, or ruled out**

- Dependabot or Renovate configuration under any of the usual names: none found.
- A scheduled workflow or any workflow step running pip-audit, osv-scanner, safety, trivy, snyk or grype: none in coverage.yml, mypy.yml, publish_docker_image.yml or tests.yml; all trigger only on push, pull_request, release or workflow_dispatch.
- A Python lockfile (poetry.lock, uv.lock, Pipfile.lock, pdm.lock, hashed or constraints file): none; the only manifests are requirements.txt and requirements-dev.txt.
- Other manifests (pyproject.toml, setup.py, Pipfile, package.json, go.mod, Terraform): none tracked in git.
- A reference in the tree (README, CONTRIBUTING.md, SECURITY.md, workflows) to Dependabot, Renovate or another mechanism configured outside the repository: a repo-wide case-insensitive search outside static/ found none, so the inconclusive condition does not apply. Whether Dependabot security updates are enabled in repository settings cannot be seen from the tree.
- Whether the == pins in requirements.txt count as a lockfile: they cover direct dependencies only, and requirements-dev.txt and the Dockerfile pip wheel line contain unpinned packages, so versions are not locked in any case.

**Independent verification (upheld).** I looked for the control under other names and at other levels: any Dependabot or Renovate file anywhere in the tree, any mention of an update or audit tool in YAML, JSON, TOML, Markdown, text or ini files, and any schedule trigger or audit step in the four workflows. None exists; the workflows trigger only on push, pull_request, release and workflow_dispatch, and SECURITY.md and the READMEs refer to no mechanism configured elsewhere, so the inconclusive condition does not apply. The only dependency manifests are requirements.txt, requirements-dev.txt and the Docker files, with no lockfile, constraints file or hashes; requirements-dev.txt has unpinned entries and docker/Dockerfile installs apprise, gunicorn, mysqlclient and psycopg[c] unversioned. Even if the == pins in requirements.txt were accepted as a lock, no ecosystem (Python, Docker, GitHub Actions) has an automated update or advisory mechanism, which alone meets the fail criteria.

1. Searched and found nothing: no line matches `/dependabot|renovate|pip-audit|osv-scanner/i` in `**/*.{yml,yaml,json,json5,toml,md,txt,cfg,ini}` (66 file(s) searched by the validator).

2. Searched and found nothing: no file matches `**/dependabot*`, `**/renovate*`, `**/.renovaterc*`, `**/*.lock`, `**/constraints*.txt`, `**/requirements*.in` (1283 file(s) in the repository, checked by the validator).

3. [`.github/workflows/publish_docker_image.yml:3-6`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/publish_docker_image.yml#L3-L6) · sha256 `7bb53469adfe`

   ````yaml
   on:
       release:
           types: [published]
       workflow_dispatch:
   ````

**Remediation.** Add .github/dependabot.yml with entries for the pip, docker (directory /docker) and github-actions ecosystems, and commit a lockfile for the Python dependencies (for example pip-compile --generate-hashes output or uv.lock covering requirements.txt, requirements-dev.txt and the extra packages installed in docker/Dockerfile).

**What an auditor samples.** An auditor typically asks how vulnerabilities in third-party components are identified and within what time they are fixed, then samples dependency alerts and the changes that closed them.

<a id="vul-002"></a>
### VUL-002 · Container images are pinned and scanned

**Failed** · reviewer: failed · independent verifier: upheld  
Controls: SOC 2: CC7.1 · ISO 27001: A.8.8 · FedRAMP 20x: KSI-SCR-MON, KSI-SVC-VRI

<details><summary>Why these controls</summary>

- SOC 2 CC7.1: The criterion covers detection procedures that identify susceptibility to newly discovered vulnerabilities, here in the images that run in production.
- ISO 27001 A.8.8: Management of technical vulnerabilities: vulnerabilities in deployed components are identified.
- FedRAMP 20x KSI-SCR-MON: The indicator asks that third-party software is monitored automatically for upstream vulnerabilities; image scanning does this for base images.
- FedRAMP 20x KSI-SVC-VRI: The indicator asks for cryptographic validation of resource integrity; pinning an image by digest is such a validation.

</details>

**Finding.** The only Dockerfile, docker/Dockerfile, pins both stages to python:3.14.11-slim-trixie, and docker/docker-compose.yml uses postgres:16, so the pinning half of the criteria is met (the only latest reference is a commented-out line in the compose file). However, .github/workflows/publish_docker_image.yml builds the image with docker/build-push-action and pushes it to Docker Hub with no vulnerability scan step before or after; the job generates an SBOM (sbom: true) but nothing scans it. No workflow references Trivy, Grype, Snyk, Docker Scout, Anchore or Clair, and there is no infrastructure code enabling registry scanning. The tree builds images and configures no vulnerability scan for them, which meets the fail criteria.

**Evidence**

1. [`.github/workflows/publish_docker_image.yml:36-46`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/publish_docker_image.yml#L36-L46) · sha256 `1e43f556a44e`

   ````yaml
               - name: Build and push Docker image
                 uses: docker/build-push-action@v7
                 with:
                     context: .
                     file: docker/Dockerfile
                     platforms: linux/amd64,linux/arm/v7,linux/arm64/v8
                     push: true
                     tags: ${{ steps.meta.outputs.tags }}
                     labels: ${{ steps.meta.outputs.labels }}
                     annotations: ${{ steps.meta.outputs.annotations }}
                     sbom: true
   ````

2. Searched and found nothing: no line matches `/trivy|grype|snyk|docker scout|scout-action|anchore|clair|container_scanning/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml`, `.gitlab-ci.yml`, `.circleci/config.yml`, `Jenkinsfile`, `azure-pipelines.yml`, `bitbucket-pipelines.yml` (4 file(s) searched by the validator).

3. Searched and found nothing: no file matches `**/*.tf` (1283 file(s) in the repository, checked by the validator).

4. [`docker/Dockerfile:1`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L1) · sha256 `ae2b276ed561`

   ````
   FROM python:3.14.11-slim-trixie AS builder
   ````

5. [`docker/Dockerfile:24`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L24) · sha256 `f7faddad485c`

   ````
   FROM python:3.14.11-slim-trixie
   ````

**Looked for and not found, or ruled out**

- An image scan step (Trivy, Grype, Snyk, Docker Scout, Anchore, Clair) in any of the four workflows: none; publish_docker_image.yml ends at the build-and-push step.
- Registry scanning enabled in infrastructure code (scan_on_push, image_scanning_configuration): the repository has no Terraform or other IaC files.
- Other CI systems (.gitlab-ci.yml, CircleCI, Jenkinsfile, Azure, Bitbucket): none present.
- A reference to scanning done by a pipeline outside the repository: none found in the tree; the image is built and pushed by the in-repo workflow, so the inconclusive condition does not apply. Docker Hub side scanning settings cannot be seen from the tree.
- Other Dockerfiles or untagged/latest base images: docker/Dockerfile is the only Dockerfile and both FROM lines are version-pinned (by tag, not digest); the healthchecks/healthchecks:latest line in docker/docker-compose.yml line 18 is a comment.
- sbom: true on the build step: it attaches an SBOM attestation but does not scan for vulnerabilities or fail the job.

**Independent verification (upheld).** I looked for a scan the reviewer could have missed: every file under .github/ and docker/ (all four workflows, the Dockerfile, compose file and run scripts), plus any Terraform or other CI configuration in the tree. The only workflow that builds an image is publish_docker_image.yml, which builds and pushes straight to Docker Hub on release; its steps are checkout, login, metadata, QEMU, Buildx and build-push, with no scan step, and the other three workflows only run tests, coverage and mypy. No file under .github/ or docker/ mentions Trivy, Grype, Snyk, Scout, Anchore, Clair or any scan, and the tree has no Terraform files that could enable registry scanning. The build pipeline is inside the repository, so the inconclusive condition does not apply; base images are pinned, but the tree builds images and configures no vulnerability scan, which meets the fail criteria.

1. [`.github/workflows/publish_docker_image.yml:3-6`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/publish_docker_image.yml#L3-L6) · sha256 `7bb53469adfe`

   ````yaml
   on:
       release:
           types: [published]
       workflow_dispatch:
   ````

2. Searched and found nothing: no line matches `/trivy|grype|snyk|scout|anchore|clair|scan/i` in `.github/**`, `docker/**` (13 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/scan/i` in `**/*.tf` (0 file(s) searched by the validator).

**Remediation.** Add a scan step to .github/workflows/publish_docker_image.yml (for example aquasecurity/trivy-action or docker/scout-action against the built image, with a failing exit code on high/critical findings or SARIF upload) before the image is pushed.

**What an auditor samples.** An auditor typically asks for image scan results and for how findings above a severity threshold are handled.

<a id="bck-001"></a>
### BCK-001 · Databases have automated backups with a retention period

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: A1.2 · ISO 27001: A.8.13 · FedRAMP 20x: KSI-RPL-ABO

<details><summary>Why these controls</summary>

- SOC 2 A1.2: The criterion covers data backup processes and recovery infrastructure.
- ISO 27001 A.8.13: Information backup: backup copies are taken and kept according to a defined rule.
- FedRAMP 20x KSI-RPL-ABO: The indicator is about backups that match the recovery objectives; automated backups with a retention period are the mechanism it relies on. The objectives themselves are outside the repository.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for the backup configuration of each production data store and for evidence of a successful restore test.

<a id="bck-002"></a>
### BCK-002 · Stored objects are protected against accidental deletion

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: A1.2 · ISO 27001: A.8.13 · FedRAMP 20x: KSI-RPL-ABO

<details><summary>Why these controls</summary>

- SOC 2 A1.2: The criterion covers data backup processes and recovery infrastructure.
- ISO 27001 A.8.13: Information backup: stored information can be recovered after loss.
- FedRAMP 20x KSI-RPL-ABO: The indicator is about backups that match the recovery objectives; versioning or replication of stored objects is the backup mechanism for object storage.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks how object data is protected against deletion and for a restore example.

<a id="bck-003"></a>
### BCK-003 · Production data stores are redundant across zones

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: A1.2 · ISO 27001: A.8.14 · FedRAMP 20x: KSI-CNA-OFA

<details><summary>Why these controls</summary>

- SOC 2 A1.2: The criterion covers recovery infrastructure and environmental protections that keep the system available.
- ISO 27001 A.8.14: Redundancy of information processing facilities: facilities have enough redundancy to meet availability needs.
- FedRAMP 20x KSI-CNA-OFA: The indicator asks that resources are set up for high availability and rapid recovery; redundancy across zones is a direct sign of that.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for the availability design of production data stores and the recovery objectives it is meant to meet.

<a id="chg-001"></a>
### CHG-001 · Changes to the default branch require review before merge

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.32, A.8.4

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers authorizing and approving changes before they are implemented; a required review on the default branch is an approval step for every change.
- ISO 27001 A.8.32: Change management: changes follow a controlled procedure that includes approval.
- ISO 27001 A.8.4: Access to source code: write access to the default branch is restricted, so that code changes only by a reviewed merge.

</details>

**Finding.** The packet states the GitHub API collector was not requested for this run, so branch protection and rulesets on `master` are not available, and the tree has no IaC that manages repository settings (no Terraform files at all). The only review-related artefact is `.github/pull_request_template.md`, a supporting signal that does not make review mandatory; there is no CODEOWNERS file. Nothing in the tree meets the fail criteria either: every workflow sets `permissions: {}` and none pushes to the default branch. Whether an approving review is required cannot be decided from the repository.

**Evidence**

1. [`.github/pull_request_template.md:3-4`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/pull_request_template.md#L3-L4) · sha256 `c5889c461302`

   ````
   - [ ] I have read [CONTRIBUTING.md](https://github.com/healthchecks/healthchecks/blob/master/CONTRIBUTING.md)
   - [ ] No AI tools were used in preparing this PR.
   ````

2. Searched and found nothing: no file matches `CODEOWNERS`, `.github/CODEOWNERS`, `docs/CODEOWNERS` (1283 file(s) in the repository, checked by the validator).

3. Searched and found nothing: no file matches `**/*.tf`, `**/*.tf.json` (1283 file(s) in the repository, checked by the validator).

4. Searched and found nothing: no file matches `.github/settings.yml`, `.github/rulesets/*` (1283 file(s) in the repository, checked by the validator).

5. Searched and found nothing: no line matches `/git push|contents:\s*write/i` in `.github/workflows/*.{yml,yaml}` (4 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Branch protection or ruleset response from the GitHub API: collector unavailable for this run (not requested).
- IaC managing repository settings (github_branch_protection, github_repository_ruleset, required_approving_review_count): no .tf or .tf.json files anywhere in the tree.
- Settings-as-code alternatives (.github/settings.yml for the Probot settings app, .github/rulesets/ exports): not present.
- CODEOWNERS in the root, .github/ or docs/: not present (and would not be sufficient alone).
- CI that pushes directly to the default branch (fail criterion): all four workflows declare `permissions: {}` and contain no `git push` or `contents: write`.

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

**Finding.** CI exists: `.github/workflows/tests.yml`, `mypy.yml` and `coverage.yml` all run on pull requests targeting `master`. Whether any of these jobs is a required status check cannot be established, because the GitHub API collector was not requested for this run and the tree has no IaC that manages branch settings. This is exactly the packet's inconclusive condition: a CI workflow alone does not block a merge.

**Evidence**

1. [`.github/workflows/tests.yml:3-7`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L3-L7) · sha256 `058f1f9c0ff0`

   ````yaml
   on:
       push:
           branches: [master]
       pull_request:
           branches: [master]
   ````

2. [`.github/workflows/mypy.yml:3-7`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/mypy.yml#L3-L7) · sha256 `058f1f9c0ff0`

   ````yaml
   on:
       push:
           branches: [master]
       pull_request:
           branches: [master]
   ````

3. Searched and found nothing: no file matches `**/*.tf`, `**/*.tf.json` (1283 file(s) in the repository, checked by the validator).

4. Searched and found nothing: no file matches `.github/settings.yml`, `.github/rulesets/*` (1283 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- Required status checks from the GitHub API (branch protection or ruleset): collector unavailable for this run (not requested).
- IaC with required_status_checks / github_branch_protection / github_repository_ruleset: no Terraform files in the tree.
- Settings-as-code alternatives (.github/settings.yml, .github/rulesets/): not present.
- Other CI systems (.gitlab-ci.yml, .circleci/config.yml, Jenkinsfile, azure-pipelines.yml, bitbucket-pipelines.yml): none present; GitHub Actions is the only CI.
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

**Finding.** The tree has no production deployment configuration. The only release-related pipeline job, `push_to_registry` in `.github/workflows/publish_docker_image.yml`, runs on a published release or manual dispatch and only builds and pushes the `healthchecks/healthchecks` image to Docker Hub; it does not deploy that image to any environment. No workflow contains a deploy step, environment or cloud credentials, and there are no deploy scripts, Makefiles or platform manifests. `docker/docker-compose.yml` and the README section "Running in Production" are generic self-hosting guidance for operators of the software, not a deployment route for a specific production environment. Deployment is therefore defined outside this repository, which is the packet's inconclusive condition.

**Evidence**

1. [`.github/workflows/publish_docker_image.yml:3-6`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/publish_docker_image.yml#L3-L6) · sha256 `7bb53469adfe`

   ````yaml
   on:
       release:
           types: [published]
       workflow_dispatch:
   ````

2. [`.github/workflows/publish_docker_image.yml:36-43`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/publish_docker_image.yml#L36-L43) · sha256 `25dc021c457e`

   ````yaml
               - name: Build and push Docker image
                 uses: docker/build-push-action@v7
                 with:
                     context: .
                     file: docker/Dockerfile
                     platforms: linux/amd64,linux/arm/v7,linux/arm64/v8
                     push: true
                     tags: ${{ steps.meta.outputs.tags }}
   ````

3. [`README.md:537-540`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/README.md#L537-L540) · sha256 `fd193a1fba97`

   ````
   ## Running in Production
   
   Here is a non-exhaustive list of pointers and things to check before launching a
   Healthchecks instance in production.
   ````

4. Searched and found nothing: no line matches `/environment:|id-token|kubectl|terraform|helm |ssh|rsync/i` in `.github/workflows/*.{yml,yaml}` (4 file(s) searched by the validator).

5. Searched and found nothing: no file matches `**/deploy*.{sh,js,ts,py}`, `**/release*.{sh,js,ts,py}`, `Makefile`, `**/Makefile`, `Procfile`, `fly.toml`, `render.yaml`, `vercel.json`, `netlify.toml`, `app.yaml` (1283 file(s) in the repository, checked by the validator).

6. Searched and found nothing: no file matches `**/*.tf`, `**/fabfile.py`, `**/Chart.yaml`, `**/kustomization.yaml` (1283 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- A pipeline job that deploys to production: none; the four workflows are tests, mypy, coverage and a Docker Hub image publish. The publish job has no step after the registry push.
- Cloud credentials in the pipeline (OIDC, environment secrets): only Docker Hub registry secrets are used; no `id-token`, no `environment:`.
- Local deploy scripts or targets (deploy*/release* scripts, Makefile, Procfile, fabfile, PaaS manifests): none; the only shell scripts are `docker/run.sh` (container entrypoint) and `stuff/bootstrap.sh` (compiles CSS).
- Infrastructure or orchestration manifests (Terraform, Helm, Kustomize): none.
- Documented manual production deploy steps: README.md "Running in Production" and docker/README.md describe how any self-hoster configures and upgrades an instance (`docker compose up`); they do not name or target a specific production environment, so they were not treated as proof of an out-of-pipeline deployment.
- `workflow_dispatch` on the publish workflow lets it be started manually from a chosen ref; this concerns image publishing, not deployment, so it was not judged against the any-branch-deploy fail criterion.

**What an auditor samples.** An auditor typically asks how code reaches production and who can deploy, then matches a sample of production deployments to approved changes.

<a id="cry-001"></a>
### CRY-001 · Data stores defined in infrastructure code are encrypted at rest

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-SIN

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include using encryption to protect data at rest and protecting the keys.
- ISO 27001 A.8.24: Use of cryptography: cryptography, including key management, is applied to protect stored information.
- FedRAMP 20x KSI-SVC-SIN: The indicator asks that information is encrypted or otherwise secured from unwanted access; encryption at rest on data stores is part of that.

</details>

**Finding.** The repository contains no Terraform, so encryption at rest of its data stores cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for the encryption settings of each production data store, as configuration or as a console export, and for how keys are managed.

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

**Finding.** The only entry point the tree defines is the Docker setup: docker/run.sh starts gunicorn, docker/gunicorn.conf.py binds it to a plain port with no certfile/keyfile, and docker/docker-compose.yml publishes that port as 8000:8000. gunicorn trusts X-Forwarded-Proto from any address (forwarded_allow_ips = "*") and hc/settings.py reads SECURE_PROXY_SSL_HEADER from the environment, so the application expects a TLS-terminating reverse proxy, but no load balancer, ingress, proxy or TLS listener is defined in the tree. Where and how TLS terminates, the TLS policy, and HTTP-to-HTTPS redirect therefore cannot be read; per the packet this is the inconclusive case, not a failure. The application itself sets no HSTS or SSL redirect (no SECURE_HSTS_* / SECURE_SSL_REDIRECT in hc/settings.py).

**Evidence**

1. [`docker/gunicorn.conf.py:3-4`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/gunicorn.conf.py#L3-L4) · sha256 `972497210b3e`

   ````python
   forwarded_allow_ips = "*"
   secure_scheme_headers = {"X-FORWARDED-PROTO": "https"}
   ````

2. [`docker/gunicorn.conf.py:13-14`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/gunicorn.conf.py#L13-L14) · sha256 `4adb7573db91`

   ````python
   _port = getenv("GUNICORN_PORT", "8000")
   bind = f"[::]:{_port}" if getenv("LISTEN_IPV6") else f":{_port}"
   ````

3. [`docker/docker-compose.yml:21-22`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/docker-compose.yml#L21-L22) · sha256 `1562e140fbe8`

   ````yaml
       ports:
           - "8000:8000"
   ````

4. [`docker/run.sh:27`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/run.sh#L27) · sha256 `ab87b3a6fb75`

   ````bash
   gunicorn hc.wsgi:application &
   ````

5. [`hc/settings.py:79-80`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L79-L80) · sha256 `b2495ef21733`

   ````python
   if v := os.getenv("SECURE_PROXY_SSL_HEADER"):
       SECURE_PROXY_SSL_HEADER = tuple(v.split(",", maxsplit=1))
   ````

6. Searched and found nothing: no file matches `**/*.tf`, `**/nginx*`, `**/Caddyfile`, `**/traefik*`, `**/*ingress*` (1283 file(s) in the repository, checked by the validator).

7. Searched and found nothing: no line matches `/certfile|keyfile|ssl_context|SECURE_SSL_REDIRECT|SECURE_HSTS/i` in `docker/**`, `hc/settings.py` (8 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Infrastructure code defining a load balancer, CDN, gateway or ingress (Terraform, Kubernetes manifests, nginx/Caddy/Traefik config): none in the tree; the only YAML files are docker/docker-compose.yml and four GitHub workflows.
- TLS termination in the application server (gunicorn certfile/keyfile/ssl_context): not configured in docker/gunicorn.conf.py or docker/run.sh.
- HSTS or HTTPS redirect in Django settings (SECURE_HSTS_SECONDS, SECURE_SSL_REDIRECT): not set in hc/settings.py; hc/local_settings.py does not exist in the tree.
- docker/README.md tells operators to put a TLS-terminating reverse proxy in front, but that proxy is documentation only and is not defined in the tree.
- The optional inbound SMTP listener (manage.py smtpd, started in docker/run.sh when SMTPD_PORT is set) is a second inbound listener; it is not an HTTP entry point and its port mapping is commented out in docker-compose.yml, so it was not judged here.

**What an auditor samples.** An auditor typically asks for the TLS configuration of each public endpoint, often as a scan report.

<a id="cry-005"></a>
### CRY-005 · Encryption keys are managed and rotated

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.24 · FedRAMP 20x: KSI-SVC-ASM

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include protecting encryption keys during generation, storage, use and destruction.
- ISO 27001 A.8.24: Use of cryptography: key management, including rotation, is defined and applied.
- FedRAMP 20x KSI-SVC-ASM: The indicator asks for automated management, protection and rotation of keys; managed keys with rotation enabled in infrastructure code show it.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for the key inventory, the rotation settings, and who can administer and use each key.

<a id="dat-001"></a>
### DAT-001 · A deletion path exists for user data

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: C1.2, P4.3 · ISO 27001: A.8.10 · FedRAMP 20x: KSI-SVC-RUD

<details><summary>Why these controls</summary>

- SOC 2 C1.2: The criterion covers disposing of confidential information.
- SOC 2 P4.3: The criterion covers secure disposal of personal information.
- ISO 27001 A.8.10: Information deletion: information is deleted when it is no longer required.
- FedRAMP 20x KSI-SVC-RUD: The indicator asks that unwanted customer data can be removed promptly on request; a deletion path in the code is the capability it depends on.

</details>

**Finding.** The application stores personal data (Django User email, Subscription.invoice_email, Ping.remote_addr, channel values) and has real deletion paths: the `close` view in hc/accounts/views.py and the `pruneusers` command call `user.delete()`, and every model that references a user (Profile, Project, Member, Credential, Subscription, and through Project: Check, Channel, Ping, Notification, Flip) is declared with models.CASCADE, so the database rows are removed, not flagged. Two stores are not covered by that path. Ping bodies in the S3 bucket are not removed when an account is closed (README.md says so); they are removed only if an operator runs the separate `pruneobjects` command, and nothing in the tree runs it. The `logs_record` table (hc/logs) receives every hc.* log message, including form data and third-party API response bodies, and no code in the tree deletes from it. The fail criteria are not met, but the pass criteria require the path to cover each store, and that is only partly shown.

**Evidence**

1. [`hc/accounts/views.py:683-699`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L683-L699) · sha256 `4565ad886939`

   ````python
   @login_required
   @require_sudo_mode
   def close(request: AuthenticatedHttpRequest) -> HttpResponse:
       user = request.user
   
       if request.method == "POST":
           if request.POST.get("confirmation") == request.user.email:
               # Cancel their subscription:
               if sub := Subscription.objects.filter(user=user).first():
                   sub.cancel()
   
               # Deleting user also deletes its profile, checks, channels etc.
               user.delete()
   
               request.session.flush()
               path = reverse("hc-login", query={"account-closed": 1})
               return redirect(path)
   ````

2. [`hc/accounts/management/commands/pruneusers.py:37-45`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/management/commands/pruneusers.py#L37-L45) · sha256 `804214b25fa0`

   ````python
           # Profiles scheduled for deletion
           pq = Profile.objects.order_by("id")
           pq = pq.filter(deletion_notice_date__lt=month_ago)
           # Exclude users who have logged in after receiving deletion notice
           pq = pq.exclude(user__last_login__gt=F("deletion_notice_date"))
   
           for profile in pq:
               self.stdout.write(f"Deleting inactive {profile.user.email}")
               profile.user.delete()
   ````

3. [`hc/accounts/models.py:84`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/models.py#L84) · sha256 `0bb73c2a25e0`

   ````python
       user = models.OneToOneField(User, models.CASCADE)
   ````

4. [`hc/accounts/models.py:459`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/models.py#L459) · sha256 `dc5454f80713`

   ````python
       owner = models.ForeignKey(User, models.CASCADE)
   ````

5. [`hc/accounts/models.py:620-621`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/models.py#L620-L621) · sha256 `22b1682b2178`

   ````python
       user = models.ForeignKey(User, models.CASCADE, related_name="memberships")
       project = models.ForeignKey(Project, models.CASCADE)
   ````

6. [`hc/accounts/models.py:643`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/models.py#L643) · sha256 `c2d085a98937`

   ````python
       user = models.ForeignKey(User, models.CASCADE, related_name="credentials")
   ````

7. [`hc/payments/models.py:8`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/payments/models.py#L8) · sha256 `0bb73c2a25e0`

   ````python
       user = models.OneToOneField(User, models.CASCADE)
   ````

8. [`hc/api/models.py:198`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L198) · sha256 `8cfc00513650`

   ````python
       project = models.ForeignKey(Project, models.CASCADE)
   ````

9. [`hc/api/models.py:691`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L691) · sha256 `bb080ffc20f8`

   ````python
       owner = models.ForeignKey(Check, models.CASCADE)
   ````

10. [`hc/api/models.py:1021`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L1021) · sha256 `8cfc00513650`

   ````python
       project = models.ForeignKey(Project, models.CASCADE)
   ````

11. [`hc/api/models.py:1345-1347`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L1345-L1347) · sha256 `1b968cba2ede`

   ````python
       owner = models.ForeignKey(Check, models.CASCADE, null=True)
       check_status = models.CharField(max_length=6)
       channel = models.ForeignKey(Channel, models.CASCADE)
   ````

12. [`hc/api/models.py:1365`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L1365) · sha256 `bb080ffc20f8`

   ````python
       owner = models.ForeignKey(Check, models.CASCADE)
   ````

13. [`README.md:278-285`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/README.md#L278-L285) · sha256 `1c675393c109`

   ````
   * Remove old objects from external object storage. When an user removes
     a check, removes a project, or closes their account, Healthchecks
     does not remove the associated objects from the external object
     storage on the fly. Instead, you should run `pruneobjects` occasionally
     (for example, once a month). This command first takes an inventory
     of all checks in the database, and then iterates over top-level
     keys in the object storage bucket, and deletes any that don't also
     exist in the database.
   ````

14. [`hc/api/management/commands/pruneobjects.py:21-44`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/management/commands/pruneobjects.py#L21-L44) · sha256 `f788a964bcbc`

   ````python
           existing = set(map(str, Check.objects.values_list("code", flat=True)))
   
           c = client()
           delete_list = []
           for obj in c.list_objects(settings.S3_BUCKET):
               try:
                   UUID(obj.object_name[:-1])
               except ValueError:
                   continue
   
               if obj.object_name[:-1] not in existing:
                   delete_list.append(obj.object_name)
   
           print(f"Staged for deletion: {len(delete_list)}")
           for prefix in delete_list:
               print(f"Deleting {prefix}")
               q = c.list_objects(settings.S3_BUCKET, prefix)
               delete_objs = [DeleteObject(obj.object_name) for obj in q]
               if delete_objs:
                   errors = c.remove_objects(settings.S3_BUCKET, delete_objs)
                   for e in errors:
                       print("remove_objects error: ", e)
   
           return "Done!"
   ````

15. [`hc/settings.py:187-200`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L187-L200) · sha256 `75d758e08055`

   ````python
   LOGGING = {
       "version": 1,
       "disable_existing_loggers": False,
       "handlers": {
           "db": {
               "level": "DEBUG",
               "class": "hc.logs.Handler",
           },
       },
       "loggers": {
           "django.request": {"level": "ERROR", "handlers": ["db"]},
           "hc": {"level": "DEBUG", "handlers": ["db"]},
       },
   }
   ````

16. [`hc/logs/__init__.py:21-27`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/logs/__init__.py#L21-L27) · sha256 `de1079e131d4`

   ````python
               Record.objects.create(
                   host=socket.gethostname(),
                   name=record.name,
                   level=record.levelno,
                   message=record.getMessage(),
                   traceback=traceback,
               )
   ````

17. [`hc/accounts/views.py:738`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L738) · sha256 `6819913ad894`

   ````python
               logger.exception("CreateHelper.verify failed, form: %s", form.cleaned_data)
   ````

18. Searched and found nothing: no line matches `/\.delete\(/i` in `hc/logs/**/*.py` (11 file(s) searched by the validator).

19. Searched and found nothing: no line matches `/pruneobjects/i` in `docker/run.sh`, `docker/docker-compose.yml`, `docker/Dockerfile`, `.github/workflows/*.yml` (7 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Soft delete only: ruled out. `close` and `pruneusers` call user.delete(); no deleted_at / is_deleted flag is used for accounts. (UserAdmin 'deactivate' in hc/accounts/admin.py sets is_active=False but is not the deletion path.)
- A model that references User without CASCADE (SET_NULL / PROTECT / DO_NOTHING): searched hc/*/models.py, found none; all 12 relations are models.CASCADE.
- Object storage: looked for a call to remove S3 objects from the account, project or check deletion code. Found none; `remove_objects` is only called from Check.prune(). Only the operator-run `pruneobjects` command removes bodies of deleted checks, and no scheduler, entry point or CI job in the tree invokes it.
- Log table: looked for any deletion of hc.logs Record rows (hc/logs/**). Found none; the `sendlogs` help text says 'delete old entries' but the command only counts and emails.
- TokenBucket rows keyed by email or phone: values are salted SHA-1 hashes or numeric user ids, and `prunetokenbucket` deletes rows older than a day; not counted as a gap.
- Other sessions of a closed account: `close` flushes only the current session; django_session rows hold a user id, not personal data, so not counted as a gap.
- Subscription.cancel() is an empty stub ('FIXME'), so any customer record at an external payment provider is not deleted by code in this tree; that provider is outside the repository.
- A self-service or API path to delete data of a tenant other than account closure: `remove_project` deletes a project and its checks (database only, same S3 gap).

**What an auditor samples.** An auditor typically asks for the deletion procedure and for a sample of completed deletion requests.

<a id="dat-002"></a>
### DAT-002 · Retention limits are enforced on stored data

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: C1.2, P4.2 · ISO 27001: A.8.10

<details><summary>Why these controls</summary>

- SOC 2 C1.2: The criterion covers disposing of confidential information once it is no longer needed.
- SOC 2 P4.2: The criterion covers retaining personal information only as long as its purpose requires.
- ISO 27001 A.8.10: Information deletion: information is not kept longer than required.

</details>

**Finding.** Retention is enforced in code for some stores and not for others. Check.prune() in hc/api/models.py runs on every 100th ping and deletes pings beyond the owner's ping_log_limit (default 100), their S3 bodies, older notifications, and flips older than 93 days. The other clean-ups (`pruneusers`, `prunetokenbucket`, `pruneobjects`) are management commands that an operator must run; docker/run.sh starts only sendalerts, sendreports, smtpd and gunicorn, and no schedule for them is in the tree. Two stores that accumulate data have no limit at all: the `logs_record` table written by the hc.logs handler, and the database-backed Django session table (no `clearsessions` call). The fail criteria are not met because clean-up exists for some stores, and the pass criteria are not met for every store, so the result is partial. No infrastructure code (*.tf) is in the tree, so bucket lifecycle rules cannot be read.

**Evidence**

1. [`hc/api/models.py:571-603`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L571-L603) · sha256 `091fc290fd79`

   ````python
           # Every 100 received pings, prune old pings and notifications:
           if self.n_pings % 100 == 0:
               self.prune()
   
       def prune(self, wait: bool = False) -> None:
           """Remove old pings and notifications."""
   
           threshold = self.n_pings - self.project.owner_profile.ping_log_limit
   
           # Remove ping bodies from object storage
           if settings.S3_BUCKET:
               remove_objects(str(self.code), threshold, wait=wait)
   
           # Remove ping objects from db
           self.ping_set.filter(n__lte=threshold).delete()
   
           try:
               # Important: sort by "created", not by "id". Sorting by id
               # may cause Postgres to use the "api_ping_pkey" index, and scan
               # a huge number of rows.
               ping = self.ping_set.earliest("created")
   
               # Delete notifications older than the oldest retained ping
               self.notification_set.filter(created__lt=ping.created).delete()
   
               # Delete flips older than the oldest retained ping *and*
               # older than 93 days. We need ~3 months of flips for calculating
               # downtime statistics. The precise requirement is
               # "we need the current month and full two previous months of data".
               # We could calculate this precisely, but 3*31 is close enough and
               # much simpler.
               flip_threshold = min(ping.created, now() - td(days=93))
               self.flip_set.filter(created__lt=flip_threshold).delete()
   ````

2. [`hc/accounts/models.py:89`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/models.py#L89) · sha256 `4afd2b83a9e6`

   ````python
       ping_log_limit = models.IntegerField(default=100)
   ````

3. [`hc/lib/s3.py:120-128`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/lib/s3.py#L120-L128) · sha256 `27d1006f2492`

   ````python
   def _remove_objects(code: UUID, upto_n: int) -> None:
       assert settings.S3_BUCKET
       if upto_n <= 0:
           return
   
       prefix = f"{code}/"
       start_after = prefix + enc(upto_n + 1)
       q = client().list_objects(settings.S3_BUCKET, prefix, start_after=start_after)
       delete_objs = [DeleteObject(obj.object_name) for obj in q]
   ````

4. [`hc/api/management/commands/prunetokenbucket.py:16-18`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/management/commands/prunetokenbucket.py#L16-L18) · sha256 `bdec70eee4f2`

   ````python
           day_ago = now() - td(days=1)
           q = TokenBucket.objects.filter(updated__lt=day_ago)
           n_pruned, _ = q.delete()
   ````

5. [`hc/accounts/management/commands/pruneusers.py:26-33`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/management/commands/pruneusers.py#L26-L33) · sha256 `0a26f54e87f3`

   ````python
           month_ago = now() - td(days=30)
   
           # Old accounts, never logged in, no team memberships
           q = User.objects.order_by("id")
           q = q.annotate(n_teams=Count("memberships"))
           q = q.filter(date_joined__lt=month_ago, last_login=None, n_teams=0)
   
           _n, summary = q.delete()
   ````

6. [`README.md:260-262`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/README.md#L260-L262) · sha256 `39baf1017f1b`

   ````
   Healthchecks also provides management commands for cleaning up
   `auth_user` (user accounts) and `api_tokenbucket` (rate limiting records) tables,
   and for removing stale objects from external object storage.
   ````

7. [`docker/run.sh:17-27`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/run.sh#L17-L27) · sha256 `87f14cbed11f`

   ````bash
   # Start sendalerts and sendreports as background processes
   ./manage.py sendalerts --skip-checks &
   ./manage.py sendreports --loop --skip-checks &
   
   # Start smtpd only if $SMTPD_PORT is set
   if [ ! -z $SMTPD_PORT ]; then
   	./manage.py smtpd --port $SMTPD_PORT &
   fi
   
   # Start the HTTP server
   gunicorn hc.wsgi:application &
   ````

8. [`hc/logs/management/commands/sendlogs.py:15-19`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/logs/management/commands/sendlogs.py#L15-L19) · sha256 `9d5cd567908b`

   ````python
       help = """Send notification to admins about new log events, delete old entries."""
   
       def handle(self, **options: Any) -> str:
           threshold = now() - td(hours=24)
           count = Record.objects.filter(created__gt=threshold).count()
   ````

9. [`hc/logs/models.py:18-24`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/logs/models.py#L18-L24) · sha256 `5aff96a5e9db`

   ````python
   class Record(models.Model):
       created = models.DateTimeField(default=now)
       host = models.CharField(max_length=50, blank=True)
       name = models.CharField(max_length=100)
       level = models.PositiveSmallIntegerField(choices=LEVELS)
       message = models.TextField()
       traceback = models.TextField()
   ````

10. Searched and found nothing: no line matches `/\.delete\(/i` in `hc/logs/**/*.py` (11 file(s) searched by the validator).

11. Searched and found nothing: no line matches `/prune|clearsessions|cron/i` in `docker/run.sh`, `docker/docker-compose.yml`, `docker/Dockerfile`, `.github/workflows/*.yml` (7 file(s) searched by the validator).

12. Searched and found nothing: no line matches `/clearsessions/i` in `**/*.py`, `**/*.sh`, `**/*.md`, `**/*.yml` (714 file(s) searched by the validator).

13. Searched and found nothing: no file matches `**/*.tf` (1283 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- Lifecycle or expiration rule on the S3 bucket: no Terraform or other infrastructure files in the tree; the bucket is named only by the S3_BUCKET environment variable. Cannot be read from the repository.
- A scheduler for the prune commands (cron file, systemd timer, compose service, CI schedule, loop in run.sh): looked in docker/ and .github/workflows/, found none. README.md tells the operator to run them.
- Retention for the hc.logs Record table: no delete, TTL or prune command exists; `sendlogs` claims to 'delete old entries' in its help text but does not.
- Expired session clean-up: django.contrib.sessions is installed with the default database backend and `clearsessions` is not referenced anywhere in the tree.
- Time-based limit on pings: retention of pings is count-based (ping_log_limit per check) and is triggered only when new pings arrive, so pings of a check that stops receiving pings are kept indefinitely. `prunepingsslow` applies the same count limit to all checks but is also operator-run.
- S3 bodies of deleted checks are kept until `pruneobjects` is run manually (README.md lines 278-285).
- Inactive accounts: `pruneusers` removes never-logged-in accounts after 30 days and accounts 30 days after an inactivity notice; operator-run, not scheduled in the tree.

**What an auditor samples.** An auditor typically asks for the retention schedule and for the settings or jobs that enforce it.

<a id="dat-003"></a>
### DAT-003 · Non-production environments do not use production data

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.33, A.8.11

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion's points of focus include protecting confidential and personal information during development and testing.
- ISO 27001 A.8.33: Test information: information used for testing is selected and protected.
- ISO 27001 A.8.11: Data masking: data is masked where real values are not needed.

</details>

**Finding.** The only non-production data source the tree shows is the test suite: hc/test.py builds its users inline with invented values (alice@example.org, bob@example.org, charlie@example.org), and .github/workflows/tests.yml runs `manage.py test` against databases started fresh in the runner. There are no seed scripts, fixtures or factories, and no script or job that dumps or restores a production database. However README.md (and templates/docs/self_hosted.md) advises operators to try the prune commands 'on a copy of your database, not on the live database', with no masking step; the tree does not say where that copy lives or who can reach it. With no seed data or environment tooling, and one document that points to an unmasked production copy, the origin of non-production data outside the tests cannot be settled.

**Evidence**

1. [`hc/test.py:30-33`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/test.py#L30-L33) · sha256 `b4a5578ae260`

   ````python
           # Alice is a normal user for tests. Alice has team access enabled.
           self.alice = User(username="alice", email="alice@example.org")
           self.alice.set_password("password")
           self.alice.save()
   ````

2. [`hc/test.py:45-47`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/test.py#L45-L47) · sha256 `360e05c90f92`

   ````python
           self.bob = User(username="bob", email="bob@example.org")
           self.bob.set_password("password")
           self.bob.save()
   ````

3. [`hc/test.py:61-63`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/test.py#L61-L63) · sha256 `d6e41b238022`

   ````python
           self.charlie = User(username="charlie", email="charlie@example.org")
           self.charlie.set_password("password")
           self.charlie.save()
   ````

4. [`.github/workflows/tests.yml:53-59`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L53-L59) · sha256 `dff80fb9fd82`

   ````yaml
               - name: Run Tests
                 env:
                     DB: ${{ matrix.db }}
                     DB_USER: ${{ matrix.db_user }}
                     DB_PASSWORD: ${{ matrix.db_password }}
                     SECRET_KEY: dummy-key
                 run: python manage.py test
   ````

5. [`README.md:291-294`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/README.md#L291-L294) · sha256 `960fb515f8d7`

   ````
   When you first try these commands on your data, it is a good idea to
   test them on a copy of your database, not on the live database right away.
   In a production setup, you should also have regular, automated database
   backups set up.
   ````

6. [`templates/docs/self_hosted.md:200-202`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/templates/docs/self_hosted.md#L200-L202) · sha256 `d0645727f0b4`

   ````
   When you first try these commands on your data, it is a good idea to
   test them on a copy of your database, not on the live database right away.
   In a production setup, you will want to run these commands regularly, as well as
   ````

7. Searched and found nothing: no file matches `**/seed*`, `**/seeds/**`, `**/fixtures/**`, `**/factories/**`, `**/testdata/**`, `**/*.fixture.*`, `**/mock*/**` (1283 file(s) in the repository, checked by the validator).

8. Searched and found nothing: no line matches `/pg_restore|mysqldump|mongodump|loaddata|dumpdata/i` in `**/*.py`, `**/*.sh`, `**/*.yml`, `docker/*` (676 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Seed scripts, fixtures, factories, testdata directories: none exist (collector globs re-run).
- Scripts or CI jobs that dump, restore, snapshot or sync a production database into another environment: none found in *.py, *.sh, workflows or docker/.
- The `pg_dump` match in templates/docs/bash.md is a user-facing example of a monitored backup job ('somedb'), not tooling for this application; ruled out.
- The `mask_*` matches in hc/front/templatetags/hc_extras.py mask API keys and phone numbers for display; they are not a data anonymisation step.
- Staging or development environment definitions: docker/docker-compose.yml starts an empty postgres volume; no staging configuration or data-loading step exists in the tree.
- Real personal data in test code: test users use example.org addresses; no data files (*.sql, *.csv, *.dump) are in the tree. search.db at the repository root is a binary file whose content was not examined (it is produced by the populate_searchdb docs command).
- README.md lines 291-292 recommend testing prune commands on a copy of the live database without mentioning masking; this is advice to self-hosting operators, not an executed procedure.

**What an auditor samples.** An auditor typically asks what data is used in test environments and how production data is kept out or masked.

<a id="inf-001"></a>
### INF-001 · IAM policies in infrastructure code follow least privilege

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.2, A.8.3 · FedRAMP 20x: KSI-IAM-ELP

<details><summary>Why these controls</summary>

- SOC 2 CC6.3: The criterion covers authorizing access based on roles with consideration of least privilege.
- SOC 2 CC6.1: The criterion covers logical access security over infrastructure.
- ISO 27001 A.8.2: Privileged access rights: privileged rights are restricted and allocated narrowly.
- ISO 27001 A.8.3: Information access restriction: access by workloads is limited to what they need.
- FedRAMP 20x KSI-IAM-ELP: The indicator asks that each user or device can reach only the resources it needs; least-privilege IAM policies in infrastructure code enforce that for cloud identities.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for the list of roles with administrative rights and the justification for each.

<a id="inf-002"></a>
### INF-002 · Object storage is not publicly accessible

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.3 · FedRAMP 20x: KSI-SVC-SIN

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers restricting logical access to protected information assets.
- SOC 2 CC6.6: The criterion covers protection against threats from outside the system boundary.
- ISO 27001 A.8.3: Information access restriction: stored information is not available to unauthorized parties.
- FedRAMP 20x KSI-SVC-SIN: The indicator asks that information is secured from unwanted access; blocking public access to object storage is such a safeguard.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for the access settings of each storage bucket, as configuration or as output of a cloud posture tool.

<a id="inf-003"></a>
### INF-003 · Network access to data stores and administration ports is restricted

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC6.6, CC6.1 · ISO 27001: A.8.20, A.8.22 · FedRAMP 20x: KSI-CNA-RNT

<details><summary>Why these controls</summary>

- SOC 2 CC6.6: The criterion covers logical access security measures against threats from outside the system boundary.
- SOC 2 CC6.1: The criterion's points of focus include network segmentation and managing points of access.
- ISO 27001 A.8.20: Networks security: networks are controlled to protect the systems on them.
- ISO 27001 A.8.22: Segregation of networks: data stores are separated from public networks.
- FedRAMP 20x KSI-CNA-RNT: The indicator asks that resources are configured to limit inbound and outbound network traffic; firewall rules on data stores and administration ports are that configuration.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for a network diagram and the firewall rules for production data stores.

<a id="inf-004"></a>
### INF-004 · Infrastructure state is stored remotely, encrypted and locked

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.9

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers protecting information assets; infrastructure state holds resource details and often secrets.
- ISO 27001 A.8.9: Configuration management: configuration records are stored and protected from unauthorized change.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks where infrastructure state is kept and who can read or change it.

<a id="log-003"></a>
### LOG-003 · Cloud audit logging is enabled in infrastructure code

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.15 · FedRAMP 20x: KSI-CMT-LMC, KSI-MLA-OSM

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers monitoring infrastructure for anomalies; an audit trail is the record that monitoring reads.
- ISO 27001 A.8.15: Logging: activity on infrastructure is recorded and the records are protected.
- FedRAMP 20x KSI-CMT-LMC: The indicator asks that modifications to the service are logged and monitored; cloud audit logging records changes to cloud resources.
- FedRAMP 20x KSI-MLA-OSM: The indicator asks for centralized, tamper-resistant logging of events and changes; a cloud audit trail with integrity protection is part of that capability.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for the audit trail configuration of each cloud account and for evidence that the logs cannot be altered.

<a id="log-004"></a>
### LOG-004 · Alerts are defined for security and availability signals

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.16 · FedRAMP 20x: KSI-MLA-RVL

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers monitoring system components and analysing anomalies; alerts are how anomalies reach a person.
- ISO 27001 A.8.16: Monitoring activities: systems are monitored for anomalous behaviour and action is taken.
- FedRAMP 20x KSI-MLA-RVL: The indicator asks that logs are reviewed persistently; alert rules defined in code are automated review of the signals they cover.

</details>

**Finding.** The tree holds no alert rule, alarm or monitor resource: there is no Terraform, and docker/docker-compose.yml and the GitHub workflows define no alerting. The only notification path is Django's default error email to ADMINS, which hc/settings.py reads from an environment variable and which is unset in the tree, and README.md tells operators to configure ADMINS/SERVER_EMAIL and to consider Sentry themselves. The repository ships a self-hosted application and a sample compose file rather than a production deployment, so whether alerts exist depends on configuration outside the repository.

**Evidence**

1. [`hc/settings.py:76-77`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L76-L77) · sha256 `f68df3cb1298`

   ````python
   if admins := os.getenv("ADMINS"):
       ADMINS = admins.split(",")
   ````

2. [`README.md:547-552`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/README.md#L547-L552) · sha256 `7bd0bbd0ab35`

   ````
     * Server Errors. When DEBUG=False, Django will not show detailed error pages, and
       will not print exception tracebacks to standard output. To receive exception
       tracebacks in email, review and edit the
       [ADMINS](https://docs.djangoproject.com/en/6.1/ref/settings/#admins) and
       [SERVER_EMAIL](https://docs.djangoproject.com/en/6.1/ref/settings/#server-email)
       settings. Consider setting up exception logging with [Sentry](https://sentry.io/for/django/).
   ````

3. [`hc/settings.py:187-200`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L187-L200) · sha256 `75d758e08055`

   ````python
   LOGGING = {
       "version": 1,
       "disable_existing_loggers": False,
       "handlers": {
           "db": {
               "level": "DEBUG",
               "class": "hc.logs.Handler",
           },
       },
       "loggers": {
           "django.request": {"level": "ERROR", "handlers": ["db"]},
           "hc": {"level": "DEBUG", "handlers": ["db"]},
       },
   }
   ````

4. Searched and found nothing: no file matches `**/*.tf` (1283 file(s) in the repository, checked by the validator).

5. Searched and found nothing: no line matches `/alert:|PrometheusRule|alertmanager|sentry|pagerduty|datadog|cloudwatch/i` in `docker/**/*.{yml,yaml}`, `.github/**/*.{yml,yaml}` (6 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- Cloud alarm / alert policy resources (Terraform, CloudFormation, Helm, Kubernetes manifests): none in the tree.
- Prometheus alert rules or Alertmanager config: none; hc/integrations/prometheus is a product feature that exports customers' check status, not monitoring of this service.
- Monitoring client libraries (sentry, datadog, newrelic, rollbar) in requirements or code: none; README only suggests Sentry.
- STATSD_HOST in hc/settings.py enables metric emission to an external statsd host; no rules on those metrics are in the tree.
- Explicit mail_admins / AdminEmailHandler configuration in settings.LOGGING: none; only Django's default applies and only when ADMINS is supplied by the environment.
- A security-signal alert (failed logins, admin actions): none found.
- hc/api/management/commands/sendalerts.py sends the product's own check notifications to customers, not operational alerts about the service.

**What an auditor samples.** An auditor typically asks for the alert definitions, who receives them, and a sample of alerts with their follow-up.

<a id="log-005"></a>
### LOG-005 · Log retention is defined

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC7.2 · ISO 27001: A.8.15

<details><summary>Why these controls</summary>

- SOC 2 CC7.2: The criterion covers analysing anomalies to determine whether they are security events; that analysis needs logs kept long enough.
- ISO 27001 A.8.15: Logging: logs are stored and kept for a defined period.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks for the log retention policy and for the settings that implement it.

<a id="sdl-003"></a>
### SDL-003 · Production and non-production environments are separate

**Inconclusive** · reviewer: inconclusive · independent verifier: not run  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.31

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing changes before implementation; a separate environment is where that testing can happen without touching production.
- ISO 27001 A.8.31: Separation of development, test and production environments.

</details>

**Finding.** The tree contains no infrastructure code and defines no named environments: the only deployment artefact is `docker/docker-compose.yml`, a single self-hosting stack with one Postgres service configured from one `.env` file. `hc/settings.py` selects the database purely from environment variables, so which data stores a production or a staging instance uses is decided outside the repository. The CI test job does run against databases started on the runner with a dummy `SECRET_KEY`, which shows where automated tests run, but no production environment is defined in the tree to compare it with, so neither separation nor sharing can be shown.

**Evidence**

1. [`docker/docker-compose.yml:4-20`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/docker-compose.yml#L4-L20) · sha256 `6d0acb2ac35a`

   ````yaml
   services:
     db:
       image: postgres:16
       volumes:
         - db-data:/var/lib/postgresql/data
       environment:
         - POSTGRES_DB=$DB_NAME
         - POSTGRES_PASSWORD=$DB_PASSWORD
     web:
       build:
           context: ..
           dockerfile: docker/Dockerfile
       # To use a pre-built image, remove the above "build" section
       # and uncomment the following line:
       # image: healthchecks/healthchecks:latest
       env_file:
           - .env
   ````

2. [`hc/settings.py:221-229`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L221-L229) · sha256 `df02884c2372`

   ````python
   if os.getenv("DB") == "postgres":
       DATABASES = {
           "default": {
               "ENGINE": "django.db.backends.postgresql",
               "HOST": os.getenv("DB_HOST", ""),
               "PORT": os.getenv("DB_PORT", ""),
               "NAME": os.getenv("DB_NAME", "hc"),
               "USER": os.getenv("DB_USER", "postgres"),
               "PASSWORD": envsecret("DB_PASSWORD", ""),
   ````

3. [`.github/workflows/tests.yml:53-59`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L53-L59) · sha256 `dff80fb9fd82`

   ````yaml
               - name: Run Tests
                 env:
                     DB: ${{ matrix.db }}
                     DB_USER: ${{ matrix.db_user }}
                     DB_PASSWORD: ${{ matrix.db_password }}
                     SECRET_KEY: dummy-key
                 run: python manage.py test
   ````

4. Searched and found nothing: no file matches `**/*.tf`, `**/*.tfvars`, `**/environments/**`, `**/envs/**`, `**/overlays/**`, `**/values-*.yml`, `**/values-*.yaml` (1283 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- Terraform, tfvars, Helm values, Kustomize overlays, environments/ or envs/ directories: none exist.
- A second compose file or env file for staging/production (docker-compose.*.yml, .env.production, .env.staging): only docker/docker-compose.yml and docker/.env.example exist.
- Deployment workflows naming environments: publish_docker_image.yml only pushes an image to Docker Hub on release; no workflow deploys to any environment.
- Non-production configuration pointing at a production database or bucket (the fail condition): nothing found; docker/.env.example uses the compose-local `db` host and leaves S3 settings empty.
- Settings modules per environment (settings_prod.py, settings_staging.py): none; only hc/settings.py plus an optional hc/local_settings.py that is not in the tree.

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

**Finding.** The application side is in place: hc/settings.py reads every credential through envsecret(), which takes the value from an environment variable or from a file path given in <NAME>_FILE, and no populated environment or secrets file is committed. The only deployment configuration in the tree, docker/docker-compose.yml, injects the environment from a local docker/.env file that is gitignored and that the operator creates by copying docker/.env.example. Nothing in the tree references a secret manager or managed credentials, and there is no infrastructure code, so where a production environment gets its values cannot be read from the repository.

**Evidence**

1. [`hc/settings.py:49-66`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L49-L66) · sha256 `ee42ae68ec86`

   ````python
   def envsecret(s: str, default: str | None = None) -> str | None:
       """Load a secret from an environment variable or from the filesystem.
   
       This function either reads the secret from a file (if s + "_FILE" environment
       variable has a non-empty value), or calls os.getenv().
   
       """
   
       if secret_path := os.getenv(s + "_FILE"):
           p = Path(secret_path)
           if not p.is_file():
               # If the _FILE env var has a non-empty value then the value *must*
               # be a path to a readable file. If we cannot access the file then we
               # fail loudly
               raise ImproperlyConfigured(f"Error reading {s}_FILE ({secret_path})")
           return p.read_text().strip()
   
       return os.getenv(s, default)
   ````

2. [`hc/settings.py:229`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L229) · sha256 `07f46449241f`

   ````python
               "PASSWORD": envsecret("DB_PASSWORD", ""),
   ````

3. [`docker/docker-compose.yml:9-11`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/docker-compose.yml#L9-L11) · sha256 `d59510c77335`

   ````yaml
       environment:
         - POSTGRES_DB=$DB_NAME
         - POSTGRES_PASSWORD=$DB_PASSWORD
   ````

4. [`docker/docker-compose.yml:19-20`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/docker-compose.yml#L19-L20) · sha256 `7daf2e0721a8`

   ````yaml
       env_file:
           - .env
   ````

5. [`.gitignore:4`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.gitignore#L4) · sha256 `e9cbb0224c4a`

   ````
   .env
   ````

6. [`docker/README.md:12`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/README.md#L12) · sha256 `1ae45e8009ab`

   ````
   * Copy `/docker/.env.example` to `/docker/.env` and add your configuration in it.
   ````

7. Searched and found nothing: no file matches `**/.env`, `**/.env.production`, `**/.env.prod`, `**/secrets.yml`, `**/secrets.yaml`, `**/secrets.json`, `**/*.tfvars` (1283 file(s) in the repository, checked by the validator).

8. Searched and found nothing: no file matches `**/*.tf` (1283 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- Secret manager references (AWS Secrets Manager/SSM, GCP Secret Manager, Azure Key Vault, Vault, secretKeyRef, external-secrets, sops, doppler): none in any YAML, JSON, Python or Terraform file.
- Infrastructure or deployment manifests beyond docker-compose (Terraform, Kubernetes, Helm, Ansible): none in the tree; the only YAML files are the four GitHub workflows, FUNDING.yml and docker/docker-compose.yml.
- Docker secrets: envsecret() supports <NAME>_FILE paths, but docker-compose.yml declares no secrets: section, so the mechanism is available and not wired up in the tree.
- Committed production values: docker/.env.example holds only placeholders and empty values; hc/local_settings.py (an optional override imported at hc/settings.py line 452-453) is gitignored and not present, and docker/Dockerfile removes it from the image.
- METRICS_KEY is read with plain os.getenv rather than envsecret (hc/settings.py line 70); still an environment read, with no committed value.

**What an auditor samples.** An auditor typically asks where secrets are stored, who can read them, and how they are rotated.

<a id="vul-003"></a>
### VUL-003 · Infrastructure code is scanned for misconfiguration

**Inconclusive** · reviewer: not run · independent verifier: not run  
Controls: SOC 2: CC7.1 · ISO 27001: A.8.9, A.8.8 · FedRAMP 20x: KSI-MLA-EVC

<details><summary>Why these controls</summary>

- SOC 2 CC7.1: The criterion covers detecting changes to configurations that introduce new vulnerabilities.
- ISO 27001 A.8.9: Configuration management: security configurations are defined and checked.
- ISO 27001 A.8.8: Management of technical vulnerabilities: weaknesses in configuration are identified.
- FedRAMP 20x KSI-MLA-EVC: The indicator asks that configuration, especially infrastructure as code, is evaluated and tested persistently; a misconfiguration scanner in CI does this.

</details>

**Finding.** The repository contains no Terraform, so this setting cannot be read from source. CloudFormation, Pulumi, and Kubernetes manifests are not covered by this check yet.

> Not sent to a reviewer: the check does not apply to the detected stack.

**What an auditor samples.** An auditor typically asks how infrastructure configuration is checked against a baseline and for a sample of scan results.

<a id="acc-001"></a>
### ACC-001 · Every non-public route requires authentication

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.5, A.8.3 · FedRAMP 20x: KSI-IAM-ELP

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers logical access security over protected information assets, including identifying and authenticating users before access.
- ISO 27001 A.8.5: Secure authentication: users are authenticated before they reach the application's data.
- ISO 27001 A.8.3: Information access restriction: access to information through the application is limited to authorized users.
- FedRAMP 20x KSI-IAM-ELP: The indicator asks that each user can reach only the resources they need; a route that serves data without authentication gives access to anyone.

</details>

**Finding.** hc/urls.py mounts the Django admin plus 35 urlconfs and there is no global auth middleware, so each routed view was traced. Every view that serves or changes project, check, channel or account data either carries @login_required, carries the API-key decorators authorize/authorize_read in hc/api/decorators.py (401 on a missing or wrong key; the undecorated dispatchers checks and single only delegate to decorated functions), or rejects inline (front status, status_single, log_events return 403 and index redirects when request.user is not authenticated; api metrics and prometheus metrics require a key). The remaining undecorated routes are public by evident design: login, signup and 2FA steps, docs, help and preview pages, the health/status probes, and capability or signed-link endpoints (ping URLs, badges, email verify and unsubscribe links, bounce and delivery-status callbacks) that act only when the request carries the matching secret or signature.

**Evidence**

1. [`hc/urls.py:15-21`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/urls.py#L15-L21) · sha256 `97be8472b115`

   ````python
   urlpatterns = [
       path(f"{prefix}admin/login/", accounts_views.login),
       path(f"{prefix}admin/", admin.site.urls),
       path(prefix, include("hc.accounts.urls")),
       path(prefix, include("hc.api.urls")),
       path(prefix, include("hc.front.urls")),
       path(prefix, include("hc.payments.urls")),
   ````

2. [`hc/api/decorators.py:56-61`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/decorators.py#L56-L61) · sha256 `922bfc4d9946`

   ````python
           if len(api_key) != 32:
               return error("missing api key", 401)
   
           project = Project.objects.for_api_key(api_key, accept_rw=True, accept_ro=False)
           if project is None:
               return error("wrong api key", 401)
   ````

3. [`hc/api/decorators.py:79-84`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/decorators.py#L79-L84) · sha256 `fbe50f49d926`

   ````python
           if len(api_key) != 32:
               return error("missing api key", 401)
   
           project = Project.objects.for_api_key(api_key, accept_rw=True, accept_ro=True)
           if project is None:
               return error("wrong api key", 401)
   ````

4. [`hc/front/views.py:317-319`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L317-L319) · sha256 `ba7b09d4ae19`

   ````python
   def status(request: HttpRequest, code: UUID) -> HttpResponse:
       if not request.user.is_authenticated:
           return HttpResponseForbidden()
   ````

5. [`hc/front/views.py:386-388`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L386-L388) · sha256 `5bd1f504e911`

   ````python
   def index(request: HttpRequest) -> HttpResponse:
       if not request.user.is_authenticated:
           return redirect("hc-login")
   ````

6. [`hc/front/views.py:1128-1130`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L1128-L1130) · sha256 `5215143d2d7a`

   ````python
   def status_single(request: HttpRequest, code: UUID) -> HttpResponse:
       if not request.user.is_authenticated:
           return HttpResponseForbidden()
   ````

7. [`hc/front/views.py:1404-1406`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L1404-L1406) · sha256 `2a5577a4f0cb`

   ````python
   def log_events(request: HttpRequest, code: UUID) -> HttpResponse:
       if not request.user.is_authenticated:
           return HttpResponseForbidden()
   ````

8. [`hc/api/views.py:877-883`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L877-L883) · sha256 `3cae98252ff1`

   ````python
   def metrics(request: HttpRequest) -> HttpResponse:
       if not settings.METRICS_KEY:
           return HttpResponseForbidden()
   
       key = request.headers.get("X-Metrics-Key")
       if key != settings.METRICS_KEY:
           return HttpResponseForbidden()
   ````

9. [`hc/integrations/prometheus/views.py:47-52`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/prometheus/views.py#L47-L52) · sha256 `47d673089cc1`

   ````python
       if len(key) != 32:
           return HttpResponseBadRequest()
   
       project = Project.objects.for_api_key(key, accept_rw=False, accept_ro=True)
       if project is None:
           return HttpResponseForbidden()
   ````

10. [`hc/api/views.py:761-762`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L761-L762) · sha256 `87f9a256444a`

   ````python
       if not check_signature(badge_key, tag, signature):
           return HttpResponseNotFound()
   ````

11. [`hc/api/views.py:908-913`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L908-L913) · sha256 `107054337eb8`

   ````python
       try:
           unsigned = unsign_bounce_id(to_local, max_age=3600 * 48)
       except BadSignature:
           # If the signature is invalid or expired return HTTP 200 so the other party
           # doesn't retry over and over again-
           return HttpResponse("OK (bad signature)")
   ````

12. [`hc/accounts/views.py:631-635`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L631-L635) · sha256 `7fb0e11b2abb`

   ````python
   def change_email_verify(request: HttpRequest, signed_payload: str) -> HttpResponse:
       try:
           payload = TimestampSigner().unsign_object(signed_payload, max_age=900)
       except BadSignature:
           return render(request, "bad_link.html")
   ````

13. [`hc/accounts/views.py:647-652`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L647-L652) · sha256 `464aaee5d4af`

   ````python
       signer = TimestampSigner(salt="reports")
       # First, check the signature without looking at the timestamp:
       try:
           username = signer.unsign(signed_username)
       except BadSignature:
           return render(request, "bad_link.html")
   ````

14. [`hc/integrations/email/views.py:75-82`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/email/views.py#L75-L82) · sha256 `b1eefb4687d9`

   ````python
   def verify(request: HttpRequest, code: UUID, token: str) -> HttpResponse:
       channel = get_object_or_404(Channel, code=code)
       if channel.make_token() == token:
           channel.email_verified = True
           channel.save()
           return render(request, "front/verify_email_success.html")
   
       return render(request, "bad_link.html")
   ````

15. [`hc/integrations/telegram/views.py:61-64`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/telegram/views.py#L61-L64) · sha256 `e651654dfbf5`

   ````python
       if settings.TELEGRAM_WEBHOOK_TOKEN:
           t = request.headers.get("X-Telegram-Bot-Api-Secret-Token")
           if t != settings.TELEGRAM_WEBHOOK_TOKEN:
               return HttpResponseForbidden()
   ````

**Looked for and not found, or ruled out**

- Statically listed every view referenced from every urls.py and its decorators; the only routed views without login_required/authorize/authorize_read are the ones named in the rationale, and each was read.
- hc/api/views.py notification_status (POST /api/v*/notifications/<uuid>/status) is an unsigned delivery-status webhook: it can set a channel's last_error and disabled flag for anyone who knows a notification's random UUID less than one hour old. It does not verify a provider signature (for example Twilio's). Treated as public by design because the UUID acts as a short-lived bearer secret; a stricter reading of 'signed webhooks' would fail this route.
- Ping endpoints (/ping/<uuid>, /ping/<ping_key>/<slug>) change check state without a session or API key; the UUID or ping key in the URL is the only secret. This is the product's ingestion interface.
- hc/integrations/telegram/views.py telegram_bot checks the X-Telegram-Bot-Api-Secret-Token header only when TELEGRAM_WEBHOOK_TOKEN is set; without it the webhook is open, but it serves no stored data (it sends an invite to the chat named in the request).
- Looked for a custom AdminSite, get_urls overrides or extra urlpatterns outside urls.py: none found. The Django admin's own staff check is framework code outside the repository.
- Integration *_form helpers without decorators (email_form, group_form, ntfy_form, signal_form, sms_form, webhook_form, whatsapp_form) are not routed; they are reached only through login-protected add views or front edit_channel.
- hc/api/middleware.py answers /health with 'OK' before authentication; it returns no data.
- When REMOTE_USER_HEADER is set, CustomHeaderMiddleware trusts an email header from a fronting web server; that proxy's configuration is not in the repository. It is off by default.

**Independent verification (upheld).** I enumerated every urlconf included from hc/urls.py and parsed all views.py files for routed view functions lacking login_required/authorize/authorize_read, then read each undecorated one. The API dispatchers checks and single delegate only to decorated functions, the front status/status_single/log_events/index views reject or redirect anonymous users inline, both metrics endpoints require a key, and the remaining undecorated routes (login/signup/2FA steps, docs, schedule previews, tv dashboard shell, help pages, pricing placeholder, health probes) return no project or account data. The capability endpoints (ping, badges, email verify/unsubscribe, bounces) check an unguessable key or HMAC/signature before acting. Two weaker spots do not meet the fail criteria as I read them but are worth noting: notification_status changes channel state (last_error, disabled) on an unsigned POST gated only by an unguessable notification UUID less than one hour old, and telegram_bot skips its secret-token check when TELEGRAM_WEBHOOK_TOKEN is unset (it touches no stored non-public data). I found no route serving or changing non-public data without a credential or secret.

1. [`hc/api/views.py:431-432`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L431-L432) · sha256 `947b13ea7aa2`

   ````python
   @authorize_read
   def get_checks(request: ApiRequest) -> JsonResponse | HttpResponseBadRequest:
   ````

2. [`hc/api/views.py:460-461`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L460-L461) · sha256 `f8a03b1ce69b`

   ````python
   @authorize
   def create_check(request: ApiRequest) -> HttpResponse:
   ````

3. [`hc/api/views.py:521-522`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L521-L522) · sha256 `3d37b4755265`

   ````python
   @authorize
   def update_check(request: ApiRequest, code: UUID) -> HttpResponse:
   ````

4. [`hc/api/views.py:542-543`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L542-L543) · sha256 `f47e45e515af`

   ````python
   @authorize
   def delete_check(request: ApiRequest, code: UUID) -> HttpResponse:
   ````

5. [`hc/api/views.py:838-847`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L838-L847) · sha256 `a7cea0037e02`

   ````python
   def notification_status(request: HttpRequest, code: UUID) -> HttpResponse:
       """Handle notification delivery status callbacks."""
   
       try:
           cutoff = now() - td(hours=1)
           notification = Notification.objects.get(code=code, created__gt=cutoff)
       except Notification.DoesNotExist:
           # If the notification does not exist, or is more than a hour old,
           # return HTTP 200 so the other party doesn't retry over and over again:
           return HttpResponse()
   ````

6. [`hc/front/views.py:441-442`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L441-L442) · sha256 `d3c42c72f17d`

   ````python
   def dashboard(request: HttpRequest) -> HttpResponse:
       return render(request, "front/dashboard.html", {})
   ````

7. [`hc/integrations/prometheus/views.py:41-43`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/prometheus/views.py#L41-L43) · sha256 `fa1ca1a29924`

   ````python
           key = request.headers.get("Authorization", "")
           if not key.startswith("Bearer "):
               return HttpResponse(status=401)
   ````

8. [`hc/front/decorators.py:17-20`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/decorators.py#L17-L20) · sha256 `252e7f54b04c`

   ````python
               if not getattr(settings, key):
                   return HttpResponse(status=404)
   
               return f(request, *args, **kwds)
   ````

**What an auditor samples.** An auditor typically asks how access to the application is restricted to authenticated users, then tests a sample of endpoints or reviews a penetration test report that did.

<a id="acc-002"></a>
### ACC-002 · Privileged routes enforce authorization

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.3, CC6.1 · ISO 27001: A.8.3, A.8.2 · FedRAMP 20x: KSI-IAM-ELP

<details><summary>Why these controls</summary>

- SOC 2 CC6.3: The criterion covers authorizing access to data and functions based on roles and responsibilities, with least privilege.
- SOC 2 CC6.1: The criterion covers restricting logical access to protected information assets.
- ISO 27001 A.8.3: Information access restriction: access to information and functions is restricted to those authorized.
- ISO 27001 A.8.2: Privileged access rights: privileged functions are restricted.
- FedRAMP 20x KSI-IAM-ELP: The indicator asks that each user can reach only the resources they need; role checks on privileged routes are how the application enforces that.

</details>

**Finding.** Session routes that take a check, channel or project code resolve it through _get_check_for_user, _get_channel_for_user or _get_project_for_user in hc/front/views.py, which return 404 unless the user is the project owner, a member or a superuser, and the _get_rw_* variants raise PermissionDenied for read-only members; the integration add views call _get_rw_project_for_user (add_prometheus, a read-only page, uses _get_project_for_user). hc/accounts/views.py project() gates key management on rw, team management on the manager role and ownership transfer on is_owner, and remove_project filters by owner=request.user. API views scope queries by request.project, which comes from the verified API key, and return 403 when check.project_id differs. signal_captcha requires is_superuser.

**Evidence**

1. [`hc/front/views.py:129-137`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L129-L137) · sha256 `46f5400d7c29`

   ````python
       check = get_object_or_404(q, code=code)
       if request.user.is_superuser:
           return check, True
   
       if request.user.id == check.project.owner_id:
           return check, True
   
       membership = get_object_or_404(Member, project=check.project, user=request.user)
       return check, membership.is_rw
   ````

2. [`hc/front/views.py:140-145`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L140-L145) · sha256 `6e2e1499eaf1`

   ````python
   def _get_rw_check_for_user(request: HttpRequest, code: UUID) -> Check:
       check, rw = _get_check_for_user(request, code)
       if not rw:
           raise PermissionDenied
   
       return check
   ````

3. [`hc/front/views.py:172-184`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L172-L184) · sha256 `ad3c1e52c7d4`

   ````python
   def _get_project_for_user(request: HttpRequest, code: UUID) -> tuple[Project, bool]:
       """Check access, return (project, rw) tuple."""
   
       project = get_object_or_404(Project, code=code)
       if request.user.is_superuser:
           return project, True
   
       if request.user.id == project.owner_id:
           return project, True
   
       membership = get_object_or_404(Member, project=project, user=request.user)
   
       return project, membership.is_rw
   ````

4. [`hc/front/views.py:350-352`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L350-L352) · sha256 `3ea175dcafd7`

   ````python
       channel = get_object_or_404(Channel, code=channel_code)
       if channel.project_id != check.project_id:
           return HttpResponseBadRequest()
   ````

5. [`hc/accounts/views.py:363-372`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L363-L372) · sha256 `a9ddae904b4e`

   ````python
       project = get_object_or_404(Project, code=code)
       is_owner = project.owner_id == request.user.id
   
       if request.user.is_superuser or is_owner:
           is_manager = True
           rw = True
       else:
           membership = get_object_or_404(Member, project=project, user=request.user)
           is_manager = membership.role == Member.Role.MANAGER
           rw = membership.is_rw
   ````

6. [`hc/accounts/views.py:413-415`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L413-L415) · sha256 `5146ec14fbe1`

   ````python
           elif "invite_team_member" in request.POST:
               if not is_manager:
                   return HttpResponseForbidden()
   ````

7. [`hc/accounts/views.py:472-474`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L472-L474) · sha256 `011775a808ad`

   ````python
           elif "transfer_project" in request.POST:
               if not is_owner:
                   return HttpResponseForbidden()
   ````

8. [`hc/accounts/views.py:711`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L711) · sha256 `d956b6bcddbe`

   ````python
       project = get_object_or_404(Project, code=code, owner=request.user)
   ````

9. [`hc/accounts/views.py:321-326`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L321-L326) · sha256 `80fecb1555ea`

   ````python
           try:
               project = Project.objects.get(
                   code=leave_form.cleaned_data["code"], member__user=request.user
               )
           except Project.DoesNotExist:
               return HttpResponseBadRequest()
   ````

10. [`hc/accounts/views.py:809-812`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L809-L812) · sha256 `c490dbb3c4c8`

   ````python
       try:
           credential = Credential.objects.get(user=request.user, code=code)
       except Credential.DoesNotExist:
           return HttpResponseBadRequest()
   ````

11. [`hc/api/views.py:504-506`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L504-L506) · sha256 `99871caf62c0`

   ````python
       check = get_object_or_404(Check, code=code)
       if check.project_id != request.project.id:
           return HttpResponseForbidden()
   ````

12. [`hc/api/views.py:546-548`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L546-L548) · sha256 `99871caf62c0`

   ````python
       check = get_object_or_404(Check, code=code)
       if check.project_id != request.project.id:
           return HttpResponseForbidden()
   ````

13. [`hc/api/views.py:619-621`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L619-L621) · sha256 `99871caf62c0`

   ````python
       check = get_object_or_404(Check, code=code)
       if check.project_id != request.project.id:
           return HttpResponseForbidden()
   ````

14. [`hc/api/views.py:347`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L347) · sha256 `64172124af8c`

   ````python
           available = list(Channel.objects.filter(project=check.project))
   ````

15. [`hc/integrations/signal/views.py:67-68`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/signal/views.py#L67-L68) · sha256 `4b2c806db6d1`

   ````python
       if not request.user.is_superuser:
           return HttpResponseForbidden()
   ````

**Looked for and not found, or ruled out**

- Checked every login_required view that takes an object code for a call to one of the access helpers; views without one (profile, notifications, appearance, projects_menu, uncloak, add_project, billing, oncalendar_preview, trello_settings, verify_signal_number) operate only on request.user / request.profile or on no stored data.
- hc/front/views.py send_test_notification uses _get_channel_for_user and ignores the rw flag, so a read-only project member can trigger a test notification and delete earlier test notification records. Membership is still enforced, so this is not an unauthorised route, but it is looser than the other write actions.
- OAuth completion views (discord, pd, pushbullet, slack add_complete; github select) take the project code from the session and still re-check it with _get_rw_project_for_user.
- API _update resolves channel identifiers only among Channel.objects.filter(project=check.project), so a key cannot attach another project's channels.
- Django admin (hc/urls.py admin/) relies on the framework's staff and model-permission checks; no custom admin views or permission overrides that widen access were found (hc/logs/admin.py only removes add/change).
- Superusers bypass project membership in the access helpers; this is an explicit role check, not a gap.

**Independent verification (upheld).** I enumerated every URL pattern in hc/urls.py and the included front, accounts, api, payments and 30 integration url modules, and traced each view that takes a check, channel or project identifier. All session views resolve the object through the membership helpers (or filter by owner=request.user / user=request.user), state-changing ones use the rw variants or an explicit rw, is_manager or is_owner test, and identifiers taken from POST bodies or the session (channels POST, transfer target, telegram and github project codes, group members) are re-checked against the caller's membership or the already-authorized project. API views derive the project from the API key and compare check.project_id to it, including flips and channel assignment; the metrics endpoints require a server key or a project read-only key, and unauthenticated callbacks (ping, badge, bounces, email verify/unsubscribe, notification status) are gated by signed or unguessable tokens rather than a client-supplied tenant id. I found no privileged route lacking a role, permission or ownership check. Two design points do not meet the fail criteria as I read them: read-only members may trigger send_test_notification (membership is still checked), and Django admin relies on the framework's is_staff gate.

1. [`hc/front/views.py:1214-1216`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L1214-L1216) · sha256 `b697d41c4bda`

   ````python
       if request.method == "POST":
           if not rw:
               return HttpResponseForbidden()
   ````

2. [`hc/front/views.py:1222-1225`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L1222-L1225) · sha256 `46d75ce83fa0`

   ````python
           try:
               channel = project.channel_set.get(code=channel_code)
           except Channel.DoesNotExist:
               return HttpResponseForbidden()
   ````

3. [`hc/front/views.py:1233-1236`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L1233-L1236) · sha256 `b990288d13fa`

   ````python
                   try:
                       check = project.check_set.get(code=check_code)
                   except Check.DoesNotExist:
                       return HttpResponseForbidden()
   ````

4. [`hc/front/views.py:1068`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L1068) · sha256 `17a7cc5ab966`

   ````python
           target_project = _get_rw_project_for_user(request, form.cleaned_data["project"])
   ````

5. [`hc/front/views.py:1315`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L1315) · sha256 `273144500d8a`

   ````python
       channel, _rw = _get_channel_for_user(request, code)
   ````

6. [`hc/api/views.py:672-673`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L672-L673) · sha256 `3d2c774d1329`

   ````python
       if check.project_id != request.project.id:
           return HttpResponseForbidden()
   ````

7. [`hc/api/decorators.py:59-63`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/decorators.py#L59-L63) · sha256 `b0208a9e680e`

   ````python
           project = Project.objects.for_api_key(api_key, accept_rw=True, accept_ro=False)
           if project is None:
               return error("wrong api key", 401)
   
           request.project = project
   ````

8. [`hc/api/views.py:881-883`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L881-L883) · sha256 `ae014610e82e`

   ````python
       key = request.headers.get("X-Metrics-Key")
       if key != settings.METRICS_KEY:
           return HttpResponseForbidden()
   ````

9. [`hc/integrations/telegram/views.py:130`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/telegram/views.py#L130) · sha256 `ae2d754d1e87`

   ````python
           project = _get_rw_project_for_user(request, form.cleaned_data["project"])
   ````

10. [`hc/integrations/github/views.py:50-51`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/github/views.py#L50-L51) · sha256 `7214f6e03206`

   ````python
       project_code = UUID(request.session["add_github_project"])
       project = _get_rw_project_for_user(request, project_code)
   ````

11. [`hc/integrations/prometheus/views.py:50-54`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/integrations/prometheus/views.py#L50-L54) · sha256 `b11a9e085d86`

   ````python
       project = Project.objects.for_api_key(key, accept_rw=False, accept_ro=True)
       if project is None:
           return HttpResponseForbidden()
   
       checks = Check.objects.filter(project_id=project.id).order_by("id")
   ````

12. [`hc/accounts/views.py:440-441`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L440-L441) · sha256 `ed2342f53241`

   ````python
               if not is_manager:
                   return HttpResponseForbidden()
   ````

13. [`hc/accounts/views.py:500-502`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L500-L502) · sha256 `38deb6f83ba1`

   ````python
               if not is_owner:
                   return HttpResponseForbidden()
   
   ````

**What an auditor samples.** An auditor typically asks for the role model, who holds privileged roles, and tests that a user without a role cannot reach a privileged function.

<a id="acc-003"></a>
### ACC-003 · Passwords are stored with an adaptive hash

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1 · ISO 27001: A.8.5, A.5.17

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion's points of focus include managing identification and authentication and protecting credentials.
- ISO 27001 A.8.5: Secure authentication: authentication information is protected where it is stored and checked.
- ISO 27001 A.5.17: Authentication information: stored passwords are protected.

</details>

**Finding.** User passwords are handled only through Django's auth API: set_password in hc/accounts/views.py and the createsuperuser command, and user.check_password in EmailBackend. hc/settings.py lists Argon2PasswordHasher first in PASSWORD_HASHERS (so new hashes use Argon2 with the library's default work factor), followed by PBKDF2, bcrypt and scrypt, and requirements.txt installs Django[argon2]. One-time login tokens are also stored with make_password and verified with check_password.

**Evidence**

1. [`hc/settings.py:259-265`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L259-L265) · sha256 `83c0a99880fc`

   ````python
   PASSWORD_HASHERS = [
       "django.contrib.auth.hashers.Argon2PasswordHasher",
       "django.contrib.auth.hashers.PBKDF2PasswordHasher",
       "django.contrib.auth.hashers.PBKDF2SHA1PasswordHasher",
       "django.contrib.auth.hashers.BCryptSHA256PasswordHasher",
       "django.contrib.auth.hashers.ScryptPasswordHasher",
   ]
   ````

2. [`requirements.txt:2`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/requirements.txt#L2) · sha256 `f5c834e50744`

   ````
   Django[argon2]==6.1.4
   ````

3. [`hc/accounts/views.py:584-586`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L584-L586) · sha256 `5abeb693a5a1`

   ````python
               password = form.cleaned_data["password"]
               request.user.set_password(password)
               request.user.save()
   ````

4. [`hc/accounts/backends.py:59-60`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/backends.py#L59-L60) · sha256 `1c8fe0e0e83a`

   ````python
           if not user.check_password(password):
               return None
   ````

5. [`hc/accounts/models.py:129-143`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/models.py#L129-L143) · sha256 `d39d3883d7de`

   ````python
       def prepare_token(self) -> str:
           token = token_urlsafe(24)
           # Store a hashed transformation of the login token
           self.token = make_password(token)
           self.save()
           # Sign the token so we can check its age later
           return TimestampSigner().sign(token)
   
       def check_token(self, token: str) -> bool:
           try:
               token = TimestampSigner().unsign(token, max_age=3600)
           except BadSignature:
               return False
   
           return check_password(token, self.token)
   ````

6. [`hc/accounts/management/commands/createsuperuser.py:86`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/management/commands/createsuperuser.py#L86) · sha256 `96605d3035bd`

   ````python
           user.set_password(password)
   ````

7. [`hc/settings.py:455-458`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L455-L458) · sha256 `c7b3f8293dfb`

   ````python
   # Overrides for testing
   if sys.argv[1:2] == ["test"]:
       # For speed:
       PASSWORD_HASHERS = ["django.contrib.auth.hashers.MD5PasswordHasher"]
   ````

**Looked for and not found, or ruled out**

- MD5PasswordHasher is set in hc/settings.py only when sys.argv[1:2] == ['test'], that is under the test runner; it does not apply to a running service.
- Searched for hashlib.md5/sha1/sha256 use on passwords: hashlib.sha1 appears only for rate-limit bucket names and check unique keys in hc/api/models.py, not for passwords.
- Project API keys are not passwords, but note: new keys are stored as HMAC-SHA256 digests (hc/accounts/models.py compare_api_key), while Project.objects.for_api_key still accepts legacy keys stored in plain text.
- TOTP secrets (profile.totp) are stored as usable secrets by necessity; out of scope for password hashing.
- No identity provider integration found; with REMOTE_USER_HEADER set, CustomHeaderBackend skips passwords entirely and trusts the upstream server.
- hc/local_settings.py (not in the repository) is imported after PASSWORD_HASHERS and could override it in a deployment.

**Independent verification (upheld).** I searched all non-test Python for password handling, hashlib/hmac use and raw comparisons. The only places a user password is stored or checked are user.set_password (set_password view, createsuperuser) and user.check_password in EmailBackend, both of which use PASSWORD_HASHERS with Argon2 first; signup creates accounts with set_unusable_password. The MD5PasswordHasher override is gated on `manage.py test` and no local_settings.py or docker config in the repository overrides PASSWORD_HASHERS. The hashlib.sha1 and hmac uses elsewhere (rate-limit bucket keys, badge signatures, API-key digests) do not touch user passwords, and hc/accounts contains no hashlib use at all.

1. [`hc/accounts/views.py:79`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L79) · sha256 `1f568283e1c6`

   ````python
       user.set_unusable_password()
   ````

2. [`hc/settings.py:456-458`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L456-L458) · sha256 `521f81bace0d`

   ````python
   if sys.argv[1:2] == ["test"]:
       # For speed:
       PASSWORD_HASHERS = ["django.contrib.auth.hashers.MD5PasswordHasher"]
   ````

3. Searched and found nothing: no line matches `/hashlib/i` in `hc/accounts/**/*.py` (105 file(s) searched by the validator).

4. Searched and found nothing: no line matches `/PASSWORD_HASHERS/i` in `hc/local_settings.py.example`, `docker/**` (8 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks how passwords are stored and for the password policy, and may ask to see the hashing configuration.

<a id="acc-005"></a>
### ACC-005 · Authentication endpoints are protected against brute force

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC6.1, CC6.6 · ISO 27001: A.8.5 · FedRAMP 20x: KSI-CNA-RVP

<details><summary>Why these controls</summary>

- SOC 2 CC6.1: The criterion covers logical access security measures that protect authentication from attack.
- SOC 2 CC6.6: The criterion covers protection against threats from sources outside the system boundary.
- ISO 27001 A.8.5: Secure authentication: the log-on procedure protects against repeated guessing.
- FedRAMP 20x KSI-CNA-RVP: The indicator covers protection against denial of service and other unwanted activity; rate limits and lockouts on sign-in endpoints are such a protection.

</details>

**Finding.** Guessable-credential endpoints are throttled in application code with the database-backed TokenBucket in hc/api/models.py. Password login (PasswordLoginForm) allows 20 attempts per email per day before authenticate is called; magic-link issue and signup (EmailLoginForm, SignupForm) allow 10 per email and 20 per IP per hour; the TOTP step in login_totp allows 96 attempts per user per day; the emailed 6-digit sudo code in require_sudo_mode allows 10 attempts per user per day. The admin login path is routed to the same login view, and there is no separate password-reset endpoint (reset is the magic link followed by set_password behind sudo mode).

**Evidence**

1. [`hc/accounts/forms.py:100-110`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/forms.py#L100-L110) · sha256 `3dc94ffdcb77`

   ````python
       def clean(self) -> dict[str, Any]:
           username = self.cleaned_data.get("email")
           password = self.cleaned_data.get("password")
   
           if username and password:
               if not TokenBucket.authorize_login_password(username):
                   raise forms.ValidationError("Too many attempts, please try later.")
   
               self.user = authenticate(username=username, password=password)
               if self.user is None or not self.user.is_active:
                   raise forms.ValidationError("Incorrect email or password.")
   ````

2. [`hc/accounts/forms.py:76-85`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/forms.py#L76-L85) · sha256 `967c7affe356`

   ````python
       def clean_identity(self) -> str:
           v = self.cleaned_data["identity"]
   
           assert isinstance(v, str)
           if not TokenBucket.authorize_login_email(v):
               raise forms.ValidationError("Too many attempts, please try later.")
   
           assert self.request
           if not TokenBucket.authorize_auth_ip(self.request):
               raise forms.ValidationError("Too many attempts, please try later.")
   ````

3. [`hc/accounts/forms.py:37-50`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/forms.py#L37-L50) · sha256 `e1e0b66f7f70`

   ````python
       def clean_identity(self) -> str:
           if not TokenBucket.authorize_auth_ip(self.request):
               raise forms.ValidationError("Too many attempts, please try later.")
   
           v = self.cleaned_data["identity"]
           assert isinstance(v, str)
           if len(v) > 254:
               raise forms.ValidationError("Address is too long.")
           # When user signs up with an email address that already has an account
           # we send them the magic login link. Hence we must rate-limit attempts
           # to sign up with a specific email address the same as we would rate-limit
           # attempts to log in with that email address:
           if not TokenBucket.authorize_login_email(v):
               raise forms.ValidationError("Too many attempts, please try later.")
   ````

4. [`hc/accounts/views.py:904-908`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L904-L908) · sha256 `56e7a8262f70`

   ````python
       if request.method == "POST":
           # To guard against brute-forcing TOTP codes, we allow
           # 96 attempts per user per 24h.
           if not TokenBucket.authorize_totp_attempt(user):
               return render(request, "try_later.html")
   ````

5. [`hc/accounts/decorators.py:31-36`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/decorators.py#L31-L36) · sha256 `d079e015a833`

   ````python
           # is sudo mode active and has not expired yet?
           if _session_unsign(request, "sudo", 1800) == "active":
               return f(request, *args, **kwds)
   
           if not TokenBucket.authorize_sudo_code(request.user):
               return render(request, "try_later.html")
   ````

6. [`hc/api/models.py:1445-1468`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L1445-L1468) · sha256 `2c2730aa2b3b`

   ````python
       @staticmethod
       def authorize(
           value: str, capacity: int, refill_time_secs: int, force: bool = False
       ) -> bool:
           frozen_now = now()
           obj, created = TokenBucket.objects.get_or_create(value=value)
   
           if not created:
               # Top up the bucket:
               duration_secs = (frozen_now - obj.updated).total_seconds()
               obj.tokens = min(1.0, obj.tokens + duration_secs / refill_time_secs)
   
           obj.tokens -= 1.0 / capacity
           if obj.tokens < 0 and not force:
               # Not enough tokens
               return False
   
           # Race condition: two concurrent authorize calls can overwrite each
           # other's changes. It's OK to be a little inexact here for the sake
           # of simplicity.
           obj.updated = frozen_now
           obj.save()
   
           return True
   ````

7. [`hc/api/models.py:1505-1511`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L1505-L1511) · sha256 `46f240902f67`

   ````python
       @staticmethod
       def authorize_login_password(email: str) -> bool:
           salted_encoded = (email + settings.SECRET_KEY).encode()
           hashed = hashlib.sha1(salted_encoded).hexdigest()
   
           # 20 password attempts per day
           return TokenBucket.authorize(f"pw-{hashed}", 20, 3600 * 24)
   ````

8. [`hc/api/models.py:1556-1562`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/models.py#L1556-L1562) · sha256 `ccf801a334e1`

   ````python
       @staticmethod
       def authorize_totp_attempt(user: User) -> bool:
           value = f"totp-{user.id}"
   
           # 96 attempts per user per 24 hours
           # (or, on average, one attempt per 15 minutes)
           return TokenBucket.authorize(value, 96, 3600 * 24)
   ````

9. [`hc/urls.py:16`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/urls.py#L16) · sha256 `2f5e913af635`

   ````python
       path(f"{prefix}admin/login/", accounts_views.login),
   ````

**Looked for and not found, or ruled out**

- check_token (magic-link redemption) has no throttle of its own; the token is 24 random bytes wrapped in a TimestampSigner signature valid for one hour, so it is not practically guessable.
- API-key authentication (hc/api/decorators.py authorize/authorize_read, prometheus metrics, X-Metrics-Key) is not rate limited; keys are 32-character random strings rather than guessable credentials, but repeated wrong keys are never slowed or locked out.
- login_webauthn has no attempt limit; it verifies a cryptographic assertion against a session-bound challenge and requires a first factor completed within 300 seconds.
- The per-IP limit takes the client address from X-Forwarded-For when present (TokenBucket.authorize_auth_ip), so it depends on a trusted proxy overwriting that header; the per-email and per-user limits do not.
- No infrastructure rate rules (WAF, gateway, nginx) exist in the tree; none are needed for the verdict.
- TokenBucket.authorize notes a tolerated race between concurrent requests, so limits are approximate.

**Independent verification (upheld).** I read hc/urls.py, hc/accounts/urls.py, the accounts views, forms, backends and decorators, and TokenBucket independently. Every endpoint where a low-entropy credential is guessed is throttled before the secret is compared: password login (20 per lowercased email per day, checked before authenticate), magic-link issue and signup (10 per email and 20 per IP per hour), the TOTP login step (96 per user per day), and the emailed 6-digit sudo code that gates set_password, change_email and the 2FA settings (10 per user per day); admin/login/ is routed to the same login view ahead of admin.site.urls, and the WebAuthn step is a cryptographic assertion. Two credential-checking paths have no rate limit and are not mentioned by the reviewer: the magic-link redemption view check_token and the X-Api-Key check in hc/api/decorators.py. Both compare randomly generated secrets (token_urlsafe(24) plus a one-hour signature; token_urlsafe(21) API keys) rather than guessable credentials, so I do not treat them as counterexamples to the pass criteria, but the verdict rests on that reading. No rate limiting exists in infrastructure code in the tree; the control is entirely the application-level TokenBucket.

1. [`hc/accounts/views.py:269`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/views.py#L269) · sha256 `31e6bd94dae5`

   ````python
       user = authenticate(username=username, token=token)
   ````

2. [`hc/accounts/models.py:129-130`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/models.py#L129-L130) · sha256 `a41e09680f01`

   ````python
       def prepare_token(self) -> str:
           token = token_urlsafe(24)
   ````

3. [`hc/api/decorators.py:59-61`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/decorators.py#L59-L61) · sha256 `5b0fde288ddc`

   ````python
           project = Project.objects.for_api_key(api_key, accept_rw=True, accept_ro=False)
           if project is None:
               return error("wrong api key", 401)
   ````

**What an auditor samples.** An auditor typically asks for lockout or throttling settings and may test repeated failed logins.

<a id="sdl-001"></a>
### SDL-001 · Automated tests run in CI on every proposed change

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: SOC 2: CC8.1 · ISO 27001: A.8.25, A.8.32 · FedRAMP 20x: KSI-CMT-VTD

<details><summary>Why these controls</summary>

- SOC 2 CC8.1: The criterion covers testing changes before they are implemented.
- ISO 27001 A.8.25: Secure development life cycle: testing is a defined step of the development process for every change.
- ISO 27001 A.8.32: Change management: changes are tested before they are put into use.
- FedRAMP 20x KSI-CMT-VTD: The indicator asks for automated testing and validation of changes; tests that run in CI on every proposed change are that automation.

</details>

**Finding.** `.github/workflows/tests.yml` triggers on `pull_request` to `master` (the default branch; `origin/HEAD` points at `origin/master`) and its `Run Tests` step runs `python manage.py test`, the Django test runner, across a database and Python-version matrix. The step has no `continue-on-error` and no `|| true`, so a failing test fails the job; `coverage.yml` runs the same suite on the same trigger. The command is not a placeholder: `hc/settings.py` sets no custom `TEST_RUNNER`, and the tree holds several hundred `test_*.py` modules under `hc/*/tests/` built on `django.test.TestCase` via `hc/test.py`, which Django's default discovery picks up. Nothing is delegated to a script or reusable workflow outside the repository.

**Evidence**

1. [`.github/workflows/tests.yml:3-7`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L3-L7) · sha256 `058f1f9c0ff0`

   ````yaml
   on:
       push:
           branches: [master]
       pull_request:
           branches: [master]
   ````

2. [`.github/workflows/tests.yml:53-59`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L53-L59) · sha256 `dff80fb9fd82`

   ````yaml
               - name: Run Tests
                 env:
                     DB: ${{ matrix.db }}
                     DB_USER: ${{ matrix.db_user }}
                     DB_PASSWORD: ${{ matrix.db_password }}
                     SECRET_KEY: dummy-key
                 run: python manage.py test
   ````

3. [`.github/workflows/coverage.yml:27-30`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/coverage.yml#L27-L30) · sha256 `06a4db459152`

   ````yaml
               - name: Run Tests
                 env:
                     SECRET_KEY: dummy-key
                 run: coverage run --omit=*/tests/*,*/migrations/* --source=hc manage.py test
   ````

4. [`hc/test.py:24-28`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/test.py#L24-L28) · sha256 `b10b6ce32eff`

   ````python
   class BaseTestCase(TestCase):
       def setUp(self) -> None:
           super().setUp()
   
           self.csrf_client = Client(enforce_csrf_checks=True)
   ````

5. [`hc/accounts/tests/test_add_project.py:10`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/accounts/tests/test_add_project.py#L10) · sha256 `f35248d57396`

   ````python
           r = self.client.post("/projects/add/", {"name": "My Second Project"})
   ````

6. Searched and found nothing: no line matches `/continue-on-error|\|\| true/i` in `.github/workflows/*.yml` (4 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- continue-on-error or '|| true' anywhere in .github/workflows: none found.
- A custom TEST_RUNNER in hc/settings.py that could turn the command into a no-op: none set.
- Reusable workflows or external scripts invoked by the test job: none; the job only uses setup actions and inline run steps.
- Other CI systems (.gitlab-ci.yml, .circleci, Jenkinsfile, azure-pipelines.yml, bitbucket-pipelines.yml): none present, GitHub Actions is the only CI.
- Whether the result blocks merging was not judged here (CHG-001).
- The matrix includes Python 3.15 with allow-prereleases; this does not make the step non-failing.

**Independent verification (upheld).** I read all of .github/workflows/tests.yml and coverage.yml independently: both trigger on pull_request to master (origin/HEAD resolves to origin/master) with no path filters, and the Run Tests step runs `python manage.py test` directly, with no continue-on-error, `|| true`, job-level `if:` or other construct that would let a test failure pass; the only `if:` conditions select database start-up steps by matrix value. manage.py is the stock Django entry point that re-raises exceptions, hc/settings.py defines no TEST_RUNNER and there is no hc/local_settings.py in the tree to override it, so default Django discovery applies. The repository holds 205 test_*.py modules, all inside hc/*/tests/ packages that have an __init__.py, so the command runs real tests. Nothing is delegated to a script or reusable workflow outside the repository, and I found no counterexample.

1. Searched and found nothing: no line matches `/TEST_RUNNER/i` in `hc/settings.py`, `manage.py` (2 file(s) searched by the validator).

2. [`manage.py:13-17`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/manage.py#L13-L17) · sha256 `53e5cb1f4f48`

   ````python
           execute_from_command_line(sys.argv)
       except Exception:
           msg = "Admin Command Error: %s"
           logger.exception(msg, " ".join(sys.argv))
           raise
   ````

**What an auditor samples.** An auditor typically asks for the CI configuration and for the test results attached to a sample of merged changes.

<a id="sdl-005"></a>
### SDL-005 · Database queries are parameterized

**Verified** · reviewer: verified · independent verifier: upheld  
Controls: ISO 27001: A.8.28

<details><summary>Why these controls</summary>

- ISO 27001 A.8.28: Secure coding: queries are built in a way that prevents injection.

</details>

**Finding.** The application is a Django project and all model access goes through the Django ORM. There are seven raw `execute` call sites in the tree and all were read: `hc/api/apps.py` (system check), `hc/api/middleware.py` and `hc/api/views.py::status` run constant SQL with no variables; `populate_searchdb.py` runs constant DDL and an INSERT with `?` placeholders; and `hc/front/views.py::docs_search`, the only one that carries request data, uses a constant query with `WHERE docs MATCH ?` and passes the search term as a bound parameter. In `docs_search` the `'"%s"' % ...` formatting builds the bound value (an FTS phrase), not the SQL text. No `.raw()`, `.extra()`, `RawSQL` or migration `RunSQL` is used, and no query is built by a helper outside the repository.

**Evidence**

1. [`hc/front/views.py:506-519`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/views.py#L506-L519) · sha256 `00bc86bfec69`

   ````python
       query = """
           SELECT slug, title, snippet(docs, 2, '<span>', '</span>', '&hellip;', 10)
           FROM docs
           WHERE docs MATCH ?
           ORDER BY bm25(docs, 2.0, 10.0, 1.0)
           LIMIT 8
       """
   
       # Wrap the query in double quotes to get a valid FTS string
       # https://www.sqlite.org/fts5.html#full_text_query_syntax
       q = '"%s"' % form.cleaned_data["q"]
       con = sqlite3.connect(settings.BASE_DIR / "search.db")
       cur = con.cursor()
       res = cur.execute(query, (q,))
   ````

2. [`hc/api/apps.py:96-108`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/apps.py#L96-L108) · sha256 `f2af41a0079d`

   ````python
       with connection.cursor() as cursor:
           cursor.execute(
               # Put the datatype lookup in a subquery. This is to make sure we get a
               # row back even when the "api_check" table does not exist yet.
               """
               SELECT VERSION(),
                 (SELECT DATA_TYPE
                  FROM INFORMATION_SCHEMA.COLUMNS
                  WHERE TABLE_SCHEMA = DATABASE()
                    AND TABLE_NAME = 'api_check'
                    AND COLUMN_NAME = 'code')
               """
           )
   ````

3. [`hc/api/middleware.py:13-15`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/middleware.py#L13-L15) · sha256 `7479f0811954`

   ````python
               with connection.cursor() as c:
                   c.execute("SELECT 1")
                   c.fetchone()
   ````

4. [`hc/api/views.py:896-898`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/api/views.py#L896-L898) · sha256 `f3c8adec17bc`

   ````python
       with connection.cursor() as c:
           c.execute("SELECT 1")
           c.fetchone()
   ````

5. [`hc/front/management/commands/populate_searchdb.py:19-23`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/management/commands/populate_searchdb.py#L19-L23) · sha256 `9c5a9c11bdac`

   ````python
           cur.execute("DROP TABLE IF EXISTS docs")
           cur.execute(
               """CREATE VIRTUAL TABLE docs
               USING FTS5(slug, title, body, tokenize="porter unicode61")"""
           )
   ````

6. [`hc/front/management/commands/populate_searchdb.py:40`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/management/commands/populate_searchdb.py#L40) · sha256 `7c904c54c898`

   ````python
               cur.execute("INSERT INTO docs VALUES (?, ?, ?)", (slug, title, text))
   ````

7. Searched and found nothing: no line matches `/\.raw\(|\.extra\(|RawSQL|RunSQL|executemany|executescript/i` in `hc/**/*.py` (662 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- ORM escape hatches (`.raw(`, `.extra(`, `RawSQL`, `RunSQL`, `executemany`, `executescript`) anywhere under hc/, including tests and migrations: none found.
- SQL text assembled with f-strings, `%` formatting, `.format()` or concatenation: the collector found none and a manual read of all seven `execute` sites confirmed the query text is a literal in each.
- Dynamic identifiers or sort order from requests: `checks` in hc/front/views.py accepts `sort` only from `VALID_SORT_VALUES` and sorts in Python; no ORM `order_by` takes request input.
- The FTS5 MATCH value in `docs_search` is wrapped in double quotes after `SearchForm` validation; this affects full-text query syntax only and stays a bound parameter, so it is not SQL injection under these criteria.
- Server-side JavaScript or Go with database access: none; the `.text(` matches in static/js are jQuery DOM calls.

**Independent verification (upheld).** I independently searched every .py file in the repository (including docker/ and manage.py, outside the reviewer's hc/ glob) for raw execute calls, cursors, sqlite3 use, .raw/.extra/RawSQL/RunSQL, and dynamic order_by or filter kwargs. The only raw SQL call sites are the seven the reviewer cited; all use constant query text, and the one that carries request data (docs_search) binds the value with a ? placeholder. The bound FTS phrase is built with string formatting, but SearchForm restricts q to alphanumerics and whitespace, so it cannot break out of the quoted phrase either. All ORM order_by/annotate/Func arguments in non-test code are literals, and no execute call builds its SQL with f-strings, %, .format or concatenation.

1. [`hc/front/forms.py:182-183`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/front/forms.py#L182-L183) · sha256 `b9a89ad44fd3`

   ````python
   class SearchForm(forms.Form):
       q = forms.RegexField(regex=r"^[0-9a-zA-Z\s]{3,100}$")
   ````

2. Searched and found nothing: no line matches `/\.raw\(|\.extra\(|RawSQL|RunSQL|executemany|executescript/i` in `**/*.py` (665 file(s) searched by the validator).

3. Searched and found nothing: no line matches `/execute\(\s*f["']|execute\(.*(%|\.format\(|\+)/i` in `**/*.py` (665 file(s) searched by the validator).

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

**Finding.** Every credential-shaped literal in the working tree is a placeholder, a fake test value or a throwaway build/CI value. hc/settings.py loads each real secret through envsecret(), which reads an environment variable or a file named by <NAME>_FILE; the only fallback literals are the placeholder '---' for SECRET_KEY and empty strings. The one env-style file committed, docker/.env.example, carries DB_PASSWORD=fixme-postgres-password, SECRET_KEY=--- and empty values for every other secret, and .gitignore excludes the real .env and hc/local_settings.py. The remaining matches are test fixtures (password="password", SECRET_KEY="test-secret", "fake-token", "dummy-token", "test-private-key"), documentation examples ("example-password"), a commented-out template (hc/local_settings.py.example), SECRET_KEY=build-key used only for collectstatic in docker/Dockerfile, and dummy-key / the runner's local MySQL password in .github/workflows/tests.yml. Only the working tree was read; git history is not covered.

**Evidence**

1. [`hc/settings.py:49-69`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L49-L69) · sha256 `a09d00b0ccec`

   ````python
   def envsecret(s: str, default: str | None = None) -> str | None:
       """Load a secret from an environment variable or from the filesystem.
   
       This function either reads the secret from a file (if s + "_FILE" environment
       variable has a non-empty value), or calls os.getenv().
   
       """
   
       if secret_path := os.getenv(s + "_FILE"):
           p = Path(secret_path)
           if not p.is_file():
               # If the _FILE env var has a non-empty value then the value *must*
               # be a path to a readable file. If we cannot access the file then we
               # fail loudly
               raise ImproperlyConfigured(f"Error reading {s}_FILE ({secret_path})")
           return p.read_text().strip()
   
       return os.getenv(s, default)
   
   
   SECRET_KEY = envsecret("SECRET_KEY", "---")
   ````

2. [`hc/settings.py:229`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L229) · sha256 `07f46449241f`

   ````python
               "PASSWORD": envsecret("DB_PASSWORD", ""),
   ````

3. [`hc/settings.py:331`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L331) · sha256 `20ef7a138803`

   ````python
                   "password": envsecret("EMAIL_HOST_PASSWORD", ""),
   ````

4. [`hc/settings.py:344`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L344) · sha256 `c2622abeba05`

   ````python
   S3_SECRET_KEY = envsecret("S3_SECRET_KEY")
   ````

5. [`hc/settings.py:426-427`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/hc/settings.py#L426-L427) · sha256 `8bdf70ff11f4`

   ````python
   TELEGRAM_TOKEN = envsecret("TELEGRAM_TOKEN")
   TELEGRAM_WEBHOOK_TOKEN = envsecret("TELEGRAM_WEBHOOK_TOKEN")
   ````

6. [`docker/.env.example:22`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/.env.example#L22) · sha256 `3252edd2667e`

   ````
   DB_PASSWORD=fixme-postgres-password
   ````

7. [`docker/.env.example:70-72`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/.env.example#L70-L72) · sha256 `8b36829bd550`

   ````
   # A secret key used for cryptographic signing. Should be set to a unique,
   # unpredictable value.
   SECRET_KEY=---
   ````

8. [`.gitignore:4-8`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.gitignore#L4-L8) · sha256 `023793f6b50c`

   ````
   .env
   .venv
   .zed
   hc.sqlite
   hc/local_settings.py
   ````

9. [`docker/Dockerfile:47-48`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L47-L48) · sha256 `48a46f281d3e`

   ````
       DEBUG=False SECRET_KEY=build-key ./manage.py collectstatic --noinput && \
       DEBUG=False SECRET_KEY=build-key ./manage.py compress
   ````

10. Searched and found nothing: no file matches `**/.env`, `**/*.pem`, `**/*.key`, `**/id_rsa`, `**/id_ed25519`, `**/*.p12`, `**/*.pfx`, `**/*.tfvars` (1283 file(s) in the repository, checked by the validator).

11. Searched and found nothing: no line matches `/AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|ghp_[A-Za-z0-9]{36}|github_pat_|xox[baprs]-|sk_live_/i` in `**/*.py`, `**/*.yml`, `**/*.yaml`, `**/*.sh`, `**/*.md`, `**/*.example`, `**/*.txt`, `**/*.html` (931 file(s) searched by the validator).

**Looked for and not found, or ruled out**

- The candidate list was truncated, so the whole tree was searched again for keyword = quoted-literal assignments (password, secret, api key, token, private key, auth); all 38 hits outside the password="password" test logins were read and are test values, documentation examples, URL constants or the zxcvbn common-password dictionary in static/js/zxcvbn.min.js.
- Provider-format keys (AWS, GitHub, Slack, Stripe live, Google) and PEM private key blocks: none found anywhere in the tree, including a byte search of search.db.
- Connection strings with an embedded password (postgres, mysql, mongodb, redis, amqp, and any scheme://user:pass@host): none found.
- Key and environment files (.env, *.pem, *.key, id_rsa, *.p12, *.pfx, *.tfvars): none committed; hc/local_settings.py is absent and gitignored.
- Quoted opaque literals of 32+ characters outside tests, migrations and static assets: only URL paths and a time zone name.
- SECRET_KEY falls back to the literal '---' when unset (hc/settings.py line 69). It is a placeholder, not a committed credential, but an instance started without SECRET_KEY would sign with a publicly known key; that is outside this check's criteria.
- search.db is a binary SQLite file (documentation search index); it was pattern-searched but not read as text.
- Git history was not examined.

**Independent verification (upheld).** I searched the whole working tree independently for credential-shaped assignments, known token formats (cloud, GitHub, Slack, Stripe, Google, JWT, Telegram bot tokens, Slack webhook URLs), private key headers, URLs with embedded passwords and long opaque literals, and read the CI workflows, docker files, docker/.env.example and hc/settings.py. Every hit is a placeholder (your-api-key, example-password, fixme-postgres-password, ---), an obviously fake test fixture (user:pass@example.org, dummy/fake/test-prefixed values, hashes of test identifiers), or a throwaway build/CI value (build-key, dummy-key, the CI runner's local MySQL password). The only real credentials used by CI are referenced through GitHub secrets, and docker-compose takes the database password from the environment. The tracked SQLite file search.db is a documentation search index and its strings contain only setting names, not values. Only the working tree was read; git history is not covered.

1. [`.github/workflows/publish_docker_image.yml:21-22`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/publish_docker_image.yml#L21-L22) · sha256 `d8015ce87b59`

   ````yaml
                     username: ${{ secrets.DOCKERHUB_USERNAME }}
                     password: ${{ secrets.DOCKERHUB_TOKEN }}
   ````

2. [`.github/workflows/tests.yml:57-58`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L57-L58) · sha256 `4382f9d8b640`

   ````yaml
                     DB_PASSWORD: ${{ matrix.db_password }}
                     SECRET_KEY: dummy-key
   ````

3. [`docker/docker-compose.yml:11`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/docker-compose.yml#L11) · sha256 `2ff9b078b957`

   ````yaml
         - POSTGRES_PASSWORD=$DB_PASSWORD
   ````

4. Searched and found nothing: no line matches `/AIza[0-9A-Za-z_-]{35}|eyJ[A-Za-z0-9_-]{20,}\.|hooks\.slack\.com/services/T[A-Z0-9]|[0-9]{8,10}:AA[A-Za-z0-9_-]{30,}|sk_test_|whsec_|glpat-|dckr_pat_/i` in `**/*.py`, `**/*.yml`, `**/*.md`, `**/*.html`, `**/*.js`, `**/*.json`, `**/*.sh`, `**/*.example`, `**/*.txt`, `**/Dockerfile` (975 file(s) searched by the validator).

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

**Finding.** The only real credentials CI uses are taken from the GitHub Actions secret store: publish_docker_image.yml passes secrets.DOCKERHUB_USERNAME and secrets.DOCKERHUB_TOKEN to docker/login-action, and coverage.yml passes secrets.GITHUB_TOKEN to coveralls. All four workflows set permissions: {} and none uses pull_request_target; the publish workflow, the only one holding repository secrets, runs only on release and workflow_dispatch. The inline values in tests.yml (db_password: root, SECRET_KEY: dummy-key) and coverage.yml (SECRET_KEY: dummy-key) are not secrets: they are the stock password of the MySQL service on the ephemeral runner and a dummy Django signing key for the test run. There is no infrastructure code in the tree, so there are no secret variables to judge.

**Evidence**

1. [`.github/workflows/publish_docker_image.yml:3-8`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/publish_docker_image.yml#L3-L8) · sha256 `ba14a9cfa01d`

   ````yaml
   on:
       release:
           types: [published]
       workflow_dispatch:
   
   permissions: {}
   ````

2. [`.github/workflows/publish_docker_image.yml:18-22`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/publish_docker_image.yml#L18-L22) · sha256 `80d3923c248b`

   ````yaml
               - name: Log in to Docker Hub
                 uses: docker/login-action@v4
                 with:
                     username: ${{ secrets.DOCKERHUB_USERNAME }}
                     password: ${{ secrets.DOCKERHUB_TOKEN }}
   ````

3. [`.github/workflows/coverage.yml:3-9`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/coverage.yml#L3-L9) · sha256 `e8a922d5c070`

   ````yaml
   on:
       push:
           branches: [master]
       pull_request:
           branches: [master]
   
   permissions: {}
   ````

4. [`.github/workflows/coverage.yml:27-34`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/coverage.yml#L27-L34) · sha256 `773abc98b3f0`

   ````yaml
               - name: Run Tests
                 env:
                     SECRET_KEY: dummy-key
                 run: coverage run --omit=*/tests/*,*/migrations/* --source=hc manage.py test
               - name: Coveralls
                 run: coveralls --service=github
                 env:
                     GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
   ````

5. [`.github/workflows/tests.yml:3-9`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L3-L9) · sha256 `e8a922d5c070`

   ````yaml
   on:
       push:
           branches: [master]
       pull_request:
           branches: [master]
   
   permissions: {}
   ````

6. [`.github/workflows/tests.yml:18-27`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L18-L27) · sha256 `4f7d6da82a9d`

   ````yaml
                   include:
                       - db: postgres
                         db_user: runner
                         db_password: ""
                       - db: mysql
                         db_user: root
                         db_password: root
                       - db: mariadb
                         db_user: root
                         db_password: ""
   ````

7. [`.github/workflows/tests.yml:53-59`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/tests.yml#L53-L59) · sha256 `dff80fb9fd82`

   ````yaml
               - name: Run Tests
                 env:
                     DB: ${{ matrix.db }}
                     DB_USER: ${{ matrix.db_user }}
                     DB_PASSWORD: ${{ matrix.db_password }}
                     SECRET_KEY: dummy-key
                 run: python manage.py test
   ````

8. [`.github/workflows/mypy.yml:3-9`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/.github/workflows/mypy.yml#L3-L9) · sha256 `e8a922d5c070`

   ````yaml
   on:
       push:
           branches: [master]
       pull_request:
           branches: [master]
   
   permissions: {}
   ````

9. Searched and found nothing: no line matches `/pull_request_target|workflow_call|workflow_run/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml` (4 file(s) searched by the validator).

10. Searched and found nothing: no line matches `/echo .*(SECRET|TOKEN|PASSWORD)/i` in `.github/workflows/*.yml`, `.github/workflows/*.yaml` (4 file(s) searched by the validator).

11. Searched and found nothing: no file matches `**/*.tf`, `**/*.tfvars` (1283 file(s) in the repository, checked by the validator).

**Looked for and not found, or ruled out**

- Inline values: tests.yml line 24 writes db_password: root in the build matrix and lines 29/58 of coverage.yml/tests.yml write SECRET_KEY: dummy-key. Judged as test values for a database and process that exist only inside the CI job, not credentials; a stricter reading of 'none is written inline' would count the MySQL password against this check.
- Untrusted-input exposure: no pull_request_target or workflow_run trigger; the pull_request workflows (tests, coverage, mypy) reference no repository secret other than the automatic GITHUB_TOKEN in coverage.yml, and permissions is {}.
- Steps that print secrets (echo of SECRET/TOKEN/PASSWORD variables): none.
- Reusable workflows or external scripts receiving secrets: none are called. Secrets do pass to third-party actions referenced by mutable tag (docker/login-action@v4 receives the Docker Hub token; coveralls is installed unpinned from PyPI and receives GITHUB_TOKEN); their handling is outside the tree.
- Infrastructure code (Terraform variables, sensitive flags, defaults): no .tf or .tfvars files exist.
- Other CI systems (.gitlab-ci.yml, CircleCI, Jenkinsfile, Azure, Bitbucket): none present.

**Independent verification (upheld).** I read all four workflows in full: the only credentials are secrets.DOCKERHUB_USERNAME, secrets.DOCKERHUB_TOKEN and secrets.GITHUB_TOKEN, every workflow sets permissions: {}, none uses pull_request_target or calls a reusable workflow, and the publish workflow that holds repository secrets runs only on release and workflow_dispatch. The reviewer's statement that there is no infrastructure code is wrong: docker/docker-compose.yml and docker/Dockerfile exist and were not cited. They do not change the verdict: the compose file takes the database password as a $DB_PASSWORD reference with no fallback default and loads the rest from a gitignored .env, and the Dockerfile sets no secret through ENV or ARG, using only a throwaway SECRET_KEY=build-key inline on the collectstatic and compress build commands. One residual point is a judgement call: docker/.env.example ships DB_PASSWORD=fixme-postgres-password, and docker/README.md does not list DB_PASSWORD among the fields to change, so a copied sample yields a working known database password; I read this as a labelled placeholder in a sample file rather than an inline credential or a real default, but a stricter reading of the fail criteria would count it.

1. [`docker/docker-compose.yml:9-11`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/docker-compose.yml#L9-L11) · sha256 `d59510c77335`

   ````yaml
       environment:
         - POSTGRES_DB=$DB_NAME
         - POSTGRES_PASSWORD=$DB_PASSWORD
   ````

2. [`docker/docker-compose.yml:19-20`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/docker-compose.yml#L19-L20) · sha256 `7daf2e0721a8`

   ````yaml
       env_file:
           - .env
   ````

3. [`docker/Dockerfile:47-48`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/Dockerfile#L47-L48) · sha256 `48a46f281d3e`

   ````
       DEBUG=False SECRET_KEY=build-key ./manage.py collectstatic --noinput && \
       DEBUG=False SECRET_KEY=build-key ./manage.py compress
   ````

4. [`docker/.env.example:22`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/.env.example#L22) · sha256 `3252edd2667e`

   ````
   DB_PASSWORD=fixme-postgres-password
   ````

5. [`docker/.env.example:72`](https://github.com/healthchecks/healthchecks/blob/e668112d968ab10a3c53a79d5bf87fd1b9fe1c05/docker/.env.example#L72) · sha256 `9aa31483caf5`

   ````
   SECRET_KEY=---
   ````

6. Searched and found nothing: no line matches `/\$\{[A-Z_]+:-/i` in `docker/docker-compose.yml` (1 file(s) searched by the validator).

7. Searched and found nothing: no line matches `/^\s*(ENV|ARG)\s+.*(SECRET|PASSWORD|TOKEN)/i` in `docker/Dockerfile` (1 file(s) searched by the validator).

**What an auditor samples.** An auditor typically asks who can read pipeline secrets and how the pipeline authenticates to the cloud provider.

## Control matrix

Controls that at least one check maps to. A control takes the weakest verdict of its checks.

### SOC 2 (Trust Services Criteria)

| Control | Topic | Code evidence | Checks |
|---|---|---|---|
| CC6.1 | Logical access to systems and data | **Failed** | [ACC-001](#acc-001), [ACC-002](#acc-002), [ACC-003](#acc-003), [ACC-004](#acc-004), [ACC-005](#acc-005), [CRY-001](#cry-001), [CRY-004](#cry-004), [CRY-005](#cry-005), [INF-001](#inf-001), [INF-002](#inf-002), [INF-003](#inf-003), [INF-004](#inf-004), [SEC-001](#sec-001), [SEC-002](#sec-002), [SEC-003](#sec-003), [SEC-004](#sec-004) |
| CC6.3 | Role-based access and least privilege | **Inconclusive** | [ACC-002](#acc-002), [INF-001](#inf-001) |
| CC6.6 | Protection against threats from outside the system boundary | **Inconclusive** | [ACC-005](#acc-005), [CRY-002](#cry-002), [INF-002](#inf-002), [INF-003](#inf-003) |
| CC6.7 | Protecting information in transmission and movement | **Failed** | [CRY-002](#cry-002), [CRY-003](#cry-003) |
| CC7.1 | Detecting vulnerabilities and configuration changes | **Failed** | [VUL-001](#vul-001), [VUL-002](#vul-002), [VUL-003](#vul-003) |
| CC7.2 | Monitoring for anomalies and security events | **Failed** | [LOG-001](#log-001), [LOG-003](#log-003), [LOG-004](#log-004), [LOG-005](#log-005) |
| CC8.1 | Authorizing, testing and approving changes | **Failed** | [CHG-001](#chg-001), [CHG-002](#chg-002), [CHG-003](#chg-003), [DAT-003](#dat-003), [SDL-001](#sdl-001), [SDL-002](#sdl-002), [SDL-003](#sdl-003) |

### ISO/IEC 27001:2022 (Annex A)

| Control | Topic | Code evidence | Checks |
|---|---|---|---|
| A.5.17 | Authentication information | **Failed** | [ACC-003](#acc-003), [SEC-001](#sec-001), [SEC-002](#sec-002), [SEC-003](#sec-003), [SEC-004](#sec-004) |
| A.8.2 | Privileged access rights | **Inconclusive** | [ACC-002](#acc-002), [INF-001](#inf-001) |
| A.8.3 | Restricting access to information | **Inconclusive** | [ACC-001](#acc-001), [ACC-002](#acc-002), [INF-001](#inf-001), [INF-002](#inf-002) |
| A.8.4 | Access to source code | **Inconclusive** | [CHG-001](#chg-001), [SEC-001](#sec-001) |
| A.8.5 | Secure authentication | **Failed** | [ACC-001](#acc-001), [ACC-003](#acc-003), [ACC-004](#acc-004), [ACC-005](#acc-005) |
| A.8.8 | Managing technical vulnerabilities | **Failed** | [VUL-001](#vul-001), [VUL-002](#vul-002), [VUL-003](#vul-003) |
| A.8.9 | Configuration management | **Inconclusive** | [INF-004](#inf-004), [VUL-003](#vul-003) |
| A.8.10 | Information deletion | **Inconclusive** | [DAT-001](#dat-001), [DAT-002](#dat-002) |
| A.8.11 | Data masking | **Failed** | [DAT-003](#dat-003), [LOG-002](#log-002) |
| A.8.12 | Data leakage prevention | **Failed** | [SEC-003](#sec-003) |
| A.8.13 | Information backup | **Inconclusive** | [BCK-001](#bck-001), [BCK-002](#bck-002) |
| A.8.14 | Redundancy of processing facilities | **Inconclusive** | [BCK-003](#bck-003) |
| A.8.15 | Logging | **Failed** | [LOG-001](#log-001), [LOG-002](#log-002), [LOG-003](#log-003), [LOG-005](#log-005) |
| A.8.16 | Monitoring activities | **Inconclusive** | [LOG-004](#log-004) |
| A.8.20 | Network security | **Inconclusive** | [CRY-002](#cry-002), [INF-003](#inf-003) |
| A.8.22 | Segregation of networks | **Inconclusive** | [INF-003](#inf-003) |
| A.8.24 | Use of cryptography | **Failed** | [CRY-001](#cry-001), [CRY-002](#cry-002), [CRY-003](#cry-003), [CRY-004](#cry-004), [CRY-005](#cry-005), [SEC-002](#sec-002) |
| A.8.25 | Secure development life cycle | **Verified** | [SDL-001](#sdl-001) |
| A.8.26 | Application security requirements | **Failed** | [SDL-004](#sdl-004) |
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
| KSI-CNA-OFA | Optimizing for Availability | **Inconclusive** | [BCK-003](#bck-003) |
| KSI-CNA-RNT | Restricting Network Traffic | **Inconclusive** | [INF-003](#inf-003) |
| KSI-CNA-RVP | Reviewing Protections | **Verified** | [ACC-005](#acc-005) |
| KSI-IAM-ELP | Ensuring Least Privilege | **Inconclusive** | [ACC-001](#acc-001), [ACC-002](#acc-002), [INF-001](#inf-001) |
| KSI-MLA-EVC | Evaluating Configurations | **Inconclusive** | [VUL-003](#vul-003) |
| KSI-MLA-LET | Logging Event Types | **Failed** | [LOG-001](#log-001) |
| KSI-MLA-OSM | Operating SIEM Capability | **Inconclusive** | [LOG-003](#log-003) |
| KSI-MLA-RVL | Reviewing Logs | **Inconclusive** | [LOG-004](#log-004) |
| KSI-RPL-ABO | Aligning Backups with Objectives | **Inconclusive** | [BCK-001](#bck-001), [BCK-002](#bck-002) |
| KSI-SCR-MON | Monitoring Supply Chain Risk | **Failed** | [VUL-001](#vul-001), [VUL-002](#vul-002) |
| KSI-SVC-ASM | Automating Secret Management | **Inconclusive** | [CRY-005](#cry-005), [SEC-001](#sec-001), [SEC-002](#sec-002), [SEC-004](#sec-004) |
| KSI-SVC-RUD | Removing Unwanted Data | **Inconclusive** | [DAT-001](#dat-001) |
| KSI-SVC-SIN | Securing Information | **Failed** | [CRY-001](#cry-001), [CRY-002](#cry-002), [CRY-003](#cry-003), [CRY-004](#cry-004), [INF-002](#inf-002) |
| KSI-SVC-VCM | Validating Communications | **Failed** | [CRY-003](#cry-003) |
| KSI-SVC-VRI | Validating Resource Integrity | **Failed** | [VUL-002](#vul-002) |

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
