<div align="center">

# 🧠 Auton QaSist

### The AI-Native Quality Engineering Platform for Modern APIs

**Test Generation • API Testing • Browser Automation • Monitoring • Observability — Unified.**

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen?style=for-the-badge&logo=githubactions&logoColor=white)](#)
[![License](https://img.shields.io/badge/license-Enterprise%20%2F%20OSS-blue?style=for-the-badge)](#-license)
[![.NET 8](https://img.shields.io/badge/.NET-8.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](#)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](#)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](#)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](#)
[![Kubernetes](https://img.shields.io/badge/Kubernetes-Native-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)](#)

[![SOC2](https://img.shields.io/badge/SOC2-Type%20II-black?style=flat-square)](#-security)
[![Uptime](https://img.shields.io/badge/uptime-99.95%25-success?style=flat-square)](#)
[![Contributors](https://img.shields.io/badge/contributors-welcome-orange?style=flat-square)](#-contributing)
[![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](#-contributing)

**One platform. Every API quality signal. Powered by AI.**

[Website](#) · [Documentation](#) · [Live Demo](#) · [Request Enterprise Trial](#) · [Slack Community](#)

</div>

---

<div align="center">
<img src="https://via.placeholder.com/1280x640.png?text=Auton+QaSist+%7C+Unified+Dashboard" alt="Auton QaSist Dashboard Hero Banner" width="100%" />
<sub><i>Placeholder — Replace with actual product hero banner (Dashboard Overview)</i></sub>
</div>

---

## 📖 Table of Contents

- [🌟 Product Overview](#-product-overview)
- [💡 Why Auton QaSist](#-why-auton-qasist)
- [🆚 Auton QaSist vs. The Market](#-auton-qasist-vs-the-market)
- [🧩 Core Features](#-core-features)
  - [🤖 AI Test Generation](#-ai-test-generation)
  - [🚀 API Testing](#-api-testing)
  - [🎭 Browser Automation](#-browser-automation)
  - [📊 Monitoring](#-monitoring)
  - [📈 Observability](#-observability)
  - [📅 Scheduled Execution](#-scheduled-execution)
  - [🔔 Alerting & Notifications](#-alerting--notifications)
  - [🌐 Environment Management](#-environment-management)
  - [👥 Team Collaboration](#-team-collaboration--rbac)
  - [📑 Reports & Analytics](#-reports--analytics)
  - [📚 API Documentation](#-api-documentation)
  - [🔒 Security](#-security)
  - [☁️ SaaS & Multi-Tenancy](#️-saas--multi-tenancy)
- [🖼️ Screenshots](#️-screenshots)
- [🏗️ Architecture](#️-architecture)
  - [System Architecture Diagram](#system-architecture-diagram)
  - [High-Level System Design](#high-level-system-design)
  - [Microservice Architecture](#microservice-architecture)
  - [Request Flow](#request-flow)
  - [AI Test Generation Flow](#ai-test-generation-flow)
  - [Monitoring Flow](#monitoring-flow)
  - [Test Execution Pipeline](#test-execution-pipeline)
  - [Database Entity Relationships](#database-entity-relationships)
- [🛠️ Technology Stack](#️-technology-stack)
- [📁 Folder Structure](#-folder-structure)
- [⚡ Installation](#-installation)
- [🐳 Docker Setup](#-docker-setup)
- [🔧 Environment Variables](#-environment-variables)
- [⚙️ Configuration](#️-configuration)
- [💻 Running Locally](#-running-locally)
- [🚢 Deployment Guide](#-deployment-guide)
- [🔐 Authentication](#-authentication)
- [📡 API Examples](#-api-examples)
- [🧪 AI Workflow](#-ai-workflow-deep-dive)
- [🔭 Monitoring Workflow](#-monitoring-workflow-deep-dive)
- [🔁 Test Execution Workflow](#-test-execution-workflow-deep-dive)
- [🔄 CI/CD Integration](#-cicd-integration)
- [🗺️ Roadmap](#️-roadmap)
- [❓ FAQ](#-faq)
- [🩺 Troubleshooting](#-troubleshooting)
- [🤝 Contributing](#-contributing)
- [📜 License](#-license)
- [🆘 Support](#-support)
- [📬 Contact](#-contact)
- [🔮 Future Enhancements](#-future-enhancements)

---

## 🌟 Product Overview

**Auton QaSist** is an AI-native, enterprise-grade SaaS platform that unifies the entire API quality lifecycle — from **test generation** and **functional testing**, to **browser automation**, **continuous monitoring**, and **full-stack observability** — into a single, cohesive product.

Instead of stitching together Postman for testing, Playwright for browser automation, Datadog for monitoring, and Swagger for documentation, teams can run their **entire API quality engineering practice** from one intelligent workspace.

Auton QaSist is built for organizations that treat **API quality as a first-class engineering discipline** — not an afterthought bolted on before release.

> **In one sentence:** Auton QaSist uses AI to generate, execute, monitor, and explain the quality of your APIs — continuously, automatically, and at enterprise scale.

### Who is it for?

| Persona | What Auton QaSist gives them |
|---|---|
| 👩‍💻 **Developers** | Instant AI-generated tests for every endpoint they write, integrated directly into their PR workflow |
| 🧪 **QA Engineers** | A no-code/low-code test authoring surface with AI assistance, reducing manual test-case writing by up to 80% |
| ⚙️ **DevOps Engineers** | Native CI/CD hooks, Kubernetes-ready deployments, and infrastructure-level monitoring in one pane of glass |
| 🧭 **CTOs & Engineering Leaders** | Org-wide quality dashboards, SLA compliance tracking, and audit-ready reporting |
| 📋 **Product Managers** | Release readiness insights, regression trend charts, and plain-language quality summaries |
| 🏢 **Enterprise Customers** | SOC2-aligned security, RBAC, SSO, multi-region deployment, and dedicated SLAs |

---

## 💡 Why Auton QaSist

Modern engineering teams juggle **4–6 disconnected tools** to answer one question: *"Is our API healthy, correct, and production-ready?"*

```mermaid
flowchart LR
    subgraph Before["😩 Before Auton QaSist"]
        direction TB
        A1[Postman<br/>Manual API Testing]
        A2[Playwright<br/>Separate E2E Suite]
        A3[Datadog<br/>Infra Monitoring]
        A4[Swagger<br/>Static Docs]
        A5[Custom Scripts<br/>Test Data & Reports]
    end

    subgraph After["🚀 With Auton QaSist"]
        direction TB
        B1((Auton QaSist<br/>Unified Platform))
    end

    A1 -.->|Consolidated| B1
    A2 -.->|Consolidated| B1
    A3 -.->|Consolidated| B1
    A4 -.->|Consolidated| B1
    A5 -.->|Consolidated| B1

    style Before fill:#2b1010,stroke:#ff4d4d,color:#fff
    style After fill:#0f2b16,stroke:#2ecc71,color:#fff
    style B1 fill:#1a1a2e,stroke:#7b61ff,color:#fff,stroke-width:2px
```

### The Core Problem

- 🧩 **Fragmentation** — Test cases live in Postman, E2E flows live in Playwright, uptime lives in Datadog, and docs live in Swagger. No single source of truth.
- ⏱️ **Manual Effort** — QA engineers spend 60–70% of their time *writing* tests instead of *analyzing* results.
- 🕳️ **Blind Spots** — Functional tests pass, but nobody notices a 3-second latency regression until a customer complains.
- 💸 **Tool Sprawl Cost** — Multiple subscriptions, multiple logins, multiple data silos, multiple places to look during an incident.

### The Auton QaSist Answer

- ✅ **One platform** for test generation, execution, monitoring, and reporting.
- ✅ **AI-generated test coverage** from your OpenAPI spec in minutes, not days.
- ✅ **Continuous monitoring** built on the same execution engine as your functional tests — no data drift between tools.
- ✅ **Enterprise-ready** from day one: RBAC, multi-tenancy, audit logs, and compliance tooling.

---

## 🆚 Auton QaSist vs. The Market

Auton QaSist is designed to replace — not integrate alongside — point solutions like Postman, Playwright, and Datadog for API quality use cases.

| Feature | 🧠 **Auton QaSist** | 📮 Postman | 🎭 Playwright | 📊 Datadog |
|---|:---:|:---:|:---:|:---:|
| AI-generated test cases | ✅ Native | ⚠️ Limited (add-on) | ❌ | ❌ |
| REST API testing & collections | ✅ | ✅ | ⚠️ Via custom code | ❌ |
| Browser / E2E automation | ✅ | ❌ | ✅ | ❌ |
| Cross-browser execution | ✅ | ❌ | ✅ | ❌ |
| Uptime & health monitoring | ✅ | ⚠️ Basic monitors | ❌ | ✅ |
| Latency & performance graphs | ✅ | ⚠️ Limited | ❌ | ✅ |
| Distributed tracing | ✅ | ❌ | ❌ | ✅ |
| Log aggregation | ✅ | ❌ | ❌ | ✅ |
| Root cause analysis (AI-assisted) | ✅ | ❌ | ❌ | ⚠️ Manual |
| Scheduled test execution (cron) | ✅ | ✅ | ⚠️ Via CI only | ✅ |
| Multi-channel alerting | ✅ | ⚠️ Limited | ❌ | ✅ |
| Interactive API documentation | ✅ | ✅ | ❌ | ❌ |
| Team RBAC & organizations | ✅ | ✅ | ❌ | ✅ |
| PDF / Excel / HTML reporting | ✅ | ⚠️ Basic | ⚠️ HTML only | ⚠️ Dashboards only |
| Native CI/CD pipeline integration | ✅ | ✅ | ✅ | ✅ |
| SaaS multi-tenancy & billing | ✅ | ✅ | ❌ | ✅ |
| Single unified data model | ✅ | ❌ | ❌ | ❌ |

> 🧠 **Bottom line:** Auton QaSist combines Postman's testing ergonomics, Playwright's automation power, Datadog's observability depth, and Swagger's documentation clarity — unified by an AI layer none of them offer natively.

---

## 🧩 Core Features

### 🤖 AI Test Generation

Auton QaSist's AI engine analyzes your API surface and automatically generates comprehensive, production-grade test suites.

**Supported Input Sources:**

- 📄 Swagger / OpenAPI (2.0 & 3.x) specifications
- 🌐 Live REST API introspection
- 🔗 Existing endpoint discovery (traffic-based learning)
- 📋 Request/response sample pairs
- 🧬 JSON Schema definitions

**Generated Test Categories:**

| Category | Description | Example |
|---|---|---|
| ✅ **Positive Tests** | Valid inputs, expected happy-path behavior | `POST /users` with valid payload → `201 Created` |
| ❌ **Negative Tests** | Invalid inputs, malformed requests | Missing required field → `400 Bad Request` |
| 📏 **Boundary Tests** | Edge values, min/max limits, empty/null values | `age = -1`, `age = 151`, empty strings |
| 🛡️ **Security Tests** | Injection, auth bypass, IDOR, header abuse | SQLi payloads, broken object-level auth |
| ⚡ **Performance Scenarios** | Load spikes, concurrent requests, timeout behavior | 500 concurrent `GET` requests |
| 🔍 **Validation Tests** | Schema conformance, data type checks, contract validation | Response schema drift detection |

```mermaid
flowchart TD
    A[📄 Upload OpenAPI Spec / Connect Live API] --> B[🧠 AI Semantic Analysis Engine]
    B --> C{Endpoint Classification}
    C --> D[✅ Positive Test Generator]
    C --> E[❌ Negative Test Generator]
    C --> F[📏 Boundary Test Generator]
    C --> G[🛡️ Security Test Generator]
    C --> H[⚡ Performance Test Generator]
    D & E & F & G & H --> I[🧪 Test Suite Assembly]
    I --> J[👤 Human Review & Approval]
    J --> K[💾 Save to Collection]
    K --> L[▶️ Ready for Execution]
```

---

### 🚀 API Testing

A first-class REST testing experience inspired by the best of Postman, reimagined for team collaboration and AI assistance.

- 📁 **Collections** — Organize requests into folders, suites, and reusable modules
- 🌍 **Environments** — Dev, QA, UAT, Staging, Production — swap contexts instantly
- 🔤 **Variables** — Global, environment, collection, and runtime variables with dynamic interpolation
- 🔑 **Authentication** — OAuth2, JWT, API Keys, Basic Auth, Bearer Tokens, custom auth flows
- 📋 **Headers & Query Parameters** — Full control with autocomplete and validation
- 📦 **Request Body Editor** — JSON, XML, form-data, GraphQL, raw text with schema-aware linting
- ✔️ **Response Validation** — Status codes, headers, body schema, response time assertions
- 🧠 **Assertions Engine** — Declarative and scriptable (JavaScript/TypeScript) assertions
- 📜 **Pre-request & Test Scripts** — Full scripting support for chaining and dynamic data

---

### 🎭 Browser Automation

End-to-end UI testing built on a modern automation engine, comparable to Playwright.

- 🌐 Full browser automation (Chromium, Firefox, WebKit)
- 🖱️ UI interaction recording and playback
- 🔁 End-to-end user journey testing
- 🌍 Cross-browser and cross-device execution
- 📸 Automatic screenshots on failure
- 🎥 Video recording of full test runs
- 🔍 Interactive trace viewer for step-by-step debugging
- 🔗 Combine API + UI assertions in a single test flow

---

### 📊 Monitoring

Continuous, always-on monitoring of your API's health — built on the same execution engine as your functional tests, ensuring data consistency.

- 💓 **Uptime Monitoring** — Global and regional endpoint checks
- 🩺 **Health Checks** — Custom health probes with configurable assertions
- ⏱️ **Response Time Tracking** — P50 / P90 / P95 / P99 latency metrics
- 📉 **Latency Graphs** — Real-time and historical latency visualization
- ⚠️ **Error Rate Tracking** — 4xx/5xx trend analysis
- 📊 **Availability Reports** — SLA compliance and uptime percentage
- 🚀 **Performance Metrics** — Throughput, saturation, and resource correlation
- 📈 **Historical Trends** — 30/60/90-day rolling comparisons

---

### 📈 Observability

Full-stack observability that goes beyond "is it up" to "why did it break."

- 🖥️ **Dashboards** — Customizable, real-time, drag-and-drop widgets
- 📜 **Logs** — Centralized, searchable, correlated with test executions
- 📐 **Metrics** — Custom and system metrics with flexible querying
- 🔗 **Traces** — Distributed tracing across microservices
- 🔔 **Alerts** — Threshold-based and anomaly-based alerting
- 🕒 **Incident Timeline** — Chronological view of everything that happened during an outage
- 🧩 **Root Cause Analysis** — AI-assisted correlation between failures, deploys, and infrastructure events

```mermaid
flowchart LR
    A[🔍 Anomaly Detected] --> B[📜 Correlate Logs]
    A --> C[📐 Correlate Metrics]
    A --> D[🔗 Correlate Traces]
    B & C & D --> E[🧠 AI Root Cause Engine]
    E --> F[📋 Suggested Root Cause]
    F --> G[🔔 Alert with Context]
    G --> H[👤 On-call Engineer]
```

---

### 📅 Scheduled Execution

Automate test and monitor execution on any cadence your team needs.

| Frequency | Use Case |
|---|---|
| Every minute | Critical production uptime checks |
| Hourly | High-traffic endpoint regression checks |
| Daily | Full regression suite runs |
| Weekly | Long-tail integration validation |
| Monthly | Compliance and audit test runs |
| Custom cron | Any bespoke schedule your team requires |

```
# Example cron expressions supported natively
*/1 * * * *      → Every minute
0 * * * *        → Every hour
0 2 * * *        → Daily at 2:00 AM
0 6 * * 1        → Every Monday at 6:00 AM
0 0 1 * *        → First day of every month
```

---

### 🔔 Alerting & Notifications

Stay informed the moment something breaks — through the channels your team already uses.

**Supported Channels:**

📧 Email · 💬 Slack · 🟣 Microsoft Teams · 🎮 Discord · 🔗 Custom Webhooks

**Trigger Conditions:**

- ❌ Test failure detected
- 🔴 Endpoint is down
- 🐢 Latency exceeds defined threshold
- 🔓 SSL certificate nearing expiration
- 🔄 API contract/schema change detected

---

### 🌐 Environment Management

Manage the full lifecycle of your API across every stage:

`Development` → `QA` → `UAT` → `Staging` → `Production`

Each environment supports isolated variables, secrets, base URLs, and access permissions — ensuring tests never leak credentials or data across contexts.

---

### 👥 Team Collaboration & RBAC

- 🏢 **Organizations** — Top-level tenant boundary for enterprise accounts
- 📁 **Projects** — Group collections, monitors, and reports by product or service
- 👥 **Teams** — Sub-groups within an organization for squad-level ownership
- 🎭 **Roles** — Owner, Admin, Editor, Viewer, and custom roles
- 🔐 **Permissions** — Granular, resource-level access control
- 🛡️ **RBAC** — Full role-based access control across every entity in the platform

---

### 📑 Reports & Analytics

Generate audit-ready, stakeholder-friendly reports in multiple formats.

| Format | Best For |
|---|---|
| 🖥️ HTML | Interactive sharing, embedding in internal portals |
| 📄 PDF | Executive summaries, compliance archives |
| 📊 Excel | Data analysis, historical trend modeling |

**Report Contents:**

- ✅ Pass/fail rate by suite and endpoint
- ❌ Failure details with stack traces and payloads
- ⏱️ Execution duration breakdown
- 📊 Historical comparisons across runs
- 📈 Trend charts (pass rate, latency, flakiness over time)

---

### 📚 API Documentation

Auto-generated, interactive API documentation — similar to Swagger UI — built directly from your collections and OpenAPI specs. Documentation stays **in sync with your tests**, eliminating drift between what's documented and what's actually verified.

---

### 🔒 Security

- 🔑 JWT (JSON Web Tokens)
- 🔐 OAuth 2.0 (Authorization Code, Client Credentials, PKCE)
- 🗝️ API Keys
- 👤 Basic Authentication
- 🎫 Bearer Tokens
- 🔒 Centralized Secrets Management with encryption at rest

---

### ☁️ SaaS & Multi-Tenancy

Auton QaSist is built as a true multi-tenant SaaS platform:

- 🏢 **Multi-Tenancy** — Fully isolated data per organization
- 🏛️ **Organization Management** — Multiple organizations per account, delegated admin
- 💳 **Subscription Plans** — Free, Pro, Team, and Enterprise tiers
- 🧾 **Billing** — Usage-based and seat-based billing models
- 👤 **User Management** — Invitations, SSO, SCIM provisioning
- 📊 **Usage Analytics** — Track consumption, seats, executions, and API calls per organization

---

## 🖼️ Screenshots

> Replace placeholders below with actual product screenshots before publishing.

| Dashboard | Monitoring |
|---|---|
| ![Dashboard](https://via.placeholder.com/600x360.png?text=Dashboard+Overview) | ![Monitoring](https://via.placeholder.com/600x360.png?text=Monitoring+View) |

| API Testing | Execution History |
|---|---|
| ![API Testing](https://via.placeholder.com/600x360.png?text=API+Testing+Workspace) | ![Execution History](https://via.placeholder.com/600x360.png?text=Execution+History) |

| AI Test Generator | Reports |
|---|---|
| ![AI Test Generator](https://via.placeholder.com/600x360.png?text=AI+Test+Generator) | ![Reports](https://via.placeholder.com/600x360.png?text=Reports+%26+Exports) |

| Analytics | Projects |
|---|---|
| ![Analytics](https://via.placeholder.com/600x360.png?text=Analytics+Dashboard) | ![Projects](https://via.placeholder.com/600x360.png?text=Projects+Overview) |

| Environments | Settings |
|---|---|
| ![Environments](https://via.placeholder.com/600x360.png?text=Environment+Manager) | ![Settings](https://via.placeholder.com/600x360.png?text=Org+Settings) |

---

## 🏗️ Architecture

### System Architecture Diagram

```mermaid
flowchart TB
    subgraph Client["🖥️ Client Layer"]
        Web[React + TypeScript SPA]
        Mobile[Mobile / Responsive Web]
        CLI[Auton QaSist CLI]
    end

    subgraph Gateway["🚪 API Gateway"]
        GW[ASP.NET Core Gateway<br/>Auth · Rate Limiting · Routing]
    end

    subgraph Core["🧠 Core Services (Clean Architecture)"]
        AuthSvc[Identity & Auth Service]
        TestSvc[Test Management Service]
        AISvc[AI Generation Service]
        ExecSvc[Execution Engine Service]
        MonSvc[Monitoring Service]
        ReportSvc[Reporting Service]
        NotifSvc[Notification Service]
        OrgSvc[Org & Billing Service]
    end

    subgraph Data["💾 Data Layer"]
        PG[(PostgreSQL<br/>Primary Store)]
        Redis[(Redis<br/>Cache & Queues)]
        Blob[(Blob Storage<br/>Screenshots / Videos / Reports)]
    end

    subgraph Async["⚙️ Background Processing"]
        Hangfire[Hangfire<br/>Scheduled Jobs]
        SignalRHub[SignalR<br/>Real-time Updates]
    end

    subgraph External["🌍 External Integrations"]
        Slack[Slack]
        Teams[MS Teams]
        Discord[Discord]
        Email[Email/SMTP]
        Webhooks[Custom Webhooks]
        CICD[CI/CD Providers]
    end

    Web & Mobile & CLI --> GW
    GW --> AuthSvc & TestSvc & AISvc & ExecSvc & MonSvc & ReportSvc & OrgSvc

    TestSvc & AISvc & ExecSvc & MonSvc & ReportSvc & OrgSvc --> PG
    TestSvc & ExecSvc & MonSvc --> Redis
    ExecSvc --> Blob
    ReportSvc --> Blob

    ExecSvc --> Hangfire
    MonSvc --> Hangfire
    Hangfire --> SignalRHub
    SignalRHub -.->|Live Updates| Web

    NotifSvc --> Slack & Teams & Discord & Email & Webhooks
    ExecSvc --> NotifSvc
    MonSvc --> NotifSvc
    GW <--> CICD

    style Client fill:#1a1a2e,stroke:#7b61ff,color:#fff
    style Gateway fill:#16213e,stroke:#0f3460,color:#fff
    style Core fill:#0f3460,stroke:#7b61ff,color:#fff
    style Data fill:#053b06,stroke:#2ecc71,color:#fff
    style Async fill:#3b2405,stroke:#f39c12,color:#fff
    style External fill:#3b0d05,stroke:#e74c3c,color:#fff
```

---

### High-Level System Design

Auton QaSist follows **Clean Architecture** principles across all backend services, ensuring strict separation of concerns:

```mermaid
flowchart TB
    subgraph L1["🎯 Domain Layer"]
        Entities[Entities & Value Objects]
        Interfaces[Repository & Service Interfaces]
    end

    subgraph L2["⚙️ Application Layer"]
        UseCases[Use Cases / CQRS Handlers]
        DTOs[DTOs & Validators]
        Mediator[MediatR Pipeline]
    end

    subgraph L3["🔌 Infrastructure Layer"]
        DapperRepo[Dapper Repositories]
        RedisCache[Redis Cache Provider]
        ExternalAPIs[External Integrations]
        HangfireJobs[Hangfire Job Runners]
    end

    subgraph L4["🌐 Presentation Layer"]
        Controllers[ASP.NET Core Controllers]
        Hubs[SignalR Hubs]
        Middleware[Auth / Logging / Error Middleware]
    end

    L4 --> L2
    L2 --> L1
    L3 --> L1
    L2 --> L3

    style L1 fill:#0f3460,color:#fff
    style L2 fill:#16213e,color:#fff
    style L3 fill:#1a1a2e,color:#fff
    style L4 fill:#0d1b2a,color:#fff
```

---

### Microservice Architecture

```mermaid
flowchart LR
    subgraph Edge["Edge"]
        APIGW[API Gateway / BFF]
    end

    subgraph Services["Domain Microservices"]
        S1[Identity Service]
        S2[Test Management Service]
        S3[AI Generation Service]
        S4[Execution Engine]
        S5[Monitoring Service]
        S6[Notification Service]
        S7[Reporting Service]
        S8[Billing & Org Service]
    end

    subgraph MQ["Messaging"]
        Bus[[Redis Streams / Message Bus]]
    end

    subgraph Stores["Data Stores"]
        DB1[(Postgres: Identity)]
        DB2[(Postgres: Tests)]
        DB3[(Postgres: Monitoring)]
        DB4[(Postgres: Billing)]
    end

    APIGW --> S1 & S2 & S3 & S4 & S5 & S6 & S7 & S8
    S2 --> Bus
    S3 --> Bus
    S4 --> Bus
    S5 --> Bus
    Bus --> S6
    Bus --> S7

    S1 --> DB1
    S2 --> DB2
    S3 --> DB2
    S4 --> DB2
    S5 --> DB3
    S8 --> DB4
```

---

### Request Flow

```mermaid
sequenceDiagram
    actor User
    participant Web as React SPA
    participant GW as API Gateway
    participant Auth as Identity Service
    participant Test as Test Service
    participant Exec as Execution Engine
    participant DB as PostgreSQL
    participant Hub as SignalR Hub

    User->>Web: Trigger "Run Collection"
    Web->>GW: POST /api/executions
    GW->>Auth: Validate JWT
    Auth-->>GW: 200 OK (claims)
    GW->>Test: Fetch Collection & Requests
    Test->>DB: SELECT collection, requests
    DB-->>Test: Collection data
    Test-->>GW: Collection payload
    GW->>Exec: Enqueue Execution Job
    Exec->>DB: INSERT execution (status: Running)
    Exec-->>Hub: Broadcast "execution.started"
    Hub-->>Web: Real-time status update
    Exec->>Exec: Execute Requests + Assertions
    Exec->>DB: UPDATE execution (status: Completed)
    Exec-->>Hub: Broadcast "execution.completed"
    Hub-->>Web: Live results rendered
    Web-->>User: Display Pass/Fail Report
```

---

### AI Test Generation Flow

```mermaid
sequenceDiagram
    actor QA as QA Engineer
    participant Web as React SPA
    participant GW as API Gateway
    participant AI as AI Generation Service
    participant LLM as AI/LLM Engine
    participant Test as Test Management Service
    participant DB as PostgreSQL

    QA->>Web: Upload OpenAPI Spec
    Web->>GW: POST /api/ai/generate
    GW->>AI: Forward Spec + Preferences
    AI->>AI: Parse & Normalize Spec
    AI->>LLM: Request Test Case Synthesis
    LLM-->>AI: Generated Test Scenarios (JSON)
    AI->>AI: Validate & Categorize Tests
    AI->>Test: Persist Draft Test Suite
    Test->>DB: INSERT draft tests
    AI-->>Web: Return Generated Suite Preview
    QA->>Web: Review, Edit, Approve
    Web->>Test: PATCH /api/tests/approve
    Test->>DB: UPDATE tests (status: Approved)
    Test-->>Web: Suite Ready for Execution
```

---

### Monitoring Flow

```mermaid
flowchart TD
    A[⏰ Hangfire Scheduler Trigger] --> B[🔍 Fetch Monitor Configuration]
    B --> C[📡 Execute Health Check Request]
    C --> D{Response Valid?}
    D -->|✅ Yes| E[📊 Record Metrics<br/>Latency / Status / Size]
    D -->|❌ No| F[🚨 Mark as Failure]
    E --> G{Threshold Breached?}
    F --> G
    G -->|Yes| H[🔔 Trigger Alert Pipeline]
    G -->|No| I[💾 Store to Time-Series Store]
    H --> J[📧 Notify via Configured Channels]
    H --> I
    I --> K[📈 Update Dashboards in Real-Time]
```

---

### Test Execution Pipeline

```mermaid
flowchart LR
    A[📥 Trigger<br/>Manual / Scheduled / CI] --> B[🧾 Load Collection & Environment]
    B --> C[🔐 Resolve Auth & Secrets]
    C --> D[▶️ Execute Pre-Request Scripts]
    D --> E[📡 Send Request]
    E --> F[✅ Run Assertions]
    F --> G[📸 Capture Artifacts<br/>Screenshots / Logs / Traces]
    G --> H{More Requests?}
    H -->|Yes| C
    H -->|No| I[📊 Aggregate Results]
    I --> J[💾 Persist Execution Record]
    J --> K[🔔 Notify on Failure/Threshold]
    J --> L[📑 Generate Report]
```

---

### Database Entity Relationships

```mermaid
erDiagram
    ORGANIZATION ||--o{ PROJECT : owns
    ORGANIZATION ||--o{ USER : has
    ORGANIZATION ||--o{ SUBSCRIPTION : has
    PROJECT ||--o{ COLLECTION : contains
    PROJECT ||--o{ ENVIRONMENT : defines
    PROJECT ||--o{ MONITOR : has
    COLLECTION ||--o{ REQUEST : includes
    COLLECTION ||--o{ TEST_SUITE : groups
    TEST_SUITE ||--o{ TEST_CASE : contains
    TEST_CASE ||--o{ ASSERTION : validates
    TEST_CASE }o--|| REQUEST : uses
    EXECUTION ||--o{ EXECUTION_RESULT : produces
    EXECUTION }o--|| COLLECTION : runs
    EXECUTION }o--|| ENVIRONMENT : uses
    MONITOR ||--o{ MONITOR_RESULT : generates
    MONITOR_RESULT ||--o{ ALERT : triggers
    USER ||--o{ EXECUTION : initiates
    USER }o--o{ TEAM : belongs_to
    TEAM }o--o{ PROJECT : has_access_to

    ORGANIZATION {
        uuid id PK
        string name
        string plan_tier
        timestamp created_at
    }
    PROJECT {
        uuid id PK
        uuid org_id FK
        string name
        string status
    }
    COLLECTION {
        uuid id PK
        uuid project_id FK
        string name
        jsonb metadata
    }
    TEST_CASE {
        uuid id PK
        uuid suite_id FK
        string type
        boolean ai_generated
        jsonb payload
    }
    EXECUTION {
        uuid id PK
        uuid collection_id FK
        string status
        timestamp started_at
        timestamp completed_at
    }
    MONITOR {
        uuid id PK
        uuid project_id FK
        string cron_expression
        string endpoint_url
    }
```

---

## 🛠️ Technology Stack

<div align="center">

| Layer | Technologies |
|---|---|
| **Backend** | ![.NET](https://img.shields.io/badge/.NET_8-512BD4?style=flat-square&logo=dotnet&logoColor=white) ![ASP.NET](https://img.shields.io/badge/ASP.NET_Core-512BD4?style=flat-square&logo=dotnet&logoColor=white) ![Dapper](https://img.shields.io/badge/Dapper-Micro--ORM-orange?style=flat-square) ![Hangfire](https://img.shields.io/badge/Hangfire-Jobs-blue?style=flat-square) ![SignalR](https://img.shields.io/badge/SignalR-Realtime-512BD4?style=flat-square) |
| **Data** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) ![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white) |
| **Frontend** | ![React](https://img.shields.io/badge/React_18-61DAFB?style=flat-square&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![MUI](https://img.shields.io/badge/Material_UI-007FFF?style=flat-square&logo=mui&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) |
| **Infrastructure** | ![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white) ![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white) ![Azure](https://img.shields.io/badge/Azure-0078D4?style=flat-square&logo=microsoftazure&logoColor=white) ![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazonaws&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white) |

</div>

### Architecture Principles

- 🧱 **Clean Architecture** — Strict layering: Domain → Application → Infrastructure → Presentation
- 🔀 **CQRS** — Command/Query separation for scalable read and write paths
- 📦 **Domain-Driven Design** — Bounded contexts aligned to business capabilities
- ⚡ **Async-First** — Non-blocking I/O throughout backend services
- 🔌 **API-First** — Every feature is exposed via a documented, versioned API before UI development

---

## 📁 Folder Structure

```
auton-qasist/
├── src/
│   ├── Backend/
│   │   ├── AutonQaSist.Domain/            # Entities, Value Objects, Domain Events
│   │   ├── AutonQaSist.Application/       # Use Cases, CQRS Handlers, DTOs, Validators
│   │   ├── AutonQaSist.Infrastructure/    # Dapper Repos, Redis, External Integrations
│   │   ├── AutonQaSist.API/               # Controllers, Middleware, SignalR Hubs
│   │   ├── AutonQaSist.AIEngine/          # AI Test Generation Microservice
│   │   ├── AutonQaSist.ExecutionEngine/   # Test & Monitor Execution Runtime
│   │   ├── AutonQaSist.Notifications/     # Slack/Teams/Discord/Email/Webhook Senders
│   │   └── AutonQaSist.Shared/            # Cross-cutting Kernel (Common, Constants)
│   │
│   └── Frontend/
│       ├── apps/
│       │   └── web/                       # React + TypeScript + Vite SPA
│       ├── packages/
│       │   ├── ui-components/             # Shared MUI/Tailwind component library
│       │   ├── api-client/                # Typed API SDK
│       │   └── charts/                    # Reusable dashboard visualizations
│       └── vite.config.ts
│
├── tests/
│   ├── UnitTests/
│   ├── IntegrationTests/
│   └── E2ETests/
│
├── deploy/
│   ├── docker/
│   │   ├── Dockerfile.api
│   │   ├── Dockerfile.web
│   │   └── docker-compose.yml
│   ├── kubernetes/
│   │   ├── base/
│   │   └── overlays/
│   │       ├── staging/
│   │       └── production/
│   └── terraform/
│
├── docs/
│   ├── architecture/
│   ├── api-reference/
│   └── guides/
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── cd-staging.yml
│       └── cd-production.yml
│
├── .env.example
├── docker-compose.yml
├── LICENSE
└── README.md
```

---

## ⚡ Installation

### Prerequisites

| Requirement | Minimum Version |
|---|---|
| .NET SDK | 8.0+ |
| Node.js | 20.x LTS |
| PostgreSQL | 15+ |
| Redis | 7+ |
| Docker | 24+ |
| Docker Compose | 2.20+ |

### Clone the Repository

```bash
git clone https://github.com/your-org/auton-qasist.git
cd auton-qasist
```

### Backend Setup

```bash
cd src/Backend/AutonQaSist.API
dotnet restore
dotnet build
dotnet ef database update --project ../AutonQaSist.Infrastructure
```

### Frontend Setup

```bash
cd src/Frontend/apps/web
npm install
npm run dev
```

---

## 🐳 Docker Setup

Spin up the entire platform — API, database, cache, and frontend — with a single command.

```bash
docker-compose up --build
```

### `docker-compose.yml` (Reference)

```yaml
version: "3.9"

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_USER: qasist
      POSTGRES_PASSWORD: qasist_secret
      POSTGRES_DB: autonqasist
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  api:
    build:
      context: .
      dockerfile: deploy/docker/Dockerfile.api
    depends_on:
      - postgres
      - redis
    environment:
      - ConnectionStrings__Postgres=Host=postgres;Database=autonqasist;Username=qasist;Password=qasist_secret
      - ConnectionStrings__Redis=redis:6379
    ports:
      - "5000:80"

  web:
    build:
      context: .
      dockerfile: deploy/docker/Dockerfile.web
    depends_on:
      - api
    environment:
      - VITE_API_BASE_URL=http://localhost:5000
    ports:
      - "3000:80"

volumes:
  pgdata:
```

Access the platform at **`http://localhost:3000`** once all containers are healthy.

---

## 🔧 Environment Variables

Create a `.env` file at the project root using `.env.example` as a template.

| Variable | Description | Example |
|---|---|---|
| `ASPNETCORE_ENVIRONMENT` | Runtime environment | `Development` / `Production` |
| `ConnectionStrings__Postgres` | PostgreSQL connection string | `Host=localhost;Database=autonqasist;...` |
| `ConnectionStrings__Redis` | Redis connection string | `localhost:6379` |
| `JWT__Secret` | JWT signing secret | `super-secret-key` |
| `JWT__Issuer` | JWT token issuer | `auton-qasist` |
| `JWT__ExpiryMinutes` | Access token lifetime | `60` |
| `OAuth__ClientId` | OAuth2 client ID | `xxxx-xxxx` |
| `OAuth__ClientSecret` | OAuth2 client secret | `xxxx-xxxx` |
| `AI__ProviderApiKey` | AI/LLM provider API key | `sk-xxxxxxx` |
| `AI__Model` | Default model used for generation | `qasist-gen-v2` |
| `Smtp__Host` | SMTP server for email alerts | `smtp.sendgrid.net` |
| `Smtp__Port` | SMTP port | `587` |
| `Slack__WebhookUrl` | Default Slack webhook | `https://hooks.slack.com/...` |
| `Storage__Provider` | Blob storage provider | `Azure` / `AWS` |
| `Storage__ConnectionString` | Blob storage connection string | `DefaultEndpointsProtocol=...` |
| `VITE_API_BASE_URL` | Frontend API base URL | `http://localhost:5000` |

> ⚠️ **Never commit real secrets.** Use a secrets manager (Azure Key Vault, AWS Secrets Manager, HashiCorp Vault) in production.

---

## ⚙️ Configuration

Auton QaSist uses a layered configuration model:

```mermaid
flowchart LR
    A[appsettings.json] --> D[Effective Configuration]
    B[appsettings.{Environment}.json] --> D
    C[Environment Variables] --> D
    E[Secrets Manager] --> D
    D --> F[Runtime Application Config]
```

Configuration precedence (highest to lowest):

1. 🔐 Secrets Manager (Production only)
2. 🌍 Environment Variables
3. 📄 `appsettings.{Environment}.json`
4. 📄 `appsettings.json` (defaults)

---

## 💻 Running Locally

```bash
# 1. Start infrastructure dependencies
docker-compose up postgres redis -d

# 2. Run database migrations
dotnet ef database update --project src/Backend/AutonQaSist.Infrastructure

# 3. Start the backend API
dotnet run --project src/Backend/AutonQaSist.API

# 4. Start the frontend (in a separate terminal)
cd src/Frontend/apps/web
npm run dev

# 5. Open the app
# Frontend: http://localhost:5173
# API Swagger UI: http://localhost:5000/swagger
```

---

## 🚢 Deployment Guide

### Kubernetes (Recommended for Production)

```mermaid
flowchart TB
    subgraph Cluster["Kubernetes Cluster"]
        Ingress[Ingress Controller / NGINX]
        subgraph WebNS["web namespace"]
            WebPods[React SPA Pods x3]
        end
        subgraph APINS["api namespace"]
            APIPods[API Pods x5]
            ExecPods[Execution Engine Pods x3]
            AIPods[AI Service Pods x2]
        end
        subgraph DataNS["data namespace"]
            PGCluster[(PostgreSQL StatefulSet)]
            RedisCluster[(Redis Cluster)]
        end
        HPA[Horizontal Pod Autoscaler]
    end

    Users[👤 Users] --> Ingress
    Ingress --> WebPods
    Ingress --> APIPods
    APIPods --> ExecPods
    APIPods --> AIPods
    APIPods --> PGCluster
    APIPods --> RedisCluster
    HPA -.->|Scales| APIPods
    HPA -.->|Scales| ExecPods
```

```bash
# Apply base manifests
kubectl apply -k deploy/kubernetes/overlays/production

# Verify rollout
kubectl rollout status deployment/auton-qasist-api -n api
```

### Cloud Deployment Options

| Provider | Recommended Services |
|---|---|
| ☁️ **Azure** | AKS, Azure Database for PostgreSQL, Azure Cache for Redis, Azure Key Vault, Blob Storage |
| ☁️ **AWS** | EKS, RDS for PostgreSQL, ElastiCache, Secrets Manager, S3 |

### CI/CD-Driven Deployment

Deployments are triggered automatically via GitHub Actions on merge to `main` (staging) and on tagged releases (production), following a blue-green rollout strategy with automated smoke tests powered by Auton QaSist's own execution engine — **we dogfood our own product for every release.**

---

## 🔐 Authentication

Auton QaSist supports enterprise-grade authentication for both **platform access** and **API testing configurations**.

### Platform Authentication

- 🔑 Email/Password with MFA
- 🏢 SSO (SAML 2.0, OpenID Connect)
- 👥 SCIM user provisioning
- 🗝️ Personal Access Tokens (for CLI/CI usage)

### Authenticating Test Requests

```json
{
  "auth": {
    "type": "oauth2",
    "config": {
      "grantType": "client_credentials",
      "tokenUrl": "https://auth.example.com/oauth/token",
      "clientId": "{{client_id}}",
      "clientSecret": "{{client_secret}}",
      "scope": "api.read api.write"
    }
  }
}
```

---

## 📡 API Examples

### Authenticate & Get Access Token

**Request:**

```http
POST /api/v1/auth/login HTTP/1.1
Host: api.autonqasist.com
Content-Type: application/json

{
  "email": "qa.lead@company.com",
  "password": "SecurePass123!"
}
```

**Response:**

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "8f14e45fceea167a5a36dedd4bea2543...",
  "expiresIn": 3600,
  "tokenType": "Bearer"
}
```

---

### Generate AI Test Suite from OpenAPI Spec

**Request:**

```http
POST /api/v1/ai/generate HTTP/1.1
Host: api.autonqasist.com
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "sourceType": "openapi",
  "specUrl": "https://api.example.com/swagger/v1/swagger.json",
  "testTypes": ["positive", "negative", "boundary", "security"],
  "projectId": "b3e1f9a2-4c3e-4f2d-9a1b-2e5c6d7f8a9b"
}
```

**Response:**

```json
{
  "suiteId": "e2c9d5a1-7f3b-4a2c-9d1e-8b6f4a3c2d1e",
  "status": "draft",
  "summary": {
    "totalEndpointsAnalyzed": 42,
    "totalTestsGenerated": 187,
    "breakdown": {
      "positive": 58,
      "negative": 61,
      "boundary": 34,
      "security": 34
    }
  },
  "reviewUrl": "https://app.autonqasist.com/suites/e2c9d5a1/review"
}
```

---

### Create a Monitor

**Request:**

```http
POST /api/v1/monitors HTTP/1.1
Host: api.autonqasist.com
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "name": "Production - Orders API Health",
  "endpointUrl": "https://api.example.com/health/orders",
  "cronExpression": "*/5 * * * *",
  "assertions": [
    { "type": "statusCode", "operator": "equals", "value": 200 },
    { "type": "responseTime", "operator": "lessThan", "value": 800 }
  ],
  "alertChannels": ["slack", "email"]
}
```

**Response:**

```json
{
  "monitorId": "9f8e7d6c-5b4a-3c2d-1e0f-a9b8c7d6e5f4",
  "status": "active",
  "nextRunAt": "2025-01-15T10:05:00Z"
}
```

---

### Execute a Collection

**Request:**

```http
POST /api/v1/executions HTTP/1.1
Host: api.autonqasist.com
Authorization: Bearer {{accessToken}}
Content-Type: application/json

{
  "collectionId": "4d3c2b1a-0f9e-8d7c-6b5a-4c3d2e1f0a9b",
  "environmentId": "staging",
  "triggeredBy": "manual"
}
```

**Response:**

```json
{
  "executionId": "1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d",
  "status": "running",
  "startedAt": "2025-01-15T09:42:11Z",
  "streamUrl": "wss://api.autonqasist.com/hubs/executions/1a2b3c4d"
}
```

---

## 🧪 AI Workflow (Deep Dive)

```mermaid
flowchart TD
    A[Spec Ingestion] --> B[Schema Normalization]
    B --> C[Endpoint Semantic Understanding]
    C --> D[Business Context Inference<br/>e.g. detects 'email' field → applies email validation rules]
    D --> E[Test Scenario Synthesis]
    E --> F[Deduplication & Coverage Scoring]
    F --> G[Risk-Based Prioritization]
    G --> H[Human-in-the-Loop Review]
    H --> I{Approved?}
    I -->|Yes| J[Promote to Active Suite]
    I -->|No, Edit| E
    J --> K[Continuous Learning Loop<br/>from execution outcomes]
    K -.->|Improves future generations| C
```

The AI engine continuously improves suggestion quality using a **feedback loop**: every time a QA engineer edits or rejects a generated test, that signal refines future generations for that specific API surface.

---

## 🔭 Monitoring Workflow (Deep Dive)

```mermaid
flowchart LR
    A[Global Probe Locations] -->|Synthetic Requests| B[Target Endpoint]
    B --> C[Response Captured]
    C --> D[Metrics Extracted]
    D --> E[(Time-Series Storage)]
    E --> F[Dashboard Aggregation]
    E --> G[Anomaly Detection Engine]
    G --> H{Anomaly?}
    H -->|Yes| I[Alert Pipeline]
    H -->|No| F
    I --> J[Multi-Channel Notification]
    I --> K[Incident Timeline Entry]
```

---

## 🔁 Test Execution Workflow (Deep Dive)

```mermaid
flowchart TD
    A[Execution Triggered] --> B{Trigger Source}
    B -->|Manual| C[User-Initiated Run]
    B -->|Scheduled| D[Cron-Based Run]
    B -->|CI/CD| E[Pipeline-Triggered Run]
    C & D & E --> F[Environment Resolution]
    F --> G[Secrets Injection]
    G --> H[Sequential/Parallel Request Execution]
    H --> I[Assertion Evaluation]
    I --> J[Artifact Capture]
    J --> K[Result Aggregation]
    K --> L[Report Generation]
    L --> M[Notification Dispatch]
    M --> N[Dashboard Update]
```

---

## 🔄 CI/CD Integration

Auton QaSist integrates natively into your existing pipelines via CLI or REST API.

### GitHub Actions Example

```yaml
name: API Quality Gate

on:
  pull_request:
    branches: [main]

jobs:
  auton-qasist-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Run Auton QaSist Suite
        uses: auton-qasist/github-action@v1
        with:
          api-key: ${{ secrets.AUTON_QASIST_API_KEY }}
          collection-id: "4d3c2b1a-0f9e-8d7c-6b5a-4c3d2e1f0a9b"
          environment: "staging"
          fail-on: "any-failure"

      - name: Publish Results
        if: always()
        run: echo "Results available in Auton QaSist dashboard"
```

### CLI Usage

```bash
# Install the CLI
npm install -g @auton-qasist/cli

# Authenticate
qasist login --token $AUTON_QASIST_API_KEY

# Run a collection
qasist run --collection "Orders API Suite" --env staging --reporter html

# Generate tests from a local OpenAPI file
qasist generate --spec ./openapi.yaml --types positive,negative,security
```

### Supported CI/CD Platforms

GitHub Actions · GitLab CI · Jenkins · Azure DevOps · CircleCI · Bitbucket Pipelines

---

## 🗺️ Roadmap

| Status | Milestone | Target |
|---|---|---|
| ✅ Shipped | AI Test Generation (v1) | Q1 |
| ✅ Shipped | Browser Automation Engine | Q1 |
| ✅ Shipped | Multi-Channel Alerting | Q2 |
| 🚧 In Progress | AI-Assisted Root Cause Analysis | Q3 |
| 🚧 In Progress | GraphQL Testing Support | Q3 |
| 📋 Planned | Contract Testing (Consumer-Driven) | Q4 |
| 📋 Planned | Synthetic Monitoring from 15+ Global Regions | Q4 |
| 📋 Planned | Native Mobile App Testing (iOS/Android) | Next Year |
| 💡 Exploring | Self-Healing Test Scripts | Next Year |
| 💡 Exploring | Natural Language Test Authoring ("Chat to Test") | Next Year |

> 📢 Have a feature request? [Open a discussion](#) or vote on existing proposals in our public roadmap board.

---

## ❓ FAQ

<details>
<summary><b>Is Auton QaSist a replacement for Postman?</b></summary>
<br>
Yes, for API testing use cases. Auton QaSist supports collections, environments, variables, and scripting similar to Postman, while adding AI test generation, monitoring, and observability natively — without needing separate tools.
</details>

<details>
<summary><b>Can I import my existing Postman collections?</b></summary>
<br>
Yes. Auton QaSist supports importing Postman Collection v2.1 format, along with OpenAPI/Swagger specs and cURL commands.
</details>

<details>
<summary><b>Does Auton QaSist support on-premise / self-hosted deployment?</b></summary>
<br>
Yes. Enterprise customers can deploy Auton QaSist on-premise or in a private cloud (VPC) using our Docker/Kubernetes distribution, in addition to the standard multi-tenant SaaS offering.
</details>

<details>
<summary><b>What AI models power the test generation engine?</b></summary>
<br>
Auton QaSist uses a combination of fine-tuned large language models and rule-based heuristics specialized for API semantics, request/response schema analysis, and security testing patterns.
</details>

<details>
<summary><b>How is my data isolated in the multi-tenant SaaS?</b></summary>
<br>
Every organization's data is logically isolated using tenant-scoped row-level security in PostgreSQL, with encryption at rest and in transit. Enterprise plans support dedicated database instances upon request.
</details>

<details>
<summary><b>Can I run browser automation tests headlessly in CI?</b></summary>
<br>
Yes. All browser automation tests can run headlessly via the CLI or CI/CD integrations, with full artifact capture (screenshots, videos, traces) uploaded automatically.
</details>

<details>
<summary><b>What happens when my SSL certificate is about to expire?</b></summary>
<br>
Auton QaSist monitors SSL certificate expiration on all monitored endpoints and sends proactive alerts (default: 30, 14, and 7 days before expiration) through your configured notification channels.
</details>

<details>
<summary><b>Is there a free tier?</b></summary>
<br>
Yes. The Free tier includes a limited number of test executions, one project, and community support — ideal for individual developers and small projects evaluating the platform.
</details>

---

## 🩺 Troubleshooting

| Issue | Possible Cause | Resolution |
|---|---|---|
| ❌ `502 Bad Gateway` on API calls | Backend service not running or unhealthy | Check `docker ps` / pod status; review API logs |
| ❌ Database connection errors | Incorrect connection string or Postgres not started | Verify `ConnectionStrings__Postgres` and container health |
| ❌ AI generation returns empty suite | Invalid or incomplete OpenAPI spec | Validate spec with `qasist validate --spec ./openapi.yaml` |
| ❌ Scheduled monitors not running | Hangfire dashboard shows no active jobs | Confirm Hangfire server is running; check Redis connectivity |
| ❌ Real-time updates not appearing | SignalR connection blocked | Check WebSocket support on load balancer/proxy configuration |
| ❌ Slack/Teams alerts not received | Invalid webhook URL or expired token | Re-generate webhook in integration settings and retest |
| ❌ `401 Unauthorized` in CI pipeline | Expired or missing API key | Regenerate a Personal Access Token and update CI secret |
| ❌ High latency in dashboards | Large date range query without indexing | Use pre-aggregated rollups; narrow date range filters |

**Still stuck?** Check our [Status Page](#), search the [Knowledge Base](#), or contact [Support](#-support).

---

## 🤝 Contributing

We welcome contributions from the community! 🎉

### How to Contribute

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/amazing-feature`)
3. 💻 Make your changes and add tests
4. ✅ Ensure all tests pass (`dotnet test` and `npm test`)
5. 📝 Commit using [Conventional Commits](https://www.conventionalcommits.org/) (`feat: add amazing feature`)
6. 🚀 Push to your branch and open a Pull Request

### Development Guidelines

- Follow Clean Architecture boundaries — no cross-layer leakage
- Write unit tests for all new use cases and services
- Run `dotnet format` and `npm run lint` before committing
- Keep PRs focused and reasonably sized for faster review

### Code of Conduct

This project adheres to a [Code of Conduct](#). By participating, you are expected to uphold this code.

---

## 📜 License

Auton QaSist is available under a **dual-license model**:

| Edition | License | Best For |
|---|---|---|
| 🆓 **Community Edition** | MIT License (self-hosted core) | Individuals, small teams, evaluation |
| 🏢 **Enterprise Edition** | Commercial License | Enterprises requiring SSO, SLAs, dedicated support, on-prem deployment |

See the [LICENSE](./LICENSE) file for full details, or [contact sales](#-contact) for Enterprise licensing terms.

---

## 🆘 Support

| Channel | Availability |
|---|---|
| 📚 Documentation | 24/7 self-service |
| 💬 Community Slack | Community-driven, best-effort |
| 📧 Email Support | Business hours (Pro & Enterprise) |
| 🎯 Dedicated Success Manager | Enterprise only |
| 🚨 24/7 Priority Support | Enterprise only, guaranteed SLA response |

---

## 📬 Contact

<div align="center">

**🌐 Website:** [www.autonqasist.com](#) &nbsp;|&nbsp; **📧 Email:** hello@autonqasist.com &nbsp;|&nbsp; **💼 Sales:** sales@autonqasist.com

**🐦 Twitter/X:** [@AutonQaSist](#) &nbsp;|&nbsp; **💼 LinkedIn:** [Auton QaSist](#) &nbsp;|&nbsp; **💬 Slack Community:** [Join here](#)

</div>

---

## 🔮 Future Enhancements

- 🗣️ **Natural Language Test Authoring** — Describe a test in plain English; AI writes the full scenario
- 🔧 **Self-Healing Tests** — Automatically adapt tests when non-breaking API changes are detected
- 🌍 **Global Synthetic Monitoring** — Expand probe locations to 25+ regions worldwide
- 📱 **Native Mobile Testing** — Extend browser automation to native iOS/Android apps
- 🧠 **Predictive Quality Scoring** — AI-generated "release risk score" before every deployment
- 🔗 **Contract Testing** — Consumer-driven contract validation across microservices
- 🧬 **Chaos Testing Integration** — Inject controlled failures to validate resilience
- 📊 **Custom AI Copilot per Organization** — Fine-tuned on each org's historical test and incident data

---

<div align="center">

### ⭐ If Auton QaSist helps your team ship higher-quality APIs, consider starring the repo!

**Built with ❤️ for engineering teams who refuse to compromise on quality.**

[⬆ Back to Top](#-auton-qasist)

</div>
"# auton_qasist_ui" 
