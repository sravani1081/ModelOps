# ML Systems Platform

> **Engineering the infrastructure behind intelligent systems.**

ML Systems is a production-grade Machine Learning Systems platform built with Next.js, React 19, TypeScript, and Tailwind CSS. It provides an enterprise command center for model management, zero-copy feature stores, interactive local inference playgrounds, visual node DAG pipeline orchestrators, experiment tracking, and real-time statistical drift observability.

---

## ⚡ Zero Configuration & Credentials

* **NO API Keys**: Does NOT require OpenAI keys, Hugging Face tokens, AWS credentials, or external secrets.
* **NO `.env` Files**: Boots up immediately out-of-the-box.
* **Local / Demo Inference Mode**: Features client-side deterministic algorithms for fraud classification, NLP sentiment/intent extraction, predictive maintenance RUL calculation, and two-tower recommendation ranking.

---

## 🚀 Quickstart Guide

Ensure Node.js (v18+) is installed.

```bash
# 1. Install dependencies
npm install

# 2. Run local dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Running Automated Tests

To execute the unit and integration test suite (covering inference calculation accuracy, PSI drift metrics, DAG validation, and utility formatters):

```bash
npm run test
```

---

## 🏗 System Architecture & Key Sections

1. **Home (`/`)**: Hero ticker, platform overview, metrics counters, capabilities grid, case study teasers, FAQ, CTA.
2. **Platform Overview (`/platform`)**: Detailed guide to the 12 core MLOps infrastructure primitives.
3. **Model Registry (`/models`)**: Model catalog with search, multi-faceted filters, sorting, and tabular/grid view toggle.
4. **Model Detail (`/models/[id]`)**: Multi-tab inspector with confusion matrix heatmaps, SHAP bar charts, version diffs, and Triton Kubernetes YAML specs.
5. **Interactive Playground (`/playground`)**: Client-side ML sandbox for Fraud Detection, NLP Sentiment & Intent, Predictive Maintenance RUL, and Recommendation ranking.
6. **Experiment Tracking (`/experiments`)**: MLflow-compatible run history, hyperparameter tuner, and loss curve visualizers.
7. **Dataset Catalog (`/datasets`)**: Dataset management, schema drawer, data quality scores, and drift alerts.
8. **Visual Pipeline Builder (`/pipelines`)**: Drag-and-drop node graph canvas with cycle detection, topological sorting, step-by-step progress pulsing, and streaming logs.
9. **Monitoring & Observability (`/monitoring`)**: Population Stability Index (PSI) feature drift analyzers, throughput/latency line charts, GPU utilization gauges, and live alerts feed.
10. **Documentation Hub (`/docs`)**: Knowledge base with sidebar category tree, sticky table of contents, copy code buttons, and quickstart guides.
11. **Engineering Blog (`/blog`)**: In-depth technical articles on zero-copy feature stores, vLLM speculative decoding, and streaming drift math.
12. **Enterprise Case Studies (`/case-studies`)**: Detailed real-world engineering case studies (Industrial Predictive Maintenance, Sub-ms Fraud Detection, E-Commerce Recommendation).
13. **Architecture Topology (`/architecture`)**: Interactive 2D topology map with inspectable sub-component specs and SLA budgets.
14. **ML Operations Dashboard (`/dashboard`)**: Single-pane-of-glass executive command center.
15. **System Settings (`/settings`)**: Theme toggle (Dark / Light), telemetry refresh rate controls, demo mode parameters, and data export/reset.

---

## 🛡️ License

Built for enterprise ML infrastructure evaluation and development.
