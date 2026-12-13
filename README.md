<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 640px)" srcset="./assets/cover-editorial-mobile-static.svg" />
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/cover-editorial-static.svg" />
  <source media="(max-width: 640px)" srcset="./assets/cover-editorial-mobile.svg" />
  <img src="./assets/cover-editorial.svg" width="100%" alt="Bavly Wagyh — an editorial research atlas for web and API security, security engineering and digital forensics. Decorative orbit illustrates the process: investigate, reproduce, verify." />
</picture>

<p align="center">
  <strong>Security Researcher · Security Engineer · Evidence-Led Product Builder</strong><br />
  Web/API Security &nbsp;·&nbsp; Authorization &nbsp;·&nbsp; Digital Forensics &nbsp;·&nbsp; Security Engineering
  <br /><br />
  <a href="mailto:bavlywagyh@gmail.com">Email</a> &nbsp; / &nbsp;
  <a href="https://www.linkedin.com/in/bavly-wagyh-9a4645208/">LinkedIn</a> &nbsp; / &nbsp;
  <a href="https://github.com/bavlybibo?tab=repositories">Public code</a>
</p>

I'm **Bavly Wagyh**, a **Network & Cyber Security Technology** undergraduate at **Elsewedy University of Technology (SUT), Egypt**, graduating in **2027**. My work sits at the point where a security claim becomes something an independent person can **reproduce, inspect, challenge and verify**.

I investigate trust boundaries, build security and forensics tools, and document where the evidence **does—and does not—support a conclusion**. My experience spans university research, public engineering projects, security competitions, practical industry training and responsible vulnerability disclosure.

**[Selected investigations](#01--selected-work)** &nbsp;·&nbsp; **[Research record](#02--research--disclosure)** &nbsp;·&nbsp; **[Methods](#03--how-i-work)** &nbsp;·&nbsp; **[Technical stack](#04--technical-range)** &nbsp;·&nbsp; **[Experience](#05--experience--education)**

---

## 01 / Selected work

<picture>
  <source media="(max-width: 640px)" srcset="./assets/work-ledger-mobile.svg" />
  <img src="./assets/work-ledger.svg" width="100%" alt="Editorial index of four public investigations: Insider Lens (568 positive cell-day keys and 10,524 retained source records in a fixed study), Principal Mirage (five reproduced authorization failures), CyberVault X and GeoTrace Forensics X." />
</picture>

<sub>The numbers above belong to their **named studies and reproductions**, not GitHub activity, total discovered vulnerabilities or live telemetry. Artwork uses an adapted open-source folio layout; see <a href="./THIRD_PARTY_NOTICES.md">attribution</a>.</sub>

### <sub>01 / SATELLITE EVIDENCE ENGINEERING</sub> [Insider Lens](https://github.com/bavlybibo/Insider-Lens)

**NASA Space Apps Cairo 2026 — Local Winner · Deployed research application · Three-person university team**

> The question: when MODIS and VIIRS differ in observation opportunity and sensitivity, what can a hotspot comparison actually justify?

I worked on the **application design and implementation, evidence-aware presentation, validation and release process**. Insider Lens lets an investigator explore the native MODIS/VIIRS records, a geographic map, UTC calendar, evidence retention and policy-sensitive CSV outputs. It makes missing observation opportunity visible instead of silently treating missing data as a zero.

<a href="https://insider-lens.pages.dev/?region=canada&amp;view=retention">
  <img src="https://raw.githubusercontent.com/bavlybibo/Insider-Lens/main/docs/assets/insider-lens-overview.png" width="100%" alt="Real Insider Lens deployment showing Canadian MODIS and VIIRS fire-evidence comparison with map, calendar and retention panels" />
</a>

| Fixed Canadian research comparison | Observed partition |
| :-- | --: |
| MODIS-only positive cell-day keys | **34** |
| Shared positive cell-day keys | **199** |
| VIIRS-only positive cell-day keys | **335** |
| **Distinct union** | **568** |
| **Retained native source records, both-native policy** | **10,524** |

These are **source-evidence partition counts** in a fixed study, **not** physical wildfire counts, ground-truth detection rates or a validated cross-sensor correction. The proposed harmonized G4 adjustment was **withheld** because its qualification bar was not met. The team won locally in Cairo; it was **not** selected among the global nominees.

**[Open the live investigation](https://insider-lens.pages.dev/?region=canada&view=retention)** · **[Read the source](https://github.com/bavlybibo/Insider-Lens)** · **[Scientific boundaries](https://github.com/bavlybibo/Insider-Lens/blob/main/docs/SCIENTIFIC_SCOPE.md)**

### <sub>02 / AUTHORIZATION RESEARCH</sub> [Principal Mirage](https://github.com/bavlybibo/principal-mirage-repro)

**Working vulnerability reproduction · Five end-to-end failure modes · Vulnerable and fixed controls**

<picture>
  <source media="(max-width: 640px)" srcset="./assets/authorization-boundary-mobile.svg" />
  <img src="./assets/authorization-boundary.svg" width="100%" alt="Principal Mirage's verified JWT flows through principal resolution, a vulnerable cache keyed only by subject, policy evaluation and an authorization route. A fixed control isolates authorization-equivalent contexts." />
</picture>

The failure is subtle: a token may be **cryptographically valid** while the application reuses **the wrong authorization principal**. The reproduction deliberately uses an unsafe `sub`-only principal-cache key and demonstrates how identity contexts can collapse across:

1. Issuers and identity namespaces.
2. Tenants and role boundaries.
3. Authentication-assurance levels such as MFA.
4. Delegated versus direct authority.
5. Authorization-version changes and stale privilege state.

The repository includes HTTP-style application routes, test credentials generated for the local demonstration, a vulnerable implementation, a reference fixed implementation and regression checks. The fix models **authorization-equivalent context identity**, not a claim that one universal cache key is correct for every system.

**[Reproduce the five chains](https://github.com/bavlybibo/principal-mirage-repro#30-second-reviewer-path)** · **[Read the security boundary](https://github.com/bavlybibo/principal-mirage-repro#the-vulnerable-security-boundary)**

### <sub>03 / LOCAL SECURITY PRODUCT ENGINEERING</sub> [CyberVault X](https://github.com/bavlybibo/CyberVaultX)

**Academic security product prototype · Local-first architecture · Security proof and reporting workflows**

My role includes **security architecture, vault workflows, reporting and quality assurance**. CyberVault X is built around an encrypted local SQLite vault and a documented threat model:

| Security boundary | Implementation and evidence |
| :-- | :-- |
| **Stored credentials** | AES-GCM encrypted fields, password-derived keys, recovery and encrypted backup/restore workflows. |
| **Password posture** | Weak/reused/stale/context-risk checks and a deterministic, local **Security Coach**; not an externally hosted AI model. |
| **Auditability** | Local audit hash-chain, proof checks, report-package verification and signed-manifest verification. |
| **Privacy** | Privacy-aware export preview, report options, synthetic demo-vault isolation and local processing. |
| **Hardening practice** | Attack-simulation exercises, regression tests, release-preflight checks and documented limitations. |

It's **not** advertised as an independently audited commercial password manager. The repository's screenshot directory may contain illustrative placeholders, so this profile deliberately presents the documented engineering evidence instead of passing a mockup off as a real running product.

**[Source and test commands](https://github.com/bavlybibo/CyberVaultX)** · **[Security model](https://github.com/bavlybibo/CyberVaultX/blob/main/docs/SECURITY_MODEL.md)** · **[Threat model](https://github.com/bavlybibo/CyberVaultX/blob/main/docs/THREAT_MODEL.md)**

### <sub>04 / FORENSIC PROVENANCE</sub> [GeoTrace Forensics X](https://github.com/bavlybibo/geotrace-forensics)

**Windows-first desktop forensic workbench · Local-first evidence handling · Privacy-gated enrichment**

GeoTrace brings **image intake, EXIF/container metadata, GPS inspection, SHA-256 integrity checks, case organization, OCR/map leads, reporting and optional local AI/geo enrichment** into one forensic workflow.

| What the analyst sees | What the system must preserve |
| :-- | :-- |
| **Native EXIF/GPS** | Metadata provenance and a reviewable evidence source. |
| **OCR/map/place clues** | Investigative **leads**, never silently promoted into verified GPS. |
| **Hashes and case records** | Integrity evidence and custody-related context. |
| **OSINT / online lookup** | Explicit privacy gates; evidence files are not silently uploaded. |
| **Report output** | Confidence boundaries, privacy considerations and case-specific context. |

The design principle is simple: **a plausible location is not a proven location**. Optional modules and experimental AI outputs do not automatically become courtroom-valid evidence.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 640px)" srcset="./assets/systems-mobile.svg" />
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/systems.svg" />
  <source media="(max-width: 640px)" srcset="./assets/systems-mobile-motion.gif" />
  <img src="./assets/systems-motion.gif" width="100%" alt="Conceptual workflows: CyberVault X moves from key derivation to AES-GCM encrypted storage and audit evidence; GeoTrace distinguishes native EXIF/GPS evidence from derived OCR or map leads and unknown claims." />
</picture>

<sub>Original system-model illustrations, **not** product screenshots or a claim that every optional module is always enabled.</sub>

**[Explore GeoTrace](https://github.com/bavlybibo/geotrace-forensics)** · **[Analyst guidance](https://github.com/bavlybibo/geotrace-forensics/blob/main/ANALYST_GUIDE.md)** · **[Privacy model](https://github.com/bavlybibo/geotrace-forensics/blob/main/PRIVACY.md)**

### <sub>05 / TEAM ENGINEERING & NETWORK POLICY</sub> [WiGuard Nexus](https://github.com/moayadayman15/WiGuard-Nexus-Packet-Tracer-Intelligence)

A collaborative academic wireless-policy project connecting **SSID/VLAN segmentation, role policy, Packet Tracer analysis, event ingestion, audits and reporting**. Its emphasis is making network configuration and access policy **checkable**, not merely diagrammed.

### <sub>06 / AI SECURITY & VULNERABILITY RESEARCH</sub> [Reference-Anchored Explainable Vulnerability Prioritization](https://github.com/bavlybibo/reference-anchored-vulnerability-prioritization)

**Research software preview · Temporal ML evaluation · Explainable ranking · Evidence-aware remediation**

This project investigates a practical question: how can vulnerability prioritization remain **stable, explainable and auditable** when the candidate list, available evidence and remediation capacity change?

The framework integrates CVE records, CISA KEV and historical FIRST EPSS evidence with four candidate ML pipelines, a frozen reference distribution, grouped Shapley attribution and an advisory patch-capacity policy. The engineering work was AI-assisted; the project is an academic research prototype, not a production scanner or a peer-reviewed publication.

| Verified engineering evidence | Observed result |
| :-- | --: |
| Automated local regression tests | **93 passed** |
| Bounded real-record diagnostic | **516 records examined** |
| Peer-composition stress trials | **30** |
| Maximum score shift, cohort-relative → anchored | **29.28 → 0 percentage points** |
| Historical EPSS queries / commit-pinned CVE versions | **20 / 10** |
| Hosted GitHub Actions validation | **Passed** |

The stability result concerns **fixed-reference scores**, not improved exploitation prediction, top-k invariance or superiority over EPSS. Full historical retraining and independent predictive validation remain open.

**[Project repository](https://github.com/bavlybibo/reference-anchored-vulnerability-prioritization)** · **[Validation run](https://github.com/bavlybibo/reference-anchored-vulnerability-prioritization/actions/runs/49169420825)**

<sub>Repository access is subject to its current GitHub visibility.</sub>

---

## 02 / Research & disclosure

| Record | Specific scope |
| :-- | :-- |
| **Responsible vulnerability disclosure** | Accepted and closed **paid** findings involving **Apple, Huawei and Porsche**. Report details are private where disclosure rules require it; these are not public CVEs or claims of employment with those organizations. |
| **NASA Space Apps Cairo 2026** | **Local Winner** with Insider Lens. Cairo recognition is separate from global judging. |
| **ICMTC Cybersecurity 2026** | University team reached **Top 5 in qualifiers** and **Top 10 in the final**. |
| **CTFs and practical labs** | Web exploitation, authorization/authentication, digital forensics, cryptography, reverse engineering, OSINT and pwn-oriented challenges. Public solutions are shared only when permitted. |

<details>
<summary><b>What a responsible security report looks like in my workflow</b></summary>

1. Confirm the authorized scope and the expected trust boundary.
2. Reproduce the behavior with the smallest defensible test case.
3. Establish impact without escalating beyond what is needed.
4. Preserve request/response evidence, conditions, uncertainty and a safe remediation path.
5. Disclose privately and respect publication and embargo requirements.

I don't publish customer identifiers, confidential reports, private exploit chains or unreleased challenge flags to make a portfolio look more dramatic.

</details>

---

## 03 / How I work

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 640px)" srcset="./assets/research-signal-mobile-static.svg" />
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/research-signal-static.svg" />
  <source media="(max-width: 640px)" srcset="./assets/research-signal-mobile.svg" />
  <img src="./assets/research-signal.svg" width="100%" alt="Conceptual signal network of security investigation, evidence preservation, reproduction, product engineering and validation. It is an illustration, not live telemetry." />
</picture>

<sub>Conceptual illustration, not a live graph of vulnerabilities or incidents. Adapted from open-source artwork; see <a href="./THIRD_PARTY_NOTICES.md">licenses and source attribution</a>.</sub>

My default loop: **scope → reproduce → preserve evidence → validate against failure cases → communicate limits**.

| Habit | Why it matters |
| :-- | :-- |
| **Threat model first** | A security feature is meaningful only relative to a threat and a trust boundary. |
| **Vulnerable + fixed control** | A patch should block the demonstrated failure *and* preserve legitimate behavior. |
| **Evidence lineage** | A sensor record, image clue, test result or audit event should keep its source and limitations. |
| **Adversarial and regression testing** | Happy-path demos are insufficient for a security claim. |
| **Release honesty** | A withheld qualification, optional feature or synthetic artifact is labeled as such. |

---

## 04 / Technical range

I work across both **offensive-security reasoning** and **defensive/security-product engineering**. These are practical focus areas, not a claim of equal expertise in every tool.

| Area | Working knowledge and applied tools |
| :-- | :-- |
| **Web & API security** | HTTP/HTTPS, authorization/IDOR, authentication and sessions, XSS, SQL injection, business-logic flaws, API analysis, Burp Suite, OWASP testing workflows. |
| **Discovery & validation** | Nmap, Nuclei, sqlmap, subfinder, gobuster, wfuzz, Metasploit and reproducible reporting within authorized scope. |
| **Networks & detection** | TCP/IP, network segmentation, VLANs, Wireshark, firewall administration, access control, SOC workflows and network evidence. |
| **Forensic workflows** | EXIF/GPS, OCR/OSINT leads, hashing, provenance, evidence confidence, case/report workflows and privacy boundaries. |
| **AI security & research software** | Python, scikit-learn, Random Forest, XGBoost, LightGBM, temporal validation, CVE/KEV/EPSS, grouped Shapley attribution, reproducible experiments. |
| **Engineering & systems** | Python, JavaScript, PHP, C++, Java; Flask, Laravel, SQL/MySQL, REST APIs, Git, Linux, Windows/Windows Server, desktop UI development. |

**Practical distinction:** some tools come from projects, others from internships, coursework, labs and competition practice. A tool's appearance here does not imply an independent professional certification.

---

## 05 / Experience & education

### Education

**B.S. in Network & Cyber Security Technology** — Elsewedy University of Technology (SUT), Egypt · **Expected 2027**

Applied study in web/network security, operating systems, identity and access control, secure software design, threat modeling, forensics and AI/ML-related cybersecurity topics.

### Industry training

| Organization | Applied exposure |
| :-- | :-- |
| **Orange Business** | Network security, Fortinet/Palo Alto firewall operations, SOC L1/L2-oriented workflows. |
| **Elsewedy ESC** | Enterprise infrastructure, Active Directory, Windows Server, data-center and identity/security administration. |
| **Egyptian Arab Land Bank (EALB)** | IT/network-security internship, Windows/domain operations, routing/NAT, Laravel/API basics and secure-coding practice. |

### Structured learning and course credentials

- **Google** — Cybersecurity Certificate.
- **IBM SkillsBuild** — Cybersecurity Fundamentals.
- **TryHackMe** — Junior Penetration Tester learning path and hands-on labs.
- **ITI** — Ethical Hacking and Computer Networks Implementation.
- **Meta** — JavaScript Developer learning certificate.
- **Additional study:** eJPT/eWPT and Cisco CCNA tracks; passing these professional certification exams is **not claimed** here.

The items above are **course/completion learning records**, not a blanket claim of active professional licensure. Direct verification links can be added when available.

---

## 06 / On the workbench

**Insider Eye** — ongoing, privately developed insider-threat research and engineering platform. Areas of investigation include endpoint policy, trustworthy evidence acquisition, backend authorization, operational testing and bounded AI-assisted detection evaluation. It is a work in progress, **not** an announced, externally validated product.

**What I want to keep improving:** more independently reproducible findings; stronger threat models and test harnesses; deeper authorization research; realistic forensic provenance; measured AI-security evaluation; and tools people can actually operate under constraints.

---

<p align="center">
  <strong>Have a security boundary worth investigating, a research question, or a system worth building?</strong><br />
  <a href="mailto:bavlywagyh@gmail.com">Let's talk</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/bavly-wagyh-9a4645208/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="https://github.com/bavlybibo?tab=repositories">Explore the public work</a>
  <br /><br />
  <sub>Bavly Wagyh · Cairo, Egypt · Practical security, traceable claims, evidence before assertion.</sub>
</p>
