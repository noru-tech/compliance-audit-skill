# SOC 2 confirmation checklist

The SOC 2 references in this repository were confirmed against a public copy of the 2017 Trust Services Criteria (with the 2022 points of focus), not against the document as the AICPA publishes it. The AICPA offers that document as a free download, but only to a signed-in account, so it could not be fetched automatically.

To close the gap, a person downloads *Trust-services-criteria.pdf* from the AICPA and CIMA site (search for "2017 Trust Services Criteria with revised points of focus 2022") and goes through the two tables below. Do not copy text from the document into this repository.

When every row holds, set `verification.topics_and_notes` in `frameworks/soc2.json` to say so, with the date and the name of the person, and remove the first item under "What was not checked" in `framework-sources.md`.

## 1. Mapped criteria

For each row: read the criterion and its points of focus, and confirm that the stated reason is a fair reading of it.

| Criterion | Topic used here | Check | Why the check is evidence for it | Holds? |
|---|---|---|---|---|
| CC6.1 | Logical access to systems and data | ACC-001 Every non-public route requires authentication | The criterion covers logical access security over protected information assets, including identifying and authenticating users before access. | |
| CC6.1 | Logical access to systems and data | ACC-002 Privileged routes enforce authorization | The criterion covers restricting logical access to protected information assets. | |
| CC6.1 | Logical access to systems and data | ACC-003 Passwords are stored with an adaptive hash | The criterion's points of focus include managing identification and authentication and protecting credentials. | |
| CC6.1 | Logical access to systems and data | ACC-004 Sessions and tokens are verified and expire | The criterion covers identifying and authenticating users before access, which includes rejecting forged and expired credentials. | |
| CC6.1 | Logical access to systems and data | ACC-005 Authentication endpoints are protected against brute force | The criterion covers logical access security measures that protect authentication from attack. | |
| CC6.1 | Logical access to systems and data | CRY-001 Data stores defined in infrastructure code are encrypted at rest | The criterion's points of focus include using encryption to protect data at rest and protecting the keys. | |
| CC6.1 | Logical access to systems and data | CRY-004 No weak cryptographic algorithms are used for security purposes | The criterion's points of focus include using encryption to protect data; a weak algorithm does not provide that protection. | |
| CC6.1 | Logical access to systems and data | CRY-005 Encryption keys are managed and rotated | The criterion's points of focus include protecting encryption keys during generation, storage, use and destruction. | |
| CC6.1 | Logical access to systems and data | INF-001 IAM policies in infrastructure code follow least privilege | The criterion covers logical access security over infrastructure. | |
| CC6.1 | Logical access to systems and data | INF-002 Object storage is not publicly accessible | The criterion covers restricting logical access to protected information assets. | |
| CC6.1 | Logical access to systems and data | INF-003 Network access to data stores and administration ports is restricted | The criterion's points of focus include network segmentation and managing points of access. | |
| CC6.1 | Logical access to systems and data | INF-004 Infrastructure state is stored remotely, encrypted and locked | The criterion covers protecting information assets; infrastructure state holds resource details and often secrets. | |
| CC6.1 | Logical access to systems and data | SEC-001 No credentials are hardcoded in the tree | The criterion's points of focus include protecting credentials and encryption keys. | |
| CC6.1 | Logical access to systems and data | SEC-002 Secrets are supplied from a secret store at run time | The criterion's points of focus include managing credentials for infrastructure and software and protecting encryption keys. | |
| CC6.1 | Logical access to systems and data | SEC-003 Secret scanning guards the repository | The criterion's points of focus include protecting credentials; scanning is the detective control that keeps them out of the source. | |
| CC6.1 | Logical access to systems and data | SEC-004 CI and infrastructure code take secrets from protected variables | The criterion's points of focus include managing credentials for infrastructure and software. | |
| CC6.3 | Role-based access and least privilege | ACC-002 Privileged routes enforce authorization | The criterion covers authorizing access to data and functions based on roles and responsibilities, with least privilege. | |
| CC6.3 | Role-based access and least privilege | INF-001 IAM policies in infrastructure code follow least privilege | The criterion covers authorizing access based on roles with consideration of least privilege. | |
| CC6.6 | Protection against threats from outside the system boundary | ACC-005 Authentication endpoints are protected against brute force | The criterion covers protection against threats from sources outside the system boundary. | |
| CC6.6 | Protection against threats from outside the system boundary | CRY-002 Inbound traffic is served over TLS | The criterion covers logical access security measures at the system boundary. | |
| CC6.6 | Protection against threats from outside the system boundary | INF-002 Object storage is not publicly accessible | The criterion covers protection against threats from outside the system boundary. | |
| CC6.6 | Protection against threats from outside the system boundary | INF-003 Network access to data stores and administration ports is restricted | The criterion covers logical access security measures against threats from outside the system boundary. | |
| CC6.7 | Protecting information in transmission and movement | CRY-002 Inbound traffic is served over TLS | The criterion covers protecting information during transmission. | |
| CC6.7 | Protecting information in transmission and movement | CRY-003 Connections to data stores and services verify TLS | The criterion covers protecting information during transmission between system components. | |
| CC7.1 | Detecting vulnerabilities and configuration changes | VUL-001 Dependency updates are automated and versions are locked | The criterion covers procedures that identify susceptibility to newly discovered vulnerabilities. | |
| CC7.1 | Detecting vulnerabilities and configuration changes | VUL-002 Container images are pinned and scanned | The criterion covers detection procedures that identify susceptibility to newly discovered vulnerabilities, here in the images that run in production. | |
| CC7.1 | Detecting vulnerabilities and configuration changes | VUL-003 Infrastructure code is scanned for misconfiguration | The criterion covers detecting changes to configurations that introduce new vulnerabilities. | |
| CC7.2 | Monitoring for anomalies and security events | LOG-001 Security-relevant actions are recorded in an audit log | The criterion covers monitoring system components for anomalies that indicate malicious acts; that monitoring depends on these events being recorded. | |
| CC7.2 | Monitoring for anomalies and security events | LOG-003 Cloud audit logging is enabled in infrastructure code | The criterion covers monitoring infrastructure for anomalies; an audit trail is the record that monitoring reads. | |
| CC7.2 | Monitoring for anomalies and security events | LOG-004 Alerts are defined for security and availability signals | The criterion covers monitoring system components and analysing anomalies; alerts are how anomalies reach a person. | |
| CC7.2 | Monitoring for anomalies and security events | LOG-005 Log retention is defined | The criterion covers analysing anomalies to determine whether they are security events; that analysis needs logs kept long enough. | |
| CC8.1 | Authorizing, testing and approving changes | CHG-001 Changes to the default branch require review before merge | The criterion covers authorizing and approving changes before they are implemented; a required review on the default branch is an approval step for every change. | |
| CC8.1 | Authorizing, testing and approving changes | CHG-002 Merges to the default branch require passing CI checks | The criterion covers testing and approving changes before they are implemented; a required check makes the test result a condition of the merge. | |
| CC8.1 | Authorizing, testing and approving changes | CHG-003 Production deployments run from the CI/CD pipeline | The criterion covers implementing changes through a controlled process; a pipeline-only deployment is the mechanism that keeps unapproved changes out of production. | |
| CC8.1 | Authorizing, testing and approving changes | DAT-003 Non-production environments do not use production data | The criterion's points of focus include protecting confidential and personal information during development and testing. | |
| CC8.1 | Authorizing, testing and approving changes | SDL-001 Automated tests run in CI on every proposed change | The criterion covers testing changes before they are implemented. | |
| CC8.1 | Authorizing, testing and approving changes | SDL-002 Static security analysis runs in CI | The criterion covers testing changes before they are implemented; static security analysis is a test applied to every proposed change. | |
| CC8.1 | Authorizing, testing and approving changes | SDL-003 Production and non-production environments are separate | The criterion covers testing changes before implementation; a separate environment is where that testing can happen without touching production. | |
| A1.2 | Backup, recovery infrastructure and environmental protections | BCK-001 Databases have automated backups with a retention period | The criterion covers data backup processes and recovery infrastructure. | |
| A1.2 | Backup, recovery infrastructure and environmental protections | BCK-002 Stored objects are protected against accidental deletion | The criterion covers data backup processes and recovery infrastructure. | |
| A1.2 | Backup, recovery infrastructure and environmental protections | BCK-003 Production data stores are redundant across zones | The criterion covers recovery infrastructure and environmental protections that keep the system available. | |
| C1.1 | Identifying and protecting confidential information | LOG-002 Logs do not contain secrets or request credentials | The criterion covers identifying and protecting confidential information; logs are a place where it leaks. | |
| C1.2 | Disposing of confidential information | DAT-001 A deletion path exists for user data | The criterion covers disposing of confidential information. | |
| C1.2 | Disposing of confidential information | DAT-002 Retention limits are enforced on stored data | The criterion covers disposing of confidential information once it is no longer needed. | |
| PI1.2 | Controls over system inputs | SDL-004 Request input is validated at the API boundary | The criterion covers controls over system inputs, including their completeness and accuracy. | |
| P4.2 | Retention of personal information | DAT-002 Retention limits are enforced on stored data | The criterion covers retaining personal information only as long as its purpose requires. | |
| P4.3 | Disposal of personal information | DAT-001 A deletion path exists for user data | The criterion covers secure disposal of personal information. | |

## 2. Criteria classified as outside the repository

For each row: confirm that the topic is a fair short label for the criterion, and that source code could not show it.

| Criterion | Topic used here | Evidence an auditor would ask for | Holds? |
|---|---|---|---|
| CC1.1 | Integrity and ethical values | Code of conduct, signed acknowledgements from staff, and records of how breaches were handled. | |
| CC1.2 | Board oversight | Board or oversight body charter, and minutes showing that security and internal control were reviewed. | |
| CC1.3 | Structure and reporting lines | Organization chart and documented security roles and responsibilities. | |
| CC1.4 | Competent people | Job descriptions, hiring and background check records, and training records for a sample of staff. | |
| CC1.5 | Accountability for control duties | Performance review records and policy acknowledgements showing that people are held to their control responsibilities. | |
| CC2.1 | Quality of information used for control | Descriptions of the data sources that controls rely on, and how their completeness and accuracy are checked. | |
| CC2.2 | Internal communication | Published policies, security awareness communication, and the channel staff use to report concerns. | |
| CC2.3 | Communication with outside parties | Customer-facing commitments (terms, security page, status page) and the process for notifying customers of incidents and changes. | |
| CC3.1 | Objectives for risk assessment | Documented security objectives and service commitments against which risk is assessed. | |
| CC3.2 | Risk identification and analysis | Risk assessment method and the current risk register with owners and ratings. | |
| CC3.3 | Fraud risk | Risk assessment entries that consider fraud, including misuse of privileged access. | |
| CC3.4 | Changes that affect internal control | Records showing that the risk assessment was revisited after significant business, technology or vendor changes. | |
| CC4.1 | Ongoing and separate evaluations | Internal audit reports, control testing results, penetration test reports and continuous monitoring output. | |
| CC4.2 | Reporting control deficiencies | Tracked deficiencies with owners and remediation dates, and evidence that management reviewed them. | |
| CC5.1 | Selecting control activities | The control matrix that links risks to the controls chosen to mitigate them. | |
| CC5.2 | General controls over technology | The description of technology general controls (access, change, operations) and who owns each. | |
| CC5.3 | Policies and procedures | Approved policies and procedures, their review history, and staff acknowledgements. | |
| CC6.2 | Registering and authorizing users | Access request and approval records for a sample of new users, and the joiner process. | |
| CC6.4 | Physical access | Physical access lists and logs for offices and data centres, or the provider's assurance report. | |
| CC6.5 | Disposal of physical assets | Device and media disposal records, including wipe or destruction certificates. | |
| CC6.8 | Unauthorized and malicious software | Endpoint protection coverage reports and the rules for who may install software on production systems. | |
| CC7.3 | Evaluating security events | Triage records showing how events were assessed and which became incidents. | |
| CC7.4 | Incident response | The incident response plan and the records of incidents handled in the period. | |
| CC7.5 | Recovery from incidents | Post-incident reviews and evidence that recovery actions and improvements were completed. | |
| CC9.1 | Mitigating business disruption risk | Business continuity plan, risk treatment for disruption scenarios, and insurance where relevant. | |
| CC9.2 | Vendor and partner risk | Vendor inventory, due diligence and review records, and security terms in contracts. | |
| A1.3 | Testing recovery plans | Results of restore tests and disaster recovery exercises, with dates and outcomes. | |
| PI1.1 | Information about processing objectives | Published specifications of what the system processes and delivers, such as product documentation and service descriptions. | |
| P1.1 | Privacy notice | The privacy notice, its change history, and how it is presented to data subjects. | |
| P2.1 | Choice and consent | Records of consent and of the choices offered to data subjects. | |
| P3.1 | Collection limited to stated purposes | A data inventory that links each personal data element to a purpose. | |
| P3.2 | Explicit consent for sensitive information | Consent records for the categories that require explicit consent. | |
| P4.1 | Use limited to stated purposes | Records of processing activities and reviews of new uses of personal data. | |
| P5.2 | Correction of personal information | A sample of handled correction requests. | |
| P6.1 | Disclosure to third parties with consent | Records of disclosures and the consent that covers each. | |
| P6.2 | Record of authorized disclosures | The disclosure register. | |
| P6.3 | Record of unauthorized disclosures | The breach and incident register. | |
| P6.4 | Privacy commitments from vendors | Data processing agreements and vendor privacy assessments. | |
| P6.5 | Vendor breach notification commitments | Contract clauses that require vendors to notify of breaches, and notifications received. | |
| P6.6 | Breach notification to data subjects and regulators | The breach notification procedure and notifications sent. | |
| P6.7 | Accounting of disclosures to data subjects | A sample of handled requests for an account of data held and disclosed. | |
| P7.1 | Quality of personal information | Procedures for keeping personal data accurate and complete. | |
| P8.1 | Inquiries, complaints and disputes | The complaint handling process and a log of privacy inquiries with their resolution. | |

## 3. Identifier list

Confirm that the document lists exactly these criteria and no others: CC1.1, CC1.2, CC1.3, CC1.4, CC1.5, CC2.1, CC2.2, CC2.3, CC3.1, CC3.2, CC3.3, CC3.4, CC4.1, CC4.2, CC5.1, CC5.2, CC5.3, CC6.1, CC6.2, CC6.3, CC6.4, CC6.5, CC6.6, CC6.7, CC6.8, CC7.1, CC7.2, CC7.3, CC7.4, CC7.5, CC8.1, CC9.1, CC9.2, A1.1, A1.2, A1.3, C1.1, C1.2, PI1.1, PI1.2, PI1.3, PI1.4, PI1.5, P1.1, P2.1, P3.1, P3.2, P4.1, P4.2, P4.3, P5.1, P5.2, P6.1, P6.2, P6.3, P6.4, P6.5, P6.6, P6.7, P7.1, P8.1.
