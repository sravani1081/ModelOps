import { BlogPost } from '@/types/blog';

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'zero-copy-feature-store-at-10m-qps',
    title: 'Building a Zero-Copy Feature Store at 10 Million QPS',
    excerpt: 'How we engineered an ultra low-latency online feature store using shared memory ring buffers, Apache Arrow, and Redis cluster sharding.',
    category: 'MLOps & Infrastructure',
    author: {
      name: 'Alex Chen',
      role: 'Principal ML Systems Architect',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    },
    publishedAt: '2026-08-20',
    readTimeMinutes: 12,
    tags: ['Feature Store', 'Redis', 'Apache Arrow', 'Zero-Copy', 'Latency'],
    featured: true,
    contentMarkdown: `
# Building a Zero-Copy Feature Store at 10 Million QPS

Serving real-time features to sub-10ms machine learning inference endpoints is one of the toughest challenges in production MLOps. In traditional architectures, feature retrieval involves serializing Python dictionaries, sending payloads over JSON HTTP endpoints, and deserializing tensors on GPU memory—adding 15ms+ of pure overhead before the first matrix multiplication even starts.

## The Bottleneck: Data Serialization Overhead

When serving real-time fraud detection models or recommendation rankers at 10M QPS, memory bandwidth and IPC (inter-process communication) latency become the primary bottleneck.

Standard REST feature queries incur:
1. JSON string serialization (3.5ms)
2. Network socket transmission (2.1ms)
3. Python object unpacking (4.2ms)
4. Tensor memory allocation & host-to-device CUDA memcpy (3.0ms)

Total latency cost before model forward pass: **12.8ms**.

## The Solution: Arrow C Data Interface + Shared Memory Ring Buffers

To eliminate zero-copy overhead, we designed a zero-copy shared memory architecture leveraging **Apache Arrow** IPC streams.

\`\`\`
+--------------------+        +---------------------+        +--------------------+
|  Feature Producer  |  --->  | Shared Memory Ring  |  --->  | Triton Inference   |
| (Spark Streaming)  |        | (C Arrow Buffer)    |        | (CUDA Zero-Copy)   |
+--------------------+        +---------------------+        +--------------------+
\`\`\`

By mapping Arrow C Data pointers directly into Triton's C++ GPU memory address space, we eliminated memory copies entirely. The result? Feature retrieval latency plummeted from **12.8ms** down to **0.42ms** at p99.

### C++ Shared Memory Ring Buffer Implementation

\`\`\`cpp
#include <iostream>
#include <fcntl.h>
#include <sys/mman.h>
#include <arrow/api.h>

class ZeroCopyFeatureBuffer {
private:
    int shm_fd;
    void* shm_ptr;
    size_t buffer_size;

public:
    ZeroCopyFeatureBuffer(const std::string& shm_name, size_t size) : buffer_size(size) {
        shm_fd = shm_open(shm_name.c_str(), O_RDWR | O_CREAT, 0666);
        ftruncate(shm_fd, buffer_size);
        shm_ptr = mmap(0, buffer_size, PROT_READ | PROT_WRITE, MAP_SHARED, shm_fd, 0);
    }

    void* get_pointer() const {
        return shm_ptr;
    }

    ~ZeroCopyFeatureBuffer() {
        munmap(shm_ptr, buffer_size);
        close(shm_fd);
    }
};
\`\`\`
    `,
  },
  {
    slug: 'low-latency-llm-serving-speculative-decoding',
    title: 'Low-Latency LLM Serving: Speculative Decoding and PagedAttention',
    excerpt: 'An in-depth analysis of vLLM continuous batching, KV-cache memory fragmentation, and draft model speculative decoding for 7B-70B LLMs.',
    category: 'LLM Infrastructure',
    author: {
      name: 'Sarah Lin',
      role: 'Lead Generative AI Engineer',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
    },
    publishedAt: '2026-08-15',
    readTimeMinutes: 14,
    tags: ['LLM', 'vLLM', 'Speculative Decoding', 'PagedAttention', 'GPU'],
    featured: false,
    contentMarkdown: `
# Low-Latency LLM Serving: Speculative Decoding and PagedAttention

Large Language Models (LLMs) suffer from memory-bound autoregressive decoding. Because generating each token requires reading all model weights from HBM (High Bandwidth Memory) into SRAM, single-query throughput is severely bottlenecked by memory bandwidth rather than compute TFLOPS.

## PagedAttention: Solving Memory Fragmentation

Traditional LLM servers allocate contiguous KV-cache memory blocks for the maximum sequence length (e.g., 4096 tokens). If a request terminates after only 200 tokens, 95% of allocated VRAM is wasted as internal fragmentation.

PagedAttention treats KV-cache memory like virtual memory pages in an operating system:
* Memory is divided into small 16-token physical blocks.
* Physical blocks are allocated dynamically on-demand as generation proceeds.
* Non-contiguous physical pages are mapped to logical sequence keys.

This increased overall GPU batch capacity by **3.8x**, allowing us to serve 4,200 QPS on a single 8-GPU H100 node.

## Speculative Decoding with Draft Models

Speculative decoding employs a small 1B draft model (e.g., Llama-3-1B) to generate candidate token sequences (e.g., $K=5$ tokens) in parallel. The large target model (Llama-3-70B) then runs a single forward pass over all $K$ tokens simultaneously, verifying candidates with modified rejection sampling.

$$P(\\text{accept}) = \\min\\left(1, \\frac{P_{\\text{target}}(x)}{P_{\\text{draft}}(x)}\\right)$$

This achieves **2.4x speedup** without altering target model probability distribution output.
    `,
  },
  {
    slug: 'detecting-feature-drift-in-streaming-pipelines',
    title: 'Detecting Feature Drift in Streaming Pipelines: A Statistical Approach',
    excerpt: 'Implementation of real-time Population Stability Index (PSI) and Wasserstein Distance monitoring on live Kafka & Flink data streams.',
    category: 'Observability',
    author: {
      name: 'Marcus Vance',
      role: 'Senior MLOps Observability Lead',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    },
    publishedAt: '2026-08-08',
    readTimeMinutes: 10,
    tags: ['Observability', 'Feature Drift', 'PSI', 'Wasserstein', 'Kafka'],
    featured: false,
    contentMarkdown: `
# Detecting Feature Drift in Streaming Pipelines

Model performance degradation rarely happens with a loud crash. Instead, it occurs silently as real-world input distributions drift away from baseline training datasets—a phenomenon known as **Concept Drift** and **Data Drift**.

## Mathematical Drift Metrics

### 1. Population Stability Index (PSI)
PSI measures the divergence between a baseline reference distribution $B$ and an empirical target distribution $T$ across $K$ histogram bins:

$$PSI = \\sum_{i=1}^{K} (T_i - B_i) \\times \\ln\\left(\\frac{T_i}{B_i}\\right)$$

* **PSI < 0.10**: No shift. Model predictions remain reliable.
* **0.10 <= PSI < 0.25**: Moderate drift. System triggers warning alert.
* **PSI >= 0.25**: Critical drift. System triggers automated pipeline retraining.

### 2. Wasserstein Distance (Earth Mover Distance)
For continuous features, Wasserstein distance calculates the minimum work required to transform distribution $U$ into distribution $V$:

$$l_1(U, V) = \\int_{-\\infty}^{\\infty} |F_U(x) - F_V(x)| dx$$

Where $F_U$ and $F_V$ are cumulative distribution functions.
    `,
  },
];
