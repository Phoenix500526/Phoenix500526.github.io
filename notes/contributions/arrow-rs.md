# apache/arrow-rs 贡献核对记录

截至 2026-12-06，Phoenix500526 向该仓库提交了 52 个 PR，其中 25 个已合并，18 个关闭未合并，9 个仍开放。按目标仓库和作者分页查询，再与仓库 PR 列表逐条核对编号、标题、描述和状态。

[在 GitHub 查看 Phoenix500526 提交给 arrow-rs 的全部 PR](https://github.com/apache/arrow-rs/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献索引

每条按主要工作归入一个主题。编号可跳至原始描述。

- **IPC 编解码与基准**　[#10277](#pr-10277)、[#10447](#pr-10447)、[#11967](#pr-11967)

- **Parquet 读写与往返测试**　[#11093](#pr-11093)、[#11102](#pr-11102)、[#11103](#pr-11103)、[#11128](#pr-11128)、[#11183](#pr-11183)、[#11184](#pr-11184)、[#11185](#pr-11185)

- **十进制、扩展类型与核心测试**　[#12101](#pr-12101)、[#12104](#pr-12104)、[#12271](#pr-12271)、[#12354](#pr-12354)

- **Flight、协议元数据与示例**　[#11499](#pr-11499)、[#12020](#pr-12020)、[#12279](#pr-12279)

- **依赖、许可检查与贡献流程**　[#10303](#pr-10303)、[#10922](#pr-10922)、[#11091](#pr-11091)、[#11305](#pr-11305)、[#11400](#pr-11400)、[#11497](#pr-11497)、[#12082](#pr-12082)、[#12261](#pr-12261)

## 已合并成果与验证依据

- **Arrow IPC 的编码与传输。** #10277 提供有状态的 StreamEncoder，按顺序返回缓冲区，由调用方选择同步写入、异步传输或分块上传。与 StreamWriter 比较普通、空和字典流的逐字节输出。#10447 增加排除目标端 I/O 的编码基准。#11967 修复只有 schema 且省略结束标记的合法流，回归测试确认可取回 schema 并正常结束。

- **Parquet 测试组织。** #11093 将已有的 80 个同步读取测试按行为拆分；#11102 归并文件兼容性用例。#11103、#11128、#11183、#11184、#11185 将已有的标量、嵌套、字典和游程结束编码等往返测试移入写入器集成套件。#11185 记录写入器集成测试 121 项通过。

- **数组与类型正确性。** #12101 修复 Decimal32、64、128 和 256 的合法负 scale 被拒绝；#12104 修复 Parquet Variant 十进制在 scale 为 -128 时的有符号溢出，debug 和 release 均验证不可表示值返回错误。#12271 复用张量、JSON、WKB 扩展类型的验证逻辑。#12354 为四个核心 crate 的部分既有测试引入独立的参数化用例。

- **Flight 与协议工具。** #12279 发布描述符集并在 Flight SQL 服务端示例启用 gRPC reflection v1。测试通过 Unix socket、HTTP 和双向 TLS 发现服务并调用 ListActions，也用 grpcurl 完成了无本地 proto 文件的手工验证。#11499 同步格式注释与 Go 包元数据；#12020 重写示例的证书生成流程。

- **维护与发布检查。** #11497 将 CI 和发布包的许可头检查切换到 HawkEye；#12082 更新它覆盖的 862 个文件，使用 ASF 接受的 SPDX 头。另有依赖更新、文档构建修正、贡献指南和移除未维护的 paste 依赖。

Flight 会话管理、预处理语句更新提示和 CLI endpoint 路由等开放提案仅收录原始记录。

### 合并实现复核

- **编码器与下游。** #10277 的未压缩 record batch 正文缓冲区可以共享原始 Arrow 内存。#10447 的四组 Criterion 基准分别覆盖普通批次、Zstd 压缩、字典和增量字典；每次编码 10 批并完成流，不写入目标端。DataFusion 的异步 spill 写入已调用这个编码器，属于下游使用案例，单独计入 DataFusion 的贡献。[下游合并记录](https://github.com/apache/datafusion/pull/24923)
- **Flight 库的公开接口。** #12279 合并时将 `tonic-reflection` 配为可选依赖。启用默认关闭的 `reflection` feature 后，下游可取得 `arrow_flight::FILE_DESCRIPTOR_SET` 并自行注册反射服务。Flight SQL 示例展示了注册方式。下方 PR 描述保留了作者提交时的依赖说法。[合并文件](https://github.com/apache/arrow-rs/pull/12279/files)

## 全部 PR 原始描述

按编号排列，保留 GitHub 标题、状态和完整描述。

<a id="pr-10277"></a>
### [#10277](https://github.com/apache/arrow-rs/pull/10277) feat(arrow-ipc): add sans-IO stream encoder

已合并 · IPC 编解码与基准

~~~~text
# Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax.
-->

- Closes #7812.

# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.
-->
StreamWriter currently requires a std::io::Write sink, which is awkward for async or chunk-oriented destinations such as object stores. This PR adds a sans-IO IPC stream encoder so callers can encode Arrow IPC stream data into ordered Buffer chunks and send those chunks through their own IO layer.

# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

This PR adds StreamEncoder, a stateful IPC stream encoder that:
* emits ordered arrow_buffer::Buffer chunks
* hides stream lifecycle details such as schema emission and EOS markers
* owns stream state such as dictionary tracking and IPC write context
* preserves the low-copy path for uncompressed record batch body buffers
* supports try_new, try_new_with_options, encode, and finish

# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?

If this PR claims a performance improvement, please include evidence such as benchmark results.
-->

Yes.
Added tests compare StreamEncoder output byte-for-byte with StreamWriter output for:
a normal record batch stream
an empty stream
a stream containing dictionary batches

# Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please call them out.
-->

Yes. This adds a new public arrow_ipc::writer::StreamEncoder API.
There are no breaking changes. Existing StreamWriter behavior is unchanged.
~~~~

<a id="pr-10303"></a>
### [#10303](https://github.com/apache/arrow-rs/pull/10303) Remove the unmaintained paste dependency from arrow

已合并 · 依赖、许可检查与贡献流程

~~~~text
# Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax.
-->

- Closes #7598 .

# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.
-->

# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

This PR removes the workspace's remaining dependency on the unmaintained `paste` crate.


# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?

If this PR claims a performance improvement, please include evidence such as benchmark results.
-->

Yes.

# Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please call them out.
-->
No

@dentiny 
CC @alamb 
~~~~

<a id="pr-10447"></a>
### [#10447](https://github.com/apache/arrow-rs/pull/10447) perf(ipc): benchmark stream encoder

已合并 · IPC 编解码与基准

~~~~text
# Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax.
-->

- Closes #10373.

# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.
-->

Add a `StreamEncoder` benchmarks so that we can catch regressions without measuring sink IO.


# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

# Are these changes tested?
Yes

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?

If this PR claims a performance improvement, please include evidence such as benchmark results.
-->

# Are there any user-facing changes?
No
<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please call them out.
-->

~~~~

<a id="pr-10922"></a>
### [#10922](https://github.com/apache/arrow-rs/pull/10922) dep: update chacha20 to 0.10.2

已合并 · 依赖、许可检查与贡献流程

~~~~text
# Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax.
-->

The chacha20 was yanked. Update the Cargo.lock

- Closes #NNN.

# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.
-->


# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

Update chacha20 crate from 0.10.1(yanked version) to 0.10.2

# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?

If this PR claims a performance improvement, please include evidence such as benchmark results.
-->
Yes

# Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please call them out.
-->
No
~~~~

<a id="pr-10985"></a>
### [#10985](https://github.com/apache/arrow-rs/pull/10985) Experiment with StreamEncoder::encode_to

已关闭未合并

~~~~text
# Which issue does this PR close?

- Refs #10445.

# Rationale for this change

This draft explores whether allowing `StreamEncoder` to write to a
borrowed destination can reduce the overhead of returning a `Vec<Buffer>`
and then forwarding each buffer separately.

The motivation is primarily performance and memory behavior, but this is
an experiment rather than a claim that the API is ready or that it provides
a broad performance improvement. In particular, making the encoder accept
`Write` also makes it overlap more with `StreamWriter` and weakens the
sans-I/O boundary.

# What changes are included in this PR?

- Add `StreamEncoder::encode_to<W: Write + ?Sized>`.
- Add the corresponding `finish_to<W: Write + ?Sized>`.
- Keep ownership, flushing, and closing of the destination with the caller.
- Add byte-for-byte equivalence tests for regular, empty, dictionary, and
  ZSTD-compressed streams.
- Compare `StreamWriter`, `encode + write`, and `encode_to` in Criterion,
  with and without ZSTD compression. Use matching ZSTD option setup and
  consume the output in all three paths.

# Are these changes tested?

Yes. The following checks pass locally:

```shell
cargo test -p arrow-ipc --all-features
cargo clippy -p arrow-ipc --all-targets --all-features -- -D warnings
cargo fmt --all -- --check
```

A local Criterion run on an Apple M1 Pro (macOS 26.6.2, Rust 1.98.1,
aarch64-apple-darwin, Criterion 0.8.2) produced these 95% confidence
intervals. All six cases were measured in the same invocation, using
100 samples, a 3-second warm-up, and a 5-second target measurement time
per case.

Each iteration constructs a stream, writes the same 8192-row, four-column
batch ten times, and finishes the stream. Batch construction is outside
the timed loop. The destination is a reused `Vec<u8>` with an initial
2 MiB capacity. `StreamWriter::finish` flushes the destination, which is a
no-op for `Vec<u8>`.

| Case | `StreamWriter` | `encode + write` | `encode_to` |
|---|---:|---:|---:|
| Uncompressed | 91.307 to 94.971 µs | 112.780 to 133.881 µs | 89.575 to 92.722 µs |
| ZSTD | 5.6195 to 6.1418 ms | 5.6677 to 5.7271 ms | 5.8373 to 5.8831 ms |

The uncompressed `encode_to` and `StreamWriter` intervals overlap, while
both are below `encode + write` in this run. With ZSTD, `encode_to` was
slower than `encode + write` and overlapped `StreamWriter`. These results
do not establish a speedup over `StreamWriter`. There were outliers in all
six cases; this is one run on one machine, not a stable percentage claim.

Benchmark command:

```shell
cargo bench -p arrow-ipc --bench ipc_writer --features zstd -- \
  '^(arrow_ipc_stream_writer/)?(StreamWriter/write_10|StreamEncoder/(encode_and_write_10|encode_to_10))(/zstd)?$' \
  --noplot
```

Important limitations of this experiment:

- It benchmarks synchronous `Write` into `Vec<u8>`; it does not model an
  async writer or backpressure.
- It measures elapsed time, not allocations, copied bytes, or peak memory.
- Encoding still collects a per-batch `Vec<EncodedBuffer>` internally, so
  this does not implement the owned-buffer sink proposed in the issue.
- If writing fails partway through, the destination and encoder must be
  discarded; this is documented but not represented by a poisoned state.

# Are there any user-facing changes?

This adds public methods without changing existing behavior. The API shape,
boundary, and naming are deliberately open for discussion while this is a
draft.

@alamb, CC'ing you because this follows your suggestion in #10277. I would
appreciate your feedback on whether this synchronous `Write` prototype is a
useful boundary, whether an owned-buffer sink would better preserve the
sans-I/O design, and whether the benchmark should include allocation or
memory measurements before proceeding.

~~~~

<a id="pr-11090"></a>
### [#11090](https://github.com/apache/arrow-rs/pull/11090) test(parquet): split reader fixture tests

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #9269.

# Rationale for this change

Fixed-file interoperability checks are mixed into the large inline Arrow reader test module. Grouping them in the existing fixture module makes related tests easier to find.

# What changes are included in this PR?

Move 12 existing Decimal, Float16, BYTE_STREAM_SPLIT, Map, List, and LZ4 fixture tests into `parquet/tests/arrow_reader/parquet_testing.rs`. Preserve their assertions, input files, historical comments, and Miri exclusions, and adjust the required imports.

# Are these changes tested?

- `cargo test --locked -p parquet --test arrow_reader parquet_testing::` — 18 tests passed.
- `cargo test --locked --offline -p parquet` — passed.
- `cargo test --locked -p parquet --all-features` — passed.
- `cargo fmt --all -- --check` — passed.

The 18 fixture tests also pass with default features disabled and `arrow,snap,lz4,zstd,flate2-zlib-rs` enabled. Integration runs need the codec features used by these fixtures, which the library's unit-test build enables through `cfg(test)`.

# Are there any user-facing changes?

Test organization only; no production API or implementation changes.

~~~~

<a id="pr-11091"></a>
### [#11091](https://github.com/apache/arrow-rs/pull/11091) fix: update rustls to address RUSTSEC-2026-0285

已合并 · 依赖、许可检查与贡献流程

~~~~text
# Which issue does this PR close?

Fixes the [security audit failure](https://github.com/apache/datafusion/actions/runs/34914826729/job/104210077720) caused by [RUSTSEC-2026-0285](https://rustsec.org/advisories/RUSTSEC-2026-0285.html).

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax.
-->



# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.
-->
The locked rustls 0.23.39 accepts TLS 1.3 handshake messages across encryption level boundaries and now fails the security audit. Rustls 0.23.45 fixes the vulnerability.



# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

Update rustls to 0.23.45 in Cargo.lock, together with its required rustls-webpki dependency updates.

# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?

If this PR claims a performance improvement, please include evidence such as benchmark results.
-->

Yes

# Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please call them out.
-->
No
~~~~

<a id="pr-11093"></a>
### [#11093](https://github.com/apache/arrow-rs/pull/11093) test(parquet): split reader tests into modules

已合并 · Parquet 读写与往返测试

~~~~text
# Which issue does this PR close?

- Closes #9269.

# Rationale for this change

The synchronous Arrow reader has thousands of lines of mixed tests in `arrow_reader/mod.rs`. Grouping them by behavior makes relevant tests and their coverage easier to find.

# What changes are included in this PR?

Move all 80 existing tests into `parquet/src/arrow/arrow_reader/tests/`, in seven commits:

1. Fixed-file compatibility tests.
2. Reader data-type roundtrips.
3. Schema inference, validation, conversions, and projection.
4. Reader options, row selection, and skipping.
5. Single-column decoding tests and their dedicated test harness.
6. Virtual row-number and row-group-index columns.
7. Remaining internal tests and shared helpers in `tests/mod.rs`.

Each group has a short module-level description. Existing test cases, assertions, attributes, and helper behavior are preserved. The shared helper used by async reader tests remains accessible at its existing path.

AI assistance: Codex reorganized the existing tests and drafted this PR description.

# Are these changes tested?

Yes. All 80 synchronous reader tests pass after the move. The following checks also passed:

```text
cargo test --locked --offline -p parquet --all-features
cargo test --locked --offline -p parquet --lib --no-default-features --features arrow arrow::arrow_reader::tests::
cargo clippy --locked --offline -p parquet --all-targets --all-features -- -D warnings
cargo fmt --all -- --check
```

The Arrow-only configuration runs 79 tests because one existing test requires the `snap` feature. Test fixtures matched the base commit's submodule revisions.

# Are there any user-facing changes?

No. This only reorganizes tests; production behavior and public APIs are unchanged.

~~~~

<a id="pr-11102"></a>
### [#11102](https://github.com/apache/arrow-rs/pull/11102) test(parquet): consolidate reader fixture tests

已合并 · Parquet 读写与往返测试

~~~~text
# Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax.
-->

- Part of #10540 

# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.
-->

In PR #10584 , we consolidate some parquet_testing tests into arrow_reader. And this PR consolidates the rest part of these tests. 

# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- move 12 tests from `fixture.rs` to `parquet_testing.rs`

# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?

If this PR claims a performance improvement, please include evidence such as benchmark results.
-->

Only tests

# Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please call them out.
-->
No
~~~~

<a id="pr-11103"></a>
### [#11103](https://github.com/apache/arrow-rs/pull/11103) test(parquet): move reader roundtrip tests

已合并 · Parquet 读写与往返测试

~~~~text
# Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax.
-->

Part of #10540


# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.
-->

Parquet roundtrip tests are spread across the reader and writer modules, making their coverage hard to find and extend. The tests moved here write Arrow data with `ArrowWriter`, read it back, and verify the results. 

Moving this reader suite into `parquet/tests/arrow_writer/roundtrip.rs` follows the organization proposed in #10540 and groups these E2E tests in a dedicated integration-test moudle. 

# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Move 12 tests and their 3 helper functions from `parquet/src/arrow/arrow_reader/tests/roundtrip.rs` to `parquet/tests/arrow_writer/roundtrip.rs`.
- Update module registrations and imports. All test and helper function bodies remain unchanged. 

# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?

If this PR claims a performance improvement, please include evidence such as benchmark results.
-->

Only tests

# Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please call them out.
-->

No
~~~~

<a id="pr-11128"></a>
### [#11128](https://github.com/apache/arrow-rs/pull/11128) test(parquet): move scalar roundtrip tests

已合并 · Parquet 读写与往返测试

~~~~text
# Which issue does this PR close?

Part of #10540.

# Rationale for this change

Continue consolidating Arrow/Parquet roundtrip coverage in the writer integration suite so related end-to-end tests are easier to find and extend. Sharing the existing harness allows the tests to move in small batches while the remaining unit tests keep using the same validation logic.

# What changes are included in this PR?

- Move 31 tests from the writer's unit test module into `parquet/tests/arrow_writer/roundtrip.rs`: 10 numeric, 14 temporal, and 7 binary/string tests.
- Extract the existing roundtrip helpers into a test-only module shared by unit and integration tests. No public library API or feature is added.
- Preserve the test bodies, assertions, encoding/dictionary/writer-version/row-group combinations, and Miri annotations. The integration module temporarily expects unused helpers because only part of the suite has moved.

# Are these changes tested?

- `cargo test --locked --offline -p parquet --lib arrow::arrow_writer::tests::`: 106 passed.
- `cargo test --locked --offline -p parquet --test arrow_writer`: 58 passed.
- `cargo test --locked --offline -p parquet --no-default-features --features arrow --test arrow_writer`: 58 passed.
- `cargo fmt --all --check`
- `cargo clippy --locked --offline -p parquet --all-targets --all-features -- -D warnings`

The affected writer suites still contain 164 tests in total: 137 + 27 before migration, 106 + 58 after migration.

# Are there any user-facing changes?

No. This PR reorganizes tests only.

~~~~

<a id="pr-11183"></a>
### [#11183](https://github.com/apache/arrow-rs/pull/11183) test(parquet): move nested writer roundtrips —— Part II

已合并 · Parquet 读写与往返测试

~~~~text
# Which issue does this PR close?

Part of apache/arrow-rs#10540.

# Stack base

This draft PR targets `apache/arrow-rs:main`. It follows the first stage, which was merged in apache/arrow-rs#11128. The branch now contains only the three stage-II commits on top of `main`, so this PR's diff is the stage-II change.

# Rationale for this change

Keep the next group of writer roundtrip tests together in the integration suite, following the shared harness and scalar tests in #11128.

# What changes are included in this PR?

Move nested list/map/struct and dictionary roundtrip tests from the writer unit-test module to `parquet/tests/arrow_writer/roundtrip.rs`. The three commits preserve the existing assertions and test configurations.

# Are these changes tested?

- `cargo test --locked -p parquet --test arrow_writer` — 88 passed.
- `cargo test --locked -p parquet --lib -- arrow::arrow_writer::tests` — 80 passed.
- `cargo fmt --all -- --check`
- `git diff --check upstream/main..HEAD`

# Are there any user-facing changes?

No. This is a test-only move.

~~~~

<a id="pr-11184"></a>
### [#11184](https://github.com/apache/arrow-rs/pull/11184) test(parquet): move REE and basic roundtrips —— Part III

已合并 · Parquet 读写与往返测试

~~~~text
# Which issue does this PR close?

Part of apache/arrow-rs#10540.

# Stack base

This draft PR targets `apache/arrow-rs:main`. It follows stage II, which was merged in apache/arrow-rs#11183. The branch now contains only the two stage-III commits on top of `main`, so this PR's diff is the stage-III change.

# Rationale for this change

Continue moving writer roundtrip coverage in reviewable batches.

# What changes are included in this PR?

Move run-end-encoded (REE) and remaining basic writer roundtrip tests into `parquet/tests/arrow_writer/roundtrip.rs`. The two commits preserve their data comparisons and test options.

# Are these changes tested?

- `cargo test --locked -p parquet --test arrow_writer` — 107 passed.
- `cargo test --locked -p parquet --lib -- arrow::arrow_writer::tests` — 61 passed.
- `cargo fmt --all -- --check`
- `git diff --check upstream/main..HEAD`

# Are there any user-facing changes?

No. This is a test-only move.

~~~~

<a id="pr-11185"></a>
### [#11185](https://github.com/apache/arrow-rs/pull/11185) test(parquet): move final writer roundtrips — Part IV

已合并 · Parquet 读写与往返测试

~~~~text
# Which issue does this PR close?

Part of apache/arrow-rs#10540.

# Stack base

This draft PR targets `apache/arrow-rs:main`. Its review base is `consolidate-writer-roundtrip-III` (apache/arrow-rs#11184). Review the three commits added after that branch in the [stack delta](https://github.com/Phoenix500526/arrow-rs/compare/consolidate-writer-roundtrip-III...consolidate-writer-roundtrip-IV).

# Rationale for this change

Finish consolidating the remaining data roundtrip tests in the writer integration suite.

# What changes are included in this PR?

Move compatibility, encoding, and array roundtrip tests into `parquet/tests/arrow_writer/roundtrip.rs`. The array cases previously lived in writer and array-reader unit-test modules. Metadata, bloom-filter, error, and page-behavior tests remain with their focused unit suites.

# Are these changes tested?

- `cargo test --locked -p parquet --test arrow_writer` — 121 passed.
- `cargo test --locked -p parquet --lib -- arrow::arrow_writer::tests` — 51 passed.
- `cargo fmt --all -- --check`
- `git diff --check consolidate-writer-roundtrip-III..HEAD`

# Are there any user-facing changes?

No. This is a test-only move.

~~~~

<a id="pr-11305"></a>
### [#11305](https://github.com/apache/arrow-rs/pull/11305) chore: remove redundant homepage and doc links

已合并 · 依赖、许可检查与贡献流程

~~~~text
# Which issue does this PR close?

- Closes #11304.

# Rationale for this change

Nightly Cargo reports redundant `homepage` entries, and nightly rustdoc reports redundant explicit link targets in `arrow-avro`. The rustdoc warnings fail the CI documentation job because it uses `-Dwarnings`.

# What changes are included in this PR?

- Remove `homepage` values that duplicate the repository URL from workspace members and the two standalone PyArrow test crates.
- Let rustdoc infer the targets of five `arrow-avro` intra-doc links.

# Are these changes tested?

- `RUSTDOCFLAGS='-Dwarnings --enable-index-page -Zunstable-options' cargo +nightly doc --document-private-items --no-deps --workspace --all-features` passes with `rustc 1.101.0-nightly (5c543b0b8 2026-09-29)`.
- `cargo +nightly metadata --no-deps --format-version 1` passes for each standalone PyArrow test crate.

No runtime tests are needed because the changes affect only manifest metadata and documentation links.

# Are there any user-facing changes?

Crate listings no longer show a duplicate homepage link. There are no runtime or public API changes.

~~~~

<a id="pr-11400"></a>
### [#11400](https://github.com/apache/arrow-rs/pull/11400) docs: add agent contribution guide

已合并 · 依赖、许可检查与贡献流程

~~~~text
# Which issue does this PR close?

- Closes #11049

# Rationale for this change

Coding agents need a short entry point to existing contribution guidance so they can follow the repository's setup, validation, and submission expectations.

# What changes are included in this PR?

- Add a root `AGENTS.md` linking to the contributor guide, crate READMEs, PR template, and relevant CI workflows.
- Include essential local checks and summarize guidance for benchmarks, Miri, API changes, and AI-assisted contributions.
- Symlink `CLAUDE.md` to `AGENTS.md`.

AI assistance was used to draft the guide; the contributor reviewed it.

# Are these changes tested?

No automated tests were added because this change only adds contributor documentation. Local links, heading anchors, whitespace, and spelling were checked.

# Are there any significant user-facing changes?

No.

~~~~

<a id="pr-11473"></a>
### [#11473](https://github.com/apache/arrow-rs/pull/11473) Update Arrow format definitions and generated code

已关闭未合并

~~~~text
# Which issue does this PR close?

- Closes #11383
- Relates to #10082

# Rationale for this change

The format definitions bundled with arrow-rs have drifted from upstream Arrow. In particular, the Flight SQL protobuf definitions did not include the optional `is_update` field on `ActionCreatePreparedStatementResult`.

# What changes are included in this PR?

- Sync the existing FlatBuffers and Flight protobuf definitions with upstream Arrow.
- Regenerate the Arrow IPC and Flight Rust bindings.
- Re-export the new Flight session messages and update prepared-statement constructors for the added field.

# Are these changes tested?

The existing Arrow IPC and Flight tests exercise the regenerated bindings. No new behavior tests are included; this PR updates definitions and generated code. A focused test for the `is_update` behavior remains in #10082.

# Are there any significant user-facing changes?

`ActionCreatePreparedStatementResult` now has a public `is_update: Option<bool>` field. Downstream code constructing this type with a struct literal must initialize the new field. The new Flight session messages are also publicly re-exported.

~~~~

<a id="pr-11491"></a>
### [#11491](https://github.com/apache/arrow-rs/pull/11491) feat(format): sync upstream Arrow definitions

已关闭未合并

~~~~text



# Which issue does this PR close?

<!--
It is not necessary to raise an issue, but it is encouraged if it is a non-trivial
enhancement/bug.

If this PR relates to an existing issue, but does not fully resolve it, please change
the wording below from "Closes #NNN" to "Relates to #NNN" or "Part of #NNN" to avoid
false closing an issue.
-->

Part I of #11383

# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the
issue then this section is not needed. Explaining clearly why changes are proposed
helps reviewers understand your changes and offer better suggestions for fixes.

Please try to explain the problem you are trying to solve in terms of the user-visible
behavior, rather than the implementation.
-->

Sync the format files from the upstream(https://github.com/apache/arrow/tree/main/format)


# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is
sometimes worth providing a summary of the individual changes in this PR.
-->

Only update the files in the format folder. 

# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they
covered by existing tests, if so identify these tests)?

If this PR claims a performance improvement, please include evidence such as
benchmark results.

DO NOT simply paste a list of commands ran to verify the code; this is what our
CI is for and it pollutes the PR. ONLY explain if testing was included with this
PR, or why it wasn't.
-->
Just files updated.

# Are there any significant user-facing changes?

<!--
Significant user-facing changes include:
- Breaking public API change
- Significant change to existing functionality (e.g. function returns something different)

These need to be explicitly called out to ensure we have proper documentation if
required and to ensure we follow proper semantic versioning.

DO NOT restate the changes of this PR; if a bug was fixed and already explained
above, we don't need this to be restated as a user-facing change.
-->

Yes
~~~~

<a id="pr-11492"></a>
### [#11492](https://github.com/apache/arrow-rs/pull/11492) Format/files regen

已关闭未合并

~~~~text
# Which issue does this PR close?

<!--
It is not necessary to raise an issue, but it is encouraged if it is a non-trivial
enhancement/bug.

If this PR relates to an existing issue, but does not fully resolve it, please change
the wording below from "Closes #NNN" to "Relates to #NNN" or "Part of #NNN" to avoid
false closing an issue.
-->

Part II of #11383 

# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the
issue then this section is not needed. Explaining clearly why changes are proposed
helps reviewers understand your changes and offer better suggestions for fixes.

Please try to explain the problem you are trying to solve in terms of the user-visible
behavior, rather than the implementation.
-->

Regenerate the relevant code. 

# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is
sometimes worth providing a summary of the individual changes in this PR.
-->

Regenerate the relevant code. 


# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they
covered by existing tests, if so identify these tests)?

If this PR claims a performance improvement, please include evidence such as
benchmark results.

DO NOT simply paste a list of commands ran to verify the code; this is what our
CI is for and it pollutes the PR. ONLY explain if testing was included with this
PR, or why it wasn't.
-->
Yes

# Are there any significant user-facing changes?

<!--
Significant user-facing changes include:
- Breaking public API change
- Significant change to existing functionality (e.g. function returns something different)

These need to be explicitly called out to ensure we have proper documentation if
required and to ensure we follow proper semantic versioning.

DO NOT restate the changes of this PR; if a bug was fixed and already explained
above, we don't need this to be restated as a user-facing change.
-->

Yes
~~~~

<a id="pr-11497"></a>
### [#11497](https://github.com/apache/arrow-rs/pull/11497) fix: replace RAT with HawkEye

已合并 · 依赖、许可检查与贡献流程

~~~~text
# Which issue does this PR close?

- Closes #11490

# Rationale for this change

RAT can accept an incomplete ASF header in a Rust file. HawkEye checks the canonical header and rejects that case.

# What changes are included in this PR?

- Replace the RAT CI job and release tarball check with HawkEye 7.0.0.
- Check Rust and Python files, while preserving the existing header status of tracked files. Existing headerless generated and third-party Rust files remain excluded.
- Remove the obsolete RAT scripts and exclusion list.

HawkEye's configured scope is Rust and Python. Existing ASF headers in other file types remain in the repository, but this check does not validate them.

# Are these changes tested?

No standalone test was added. The CI job runs `hawkeye check --fail-on-unknown`; I also confirmed locally that removing the first three ASF header lines from a Rust file makes HawkEye fail. The repository check and release-style tarball check pass.

# Are there any significant user-facing changes?

No.

~~~~

<a id="pr-11499"></a>
### [#11499](https://github.com/apache/arrow-rs/pull/11499) Sync Arrow format documentation and Go metadata

已合并 · Flight、协议元数据与示例

~~~~text
# Which issue does this PR close?

- Part of #11383

# Rationale for this change

The bundled format definitions contain outdated comments and a Flight SQL Go package path that no longer matches apache/arrow-go. Keeping the definitions and generated Rust docs aligned makes the protocol descriptions accurate for downstream users.

# What changes are included in this PR?

- Refresh FlatBuffer and Flight SQL comments, including tensor deprecation, decimal widths, and SQL metadata descriptions.
- Update the Flight SQL go_package to github.com/apache/arrow-go/arrow/flight/gen/flight.
- Normalize proto formatting and sync checked-in IPC and Flight SQL Rust documentation.

# Are these changes tested?

No new tests were added because the wire format and Rust APIs are unchanged. Existing arrow-ipc and arrow-flight tests cover the generated bindings.

# Are there any significant user-facing changes?

No wire-format or Rust API changes. The updated go_package affects the import path used by Go code generators.

AI assistance was used to synchronize IPC generated Rust docs and review the diff.
~~~~

<a id="pr-11500"></a>
### [#11500](https://github.com/apache/arrow-rs/pull/11500) Add Flight session messages and SQL update hint

仍开放

~~~~text
# Which issue does this PR close?

- Closes #11383
- Builds on #11499. Its documentation and Go metadata commits are included here until that PR merges.

# Rationale for this change

Flight clients need protocol messages for server session options. A prepared statement result can also tell a Flight SQL client whether to use the query or update command.

# What changes are included in this PR?

- Add experimental session option and close session messages, regenerate the Rust bindings, and expose the new types from `arrow-flight`.
- Add the optional `is_update` field to the prepared statement result and update the example and test initializers.
- Carry forward the format documentation and Go package metadata updates from #11499.

# Are these changes tested?

No dedicated tests were added for the new protobuf fields. The existing Flight and Flight SQL unit, integration, and documentation tests pass with all features, including the updated prepared statement examples.

# Are there any significant user-facing changes?

The new session message types are public. The optional `is_update` field is wire compatible, but adding it to a public Rust struct requires downstream struct literals to supply a value. The Go package path change is described in #11499.

AI assistance was used to review the generated Rust bindings and prepare this PR.
~~~~

<a id="pr-11967"></a>
### [#11967](https://github.com/apache/arrow-rs/pull/11967) fix(ipc): decode zero-length bodies without EOS

已合并 · IPC 编解码与基准

~~~~text
# Which issue does this PR close?

Closes #11966.

# Rationale for this change

A schema-only IPC stream without an EOS marker is valid, but `StreamDecoder` consumes its metadata and exits before processing the schema. As a result, `schema()` remains `None` and `finish()` reports `Unexpected End of Stream`.

# What changes are included in this PR?

Allow the decode loop to continue with empty input when the current message has a zero-length body. This completes the pending message while preserving the wait for more input when a nonempty body is incomplete.

# Are these changes tested?

Added `test_schema_without_eos`, which writes a schema without an EOS marker and verifies that the schema is decoded and `finish()` succeeds. It fails on the original implementation and passes with this change. All six stream-decoder unit tests pass locally.

# Are there any significant user-facing changes?

No public API changes.

AI assistance was used for diagnosis, the regression test, and the proposed loop-condition change.

~~~~

<a id="pr-12020"></a>
### [#12020](https://github.com/apache/arrow-rs/pull/12020) fix(flight): rewrite certificate generation

已合并 · Flight、协议元数据与示例

~~~~text
# Which issue does this PR close?

- Closes #12009

# Rationale for this change

The Flight example certificate generator has uncertain provenance. Reimplement it from the examples' mutual TLS requirements using the documented OpenSSL [`req`](https://docs.openssl.org/3.0/man1/openssl-req/) and [`x509`](https://docs.openssl.org/3.0/man1/openssl-x509/) operations, with an ASF license header and running instructions.

# What changes are included in this PR?

- Generate a root CA and directly sign the client and server certificate requests, with explicit certificate constraints and TLS purposes. Preserve the filenames, RSA-2048 keys, 1825-day validity and localhost support.
- Regenerate all six checked-in certificate and private-key fixtures with the rewritten script.
- Fix the example's `USE_TLS` startup path to load `ca_root.pem`; it previously referenced the missing `client_ca.pem`.

AI assistance: Codex generated the script rewrite, CA-path fix and validation commands. The certificate and key fixtures were generated with OpenSSL.

# Are these changes tested?

No new tests were added because the existing Flight SQL example tests exercise authentication, queries and updates over mutual TLS. All three passed using the newly generated fixtures. OpenSSL checks also passed for certificate chains, TLS purposes, localhost matching and certificate/private-key matches. The `USE_TLS` example was started and a TLS connection with HTTP/2 ALPN was verified.

Formatting, spelling and Clippy for the Flight examples passed. Full-workspace tests and Clippy could not complete locally because the configured proxy prevented downloading the missing `brotli` dependency.

# Are there any significant user-facing changes?

No public API changes. The test certificates and keys are regenerated as a matching set.

~~~~

<a id="pr-12082"></a>
### [#12082](https://github.com/apache/arrow-rs/pull/12082) chore: adopt SPDX license headers

已合并 · 依赖、许可检查与贡献流程

~~~~text
# Which issue does this PR close?

Closes #12068.

# Rationale for this change

Use the shorter three-line SPDX header accepted by the ASF to reduce the space taken by license headers in source files.

# What changes are included in this PR?

Switch HawkEye to the ASF SPDX template and migrate all 862 files it currently checks, preserving the existing file selection, exclusions, and comment styles. Update the embedded headers in the IPC generator, Parquet gearhash generator, and changelog template so regeneration keeps the new format.

Codex assisted with the configuration and generator-template changes, mechanical migration, and validation. No runtime logic or public APIs change.

# Are these changes tested?

No permanent tests were added for this mechanical migration; the existing HawkEye CI check enforces the new template. Byte comparisons against the base branch confirmed that only license headers and the expected template configuration changed. Validation also covered missing SPDX fields across 11 file types, generator output, and the extracted release-style source tarball.

# Are there any significant user-facing changes?

No.

~~~~

<a id="pr-12101"></a>
### [#12101](https://github.com/apache/arrow-rs/pull/12101) fix(array): validate decimals with negative scale

已合并 · 十进制、扩展类型与核心测试

~~~~text
# Which issue does this PR close?

- Closes #12095

# Rationale for this change

`validate_decimal_precision` rejects valid decimal arrays with a negative scale because casting the scale to `u8` makes it a large positive number. For example, an array storing `1` with precision 5 and scale -2 represents 100, but validation incorrectly reports that precision 5 is less than scale -2.

# What changes are included in this PR?

Only compare scale against precision when scale is positive, matching `validate_decimal_precision_and_scale`. The per-value precision checks remain unchanged.

# Are these changes tested?

A regression test covers Decimal32, Decimal64, Decimal128 and Decimal256 with negative scales (including `i8::MIN`), zero and positive scales, nulls, and values at the precision boundaries. It also verifies that out-of-range values and positive scales exceeding the requested precision still fail. The test failed before the fix and passed afterward. The full workspace test suite, all-features Clippy, formatting and spelling checks passed locally.

# Are there any significant user-facing changes?

No public API changes.

AI assistance: OpenAI Codex assisted with the implementation, regression test, validation and PR description.

~~~~

<a id="pr-12104"></a>
### [#12104](https://github.com/apache/arrow-rs/pull/12104) fix(variant): avoid overflow for minimum scale

已合并 · 十进制、扩展类型与核心测试

~~~~text
# Which issue does this PR close?

- Closes #12103

# Rationale for this change

`try_new_with_signed_scale(1, i8::MIN)` panics when integer overflow checks are enabled because negating the scale overflows `i8` before the checked rescaling operations run. The unrepresentable value should instead reach the existing overflow error path, as it does in default release builds.

# What changes are included in this PR?

Use `scale.unsigned_abs()` and widen the exponent to `u32` in the shared Variant decimal implementation. The existing checked power, checked multiplication and error handling remain unchanged.

# Are these changes tested?

A regression test covers `VariantDecimal4`, `VariantDecimal8` and `VariantDecimal16`. It checks that scales -128 and -127 return an error, and that ordinary negative-scale conversions preserve positive and negative values correctly. The test panicked on the old debug implementation and passes after the fix in both debug and release builds.

The full workspace tests, all-features Clippy, formatting and spelling checks passed locally.

# Are there any significant user-facing changes?

No public API changes.

AI assistance: OpenAI Codex assisted with investigation, implementation, the regression test, validation and this PR description.

~~~~

<a id="pr-12237"></a>
### [#12237](https://github.com/apache/arrow-rs/pull/12237) feat(flight)!: support CloseSession

仍开放

~~~~text
# Which issue does this PR close?

Part of #11383
Closes #6516.

# Rationale for this change

Flight SQL clients need a standard way to notify a server that a session can be released. The discussion started in [arrow-flight-sql-postgresql#13](https://github.com/apache/arrow-flight-sql-postgresql/issues/13): waiting for session timeout retains server resources after the client has finished, while server-specific close actions prevent generic clients from handling this consistently. [apache/arrow#34817](https://github.com/apache/arrow/pull/34817) introduced the standard session-management messages, including `CloseSession`.

As reported in [#6516](https://github.com/apache/arrow-rs/issues/6516#issuecomment-2562108443), clients such as `adbc_driver_flightsql` already send this action, but the Rust Flight SQL server does not recognize it. Implementors currently need a `do_action_fallback` workaround. The Rust SQL client's `close()` is also a no-op, so calling it does not release a server session.

This PR implements the Rust client and server support. The PostgreSQL adapter still needs its own server implementation; this does not resolve that separate issue.

# What changes are included in this PR?

- Add only `CloseSessionRequest` and `CloseSessionResult` to `Flight.proto`, regenerate the Rust bindings, and export both messages and `close_session_result::Status`.
- Implement `FlightSqlServiceClient::close()` using the configured headers, returning the server's result and draining the response stream so trailing RPC errors are propagated.
- Advertise and dispatch `CloseSession` through a new `FlightSqlService::do_action_close_session` hook. Session identification and resource cleanup remain the service implementor's responsibility; the default hook returns `Unimplemented`.
- Add a CLI `close-session` command and session handling to the SQL server example for manual verification. The example prints the token at handshake so the same session can be closed twice using `--token`.

Set/GetSessionOptions and other session-management messages are outside this PR's scope.

# Are these changes tested?

Four new integration tests cover all defined close statuses and preservation of unknown values; missing or malformed responses and trailing RPC errors; server action discovery, malformed requests, header propagation, session removal and repeated closure; and the default unimplemented hook.

The arrow-flight unit, integration and example suites pass with `cli,flight-sql,tls-ring` (141 tests). Manual verification against the example confirmed that closing the same token twice returns `Closed`, then `NotFound`, with corresponding server output. All-features example tests hit an existing conflict between the two TLS providers; the same failure was reproduced with the unchanged example from the base commit.

# Are there any significant user-facing changes?

**This draft intentionally proposes a breaking API change and requires a major release.**

`FlightSqlServiceClient::close()` changes from `Result<()>` to `Result<CloseSessionResult>` and now sends a request instead of doing nothing. A transport, decoding or response-protocol failure remains an `Err`; a successfully decoded server result is returned as `Ok`, leaving status handling to the caller.

The return-type change preserves the information needed to decide whether to retry:

- `Closed`: the close request is complete.
- `Closing`: closure is in progress; the caller may retry.
- `NotCloseable`: the caller should not retry.

Keeping `Result<()>` would either hide these distinctions or map valid server statuses into errors. In particular, treating `Closing` as a generic protocol error would make it difficult for callers to distinguish a retryable close status from an actual protocol failure without inspecting error text. Returning the protocol result lets callers apply their own retry policy without adding another close method or imposing automatic retries. Existing callers that require a unit result need to adapt, even though the old method was a no-op. Servers without CloseSession support can now cause `close()` to return an RPC error.

There is also a server migration requirement: `CloseSession` is dispatched to `do_action_close_session` rather than `do_action_fallback`. Existing implementations that handle it in the fallback should move their session cleanup logic into the new hook; otherwise they will receive the default `Unimplemented` error. The library handles request decoding and response encoding. This migration is documented on the new hook.

# AI usage disclosure

Codex assisted with the implementation, tests, code review and this PR description. The changes were reviewed incrementally with the author, and the author manually verified the same-session close flow. Rust protobuf bindings were generated with the repository's generator.

~~~~

<a id="pr-12240"></a>
### [#12240](https://github.com/apache/arrow-rs/pull/12240) feat(flight)!: expose prepared statement is_update

仍开放

~~~~text
# Which issue does this PR close?

- Closes #10082

# Rationale for this change

Flight SQL servers can indicate whether a prepared statement should use the query or update execution path. Expose this information to Rust callers so they can choose the corresponding execution method without inferring it from the result schema.

# What changes are included in this PR?

- Sync the upstream optional `is_update` protobuf field and regenerate the Rust bindings.
- Preserve the field in `PreparedStatement` and expose `is_update() -> Option<bool>`, with a documentation example showing caller-controlled execution.
- Set `Some(false)` in the server example and retain `None` in the existing CLI test server.

# Are these changes tested?

A client integration test verifies that `Some(true)`, `Some(false)`, and an absent field survive protobuf encoding, gRPC transport, and `prepare()`. The server example's `test_select` also checks the hint through UDS, HTTP, and HTTPS. The API documentation example is compile-tested.

The Flight unit, integration, CLI, and documentation tests pass, as do the server example tests with the documented `flight-sql,tls-ring` features. Workspace Clippy, formatting, and spelling checks pass. The full workspace test run stops in `arrow-pyarrow` because the local environment cannot load `libpython3.12.dylib`. Running the server example with all features also encounters a Rustls provider-selection conflict; the documented single-provider configuration passes.

# Are there any significant user-facing changes?

**Breaking Rust source API change:** the public `ActionCreatePreparedStatementResult` struct gains `pub is_update: Option<bool>`. Downstream struct literals that enumerate its fields must initialize the new field, for example with `is_update: None`. This change needs the `api-change` label and a major-release merge window under the repository's compatibility policy.

The protobuf change is wire-compatible: absent fields remain `None`, and older clients can ignore the added field. The other new public API, `PreparedStatement::is_update(&self) -> Option<bool>`, is additive. Execution remains explicitly selected by the caller through the existing `execute()` and `execute_update()` methods.

# AI usage disclosure

Codex assisted with the protocol and client changes, examples, tests, documentation, review, and PR preparation. Rust protobuf bindings were regenerated with the repository's generator.

~~~~

<a id="pr-12254"></a>
### [#12254](https://github.com/apache/arrow-rs/pull/12254) feat(arrow-schema): unify list field display

仍开放

~~~~text


> [!IMPORTANT]
>
> Before opening this PR, [enable CI in your fork](https://github.com/apache/arrow-rs/blob/main/CONTRIBUTING.md#pull-requests-from-forks).
>
> **Delete this notice after enabling CI.**

# Which issue does this PR close?

<!--
It is not necessary to raise an issue, but it is encouraged if it is a non-trivial
enhancement/bug.

If this PR relates to an existing issue, but does not fully resolve it, please change
the wording below from "Closes #NNN" to "Relates to #NNN" or "Part of #NNN" to avoid
false closing an issue.
-->

- Closes #8775

# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the
issue then this section is not needed. Explaining clearly why changes are proposed
helps reviewers understand your changes and offer better suggestions for fixes.

Please try to explain the problem you are trying to solve in terms of the user-visible
behavior, rather than the implementation.
-->

List fields use a different textual representation from fields in Struct, Map, and Union. This makes nested type descriptions inconsistent.

# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is
sometimes worth providing a summary of the individual changes in this PR.
-->

Reuse `format_field` for custom field names in List, LargeList, ListView, LargeListView, and FixedSizeList. The display changes are:

| Type | Before | After |
| --- | --- | --- |
| List | `List(Int32, field: 'value')` | `List("value": Int32)` |
| LargeList | `LargeList(Int32, field: 'value')` | `LargeList("value": Int32)` |
| ListView | `ListView(Int32, field: 'value')` | `ListView("value": Int32)` |
| LargeListView | `LargeListView(Int32, field: 'value')` | `LargeListView("value": Int32)` |
| FixedSizeList | `FixedSizeList(3 x Int32, field: 'value')` | `FixedSizeList(3 x "value": Int32)` |

All five types continue to omit the default field name `item`, so displays such as `List(Int32)` and `FixedSizeList(3 x Int32)` remain unchanged. Nullability and metadata are preserved in the display. For example, `List(non-null Int32, field: 'value')` becomes `List("value": non-null Int32)`.

The parser accepts both the new field syntax and existing strings, including the legacy `FixedSizeList(4, Int64)` form.

# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they
covered by existing tests, if so identify these tests)?

If this PR claims a performance improvement, please include evidence such as
benchmark results.

DO NOT simply paste a list of commands ran to verify the code; this is what our
CI is for and it pollutes the PR. ONLY explain if testing was included with this
PR, or why it wasn't.
-->

Yes. The arrow-schema tests pass. Tests cover the new display format, parsing of existing strings, mixed old/new nested syntax, and rejection of malformed input.

# Are there any significant user-facing changes?

<!--
Significant user-facing changes include:
- Breaking public API change
- Significant change to existing functionality (e.g. function returns something different)

These need to be explicitly called out to ensure we have proper documentation if
required and to ensure we follow proper semantic versioning.

DO NOT restate the changes of this PR; if a bug was fixed and already explained
above, we don't need this to be restated as a user-facing change.
-->

Yes. Applications that compare display strings containing custom List field names will need to update their expectations. Output for the default name `item` is unchanged, and existing strings remain accepted by the parser. Older versions may not parse the new custom-name syntax.

# AI usage disclosure

<!--
If you used AI tools, briefly describe what they helped generate.
See https://github.com/apache/arrow-rs/blob/main/CONTRIBUTING.md#ai-generated-submissions.
Delete this section if you did not use AI tools.
-->
Codex assisted with the implementation, tests, and I thoroughly review all the change.

CC @alamb 
~~~~

<a id="pr-12257"></a>
### [#12257](https://github.com/apache/arrow-rs/pull/12257) fix(flight): honor CLI endpoint locations

仍开放

~~~~text



> [!IMPORTANT]
>
> Before opening this PR, [enable CI in your fork](https://github.com/apache/arrow-rs/blob/main/CONTRIBUTING.md#pull-requests-from-forks).
>
> **Delete this notice after enabling CI.**

# Which issue does this PR close?

<!--
It is not necessary to raise an issue, but it is encouraged if it is a non-trivial
enhancement/bug.

If this PR relates to an existing issue, but does not fully resolve it, please change
the wording below from "Closes #NNN" to "Relates to #NNN" or "Part of #NNN" to avoid
false closing an issue.
-->

- Closes #6487

# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the
issue then this section is not needed. Explaining clearly why changes are proposed
helps reviewers understand your changes and offer better suggestions for fixes.

Please try to explain the problem you are trying to solve in terms of the user-visible
behavior, rather than the implementation.
-->

The Flight SQL CLI currently fetches every result from the server that handled the query, ignoring the locations returned in FlightEndpoint. Queries fail when that server directs the client to another server for result retrieval.

# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is
sometimes worth providing a summary of the individual changes in this PR.
-->

- Follow grpc, grpc+tcp, and grpc+tls endpoint locations. Prefer explicit connection reuse; otherwise select the first supported, valid location   that satisfies the TLS requirement.
- Reuse the authenticated token and client connection options when connecting to an advertised server, without another handshake.   Advertised servers are assumed to share the original authentication domain.
- Enable TLS automatically for grpc+tls locations.

The change is limited to the CLI. HTTP downloads, Unix sockets, and automatic retries are outside its scope.

# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they
covered by existing tests, if so identify these tests)?

If this PR claims a performance improvement, please include evidence such as
benchmark results.

DO NOT simply paste a list of commands ran to verify the code; this is what our
CI is for and it pollutes the PR. ONLY explain if testing was included with this
PR, or why it wasn't.
-->

CLI integration tests cover cross-server retrieval of multiple result partitions, explicit and handshake-issued tokens, absence of additional handshakes, candidate location selection, explicit connection reuse, and errors when no supported location exists.

A separate CLI test verifies that grpc+tls initiates a TLS handshake without --tls. Existing certificate and TLS integration tests are unchanged.

Mutation testing confirmed that the tests detect regressions in routing, token propagation, handshake behavior, location selection, connection reuse, and automatic TLS activation.


# Are there any significant user-facing changes?

<!--
Significant user-facing changes include:
- Breaking public API change
- Significant change to existing functionality (e.g. function returns something different)

These need to be explicitly called out to ensure we have proper documentation if
required and to ensure we follow proper semantic versioning.

DO NOT restate the changes of this PR; if a bug was fixed and already explained
above, we don't need this to be restated as a user-facing change.
-->

No public library API changes or new CLI options.


# AI usage disclosure

<!--
If you used AI tools, briefly describe what they helped generate.
See https://github.com/apache/arrow-rs/blob/main/CONTRIBUTING.md#ai-generated-submissions.
Delete this section if you did not use AI tools.
-->

AI tools assisted with implementation, test development, code review, mutation testing, and drafting this PR description.
~~~~

<a id="pr-12261"></a>
### [#12261](https://github.com/apache/arrow-rs/pull/12261) fix(deps): update rustix to 1.1.6

已合并 · 依赖、许可检查与贡献流程

~~~~text
# Which issue does this PR close?

No associated issue. Addresses [RUSTSEC-2026-0486](https://rustsec.org/advisories/RUSTSEC-2026-0486.html).

# Rationale for this change

The workspace lockfile selects rustix 1.1.4, which triggers an unsoundness warning during the dependency audit. Rustix 1.1.6 fixes the affected extended-attribute functions when called with a zero-length buffer.

# What changes are included in this PR?

Update rustix from 1.1.4 to 1.1.6 in Cargo.lock. The lockfile update also resolves five windows-sys dependency references to the existing 0.52.0 entry, within those crates' supported version ranges. No manifests or application code change.

# Are these changes tested?

No new tests are added because this is a dependency lockfile update; the fix is in rustix. The author ran local tests, and the updated lockfile passes the dependency audit without the warning. Fork CI is pending.

# Are there any significant user-facing changes?

None. No Arrow or Parquet public APIs change.

# AI usage disclosure

Codex helped inspect the dependency update, verify the audit result, and prepare the commit and PR description.

~~~~

<a id="pr-12271"></a>
### [#12271](https://github.com/apache/arrow-rs/pull/12271) refactor: separate extension validation

已合并 · 十进制、扩展类型与核心测试

~~~~text
# Which issue does this PR close?

- Relates to #9708

# Rationale for this change

Checking whether a field has a valid fixed-shape tensor, variable-shape tensor, or WKB extension currently constructs an extension descriptor and discards it. JSON validation also creates a default descriptor solely to check the storage type.

# What changes are included in this PR?

- Share private validation helpers between `try_new` and `validate` for `FixedShapeTensor`, `VariableShapeTensor`, `Json`, and `WkbType`.
- Extract the tensor metadata checks into private methods that borrow metadata. The constructors retain ownership of the original metadata without cloning it for validation.
- Reuse the JSON and WKB helpers from `supports_data_type`.

The helpers allow constructors and validators to share checks while retaining the existing by-value `validate` signature. Removing the trait's default implementation is left for a separate API change.

# Are these changes tested?

Existing tests cover construction, invalid metadata and storage types, and metadata round-trips. Added `has_valid_extension_type` assertions to the existing successful field tests, including all three JSON storage types and both metadata representations. No new test functions were added.

# Are there any significant user-facing changes?

No public API signatures or accepted-input rules change. The default `ExtensionType::validate` implementation remains available for downstream implementations.

# AI usage disclosure

Codex helped implement and review the refactor and test assertions, and run local validation.

~~~~

<a id="pr-12279"></a>
### [#12279](https://github.com/apache/arrow-rs/pull/12279) feat(flight): add gRPC reflection support

已合并 · Flight、协议元数据与示例

~~~~text
# Which issue does this PR close?

- Closes #1706

# Rationale for this change

Downstream Flight servers need the protocol descriptors to expose their APIs through gRPC reflection without regenerating the protobuf definitions themselves.

# What changes are included in this PR?

Generate and vendor the Flight descriptor set, including its Timestamp dependency, and expose it as `arrow_flight::FILE_DESCRIPTOR_SET`. Enable reflection v1 in the Flight SQL server example, with a private service-registration helper shared by the example and its tests. `tonic-reflection` is a development dependency.

# Are these changes tested?

The new `test_reflection` runs over Unix sockets, HTTP, and mutual TLS. It checks service discovery, reflected message definitions and imported descriptors, and a successful `ListActions` call. Removing reflection registration makes the test fail. The existing Flight tests and example tests also pass, and reflection was verified manually with `grpcurl` without local proto files.

Descriptor source metadata is stripped after Rust code generation to avoid differences in installed protobuf comments and source locations, while preserving generated Rust documentation. The reflection test checks that this metadata is absent. Local protoc 3.20.3, 3.21.1, and 29.3 installations produce identical descriptors. The binary descriptor is excluded from source-header checks.

<img width="1916" height="1027" alt="image" src="https://github.com/user-attachments/assets/7e13e565-d23c-475f-bc65-59ba785d5eeb" />

# Are there any significant user-facing changes?

No breaking API changes. Enabling reflection remains opt-in for downstream servers.

# AI usage disclosure

Codex assisted with the implementation, regression test, validation, and code review.


~~~~

<a id="pr-12314"></a>
### [#12314](https://github.com/apache/arrow-rs/pull/12314) docs(license): attribute LZ4 and Avro sources

仍开放

~~~~text
# Which issue does this PR close?

- Part of #12295.

# Rationale for this change

A release review raised questions about the source references for Hadoop LZ4, Avro varints, and the Serde serializer example. This PR clarifies those references and places the copyright notices for adapted parquet2 and prost code next to the relevant functions.

# What changes are included in this PR?

- Replace the broken Polars documentation link with a parquet2 source link and add the parquet2 copyright notice beside the Hadoop LZ4 decoder introduced in #3013. [parquet2 license](https://github.com/jorgecarleitao/parquet2/blob/4319b0593dd8240db66cd4f7a9db416ed3ea4bfe/LICENSE)
- List prost, Protobuf C++, and protobuf-go as algorithm references for the Avro varint fast path. Credit prost beside the slow path introduced in #6820, read bytes directly from the iterator, and remove the inline Go comment about overflow. [prost slow decoder](https://github.com/tokio-rs/prost/blob/5ae30c5fd2725132c4daa0ef9f6d2f14f1308bd5/prost/src/encoding/varint.rs#L149-L174) · [prost copyright notice](https://github.com/tokio-rs/prost/blob/5ae30c5fd2725132c4daa0ef9f6d2f14f1308bd5/README.md#L501-L507)
- Describe the Serde example as inspiration for `TapeSerializer`. [Issue discussion](https://github.com/apache/arrow-rs/issues/12295#issuecomment-7121272259)

# Are these changes tested?

The existing `test_varint` round-trip test covers both decoder paths. Standalone checks passed for short buffers, truncated inputs, and tenth-byte overflow before and after the loop change. The local Cargo run stopped during dependency resolution for `jiff` 1.0.3.

# Are there any significant user-facing changes?

None.

# AI usage disclosure

AI assisted with source and license checks, the review changes, verification, and this description.

~~~~

<a id="pr-12354"></a>
### [#12354](https://github.com/apache/arrow-rs/pull/12354) refactor: parameterize core Arrow tests

已合并 · 十进制、扩展类型与核心测试

~~~~text
# Which issue does this PR close?

Part of #12328.

- Closes #12378 (`arrow-array`).
- Closes #12379 (`arrow-buffer`).
- Closes #12380 (`arrow-data`).
- Closes #12381 (`arrow-schema`).

# Rationale for this change

Nested loops and repeated setup make individual test scenarios harder to identify and run separately. This batch uses `rstest` for selected tests in `arrow-array`, `arrow-buffer`, `arrow-data`, and `arrow-schema`, retaining short loops where they remain easier to read.

# What changes are included in this PR?

- Array: parameterize Union construction, validity, and slicing tests; separate successful construction from invalid inputs; parameterize Decimal types/scales, FFI byte-array types, and fixed-offset timezones. Keep the two fixed Decimal error-message scenarios separate.
- Buffer: consolidate repeated-slice tests into six named cases covering i32, u8, and u16 inputs with single-element and multi-element slices.
- Data: share RunEndEncoded test construction across run-end types; parameterize extension, null extension, and run-end overflow tests, keeping length-conversion overflow separate. Parameterize null-array checks for four View types.
- Schema: parameterize TimestampWithOffset validation for invalid offset types, nullable fields, and missing/non-UTC timezones, preserving the original panic expectations.
- Add `rstest` as a development dependency of these four crates, with default features disabled.

# Are these changes tested?

The refactored tests retain the existing inputs and checks, including Decimal precision errors, FFI offsets, timezone inputs, power-of-two repeat boundaries, run-end buffer contents, and overflow errors. Union slicing additionally covers suffix slices and empty slices at the start in both storage modes. All four crates' test suites were verified locally with all features enabled, including unit and documentation tests.

# Are there any significant user-facing changes?

No. This changes tests, test helpers, and development dependencies only.

# AI usage disclosure

I worked through the test groups individually with Codex, deciding which refactors were worthwhile and how to structure the cases. I wrote and revised parts of the implementation, reviewed the proposed changes, and checked the inputs, assertions, and parameter combinations against the original tests.

Codex helped identify candidates, draft and revise parts of the refactoring, cross-check coverage, run validation commands, and prepare the PR description.

~~~~

<a id="pr-12357"></a>
### [#12357](https://github.com/apache/arrow-rs/pull/12357) refactor: parameterize IPC, Flight, and Row tests

仍开放

~~~~text
# Which issue does this PR close?

Part of #12328.

- Closes #12382 (`arrow-ipc`).
- Closes #12383 (`arrow-flight`).
- Closes #12384 (`arrow-row`).

# Rationale for this change

Several IPC, Flight, and Row tests repeat setup and assertions across input variants or nest independent scenarios in loops. Named `rstest` cases make these scenarios easier to read and identify when a test fails.

# What changes are included in this PR?

- Parameterize IPC union slicing, dictionary union round trips, empty offset buffers, and alignment tests. Keep all 128 byte offsets within each alignment case so each array is encoded only once.
- Parameterize Flight schema round trips, dictionary `known_schema` behavior, table metadata filtering, and CLI table queries. Preserve the default hydration path, explicit resend configuration, and independent server setup for each CLI case.
- Parameterize Row run-end encoded round trips and sorting, Decimal conversion, invalid empty/truncated inputs, and iterator `nth`/`nth_back` tests. Preserve type-specific Decimal256 inputs, ordering assertions, and repeated iterator consumption.
- Add `rstest` as a development dependency of `arrow-ipc`, `arrow-flight`, and `arrow-row`.

# Are these changes tested?

The refactored tests preserve existing inputs, parameter combinations, and assertions, including complete CLI output and alignment errors, Decimal256 values, invalid-input panic expectations, and iterator exhaustion checks. IPC and Flight unit, integration, and documentation suites were verified locally with IPC compression and Flight SQL/CLI/TLS features enabled. Row unit and documentation tests also pass.

# Are there any significant user-facing changes?

No. These changes affect tests only.

# AI usage disclosure

I worked through the proposed test groups with Codex and selected which refactors to include. I also edited tests myself, discussed case names and test structure, and requested coverage reviews before committing. These decisions included retaining distinct null-ordering behavior and the original input differences.

Codex helped identify candidates, draft and revise the refactoring, cross-check coverage, run validation commands, and prepare the PR description.

~~~~

<a id="pr-12358"></a>
### [#12358](https://github.com/apache/arrow-rs/pull/12358) refactor: parameterize arrow-json tests

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #12328.

- Closes #12385 (`arrow-json`).

# Rationale for this change

Several arrow-json tests repeat setup and assertions or group independent scenarios in a single test. Named rstest cases make failures easier to identify and keep shared test logic in one place.

# What changes are included in this PR?

- Add rstest as a development dependency with default features disabled.
- Parameterize reader tests for string and timestamp types, Struct decoding, and run-end encoded nullability.
- Separate decoder state preservation checks from invalid-input cases, and group tape errors by decode, truncation, and UTF-8 failure stages.
- Parameterize Decimal encoding, fallback encoder null handling, empty writer output, and Struct JSON round trips.

# Are these changes tested?

The refactored tests preserve the original inputs, parameter combinations, and expected results, including full error messages, Decimal precision and scale differences, and default implicit-null configuration. Truncated-record cases also check that the decoder retains a partial row and its buffered row count.

All 187 arrow-json unit tests and 19 documentation tests pass with all features enabled. Clippy, formatting, and spelling checks also pass.

# Are there any significant user-facing changes?

No. This changes tests and development dependencies only.

# AI usage disclosure

I reviewed the proposed refactors group by group and selected the scope of this PR. I directed the work to preserve existing coverage and to separate tests of different behaviors, including decoder state preservation and invalid-input handling, rather than mechanically combine all scenarios.

Codex helped identify duplicated tests, draft and revise the implementation, compare coverage with the original tests, run validation commands, and prepare the PR description.

~~~~

<a id="pr-12361"></a>
### [#12361](https://github.com/apache/arrow-rs/pull/12361) refactor: parameterize CSV and Avro tests

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #12328.

- Closes #12386 (`arrow-csv`).
- Closes #12387 (`arrow-avro`).

# Rationale for this change

Several CSV and Avro tests repeat setup and assertions or bury independent scenarios in nested loops. Named `rstest` cases make failures easier to identify and keep related inputs and expectations together.

# What changes are included in this PR?

- Parameterize CSV buffered reads, decimal reads, custom input formats, whitespace handling, writer options, and truncated-row counts.
- Parameterize Avro fingerprint handling, timestamp and duration codecs, decimal decoding, schema projection and null ordering, and selected asynchronous reader options.
- Add `rstest` as a development dependency to both crates.

# Are these changes tested?

The refactoring retains the existing behavioral scenarios, including CSV buffer-size combinations and default writer configuration, Avro feature-dependent decimal and duration behavior, Id64 values beyond 32 bits, and empty-schema batch boundaries. Assertions continue to check values, types, errors, and output formats as appropriate.

Local validation passed for all 127 CSV unit tests and 14 documentation tests, and for 421 Avro unit tests with default features and 493 with all features. Formatting, spelling, and relevant Clippy checks also passed.

# Are there any significant user-facing changes?

No. These changes affect tests and development dependencies only.

# AI usage disclosure

I worked through the CSV and Avro test groups with Codex, selected the refactors, and wrote or revised parts of the tests myself. I questioned case naming, comments, and input choices, including the distinction between 32-bit and 64-bit fingerprint IDs and the timestamp inputs shared by local and timezone-aware cases. I requested reviews and validation as the changes progressed.

Codex helped identify candidates, draft and revise parts of the implementation, cross-check coverage, run validation commands, and prepare the PR description.

~~~~

<a id="pr-12362"></a>
### [#12362](https://github.com/apache/arrow-rs/pull/12362) refactor: parameterize parquet tests

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #12328.

- Closes #12388 (`parquet`).

# Rationale for this change

Several Parquet tests bury independent scenarios in nested loops. Parameterizing those scenarios makes failures easier to identify and reduces nesting while keeping data generation and stateful checks together.

# What changes are included in this PR?

- Use `rstest` cases and values for row-selection masks, page boundaries, RLE and bit-reader operations, definition levels, Bloom filters, metadata updates, and data-page null counts.
- Parameterize synchronous and asynchronous legacy fixed-length byte-array reads and asynchronous row filtering.
- Separate dictionary-capacity success from overflow, and isolate zero-width and empty-buffer checks.
- Add `rstest` as a development dependency, with its default features disabled.

# Are these changes tested?

The refactoring preserves the existing input combinations, assertions, seeded random data, feature gates, and Miri exclusions. Dependent and stateful loops remain inside the tests, including skip/read/EOF sequences and row-group traversal.

Local validation with async and encryption enabled passed 2,004 unit tests and 236 arrow-reader integration tests, with one existing ignored test in each suite. Relevant Clippy, formatting, and spelling checks also passed. Miri was not run.

# Are there any significant user-facing changes?

No. Production code and public APIs are unchanged.

# AI usage disclosure

I reviewed the proposed test groups and decided which refactors to include. I discussed the parameterization choices with Codex, including which stateful loops to retain and the tradeoff between generating test files repeatedly and introducing shared fixtures. I also requested coverage checks and validation before committing.

Codex helped identify candidates, draft and revise the tests, investigate test-generation costs, cross-check coverage, run validation commands, and prepare the PR description.

~~~~

<a id="pr-12374"></a>
### [#12374](https://github.com/apache/arrow-rs/pull/12374) test(cast): parameterize conversion tests —— Part I

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #12373, which tracks the `arrow-cast` work for #12328. This PR covers one of four independent batches.

# Rationale for this change

Repeated setup and assertions make conversion scenarios harder to identify and maintain.

# What changes are included in this PR?

- Add `rstest` as a development dependency with default features disabled.
- Parameterize binary, numeric, string, struct, and run-end encoded conversion tests, along with dictionary implementation tests.
- Share repeated parsing and formatting test bodies while keeping their distinct inputs and expectations.

Each batch includes the same dependency commit so it can build independently.

# Are these changes tested?

These changes refactor existing tests, preserving their parameter combinations and assertions. The `arrow-cast` unit, integration, and documentation tests pass with all features enabled on this branch.

# Are there any significant user-facing changes?

No. Production behavior and public APIs are unchanged.

# AI usage disclosure

I selected the test groups to refactor through an iterative discussion with Codex and required the existing behavioral coverage and Miri exclusions to be preserved. I also specified which adjacent tests should remain unchanged, requested a review of the accumulated changes, and chose how to split the work into commits and PRs.

Codex helped identify candidates, draft and revise the test changes, cross-check coverage, run validation commands, and prepare the PR description.

~~~~

<a id="pr-12375"></a>
### [#12375](https://github.com/apache/arrow-rs/pull/12375) test(cast): parameterize dict, interval and list - Part II

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #12373, which tracks the `arrow-cast` work for #12328. This PR covers one of four independent batches.

# Rationale for this change

Dictionary, interval, and list conversion tests repeat setup and assertions across related cases or hide parameter combinations in nested loops.

# What changes are included in this PR?

- Add `rstest` as a development dependency with default features disabled.
- Parameterize dictionary conversion cases, retaining sparse/dense paths and invalid UTF-8 checks.
- Parameterize interval and duration conversions and their overflow cases.
- Parameterize list conversions while preserving slicing, offsets, nulls, and child conversions.

Each batch includes the same dependency commit so it can build independently.

# Are these changes tested?

These changes refactor existing tests, preserving their parameter combinations and assertions. The `arrow-cast` unit, integration, and documentation tests pass with all features enabled on this branch.

# Are there any significant user-facing changes?

No. Production behavior and public APIs are unchanged.

# AI usage disclosure

I reviewed the proposed dictionary, interval, and list test groups and selected which refactors to implement. I required the original parameter combinations and assertions to be preserved, requested validation and a review of the accumulated changes, and chose this grouping for a separate PR.

Codex helped identify candidates, draft and revise the test changes, compare coverage with the original tests, run validation commands, and prepare the PR description.

~~~~

<a id="pr-12376"></a>
### [#12376](https://github.com/apache/arrow-rs/pull/12376) test(cast): parameterize temporal tests - Part III

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #12373, which tracks the `arrow-cast` work for #12328. This PR covers one of four independent batches.

# Rationale for this change

Date and time conversion tests duplicate setup and assertions across time units, string representations, and timezone configurations.

# What changes are included in this PR?

- Add `rstest` as a development dependency with default features disabled.
- Use named cases and generic test bodies for related date, time, and timestamp conversions.
- Preserve explicit expected values, leap-second inputs, timezone strings, nulls, overflow boundaries, and strict-mode errors.

Each batch includes the same dependency commit so it can build independently.

# Are these changes tested?

These changes refactor existing tests, preserving their parameter combinations and assertions. The `arrow-cast` unit, integration, and documentation tests pass with all features enabled on this branch.

# Are there any significant user-facing changes?

No. Production behavior and public APIs are unchanged.

# AI usage disclosure

I worked through the temporal test design with Codex, including whether to combine Date32 and Date64 cases and how to use generic test bodies for time types. I examined the proposed changes, questioned whether merging reduced coverage, and requested the change to format expected error messages from the type and input. I also requested validation and a review of the accumulated changes.

Codex helped identify candidates, draft and revise the test changes, cross-check coverage, run validation commands, and prepare the PR description.

~~~~

<a id="pr-12377"></a>
### [#12377](https://github.com/apache/arrow-rs/pull/12377) test(cast): parameterize decimal tests - Part IV

已关闭未合并

~~~~text
# Which issue does this PR close?

Closes #12373, which tracks the `arrow-cast` work for #12328. This PR covers one of four independent batches.

# Rationale for this change

Decimal conversion tests repeat substantial setup and assertions across decimal widths, precision, scale, and numeric target types.

# What changes are included in this PR?

- Add `rstest` as a development dependency with default features disabled.
- Share test bodies for related decimal conversion, rounding, and overflow scenarios while retaining their original inputs and expected values.
- Retain the existing Decimal128-to-Decimal256 dictionary scenario and add a true Decimal256-to-Decimal256 scenario; the old test name incorrectly described its Decimal128 input.
- Preserve existing Miri exclusions. Leave the separate self-comparison test unchanged.

Each batch includes the same dependency commit so it can build independently.

# Are these changes tested?

These changes refactor existing tests, preserving their parameter combinations and assertions. The `arrow-cast` unit, integration, and documentation tests pass with all features enabled on this branch.

# Are there any significant user-facing changes?

No. Production behavior and public APIs are unchanged.

# AI usage disclosure

I selected the Decimal test groups to refactor and required the original inputs, assertions, and Miri exclusions to be preserved. I discussed the misleading Decimal256 dictionary test name with Codex and agreed to retain its existing Decimal128-input scenario while adding a true Decimal256-input case. I also kept the self-comparison test out of scope for separate handling and requested validation and a review of the accumulated changes.

Codex helped identify candidates, draft and revise the test changes, cross-check coverage, run validation commands, and prepare the PR description.

~~~~

<a id="pr-12400"></a>
### [#12400](https://github.com/apache/arrow-rs/pull/12400) test(arrow-string): refactor tests with rstest

已关闭未合并

~~~~text
# Which issue does this PR close?

- Closes #12396
- Part of #12328

# Rationale for this change

Selected arrow-string tests repeat setup and assertions or bury independent combinations in nested loops. Named cases and parameterized tests make these scenarios easier to read and identify when they fail.

# What changes are included in this PR?

- Add rstest as a development dependency.
- Parameterize extreme substring start/length combinations, preserving separate checks with explicit expected values.
- Parameterize LIKE null propagation and escape tests across the existing string types, functions, patterns, and scalar/array combinations.
- Consolidate repeated string length, bit-length, and ListView length tests while preserving their distinct inputs and result types.
- Consolidate concatenation scenarios for ordinary arrays, View arrays, slices, length mismatches, and fixed-size binary arrays.

Original inputs, expected results, and Miri exclusions are retained. The existing `bit_length_null_utf8view` naming/coverage mismatch is left for separate work, and the fixed-size binary width-overflow test is unchanged.

# Are these changes tested?

These changes refactor existing tests while retaining their behavioral coverage, including null propagation, slice offsets, long View values, and type-specific expectations. Local all-feature validation passed with 515 unit tests and 10 documentation tests. Clippy, formatting, and spelling checks also passed. Miri itself was not run.

# Are there any significant user-facing changes?

No. Production code and public APIs are unchanged.

# AI usage disclosure

I worked through the proposed test groups with Codex individually, selected which groups were worth refactoring, reviewed the proposed changes, and discussed the parameterization and coverage requirements before proceeding. For example, I questioned the distinction between null values and null patterns in LIKE tests and discussed whether to combine them. 

Codex helped inspect the tests, propose refactorings, implement the agreed changes, compare coverage, and run local validation. The scope and design were developed interactively with my review and direction throughout, rather than delegated as an unattended crate-wide rewrite.

~~~~

<a id="pr-12414"></a>
### [#12414](https://github.com/apache/arrow-rs/pull/12414) test(arrow-select): parameterize tests, part I

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #12412 and #12328. This is Part I of two independently based PRs; neither part alone completes #12412.

# Rationale for this change

Repeated setup and nested parameter loops make individual test scenarios harder to read and run in isolation. This PR replaces selected groups with named `rstest` cases while preserving their parameter combinations and assertions. The work is split into two PRs of roughly 600 added lines to keep review manageable.

# What changes are included in this PR?

- Add `rstest` as an `arrow-select` development dependency.
- Parameterize concat dictionary-capacity, incompatible-type, string-slice, and RunArray scenarios.
- Parameterize filter null selection, bitmap filtering, and slice iteration.
- Consolidate take cases for primitive types, fixed-size binary widths, record-batch nullability, and out-of-bounds indices.
- Parameterize shift cases and the four scalar/array zip scenarios.

The bitmap filter test retains all 440 parameter combinations, reuses each input for both predicate configurations, and keeps the direct implementation and dispatch checks. Each independent case derives a reproducible seed from its parameters; the random samples differ from the former shared RNG stream. Existing Miri exclusions are retained.

Both parts target `main` and include the same development dependency so either can be tested independently. Part II (#12415) covers coalescing, interleave, merge, nullif, Union extraction, and the remaining selected scalar zip tests.

# Are these changes tested?

Existing test inputs and expected results are retained, except for the explicitly described change in random samples. The complete `arrow-select` suite with all features, including documentation tests, passes on this branch. Crate-level Clippy and formatting checks also pass.

# Are there any significant user-facing changes?

No. This changes tests, test helpers, and development dependencies only.

# AI usage disclosure

I selected and discussed the test groups with Codex, reviewed the proposed cases and diffs incrementally, and directed changes to naming, grouping, comments, and coverage. I also split the work into these two PRs to keep each review manageable. Codex helped implement the refactors, compare original inputs and assertions, inspect random-seed behavior, run local checks, and draft the PR descriptions. The scope and design decisions were made through this iterative review process.

~~~~

<a id="pr-12415"></a>
### [#12415](https://github.com/apache/arrow-rs/pull/12415) test(arrow-select): parameterize tests, part II

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #12412 and #12328. This is Part II of two independently based PRs; neither part alone completes #12412.

# Rationale for this change

Repeated setup and assertions obscure the differences between test scenarios. This PR expresses selected scenarios as named `rstest` cases and separates independent parameter combinations. The work is split into two PRs of roughly 600 added lines to keep review manageable.

# What changes are included in this PR?

- Add `rstest` as an `arrow-select` development dependency.
- Consolidate coalescing, inline byte-view, schema-mismatch, and `BufferSource` tests. Each `BufferSource` case retains its full sequence of requests on one instance.
- Parameterize interleave, scalar/array merge, nullif offset, and Sparse/Dense Union extraction scenarios while preserving their original inputs and checks.
- Consolidate scalar zip cases for primitive, string, binary, and view arrays.
- Parameterize the primitive/scalar zip comparison by data type, length, and mask shape, with named mask shapes and shared generation/assertion helpers.

The randomized zip test retains 280 outer parameter combinations and 2,240 comparisons against the general implementation. Each case derives a reproducible seed from its parameters, so its samples are independent of execution order. The samples differ from the previous shared RNG stream; this does not claim byte-for-byte retention of that stream. Existing Miri exclusions are retained.

Both parts target `main` and include the same development dependency so either can be tested independently. Part I (#12414) covers concat, filter, take, shift, and the four scalar/array zip scenarios.

# Are these changes tested?

The original deterministic inputs, expected results, and stateful sequences are retained. The complete `arrow-select` suite with all features, including documentation tests, passes on this branch. Crate-level Clippy and formatting checks also pass.

# Are there any significant user-facing changes?

No. This changes tests, test helpers, and development dependencies only.

# AI usage disclosure

I selected and discussed the test groups with Codex, reviewed the proposed cases and diffs incrementally, and directed changes to naming, grouping, comments, and coverage. In particular, I examined the zip test's purpose and random-seed behavior, requested coverage checks, and rejected an earlier decomposition that made coverage harder to track. I also split the work into these two PRs. Codex helped implement the agreed refactors, compare inputs and assertions, run local checks, and draft the PR descriptions. During independent branch validation, Codex also restored a missing `rstest` import caused by the split.

~~~~

<a id="pr-12433"></a>
### [#12433](https://github.com/apache/arrow-rs/pull/12433) test(arrow-cmp): parameterize comparison tests

已关闭未合并

~~~~text
# Which issue does this PR close?

Closes #12432.

Part of #12328.

# Rationale for this change

Repeated comparator setup and assertions make the supported type and sorting combinations harder to follow. Named `rstest` cases expose those combinations individually and share the common test bodies.

# What changes are included in this PR?

- Parameterize Decimal and primitive dictionary comparisons while retaining each type's original values and precision settings.
- Parameterize dictionary sorting and null handling across byte types and FixedSizeBinary, retaining the default sorting configuration where it was originally used.
- Parameterize List, ListView, Struct, Map, and Dense Union sorting scenarios with explicit expected results. Keep Map/List consistency checks across all sorting configurations and row pairs.
- Separate Decimal scale mismatch checks from the successful comparison of differing precisions. Retain the Decimal128 error message and nested dictionary checks.
- Add `rstest` as an `arrow-cmp` development dependency with default features disabled.

# Are these changes tested?

The refactoring preserves the original inputs, sort configurations, comparison indices, expected orderings, and error checks. Existing Miri exclusions are unchanged. The all-features `arrow-cmp` suite passes locally with 98 tests; Clippy and formatting checks also pass.

# Are there any significant user-facing changes?

No. Production code and public APIs are unchanged.

# AI usage disclosure

I worked through the candidate test groups individually with Codex, chose which refactors to include, and reviewed the proposed code. I discussed the generic type constraints and type markers, requested that all expected comparison results be explicit in the cases, and reviewed coverage and validation results before approving the commit.

Codex helped identify candidates, implement and revise the parameterized tests, compare inputs and assertions with the originals, run validation, and draft this issue and PR description.

~~~~

<a id="pr-12435"></a>
### [#12435](https://github.com/apache/arrow-rs/pull/12435) test(arrow-ord): refactor sorting tests with rstest

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #12434 and #12328. This is the sorting portion of the `arrow-ord` refactor; the comparison and ranking changes are in #12436. Neither PR closes #12434 on its own.

# Rationale for this change

Sorting tests repeat setup and assertions across types, null placement, sort direction, and limit boundaries. Named `rstest` cases make individual failures easier to locate and rerun while reducing duplicated test bodies.

# What changes are included in this PR?

- Add `rstest` as a dev dependency, using a shared workspace declaration with default features disabled.
- Parameterize selected primitive, Boolean, string, Binary, dictionary, Decimal, List, and lexicographic sorting tests in `sort.rs`.
- Inline helpers that have only one remaining caller and retain helpers used by multiple tests.

Keep the original inputs, expected results, precision/scale settings, default and explicit sort options, limits, and Miri exclusions. Shared randomized tests remain unchanged. The pre-existing repeated Int16 scenario is retained.

# Are these changes tested?

The refactored cases were checked against the original inputs and assertions, including nulls, NaN, Decimal256 extrema, and partial sorting. The `arrow-ord` all-features unit and documentation tests pass on this branch independently. Miri ignore propagation was checked in macro-expanded tests; Miri itself was not run.

# Are there any significant user-facing changes?

No. Production code and public APIs are unchanged.

# AI usage disclosure

I worked through the candidate tests with Codex in an iterative, test-by-test discussion. I chose which groups to refactor, reviewed the proposed case groupings and diffs, questioned coverage and helper structure, requested that single-use helpers be inlined, and decided how to split the work into independent PRs. Codex assisted with implementation, before/after coverage checks, Miri attribute checks, and local validation. I reviewed the scope and design decisions throughout the process.

~~~~

<a id="pr-12436"></a>
### [#12436](https://github.com/apache/arrow-rs/pull/12436) test(arrow-ord): refactor comparison and rank tests

已关闭未合并

~~~~text
# Which issue does this PR close?

Part of #12434 and #12328. This is the comparison and ranking portion of the `arrow-ord` refactor; the sorting changes are in #12435. Neither PR closes #12434 on its own.

# Rationale for this change

Comparison and ranking tests repeat setup and assertions for operators, array types, and sort options. Named `rstest` cases make each scenario easier to identify and run while sharing the repeated test body.

# What changes are included in this PR?

- Add `rstest` as a dev dependency, using the same small dependency commit as the sorting PR.
- Parameterize selected Boolean, numeric, Binary, string, dictionary, Decimal, NaN, and run-end-encoded comparisons in `comparison.rs` and `cmp.rs`.
- Parameterize ranking options and byte-array types in `rank.rs`, keeping nonzero null-payload checks separate and retaining inline-view buffer assertions.

Preserve scalar/array distinctions, dictionary key types, both comparison directions where originally tested, exact expected results, and Miri exclusions. The pre-existing missing millisecond Timestamp case is left for a separate change.

# Are these changes tested?

Before/after tracing matched all 531 comparison calls in `comparison.rs`, including operators, scalar flags, types, null bitmaps, and underlying buffer data. Ranking and REE scenarios were checked against the original assertions. The `arrow-ord` all-features unit and documentation tests pass on this branch independently. Miri ignore propagation was checked in macro-expanded tests; Miri itself was not run.

# Are there any significant user-facing changes?

No. Production code and public APIs are unchanged.

# AI usage disclosure

I worked through the candidate tests with Codex in an iterative, test-by-test discussion. I selected the groups to refactor, reviewed the proposed parameterization and diffs, discussed generic types and coverage, and explicitly kept the Timestamp coverage gap separate. I also chose the commit and PR split. Codex assisted with implementation, before/after coverage checks, Miri attribute checks, and local validation. I reviewed scope and design decisions throughout the process.

~~~~

<a id="pr-12548"></a>
### [#12548](https://github.com/apache/arrow-rs/pull/12548) dep: update pin-project-lite to 0.2.19

仍开放

~~~~text
> [!IMPORTANT]
>
> Before opening this PR, [enable CI in your fork](https://github.com/apache/arrow-rs/blob/main/CONTRIBUTING.md#pull-requests-from-forks).
>
> **Delete this notice after enabling CI.**

# Which issue does this PR close?

<!--
It is not necessary to raise an issue, but it is encouraged if it is a non-trivial
enhancement/bug.

If this PR relates to an existing issue, but does not fully resolve it, please change
the wording below from "Closes #NNN" to "Relates to #NNN" or "Part of #NNN" to avoid
false closing an issue.
-->

- Closes #N/A 

The pin-project-lit@0.2.18 has been yanked

<img width="673" height="683" alt="image" src="https://github.com/user-attachments/assets/81a9039f-5191-4e46-b192-5225d76da2e0" />


# Rationale for this change

<!--
Why are you proposing this change? If this is already explained clearly in the
issue then this section is not needed. Explaining clearly why changes are proposed
helps reviewers understand your changes and offer better suggestions for fixes.

Please try to explain the problem you are trying to solve in terms of the user-visible
behavior, rather than the implementation.
-->

Update pin-project-lit from 0.2.18 to 0.2.19.


# What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is
sometimes worth providing a summary of the individual changes in this PR.
-->

Update pin-project-lit from 0.2.18 to 0.2.19. 

# Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they
covered by existing tests, if so identify these tests)?

If this PR claims a performance improvement, please include evidence such as
benchmark results.

If new benchmarks are needed, add them as the first commit of this PR so the
benchmark runner can use that commit as the baseline. See the performance
guidance in CONTRIBUTING.md.

DO NOT simply paste a list of commands ran to verify the code; this is what our
CI is for and it pollutes the PR. ONLY explain if testing was included with this
PR, or why it wasn't.
-->

Yes

# Are there any significant user-facing changes?

<!--
Significant user-facing changes include:
- Breaking public API change
- Significant change to existing functionality (e.g. function returns something different)

These need to be explicitly called out to ensure we have proper documentation if
required and to ensure we follow proper semantic versioning.

DO NOT restate the changes of this PR; if a bug was fixed and already explained
above, we don't need this to be restated as a user-facing change.
-->

No

# AI usage disclosure

<!--
If you used AI tools, briefly describe what they helped generate.
See https://github.com/apache/arrow-rs/blob/main/CONTRIBUTING.md#ai-generated-submissions.
Delete this section if you did not use AI tools.
-->

Just use cargo update command to update.
~~~~

<a id="pr-12550"></a>
### [#12550](https://github.com/apache/arrow-rs/pull/12550) docs(license): remove chronoutil attribution

仍开放

~~~~text
# Which issue does this PR close?

Closes #11884.

# Rationale for this change

#3132 replaced the calendar arithmetic copied from `chronoutil` with calls to Chrono. The remaining tests derived from `chronoutil` have now been rewritten. Please review whether the former MIT attribution can be removed under the ASF's [policy on third-party works](https://www.apache.org/legal/src-headers.html#3party).

# What changes are included in this PR?

Rewrites the month-shift tests and removes the `chronoutil` license file, the entries in `LICENSE.txt` and `NOTICE.txt`, and the `delta.rs` license-header exception.

# Are these changes tested?

The new tests cover signed month offsets, end-of-month clamping, and arithmetic at both date limits.

# Are there any significant user-facing changes?

The `arrow-array` crate declares Apache-2.0 for this source. Calendar arithmetic keeps its existing behavior.

# AI usage disclosure

Codex assisted with the license cleanup, verification, and PR description. I review all the changes.

~~~~
