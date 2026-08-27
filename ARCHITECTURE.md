# ML Systems Infrastructure Architecture

This document details the architectural design, domain models, inference algorithms, statistical drift mathematics, and visual DAG orchestrator implementation of the **ML Systems** platform.

---

## 1. Domain Modeling & Type Architecture

The platform is strictly typed with TypeScript interfaces defined across domain entities:
* `ModelItem`, `ModelVersion`, `ConfusionMatrixData`, `FeatureImportanceItem` (`src/types/model.ts`)
* `ExperimentRun`, `HyperparameterSet`, `LossEpoch` (`src/types/experiment.ts`)
* `DatasetItem`, `DatasetFeature`, `DatasetDistribution` (`src/types/dataset.ts`)
* `PipelineNode`, `PipelineEdge`, `PipelineExecutionLog` (`src/types/pipeline.ts`)
* `SystemMetrics`, `FeatureDriftMetric`, `AlertItem` (`src/types/monitoring.ts`)

---

## 2. Statistical Drift Calculations

Feature drift monitoring calculates the **Population Stability Index (PSI)** between baseline reference distributions $B$ and empirical production distributions $T$:

$$PSI = \sum_{i=1}^{K} (T_i - B_i) \times \ln\left(\frac{T_i}{B_i}\right)$$

* **PSI < 0.10**: Normal. No action required.
* **0.10 <= PSI < 0.25**: Warning. Feature distribution shifting.
* **PSI >= 0.25**: Critical. Automated pipeline retraining DAG triggered.

Additionally, 1D Wasserstein Distance (Earth Mover Distance) is evaluated over cumulative distribution functions (CDFs).

---

## 3. Visual Pipeline Builder DAG Engine

The visual pipeline builder enforces graph integrity through **Kahn's Algorithm for Topological Sort**:
1. Compute in-degree maps for all canvas nodes.
2. Enqueue nodes with in-degree = 0.
3. Traverse graph and decrement neighbor in-degrees.
4. Detect cycle error if processed node count !== total canvas node count.

---

## 4. Zero Secrets / Local Execution Security

To satisfy the strict constraint of zero API keys and no `.env` configuration:
* All local model demonstrations run deterministic mathematical inference algorithms directly client-side.
* LocalStorage manages user settings and session overrides with SSR fallbacks.
