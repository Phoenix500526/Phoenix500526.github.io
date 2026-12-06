---
title: 关于我
layout: about
aside: false
comments: false
description: Phoenix（Jiawei Zhao）的个人介绍与开源贡献，涵盖分布式系统、AI Agent、数据基础设施和 eBPF。
contributions_updated: "2026-11-18"
domains:
  consensus: 分布式系统与共识
  agents: AI Agent 系统
  data: 数据基础设施
  ebpf: eBPF 与内核
  other: 其他贡献
projects:
  - name: xline-kv/Xline
    url: https://github.com/xline-kv/Xline
    domain: consensus
    role: Maintainer
    role_url: https://github.com/xline-kv/Xline/blob/master/MAINTAINERS
    period: Oct. 2022 – Jun. 2024
    summary: >-
      Designed Xline's pluggable storage layer, with an in-memory engine for tests and a RocksDB
      backend that CURP can use to recover votes and log entries after a restart.
      Corrected revision assignment when commands ran concurrently. While bringing up Kubernetes
      on Xline, traced a kubeadm init timeout to missing watch events and fixed revision tracking.
    prs_url: https://github.com/xline-kv/Xline/pulls?q=is%3Apr+author%3APhoenix500526
    verification: Added a concurrent revision-order regression test and ran the previously flaky KV read test over 50,000 times
    sources:
      - label: CNCF Sandbox
        url: https://www.cncf.io/projects/xline/
      - label: CURP protocol
        url: https://www.cncf.io/blog/2023/09/20/the-introduction-to-the-curp-protocol/
      - label: Persistent storage
        url: >-
          https://www.cncf.io/blog/2023/06/28/the-design-and-implementation-of-the-xline-persistent-storage-layer/
      - label: Jepsen analysis
        url: https://www.cncf.io/blog/2024/02/19/analysis-of-xline-jepsen-tests/
  - name: databendlabs/openraft
    url: https://github.com/databendlabs/openraft
    domain: consensus
    role: '#2 Contributor / Databend Labs Outside Collaborator'
    role_url: https://github.com/databendlabs/openraft/graphs/contributors?all=1
    period: Jun. 2024 – Present
    summary: >-
      Built OpenRaft's Jepsen suite and used it to trace a stalled election to an old leader
      that kept renewing a follower's lease. Added an opt-in policy that pauses ordinary leader
      traffic after quorum loss, giving the connected majority time to elect a replacement.
      Fixed election recovery during leader removal and a startup bug that could delete the
      active RocksDB state machine directory. In the OpenDAL example, prevented a late upload
      from replacing a newer snapshot.
    prs_url: https://github.com/databendlabs/openraft/pulls?q=is%3Apr+author%3APhoenix500526
    verification: In a five-voter Jepsen test, writes resumed during the partition and the history passed linearizability checks after healing.
    sources:
      - label: Jepsen suite
        url: https://github.com/databendlabs/openraft/blob/main/jepsen/README.md
      - label: Membership changes
        url: https://github.com/databendlabs/openraft/blob/main/openraft/src/docs/cluster_control/dynamic-membership.md
      - label: RocksDB storage
        url: https://github.com/databendlabs/openraft/blob/main/examples/sm-rocks/README.md
      - label: OpenDAL snapshots
        url: https://github.com/databendlabs/openraft/blob/main/examples/raft-kv-memstore-opendal-snapshot-data/README.md
  - name: Apache/arrow-rs
    url: https://github.com/apache/arrow-rs
    domain: data
    role: Contributor
    period: Jul. 2026 – Present
    summary: >-
      Built the IPC stream encoder DataFusion uses for asynchronous spill writes. Fixed decoding
      of schema-only streams without an end marker, negative-scale decimal validation, and an
      overflow panic in Parquet Variant decimals. Exposed Flight descriptors for opt-in gRPC
      reflection. Shared validation logic for tensor, JSON, and WKB extension types. Introduced
      named rstest cases across four core crates, reorganized 80 Parquet reader tests, and
      consolidated writer round-trip tests.
    prs_url: https://github.com/apache/arrow-rs/pulls?q=is%3Apr+author%3APhoenix500526
    verification: Compared encoder output byte for byte with StreamWriter for ordinary, empty and dictionary streams. Added an encoding benchmark that excludes sink I/O.
    sources:
      - label: IPC encoder
        url: https://github.com/apache/arrow-rs/blob/main/arrow-ipc/src/writer.rs
      - label: Encoder benchmark
        url: https://github.com/apache/arrow-rs/blob/main/arrow-ipc/benches/ipc_writer.rs
      - label: Flight SQL example
        url: https://github.com/apache/arrow-rs/blob/main/arrow-flight/examples/flight_sql_server.rs
      - label: Parquet round trips
        url: https://github.com/apache/arrow-rs/blob/main/parquet/tests/arrow_writer/roundtrip.rs
  - name: Apache/datafusion
    url: https://github.com/apache/datafusion
    domain: data
    role: Contributor
    period: Jun. 2026 – Present
    summary: >-
      Added an asynchronous spill API so external sorts can upload Arrow IPC data to object storage
      as it is encoded. Moved Protobuf serialization into individual execution plans and added a
      hook for custom data sinks. Fixed join reordering that lost predicates or changed NULL matches,
      and filter pushdown that produced incorrect aggregates. Blocked a streaming join rewrite
      that could return wrong results for NOT IN over two unbounded inputs. Kept column references
      in scope when generating SQL for nested aggregates and stacked projections. Restored cache hits
      for repeated explicit-schema scans while keeping file statistics for different schemas separate.
      Avoided evaluating computed integer keys twice when selecting a hash table for eligible null-safe joins.
    prs_url: https://github.com/apache/datafusion/pulls?q=is%3Apr+author%3APhoenix500526
    verification: Verified that multipart uploads begin before the spill writer finishes. Added five SQL regression cases for join reordering.
    sources:
      - label: Object store spill
        url: https://github.com/apache/datafusion/blob/main/datafusion-examples/examples/data_io/object_store_spill.rs
      - label: Data sink API
        url: https://github.com/apache/datafusion/blob/main/datafusion/datasource/src/sink.rs
      - label: Join optimizer
        url: https://github.com/apache/datafusion/blob/main/datafusion/optimizer/src/eliminate_cross_join.rs
      - label: SQL regression tests
        url: https://github.com/apache/datafusion/blob/main/datafusion/sqllogictest/test_files/joins.slt
  - name: bpftrace/bpftrace
    url: https://github.com/bpftrace/bpftrace
    domain: ebpf
    role: Committer
    role_url: https://github.com/orgs/bpftrace/teams/bpftrace-committers
    period: Jan. 2025 – Nov. 2025
    summary: >-
      Moved USDT and uprobe attachment from BCC to libbpf and updated the compiler to read USDT
      arguments through libbpf. Added an ELF parser to discover USDT probes in executables and
      shared libraries and resolved mapped binaries through the target process's filesystem root.
      Split the runtime event printer into handlers, tested map output and histogram formatting,
      and replaced a map lookup on each ring-buffer loss with a direct counter update.
    prs_url: https://github.com/bpftrace/bpftrace/pulls?q=is%3Apr+author%3APhoenix500526
    verification: Split the multi-location USDT wildcard test by kernel support. It expects three attachments with uprobe_multi and six without it.
    sources:
      - label: Probe attachment
        url: https://github.com/bpftrace/bpftrace/blob/master/src/attached_probe.cpp
      - label: ELF parser
        url: https://github.com/bpftrace/bpftrace/blob/master/src/symbols/elf_parser.cpp
      - label: USDT runtime tests
        url: https://github.com/bpftrace/bpftrace/blob/master/tests/runtime/usdt
      - label: Event handlers
        url: https://github.com/bpftrace/bpftrace/blob/master/src/async_action.cpp
  - name: Apache/maka
    url: https://github.com/apache/maka
    domain: agents
    role: Contributor
    period: Aug. 2026 – Present
    summary: >-
      Paginated Maka Desktop's usage log in groups of 50 after filtering the loaded records.
      Fixed a startup stall caused by a Node-only import and distinguished cancelled subscriptions
      from startup failures. Stopped automatic refreshes for archived sessions, kept pinned tasks
      visible across project groups, and fixed task menus that closed on mouse release on macOS.
      Added pre-commit checks for staged code, license headers and Runtime Host protocol changes.
    prs_url: https://github.com/apache/maka/pulls?q=is%3Apr+author%3APhoenix500526
    verification: With 409 records and 10 runs per variant, median activity-log render time fell from 1,616.9 ms to 74.0 ms.
    sources:
      - label: Usage activity log
        url: https://github.com/apache/maka/blob/f2b6066a6277c02bd6c37b8b64f7841d931461a2/apps/desktop/src/renderer/features/usage/ui/usage-settings-view.tsx
      - label: Renderer boundary tests
        url: https://github.com/apache/maka/blob/3d9973b60286435953c8bec1ff4fd1759111cd25/apps/desktop/scripts/vite-workspace-packages.test.mjs
      - label: Session IPC
        url: https://github.com/apache/maka/blob/8be2493331b4e9469dd1e94e485b1fff6ab3ef97/apps/desktop/src/shared/runtime-host-observation-ipc.ts
      - label: Pre-commit checks
        url: https://github.com/apache/maka/blob/ab7b739260375028ca220a1c00b062630a4ec1a1/.husky/pre-commit
  - name: 0xPlaygrounds/rig
    url: https://github.com/0xPlaygrounds/rig
    domain: agents
    role: Contributor
    period: Dec. 2025 – Feb. 2026
    summary: >-
      Fixed a bug that mixed tool names and arguments when an OpenAI-compatible gateway reused
      a streaming index for a different call ID. Extended prompt hooks so applications can skip
      a tool call and send the reason back to the model. Exposed streaming errors and let callers
      retrieve updated conversation history when they supplied the initial history. Restored
      proxy environment variable support for reqwest-rustls builds.
    prs_url: https://github.com/0xPlaygrounds/rig/pulls?q=is%3Apr+author%3APhoenix500526
    verification: A regression test streams two tool calls at index 0 and checks that each keeps its own name and arguments.
    sources:
      - label: Streaming tool calls
        url: https://github.com/0xPlaygrounds/rig/blob/862d724b30121d06e96c654f83f570831f256dfd/rig/rig-core/src/providers/openai/completion/streaming.rs
      - label: Permission hooks
        url: https://github.com/0xPlaygrounds/rig/blob/b8b8d4a0be181bcf5d45e116a8eb96e736764513/rig/rig-core/tests/permission_control.rs
      - label: Conversation history
        url: https://github.com/0xPlaygrounds/rig/blob/5e36df63263614197b0736bd2ec089bfd23a5266/rig/rig-core/src/agent/prompt_request/streaming.rs
  - name: linux/libbpf
    url: https://docs.kernel.org/bpf/libbpf/libbpf_overview.html
    domain: ebpf
    role: Contributor
    period: May 2025 – Sep. 2025
    summary: >-
      Fixed a probe attachment failure in GCC-optimized x86-64 binaries. When GCC used a base
      register and a scaled index to address an array element, libbpf could not read the USDT
      argument. Extended the parser and the BPF-side argument reader to handle that form.
      Also removed unused parameters from the USDT note parser and corrected the implementation
      notes on probe attachment.
    mailing_list_url: https://lore.kernel.org/all/?q=f%3Aphoenix500526%40163.com
    verification: An x86 kernel selftest forces scaled-index addressing with inline assembly and checks the argument’s value and size alongside the probe cookie.
    sources:
      - label: v16 patch series
        url: https://lkml.iu.edu/hypermail/linux/kernel/2508.3/04279.html
      - label: USDT fix
        url: >-
          https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/commit/?id=758acb9ccfdbf854b55abaceaf1f3f229cde3d19
      - label: kernel selftest
        url: https://github.com/torvalds/linux/commit/69424097ee1061280dce111ca43b7bc17868413c
      - label: Linux 6.18
        url: https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/tag/?h=v6.18
  - name: Apache/datasketches-rust
    url: https://github.com/apache/datasketches-rust
    domain: data
    role: Contributor
    period: Jul. 2026
    summary: >-
      Replaced the 256-entry lookup table used by CPC and HLL sketches with a function that
      computes inverse powers of two directly from the floating-point exponent bits.
      Switched Rust serialization tests to Java and C++ snapshots from the Apache DataSketches
      test kit, so CI can run compatibility checks without building either implementation.
    prs_url: https://github.com/apache/datasketches-rust/pulls?q=is%3Apr+author%3APhoenix500526
    verification: The unit test checks all 256 exponents. Upstream tests passed on Linux, macOS, and Windows with both Rust 1.86 and stable.
    sources:
      - label: Inverse powers of two
        url: https://github.com/apache/datasketches-rust/blob/3668658f3d0a415f4ee157cf769c8db024364603/datasketches/src/common/inv_pow2.rs
      - label: Serialization snapshots
        url: https://github.com/apache/datasketches-rust/blob/4dec1541c3387a2975487e7ee88d84f5e47b9857/tools/generate_serialization_test_data.py
      - label: CI test matrix
        url: https://github.com/apache/datasketches-rust/actions/runs/30103564131
  - name: libbpf/libbpf-rs
    url: https://github.com/libbpf/libbpf-rs
    domain: ebpf
    role: Contributor
    period: Jun. 2025 and Nov. 2026
    summary: >-
      Ported a BCC scheduler tracer to Rust. When a task runs continuously on a CPU longer
      than the configured threshold, task_longrun reports the duration and sampled kernel stacks.
      Fixed stale BPF skeletons in the capable and runqslower examples by tracking changes to
      their headers. Updated the cargo-deny license and source allowlists and removed duplicate
      versions of nix, cfg_aliases, and hashbrown.
    prs_url: https://github.com/libbpf/libbpf-rs/pulls?q=is%3Apr+author%3APhoenix500526
    verification: Four affected examples passed an offline Cargo check with the lockfile on Ubuntu ARM64.
    sources:
      - label: task_longrun tracer
        url: https://github.com/libbpf/libbpf-rs/tree/d5906f939c13287920798594cfb693fd4f7b2167/examples/task_longrun
      - label: Skeleton rebuild
        url: https://github.com/libbpf/libbpf-rs/blob/7b9d04ef7833462237680bedb2f66de32299bdc5/examples/runqslower/build.rs
      - label: Dependency policy
        url: https://github.com/libbpf/libbpf-rs/blob/11d2600e03b7f65fe8f3c6366f0f2b3682b57844/deny.toml
  - name: la10736/rstest
    url: https://github.com/la10736/rstest
    domain: other
    role: Contributor
    period: Nov. 2026
    summary: >-
      Fixed a false Clippy warning in parameterized tests where a case supplies a generic
      type through an unused parameter such as _marker. The test wrapper and trace output
      now identify their reads as macro-generated. Also fixed Clippy warnings across the
      workspace, mostly in test code.
    prs_url: https://github.com/la10736/rstest/pulls?q=is%3Apr+author%3APhoenix500526
    verification: CI runs Clippy on a regression test that forbids used_underscore_binding and exercises both i32 and i64 cases with tracing enabled.
    sources:
      - label: Macro expansion
        url: https://github.com/la10736/rstest/blob/45e8c48a07c7e030b739cf29d0f5b6904ce3e14e/rstest_macros/src/render/mod.rs
      - label: Regression test
        url: https://github.com/la10736/rstest/blob/45e8c48a07c7e030b739cf29d0f5b6904ce3e14e/rstest/tests/used_underscore_binding.rs
  - name: Apache/asyncband
    url: https://github.com/apache/asyncband
    domain: other
    role: Contributor
    period: Aug. 2026
    summary: >-
      Renamed two semaphore methods to make their behavior clear when permits run short.
      drain_permits removes only available permits and returns the number removed.
      reduce_permits deducts the full amount, so future releases cover any shortfall before
      queued callers can acquire a permit.
    prs_url: https://github.com/apache/asyncband/pulls?q=is%3Apr+author%3APhoenix500526
    verification: A test queues a caller, then reduces the balance by one. The first release repays the deficit, and the second lets the caller proceed.
    sources:
      - label: Semaphore API
        url: https://github.com/apache/asyncband/blob/d871591151688cb72f9c7caf85ad7dca6778bd5f/asyncband/src/semaphore/mod.rs
      - label: Queue priority test
        url: https://github.com/apache/asyncband/blob/d871591151688cb72f9c7caf85ad7dca6778bd5f/tests-integration/tests/semaphore_test.rs
      - label: CI results
        url: https://github.com/apache/asyncband/actions/runs/32582220703
---
