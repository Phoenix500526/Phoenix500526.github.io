# apache/datafusion 贡献核对记录

截至 2026-12-06，Phoenix500526 向该仓库提交了 37 个 PR，其中 32 个已合并，2 个关闭未合并，3 个仍开放。按目标仓库与作者分页查询，再与仓库 PR 列表逐条核对编号、标题、正文和状态。

[在 GitHub 查看 Phoenix500526 提交给 DataFusion 的全部 PR](https://github.com/apache/datafusion/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献索引

每条按主要工作归入一个主题。点击编号可跳至原始描述。

- **异步 spill 与对象存储**　[#24923](#pr-24923)

- **物理计划和文件 sink 的 Protobuf 序列化**　[#23708](#pr-23708)、[#23710](#pr-23710)、[#23712](#pr-23712)、[#23736](#pr-23736)、[#23739](#pr-23739)、[#23742](#pr-23742)、[#23752](#pr-23752)、[#23779](#pr-23779)、[#23780](#pr-23780)、[#23781](#pr-23781)、[#23915](#pr-23915)

- **Join、聚合与执行优化**　[#23024](#pr-23024)、[#23185](#pr-23185)、[#27066](#pr-27066)、[#27076](#pr-27076)、[#27117](#pr-27117)、[#27256](#pr-27256)、[#27285](#pr-27285)

- **从逻辑计划生成 SQL**　[#23163](#pr-23163)、[#23166](#pr-23166)、[#23176](#pr-23176)、[#23327](#pr-23327)

- **文件扫描、分区与统计缓存**　[#23189](#pr-23189)、[#23201](#pr-23201)、[#23445](#pr-23445)

- **构建、CI 与依赖维护**　[#23044](#pr-23044)、[#23053](#pr-23053)、[#23075](#pr-23075)、[#23358](#pr-23358)、[#25600](#pr-25600)、[#27420](#pr-27420)

## 已合并成果与验证依据

- **让外部排序在编码过程中写出溢出数据。** #24923 在 SpillFile 增加异步写入入口，让自定义后端接收 Arrow IPC 缓冲区。对象存储示例通过 multipart upload 分段上传；测试检查 finish 前已有分段上传、等待写入时仍保留内存预留，以及出错或取消时尽力中止未完成上传的行为。已有同步实现可继续使用默认适配器，需要读取尚未写完的本地文件的路径仍沿用同步 API。

- **将 Protobuf 编解码交还给各执行计划。** 从 FilterExec 和单输入节点扩展到排序合并连接、对称哈希连接、Unnest、Explain、Analyze、聚合、窗口及标量子查询。#23915 让子表达式解码后仍共享外层执行节点的结果容器。启用 proto feature 时，#23752 引入 DataSink::try_to_proto，用自定义 sink 测试委托和排序要求，并为尚未实现该接口的 sink 保留原有回退路径。#23781 将 CSV、JSON 和 Parquet sink 的转换移到各自实现，其他没有内置表示的 sink 可以交给物理计划扩展 codec。相关迁移保持既有编码形式。

- **查询重写中的结果正确性。** #27066 保留重排后仍需施加的连接谓词，区分普通等值与 NULL 安全等值；新增五个 SQL 回归用例，并将原有单元测试拆成四种场景。#27076 阻止将易变条件移到聚合前逐行计算。#27117 修正将常量条件下推后，全局聚合或含空分组集的聚合会多返回一行的问题。#27256 在两侧都是无界增量输入且需要 NULL-aware 语义时拒绝转为对称哈希连接，避免 NOT IN 等查询返回错误结果。

- **哈希连接执行。** #23185 依据实际列来源做投影下推，区分普通列和 mark join 生成的标记列。#23024 明确区分构建侧有行与哈希表有可匹配条目。#27285 在适用的 NULL 安全整数键哈希连接中复用已计算的键数组；本地 LLDB 观察到计算表达式求值从两次变成一次，现有 619 项哈希连接测试通过。通用基准的差异在噪声范围内。

- **从计划还原可执行的 SQL。** #23176 修复堆叠投影产生越界表别名的问题。#23327 为嵌套聚合及派生投影保留 SELECT 和 GROUP BY 的作用域边界。#23163、#23166 分别归并方言相关的 DISTINCT FROM 表达式处理，以及连接两侧共同的扫描过滤条件提取。

- **按 schema 缓存文件统计。** #23201 将字段顺序、名称、类型和可空性纳入缓存键。此前的修复通过绕过缓存避免统计列错位。此次让同一路径下的不同 schema 使用独立条目，恢复重复读取同一显式 schema 时的缓存命中。#23189、#23445 收拢扫描分区表示，并在移除旧 Protobuf 扫描字段时保留其编号和名称以防复用。

- **工程维护。** 修正非默认 feature 组合和强制哈希碰撞模式下的测试开关，更新依赖审计与构建条件。

RIGHT/FULL USING 合并键、UNION 输出元数据及 APPROX_MEDIAN 的 ORDER BY 处理在核对日仍开放。仅在下方保存它们的提交记录。

## 全部 PR 原始描述

按编号排列，保留 GitHub 标题、状态和完整描述。

<a id="pr-22998"></a>
### [#22998](https://github.com/apache/datafusion/pull/22998) fix: coalesce the merged key of RIGHT/FULL USING/NATURAL joins

仍开放

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #22881

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

A `USING` / `NATURAL` join exposes its join key as a single merged column whose value, per the SQL standard, is `COALESCE(left.key, right.key)`. DataFusion resolved an unqualified reference to that merged key to the left column unconditionally.

For `RIGHT` and `FULL` joins the left key is NULL-padded on rows that exist only on the right, so the merged key came out NULL instead of the value that is actually present. The wrong NULL is silent and propagates into `GROUP BY`, `ORDER BY` (changing row order) and `SELECT *`, corrupting results; `WHERE` on the merged key additionally failed with an "ambiguous reference" error. `INNER` / `LEFT` are unaffected, since their left key is never NULL-padded.

```sql
create table a(k int, x int) as values (1, 10), (2, 20), (3, 30);
create table b(k int, y int) as values (2, 200), (3, 300), (4, 400);

select k from a right join b using (k) order by k nulls last;
-- before: 2, 3, NULL      after: 2, 3, 4
```

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

The unqualified merged key of a `RIGHT` / `FULL`` USING` / `NATURAL` join now resolves to `COALESCE(left, right)` everywhere it can be referenced:

* column normalization (`SELECT`, `ORDER BY`, `GROUP BY`, `HAVING`, `QUALIFY`);
* `WHERE` predicates — previously rejected as ambiguous; they now resolve against the join's real USING columns;
* wildcard expansion (`SELECT *`).

Mechanics:

* a new `LogicalPlan::outer_using_key_pairs()` returns the `(left, right)` key pairs of `RIGHT` / `FULL` `USING` / `NATURAL` joins;
* the merged key is materialized as `CASE WHEN left IS NOT NULL THEN left ELSE right END` — the exact form coalesce is simplified to, so it can be built in `datafusion-expr` without depending on the functions crate — aliased to the key name so the output column keeps its name.
`INNER` / `LEFT` joins and qualified access (a.k / b.k) are left unchanged.

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Yes. A new sqllogictest file `join_using_merged_key.slt` covers the merged key for `RIGHT` / `FULL` / `NATURAL` joins across `SELECT`, `SELECT *`, `WHERE` and `ORDER BY`, with `INNER` / `LEFT`, qualified `a.k` / `b.k` access, and the explicit `coalesce(a.k, b.k) ... ON` form as regression guards.

The full sqllogictest suite and the `datafusion-common` /`datafusion-expr` / `datafusion-sql` unit tests pass with no regressions.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

Yes. For `RIGHT` / `FULL` `USING` / `NATURAL` joins, the merged join key now returns `COALESCE(left, right)` (the value from whichever side is present) instead of `NULL` for rows that exist only on the right, and referencing the merged key in `WHERE` no longer raises an ambiguous-reference error. Queries that do not use `RIGHT` / `FULL` `USING` / `NATURAL` joins are unaffected.

No breaking public API changes (the change only adds new public items).
~~~~

<a id="pr-23023"></a>
### [#23023](https://github.com/apache/datafusion/pull/23023) refactor: name build-row and matchable-map presence checks in hash join

已关闭未合并

~~~~text
## Which issue does this PR close?

- Closes #23008.

## Rationale for this change

`HashJoinStream::state_after_build_ready` distinguishes two facts about the
collected build side: whether it physically has rows, and whether its hash map
has any matchable entries. These differ under `NullEquality::NullEqualsNothing`,
where build rows with a NULL join key are omitted from the map — the
distinction that was the source of the bug fixed in #22893.

Today that distinction is expressed inline as raw `batch().num_rows() == 0` /
`map().is_empty()` checks. Naming it at the API surface makes the invariant
explicit and harder to misuse at future call sites.

## What changes are included in this PR?

- Add two helper methods on `JoinLeftData`:
  - `has_build_rows()` — original build-side row presence
  - `has_matchable_build_rows()` — matchable hash-map row presence
- Update `state_after_build_ready` to use them instead of the raw
  `batch().num_rows()` / `map().is_empty()` checks.

No behavior change.

## Are these changes tested?

Covered by the existing hash join tests (`cargo test -p datafusion-physical-plan hash_join`,
804 passing). This is a readability-only refactor with no behavior change, so no
new tests are added.

## Are there any user-facing changes?

No.

~~~~

<a id="pr-23024"></a>
### [#23024](https://github.com/apache/datafusion/pull/23024) refactor: name build-row and matchable-map presence checks in hash join

已合并 · Join、聚合与执行优化

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23008.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

`HashJoinStream::state_after_build_ready` relies on two *different* facts about the collected build side:

- whether the build side physically has rows (`batch().num_rows()`)
- whether the hash map has any matchable entries (`map().is_empty()`)

These diverge under `NullEquality::NullEqualsNothing`: build rows whose join key is NULL are omitted from the map, so the map can be empty while the build side still has rows. Conflating the two was the source of the bug fixed in #22893.

Today both checks are written inline as raw `batch().num_rows() == 0` / `map().is_empty()`. Giving each a name on `JoinLeftData` makes the distinction explicit at the API surface, so future call sites are harder to get wrong.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Add two helpers on `JoinLeftData`:
  - `has_build_rows()` — build-side row presence
  - `has_matchable_build_rows()` — matchable hash-map entry presence
- Update `state_after_build_ready` to use them instead of the raw checks.

Pure readability refactor — no behavior change.

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Covered by the existing hash join tests; `cargo test -p datafusion-physical-plan hash_join` passes (804 tests). Since this is a readability-only refactor with no behavior change, no new tests are added.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->
No.
~~~~

<a id="pr-23044"></a>
### [#23044](https://github.com/apache/datafusion/pull/23044) test: correct feature gating of two datafusion-common tests

已合并 · 构建、CI 与依赖维护

~~~~text
## Which issue does this PR close?

- N/A — two small, unrelated-to-features test-gating fixes in `datafusion-common` found while building the crate's tests under non-default feature sets.

## Rationale for this change

Two `#[cfg]` feature-gating issues in `datafusion-common` test code:

1. **`test_create_hashes_with_quality_hash_state`** asserts that `create_hashes`
   reproduces a specific high-quality hash distribution. Under the
   `force_hash_collisions` feature, `create_hashes` is replaced by a stub that
   writes all-zero hashes, so the exact-value assertion fails — this breaks the
   `cargo test hash collisions` CI job. Every other exact-hash-value test in
   that module is already gated with `#[cfg(not(feature = "force_hash_collisions"))]`;
   this one was missing the gate.

2. The test-only `use sqlparser::ast::Ident;` in `utils::tests` is used solely by
   `test_quote_identifier`, which is `#[cfg(feature = "sql")]`. Building the tests
   without the `sql` feature leaves the import unused and emits an
   `unused_imports` warning.

## What changes are included in this PR?

- Gate `test_create_hashes_with_quality_hash_state` with
  `#[cfg(not(feature = "force_hash_collisions"))]`.
- Gate the test-only `Ident` import with `#[cfg(feature = "sql")]` to match its
  sole user.

Both are test-only changes; no production code is touched.

## Are these changes tested?

Verified via the existing tests:

- With `--features force_hash_collisions`, `test_create_hashes_with_quality_hash_state`
  is now excluded (no longer fails the forced-collision build); without the
  feature it still compiles and passes.
- Building `datafusion-common` tests without the `sql` feature no longer emits
  the `unused_imports` warning; with `sql` the import and `test_quote_identifier`
  are both present.

## Are there any user-facing changes?

No.

~~~~

<a id="pr-23053"></a>
### [#23053](https://github.com/apache/datafusion/pull/23053) test: gate hash-dependent approx_distinct tests behind not(force_hash_collisions)

已合并 · 构建、CI 与依赖维护

~~~~text
## Which issue does this PR close?

- N/A — a CI test-gating fix found while building the workspace under `force_hash_collisions`. Follow-up to #23044, which fixed the equivalent `datafusion-common` test.

## Rationale for this change

Three `approx_distinct` tests assert exact distinct-count results that HyperLogLog can only produce with real hashing. Under the `force_hash_collisions` feature, `create_hashes` forces every hash equal, so the cardinality estimate collapses to 1 and the assertions fail — breaking the `cargo test hash collisions` and `extended_tests` CI jobs:

```
update_batch_nullable_filter_excludes_null_filter_rows
utf8view_groups_short_string_hashed_consistently_across_batches
utf8view_acc_split_batches_match_single_mixed_batch
```

`datafusion-functions-aggregate` did not declare `force_hash_collisions`, so a plain `#[cfg(not(feature = "force_hash_collisions"))]` would also raise an `unexpected_cfgs` lint and never actually fire.

## What changes are included in this PR?

- Forward the feature in `datafusion-functions-aggregate/Cargo.toml`:
  `force_hash_collisions = ["datafusion-common/force_hash_collisions"]`, so the crate recognises it (and it gets enabled under the workspace `force_hash_collisions` build).
- Gate the three tests (and their test-only imports / helpers) with `#[cfg(not(feature = "force_hash_collisions"))]`, matching the pattern already used for the equivalent `datafusion-common` tests.

Test-only changes; no production code is touched.

## Are these changes tested?

- `cargo test -p datafusion-functions-aggregate --features force_hash_collisions approx_distinct` — the three tests are now excluded; the rest pass.
- `cargo test -p datafusion-functions-aggregate approx_distinct` (no feature) — all tests still present and pass.
- `cargo clippy -p datafusion-functions-aggregate --all-targets --features force_hash_collisions -- -D warnings` — clean.

## Are there any user-facing changes?

No.

~~~~

<a id="pr-23075"></a>
### [#23075](https://github.com/apache/datafusion/pull/23075) chore: gate `internal_datafusion_err` import behind the `proto` feature

已合并 · 构建、CI 与依赖维护

~~~~text
## Which issue does this PR close?

N/A — a trivial build-warning fix, no tracking issue.

## Rationale for this change

Building `datafusion-physical-expr` without the `proto` feature emits an
`unused import` warning:

```
warning: unused import: `internal_datafusion_err`
  --> datafusion/physical-expr/src/expressions/dynamic_filters/mod.rs:26
```

`internal_datafusion_err` is only referenced inside
`impl DynamicFilterPhysicalExpr { fn try_from_proto(..) }`, which is itself gated
behind `#[cfg(feature = "proto")]`. The import was unconditional, so it became
dead whenever `proto` is disabled.

## What changes are included in this PR?

Move the `internal_datafusion_err` import behind `#[cfg(feature = "proto")]` so it
is compiled only when its sole use site is, matching the existing gate on the
`try_from_proto` impl block.

## Are these changes tested?

No new tests — this is a compile-time-only change. It is exercised by existing CI,
which builds the crate both with and without the `proto` feature; the warning
(promoted to an error under `-D warnings`) no longer fires.

## Are there any user-facing changes?

No.


🤖 Generated with [Claude Code](https://claude.com/claude-code)

~~~~

<a id="pr-23163"></a>
### [#23163](https://github.com/apache/datafusion/pull/23163) refactor: factor distinct-from unparsing into a shared helper

已合并 · 从逻辑计划生成 SQL

~~~~text

## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23158

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

The `IsDistinctFrom` and `IsNotDistinctFrom` arms of `expr_to_sql_inner`
each carried a near-identical `match self.dialect.distinct_from_style()`
block, dispatching over `DistinctFromStyle::{FullText, Spaceship}`. The two
copies differed only in whether the comparison is "distinct" or
"not distinct", so the dialect-handling logic was duplicated. #23158 tracks
factoring this out.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Add a private helper `distinct_from_to_sql(&self, left, right, is_distinct)`
  that performs the `DistinctFromStyle` dispatch in a single place.
- Call it from both arms: `IsDistinctFrom` with `is_distinct = true` and
  `IsNotDistinctFrom` with `is_distinct = false`.

This is a pure refactor with no behavior change.

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Covered by existing tests, since there is no behavior change:

- `cargo test -p datafusion-sql --lib unparser` (incl. `test_is_distinct_from`)
- `cargo test -p datafusion-sql --test sql_integration`
- `cargo clippy -p datafusion-sql -- -D warnings`
- `cargo fmt --all`

I also checked by hand that all four combinations
(`FullText`/`Spaceship` × distinct/not-distinct) produce the same `ast::Expr`
as before.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->
No. The helper is private and the generated SQL is unchanged for every
dialect. No public API changes.

~~~~

<a id="pr-23166"></a>
### [#23166](https://github.com/apache/datafusion/pull/23166) refactor: centralize join-input table-scan filter extraction before u…

已合并 · 从逻辑计划生成 SQL

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23159 

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

Join unparsing handles the left and right inputs inline in
`select_to_sql_recursively` (`datafusion/sql/src/unparser/plan.rs`). Both sides
repeated the same table-scan filter extraction
(`try_transform_to_simple_table_scan_with_filters`: extend the collected
filters, then return the simplified or original plan), while the
passthrough-`Projection(Join)` handling intentionally diverges per side (the
left input can be unwrapped; the right input may need a nested-join relation so
SQL preserves the required join grouping).

Centralizing only the duplicated common setup — and keeping the side-specific
behavior explicit — makes the two paths easier to read and keeps the
alias-scope invariant in one obvious place. #23159 tracks this.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Extract the duplicated filter-extraction dispatch into a small helper
  `extract_join_input_table_scan_filters(plan, &mut table_scan_filters)`, and
  call it from both the left and right join-input paths.
- Keep the side-specific passthrough-projection handling inline and explicit
  (left: `unwrap_qualified_passthrough_join_projection`; right:
  `qualified_passthrough_join_projection_to_nested_relation`).
- Tests: factor the shared three-table setup into a
  `nested_passthrough_join_tables()` helper, and add
  `test_unparse_projected_join_unwraps_left_nested_passthrough_projection` to
  mirror the existing right-input test (this also fills a left-side coverage
  gap).

This is a pure refactor with no behavior change.

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Covered by existing tests plus the new left-input test, all passing:

- `cargo test -p datafusion-sql --test sql_integration`
  (includes both `..._left_..._passthrough_projection` and
  `..._right_..._passthrough_projection`)
- `cargo clippy -p datafusion-sql --tests -- -D warnings`
- `cargo fmt --all`

Existing inline snapshots are unchanged (no behavior change); the new test locks
in the left-input behavior the refactor touches.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->
No. This is an internal refactor of the SQL unparser; the generated SQL is
unchanged and there are no public API changes.

~~~~

<a id="pr-23176"></a>
### [#23176](https://github.com/apache/datafusion/pull/23176) fix: unparse columns of stacked pushdown projections unqualified

已合并 · 从逻辑计划生成 SQL

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23138 .

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

For an optimized plan, common subexpression elimination can leave a
`SubqueryAlias` over two stacked `Projection`s (it factors a shared expression
into an extra inner projection). The plan is correct; the unparser just cannot
render it accurately.

When unparsing such a subquery, `unparse_table_scan_pushdown` pushes the
subquery alias down to the aliased table scan and rebases each projection's
columns to that alias. That is correct for the projection directly above the
scan, but an *outer* stacked projection sits over a derived table where the
alias is no longer in scope, so rebasing its qualified pass-through columns
emits references the surrounding query cannot resolve.

For the reproducer in the issue the generated SQL is (note the middle
`"o"."order_id"`):

```sql
... INNER JOIN (
  SELECT "o"."order_id", CASE WHEN "__common_expr_1" ... END AS "discount_pct_2"
  FROM (SELECT CAST("o"."discount_pct" ...) AS "__common_expr_1", "o"."order_id"
        FROM "warehouse"."main"."orders" AS "o")
) AS "o" ON ...
```

DuckDB rejects it with Binder Error: Referenced table "o" not found!, because
"o" is only the base-table alias one level deeper, not visible in the
intermediate derived table.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

In unparse_table_scan_pushdown's Projection arm, detect the stacked case:
if the recursive pushdown result is itself a Projection, this projection
sits over a derived table rather than directly over the aliased scan.
In that case, strip the table qualifier from the projection's pass-through
columns so they reference the derived table's output unqualified, instead of
being rebased to the (out-of-scope) scan alias. The projection is built
directly (Projection::try_new) so the unqualified columns are not
re-normalized back to the alias.
The projection directly above the scan is unchanged and still rebases to the
alias.
After the fix the middle column is unqualified and the SQL is valid:

```sql
... INNER JOIN (
  SELECT "order_id", CASE WHEN "__common_expr_1" ... END AS "discount_pct_2"
  FROM (SELECT CAST("o"."discount_pct" ...) AS "__common_expr_1", "o"."order_id"
        FROM "warehouse"."main"."orders" AS "o")
) AS "o" ON ...
```

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

New test `optimized_duckdb_unparse_qualifies_nested_passthrough_column` in
`datafusion/core/tests/sql/unparser.rs`, asserting the intermediate derived
table no longer carries the out-of-scope alias.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

No public API changes.

~~~~

<a id="pr-23185"></a>
### [#23185](https://github.com/apache/datafusion/pull/23185) refactor: make join projection pushdown schema-aware via ColumnIndex/…

已合并 · Join、聚合与执行优化

~~~~text

## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23010 

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

`try_pushdown_through_join` (`datafusion/physical-plan/src/projection.rs`)
decided whether each projected join-output column belonged to the left or right
child by comparing its output index against the left child's field count
(`join_table_borders`) — i.e. it assumed the join output is a plain
`left ++ right` concatenation.

That assumption does not hold for all join types. A `LeftMark` / `RightMark`
join appends a synthetic `mark` boolean column that has `JoinSide::None` and
originates from neither child, so reasoning from output position can route the
`mark` column to the wrong child. This is the panic that #22902 worked around by
**disabling** projection pushdown for `LeftMark` / `RightMark` in `HashJoinExec`
and `NestedLoopJoinExec` — correct, but it left the helper reasoning from output
position rather than from the join's actual output-origin contract.


## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Thread the join's output-origin metadata (`&[ColumnIndex]`, already computed by
  `build_join_schema`) into `try_pushdown_through_join`.
- Replace the output-position split (`join_table_borders` +
  `index < left_field_count`) with grouping by `ColumnIndex.side`:
  - `Left` / `Right` columns are collected per child using the child-relative
    `ColumnIndex.index`;
  - a `JoinSide::None` (synthetic, e.g. `mark`) column makes the pushdown decline
    (`Ok(None)`), so the projection is embedded into the join instead — no panic,
    no mis-routing.
- Remove the `LeftMark | RightMark` bypass from
  `HashJoinExec::try_swapping_with_projection` and
  `NestedLoopJoinExec::try_swapping_with_projection`; they now call
  `try_pushdown_through_join` uniformly.
- The shared helpers used by cross / symmetric-hash / sort-merge join pushdown
  (`new_join_children`, `join_table_borders`, `join_allows_pushdown`,
  `update_join_on`, `update_join_filter`) keep their signatures. The side-grouped
  path uses a new private `new_join_children_from_groups` and reuses
  `update_join_on` / `update_join_filter` with a zero column-index offset (the
  groups already carry child-relative indices).

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Yes.

- New `subquery.slt` cases place a subset/reordering projection over a mark join
  — hash `LeftMark` (`IN` under `OR`), negated mark (`NOT EXISTS` under `OR`),
  and nested-loop mark (non-equi correlated) — asserting both the query result
  and the `EXPLAIN` plan shape.
- Existing coverage is preserved: `cargo test -p datafusion-physical-plan
  projection` (incl. the filter-pushdown and `join_table_borders` unit tests),
  the join `*.slt` suite, and `subquery.slt` all pass.
- `cargo clippy -p datafusion-physical-plan -- -D warnings` and `cargo fmt --all`
  are clean.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

No behavior change: the produced physical plans are unchanged for the supported
cases (mark joins keep falling back to the same embedded-projection plan as
before, regular joins push down as before).

One signature change to a `pub` helper: `try_pushdown_through_join` gains a
`column_indices: &[ColumnIndex]` parameter (all in-tree callers are updated). If
the project treats this helper as part of the public API surface, please add the
`api change` label.
~~~~

<a id="pr-23189"></a>
### [#23189](https://github.com/apache/datafusion/pull/23189) refactor: remove redundant partitioned_by_file_group file scan field

已合并 · 文件扫描、分区与统计缓存

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23099 .

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

`FileScanConfig` had two overlapping ways to declare a file scan's output
partitioning:

- `partitioned_by_file_group: bool` — a shorthand meaning "the file groups are
  organized by Hive partition column values, so the output is Hash-partitioned on
  those columns", and
- `output_partitioning: Option<Partitioning>` — a general, explicit declared
  partitioning (added in #22657).

The bool is just a lazy shorthand for one specific `output_partitioning` value
(`Partitioning::Hash` over the partition columns), and every place that consumed
it (`output_partitioning()`, `repartitioned()`, `create_sibling_state()`) already
checked `output_partitioning.is_some() || partitioned_by_file_group`. Keeping both
is redundant and the `ListingTable` builder ended up setting *both*. This PR makes
`output_partitioning` the single source of truth.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

Following the issue's first option ("Remove `partitioned_by_file_group`"):

- Remove `FileScanConfig::partitioned_by_file_group`, the corresponding
  `FileScanConfigBuilder` field, and the `with_partitioned_by_file_group` builder
  method.
- `ListingTable::scan` now derives the partition-column `Partitioning::Hash`
  itself (once its file groups are finalized, so the partition count is correct)
  and passes it through the existing `with_output_partitioning`. The previous
  `with_output_partitioning(declared)` + `with_partitioned_by_file_group(...)`
  double-set is collapsed into one branch.
- `hash_partitioning_from_partition_fields` is made `pub` so `ListingTable`
  (a separate crate) can reuse the derivation instead of duplicating the
  column-index resolution.
- proto already round-trips `output_partitioning`, so no behavior is lost: the
  now-vestigial `partitioned_by_file_group` wire field is left unset on write and
  ignored on read. The field is kept in the `.proto` definition for backward
  compatibility.
- `output_partitioning()` / `create_sibling_state()` / `repartitioned()` now key
  solely off `output_partitioning`.

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Yes — by existing tests, updated to the new single-field model:

- `datafusion-datasource`: `test_output_partitioning_with_partition_columns`,
  `test_output_partitioning_no_partition_columns`,
  `test_declared_output_partitioning_projects_with_scan`, and the `file_stream`
  work-stealing test `morsel_partitioned_by_file_group_keeps_files_local` (which
  verifies that a declared output partitioning keeps each stream's files local).
- `datafusion-proto`: `roundtrip_parquet_exec_output_partitioning` (and the other
  `roundtrip_parquet_exec_*` cases) cover the partitioning round-trip. The old
  `roundtrip_parquet_exec_partitioned_by_file_group` test exercised the removed
  API and is dropped, as its coverage is subsumed by the `output_partitioning`
  round-trip test.

All of the above pass, along with `cargo fmt --all --check` and
`cargo clippy --all-targets --all-features -- -D warnings` for the affected
crates.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

Yes — public API changes :

- Removed: the public `FileScanConfig::partitioned_by_file_group` field and the
  `FileScanConfigBuilder::with_partitioned_by_file_group` method. Callers should
  set `with_output_partitioning(Some(Partitioning::Hash(..)))` instead (or use the
  now-public `hash_partitioning_from_partition_fields` helper).
- Added: `hash_partitioning_from_partition_fields` is now `pub`.

Query results, optimizer decisions (e.g. eliding `RepartitionExec`), and the
serialized (proto) wire format are unchanged. There is one **display-only**
change: EXPLAIN now renders `output_partitioning=Hash(...)` on `DataSourceExec`
for partition-grouped scans. The scan already produced that partitioning before
(it was derived lazily inside `output_partitioning()`); it is now stored on the
`output_partitioning` field and therefore shown. The
`repartition_subset_satisfaction` and `preserve_file_partitioning` slt expected
plans are updated accordingly.

`cargo-semver-checks` will flag the removals as breaking, which is expected for
this cleanup.


~~~~

<a id="pr-23201"></a>
### [#23201](https://github.com/apache/datafusion/pull/23201) refactor: make file-statistics cache keys schema-aware

已合并 · 文件扫描、分区与统计缓存

~~~~text

## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23072.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

File statistics are computed against a specific `file_schema` (their
`column_statistics` are positional, one per column), but the file-statistics
cache was keyed only by table and path. Reading the same path under a different
schema could therefore reuse statistics whose columns no longer line up,
panicking during statistics projection.

#22950 worked around this by **bypassing** the file-statistics cache entirely for
anonymous explicit-schema reads — correct, but it gave up cache reuse for them
(every such read recomputes statistics). #23072 asks to make the cache itself
schema-aware so those reads can reuse the cache safely instead of skipping it.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Add `SchemaFingerprint` — the per-column `(name, data_type, nullable)` of a
  `file_schema`, in order — and `FileStatisticsCacheKey { table, path, schema }`,
  and key the file-statistics cache on it (`FileStatisticsCache` is now
  `dyn Cache<FileStatisticsCacheKey, CachedFileMetadata>`).
- `ListingTable::do_collect_statistics_and_ordering` builds the key with the
  `file_schema` fingerprint and uses the shared cache directly. The #22950
  bypass (`statistics_cache` helper / `schema_source`-based skip) is removed:
  different schemas now land in distinct entries (no stale cross-schema reuse),
  while a repeated read of the same schema reuses its entry.
- The fingerprint deliberately **excludes** field/schema metadata (it cannot
  affect statistics, and including it would needlessly fragment the cache) and
  partition columns (partition statistics are computed separately, outside this
  cache).
- Table-drop invalidation is unchanged: `drop_table_entries` matches on
  `CacheKey::table_ref()`, which still returns the table, so all schema variants
  for a dropped table are removed together.
- The list-files cache continues to key on `TableScopedPath`.

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Yes.

- Updated the #22950 regression test
  (`anonymous_parquet_stats_cache_with_explicit_wider_schema`): the wider
  explicit-schema read now lands in its own cache entry (2 entries, was 1 under
  the bypass) with correct statistics and no panic, and a repeated read of that
  schema is served from the cache (a cache hit, no new entry).
- Added unit tests for `SchemaFingerprint`: it distinguishes nullability and
  field order, and ignores field/schema metadata.
- `cargo test` for the `file_statistics` integration module and the
  `datafusion-execution` cache tests (including `drop_table_entries`) pass, along
  with `cargo fmt --all` and `cargo clippy --all-targets --all-features
  -- -D warnings` for the touched crates.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

No change to query results, physical plans, or the serialized (proto) wire
format; file statistics are computed exactly as before.

One public API change (please add the `api change` label): the
`FileStatisticsCache` type alias now uses `FileStatisticsCacheKey` instead of
`TableScopedPath` as its key. Code that constructed keys for this cache directly
must switch to `FileStatisticsCacheKey`. `SchemaFingerprint` and
`FileStatisticsCacheKey` are newly public; `TableScopedPath` remains (still used
by the list-files cache). `cargo-semver-checks` will flag the key-type change,
which is expected.
~~~~

<a id="pr-23327"></a>
### [#23327](https://github.com/apache/datafusion/pull/23327) fix: preserve aggregate scope when unparsing

已合并 · 从逻辑计划生成 SQL

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23317.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->


The unparser can fold a Projection into its Aggregate and then keep walking into the Aggregate input. When that input is another Aggregate or an unnamed derived Projection, the generated SQL moved references above the SELECT block that defined them. Optimizer aliases such as `group_alias_0` and base-table qualifiers such as `c.signup_date` were no longer in scope.

Stop crossing those scope boundaries blindly. Render nested aggregate inputs as derived relations, and when an aggregate reads from a derived Projection, rewrite only input-schema columns to the derived output names before rendering SELECT and GROUP BY expressions.
## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Yes

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

No
~~~~

<a id="pr-23358"></a>
### [#23358](https://github.com/apache/datafusion/pull/23358) chore: update crossbeam-epoch to 0.9.20

已合并 · 构建、CI 与依赖维护

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23360 .

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->
Fix the audit issue of main branch. 

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

~~~~

<a id="pr-23445"></a>
### [#23445](https://github.com/apache/datafusion/pull/23445) refactor(proto): remove legacy scan field

已合并 · 文件扫描、分区与统计缓存

~~~~text


## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #N/A.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

Since DataFusion doesn't typically guartantee wire format compatibility, I remove the backward compatiblity shim that introduced in PR #23189 

FYI:  https://github.com/apache/datafusion/pull/23189#discussion_r3554855165


## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

DataFusion does not guarantee serialized plans across versions. Keeping `partitioned_by_file_group` therefore leaves a dead schema field and decoder path after `output_partitioning` became the source of truth. Reserve the old field number and name to prevent future reuse.

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Yes

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->
Yes
~~~~

<a id="pr-23708"></a>
### [#23708](https://github.com/apache/datafusion/pull/23708) refactor(proto): migrate FilterExec serde

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23499.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

The centralized protobuf dispatcher couples each execution plan to datafusion-proto. Adding plan serialization therefore requires changes outside the plan implementation.

Move FilterExec encoding and decoding behind its ExecutionPlan hooks. Preserve the existing wire format and retain the old helper methods as deprecated compatibility APIs.


## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Yes

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

~~~~

<a id="pr-23710"></a>
### [#23710](https://github.com/apache/datafusion/pull/23710) refactor(proto): migrate single-child plans

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23500.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

Physical plan serialization currently relies on centralized type
dispatch in `datafusion-proto`. This separates serialization from the
plans that own the relevant state and requires every built-in plan to
be handled specially.

Moving serialization into each plan keeps that logic with its owner and
allows the central dispatch chain to be removed incrementally.

`CoalesceBatchesExec` is deprecated but remains a supported public type.
Migrating its existing serialization keeps the dispatch model
consistent without extending its lifetime or changing its behavior.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Add per-plan protobuf encoding and decoding for:
  - `CoalesceBatchesExec`
  - `CoalescePartitionsExec`
  - `CooperativeExec`
  - `BufferExec`
- Route decoding through each plan's `try_from_proto` implementation.
- Remove the corresponding centralized encoding branches.
- Retain the old public conversion helpers as deprecated compatibility
  APIs.
- Preserve the existing protobuf wire representation.
- Add roundtrip coverage for `CooperativeExec` and `BufferExec`.

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->
Yes

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->
There are no runtime behavior or protobuf wire-format changes.

The old `PhysicalPlanNodeExt` conversion helpers remain available but
are deprecated in favor of the per-plan serialization hooks.
~~~~

<a id="pr-23712"></a>
### [#23712](https://github.com/apache/datafusion/pull/23712) refactor(proto): migrate sort merge join serde

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23508 .

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

`SortMergeJoinExec` serialization currently depends on centralized
encoding and decoding logic in `datafusion-proto`. This keeps protobuf
ownership separate from the execution plan and contributes to the
central type-dispatch chain tracked by #23494.

Moving serialization into `SortMergeJoinExec` keeps the implementation
with the plan that owns the relevant state and aligns it with the new
per-plan serialization model.


## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Add `ExecutionPlan::try_to_proto` for `SortMergeJoinExec`.
- Add `SortMergeJoinExec::try_from_proto`.
- Preserve serialization of:
  - Both child plans.
  - Join-key expressions.
  - Join type and null-equality behavior.
  - Optional join filters and column origins.
  - Per-key sort options.
- Convert `JoinType`, `JoinSide`, and `NullEquality` through exhaustive
  by-name matches.
- Route decoding through the plan-local implementation and remove the
  centralized encoding downcast.
- Retain the old public conversion helpers as deprecated compatibility
  APIs.
- Preserve the existing protobuf wire representation.
- Expand roundtrip coverage for every join type, both null-equality
  modes, filters, column origins, and non-default sort options.

## Are these changes tested?
Yes
<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->
There are no runtime behavior or protobuf wire-format changes.

The old `PhysicalPlanNodeExt` conversion helpers remain available but
are deprecated in favor of the plan-local serialization hooks.
~~~~

<a id="pr-23736"></a>
### [#23736](https://github.com/apache/datafusion/pull/23736) refactor(proto): migrate symmetric hash join serde

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text


## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23509.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->
SymmetricHashJoinExec serialization still depends on centralized plan dispatch, keeping its join, streaming-mode, and ordering wire logic outside the plan that owns the state. The retained compatibility helpers also duplicate that logic and can drift from normal dispatch.

Move encoding and decoding behind the plan's ExecutionPlan hooks, route central dispatch through them, and reduce the deprecated helpers to thin adapters. Preserve explicit enum and optional-ordering representations, and expand round-trip coverage across the serialized join state.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->
Yes

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

~~~~

<a id="pr-23739"></a>
### [#23739](https://github.com/apache/datafusion/pull/23739) refactor(proto): migrate UnnestExec serde

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text

## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23510.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->
The central protobuf dispatcher must know every built-in execution plan, which separates UnnestExec serialization from the type that owns it.

Move encoding and decoding to plan-local hooks while retaining the deprecated helpers as compatibility wrappers. Extend roundtrip coverage to include non-default unnest options.



## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

## Are these changes tested?

Yes
<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

~~~~

<a id="pr-23742"></a>
### [#23742](https://github.com/apache/datafusion/pull/23742) Migrate ExplainExec and AnalyzeExec protobuf serde

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23511.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

Physical plan protobuf serialization is being moved from the central
dispatch module into each `ExecutionPlan` implementation. Co-locating
this logic with the corresponding execution plan makes the serialization
code easier to maintain and incrementally reduces the central downcast
chain.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->
- Implement plan-local protobuf serialization and deserialization for
  `ExplainExec`.
- Implement plan-local protobuf serialization and deserialization for
  `AnalyzeExec`.
- Remove both plans from the live central serialization dispatch.
- Retain the deprecated compatibility methods as delegates to the new
  implementations.
- Preserve the existing protobuf wire format.
- Strengthen roundtrip tests to cover all stored fields, including every
  `StringifiedPlan` variant, metric categories, and explain formats.

Each execution plan migration is kept in a separate commit.

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Yes. The following checks pass:

- `cargo fmt --all`
- `cargo clippy --all-targets --all-features -- -D warnings`
- Full extended workspace test suite
- `cargo test -p datafusion-proto --test proto_integration`

The proto integration suite passes all 209 tests after rebasing onto the
latest `main`.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

No. This is an internal refactor and does not change the protobuf wire
format or user-facing behavior.

~~~~

<a id="pr-23752"></a>
### [#23752](https://github.com/apache/datafusion/pull/23752) Proto: add DataSink serialization hook

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23498.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

`DataSinkExec` serialization currently depends on central downcasting in
`datafusion-proto`. This prevents individual `DataSink` implementations from
owning their protobuf serialization logic.

Additionally, `FileSinkConfig` is owned by `datafusion-datasource`, while its
protobuf conversion was implemented in `datafusion-proto`. Moving the
conversion alongside the type allows file sink implementations to reuse it
without depending on the central proto crate.

This provides the foundation for migrating CSV, JSON, and Parquet sink
serialization in follow-up work.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Add a feature-gated `DataSink::try_to_proto` hook with a default
  implementation returning `None`.
- Make `DataSinkExec::try_to_proto` encode its input and required ordering
  before delegating to the underlying sink.
- Retain the existing central serializer as a compatibility fallback for
  sinks that have not implemented the hook.
- Move `FileSinkConfig` protobuf encoding and decoding into
  `datafusion-datasource`.
- Keep the existing `TryFromProto` implementations as compatibility
  delegates.
- Add a helper for decoding a sink's required output ordering.
- Preserve the existing protobuf wire representation.

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Yes.

- Added a custom `DataSink` test verifying that `DataSinkExec` delegates
  serialization with the encoded input and required ordering.
- Added coverage verifying that the direct `FileSinkConfig` conversion and
  compatibility APIs produce the same protobuf data.
- Existing file sink round-trip tests continue to pass.
- Ran `cargo fmt --all`.
- Ran Clippy for all targets and features with warnings denied.
- Ran the required extended workspace test suite.
- Ran all 210 `datafusion-proto` integration tests.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->
No. This is an internal serialization refactor. Existing protobuf data and
the compatibility serialization path remain supported.
~~~~

<a id="pr-23779"></a>
### [#23779](https://github.com/apache/datafusion/pull/23779) refactor(proto): migrate aggregate exec serde

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23512.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

Aggregate protobuf conversion lived in the central proto crate, which prevented AggregateExec from owning its function-codec serialization.

Move encoding and decoding into AggregateExec and keep the deprecated helpers as delegates so existing callers retain wire-compatible behavior.


## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->
Yes

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

~~~~

<a id="pr-23780"></a>
### [#23780](https://github.com/apache/datafusion/pull/23780) refactor(proto): migrate window serde

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text


## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23513.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

Window plans still relied on centralized protobuf dispatch, keeping serialization separate from the execution plans that own their state. Both window executors share one protobuf variant. Decoding must inspect `input_order_mode` before selecting the concrete plan.

Add plan-local encoders for both executors and a decoder for the shared node. Keep the legacy helpers as deprecated delegates while preserving window frames and UDF payloads on the existing wire format.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->
Yes
## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

~~~~

<a id="pr-23781"></a>
### [#23781](https://github.com/apache/datafusion/pull/23781) Proto: migrate file sink serialization

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text
This is a stacked PR based on #23752. Only the commits on top of #23752 are part of this review.

## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23519.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

#23752 adds the `DataSink::try_to_proto` hook and moves the shared
`FileSinkConfig` protobuf conversion into `datafusion-datasource`.

This PR uses that foundation to move CSV, JSON, and Parquet sink
serialization out of the central `datafusion-proto` downcast chain.
Each concrete sink now owns its format-specific protobuf encoding and
decoding logic.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Implement `DataSink::try_to_proto` for `CsvSink`, `JsonSink`, and
  `ParquetSink`.
- Add inherent `try_from_proto` methods to reconstruct each sink's
  `DataSinkExec`.
- Repoint the physical-plan decode arms to the sink-owned decoders.
- Add feature-gated protobuf dependencies to the three format crates.
- Remove the active central `DataSinkExec` serialization dispatch after
  migrating its final built-in sink.
- Retain the old serialization helpers as deprecated compatibility
  delegates.
- Let sinks without a built-in protobuf representation fall through to
  the physical extension codec.
- Preserve the existing protobuf wire representation.

The migrations are split into one commit per sink.


## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

Yes. Existing sink round-trip tests cover the protobuf representation.

The following checks passed:

- Focused CSV, JSON, and Parquet sink round-trip tests.
- All `datafusion-proto` integration tests.
- `cargo check -p datafusion-proto --no-default-features`.
- `cargo fmt --all`.
- `cargo clippy --all-targets --all-features -- -D warnings`.
- The required extended workspace test suite, including all 495 SQL
  logic test files.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->
No functional or wire-format changes are intended.

The old compatibility helpers remain available but are deprecated.
~~~~

<a id="pr-23915"></a>
### [#23915](https://github.com/apache/datafusion/pull/23915) refactor(proto): migrate scalar subquery serde

已合并 · 物理计划和文件 sink 的 Protobuf 序列化

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23515.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  
-->

ScalarSubqueryExpr nodes must share the results container populated by their enclosing ScalarSubqueryExec. A normal child decode loses that scope when serialization moves into the plan implementation.

Add a scoped child decode operation so the new plan hooks preserve the shared container while removing the central serialization path.


## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here but it is sometimes worth providing a summary of the individual changes in this PR.
-->

## Are these changes tested?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

If tests are not included in your PR, please explain why (for example, are they covered by existing tests)?
-->

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.
-->

<!--
If there are any breaking changes to public APIs, please add the `api change` label.
-->

~~~~

<a id="pr-24810"></a>
### [#24810](https://github.com/apache/datafusion/pull/24810) dep: update Cargo.lock file

已关闭未合并

~~~~text
update chacha20 from 0.10.0 (yanked) to 0.10.2

## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #N.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  

Please explain the problem you are trying to solve in terms of the user-visible
behavior, rather than the implementation.

For example, "The code in `foo.rs` doesn't handle nulls" is a symptom of the
implementation. "COUNT(DISTINCT) returns wrong results when the column contains
nulls" is the user-visible problem.
-->

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here, but it is sometimes worth providing a summary of the individual changes in this PR.
-->

Since chacha20@0.10.0 was yanked, I update it from 0.10.0 to 0.10.2

## What is the testing strategy for this PR?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

Briefly describe how this PR is tested, and point to the specific tests you added. For example: 'This new feature is covered by the `sqllogictest` cases added in `foo.slt`'.

If this PR does not add tests, explain why. For example, if the change is already covered by existing tests, please mention it.

You should also check the `codecov` bot reply on this PR to confirm the changed code is exercised.
-->

cargo audit.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please add the `api change` label.
-->
No
~~~~

<a id="pr-24923"></a>
### [#24923](https://github.com/apache/datafusion/pull/24923) feat: add an async API for spill file writing 

已合并 · 异步 spill 与对象存储

~~~~text

## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #23247.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  

Please explain the problem you are trying to solve in terms of the user-visible
behavior, rather than the implementation.

For example, "The code in `foo.rs` doesn't handle nulls" is a symptom of the
implementation. "COUNT(DISTINCT) returns wrong results when the column contains
nulls" is the user-visible problem.
-->

`SpillFile` supports asynchronous reads, but spill writes currently use `std::io::Write`. Backends built on asynchronous storage APIs must either block while uploading data or buffer an entire spill file in memory before uploading it.

This PR adds an asynchronous spill writing path so remote backends can upload spill data as Arrow IPC buffers are produced. 

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here, but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Add the public `AsyncSpillWriter` trait and `SpillFile::open_async_writer`.
- Preserve compatibility with existing `SpillFile` implementations through a default adapter backed by `open_writer`. 
- Separate Arrow IPC stream encoding from I/O so encoded buffers can be sent to synchronous or asynchronous writers.
- Migrate external sort and stream-based spill herlpers to the asychronous writing path.
- Keep memory reservations active while batches are waiting for asynchronous writes to complete.
- And best-effort cleanup for incomplete uploads after errors or query cancellation.
- Update the object store spill example to stream data through multipart uploads instread of buffering the complete spill file in memory.

Spill paths that require a partially written local file to remain readable continue to use the synchronous API. 


## What is the testing strategy for this PR?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

Briefly describe how this PR is tested, and point to the specific tests you added. For example: 'This new feature is covered by the `sqllogictest` cases added in `foo.slt`'.

If this PR does not add tests, explain why. For example, if the change is already covered by existing tests, please mention it.

You should also check the `codecov` bot reply on this PR to confirm the changed code is exercised.
-->

The added tests cover:

- Arrow IPC round trips through an asynchronous spill writer.
- Cleanup after write errors, failed aborts, and task cancellation.
- Memory accounting while an asynchronous spill write is pending.
- Multipart part uploads before `finish` is called.
- Releasing the source Arrow allocation when a small multipart tail is   buffered.

The object store spill example was also run end to end. The full workspace test suite, extended tests, Clippy, Rustdoc, and repository lint checks pass.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please add the `api change` label.
-->

Yes. Custom spill backends can implement `AsyncSpillWriter` and override `SpillFile::open_async_writer` to use asynchronous storage APIs directly.

This is an additive API change. Existing synchronous `SpillFile` implementations continue to work through the default adapter and do not need to be updated.
~~~~

<a id="pr-25600"></a>
### [#25600](https://github.com/apache/datafusion/pull/25600) ci: remove audit ignore of quick-xml advisories

已合并 · 构建、CI 与依赖维护

~~~~text
## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #N/A.

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.  

Please explain the problem you are trying to solve in terms of the user-visible
behavior, rather than the implementation.

For example, "The code in `foo.rs` doesn't handle nulls" is a symptom of the
implementation. "COUNT(DISTINCT) returns wrong results when the column contains
nulls" is the user-visible problem.
-->

In commit #094ad31, @alamb fixed CI failure by temporarily ignoring the two quick-xml RustSec advisories in the
audit workflow and documented that the ignores should be removed once object_store upgrades to quick-xml >= 0.41.0. 

Now that PR #25335 has been merged, we can remove these temeporary ignores. 



## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here, but it is sometimes worth providing a summary of the individual changes in this PR.
-->

Remove the two temporary audit ignores in security_audit.sh. 

## What is the testing strategy for this PR?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

Briefly describe how this PR is tested, and point to the specific tests you added. For example: 'This new feature is covered by the `sqllogictest` cases added in `foo.slt`'.

If this PR does not add tests, explain why. For example, if the change is already covered by existing tests, please mention it.

You should also check the `codecov` bot reply on this PR to confirm the changed code is exercised.
-->

Just CI update

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please add the `api change` label.
-->
No
~~~~

<a id="pr-26971"></a>
### [#26971](https://github.com/apache/datafusion/pull/26971) fix: preserve union output schema metadata

仍开放

~~~~text
## Which issue does this PR close?

Related to #24098. This PR addresses the output schema metadata mismatch.

## Rationale for this change

When UNION inputs have different schema-level metadata, output batches can retain the metadata of their original inputs even though the UNION declares a merged schema. Consumers inspecting the returned batches therefore see incomplete or conflicting metadata.

For example, the existing regression test produces a batch with `shared: input0`, while the declared output schema contains `shared: input2` and metadata keys from all three inputs.

## What changes are included in this PR?

- Use `ProjectionExec::try_new_with_schema_metadata` in `coerce_schema` to apply the merged schema metadata to the projection output.
- Strengthen `test_union_schema_metadata_and_nullability` to compare complete output batch schemas instead of only their fields.

## What is the testing strategy for this PR?

The strengthened test fails before the fix and passes afterward across all five nullability combinations. It also verifies that output values are preserved.

Passed locally:

- `cargo fmt --all`
- `cargo clippy --all-targets --all-features -- -D warnings`
- The workspace extended test command from `AGENTS.md`, including all 545 SQLLogicTest files.

## Are there any user-facing changes?

UNION output batches now carry the merged schema-level metadata declared by the plan. Values and row counts are unchanged. There are no public API changes.

~~~~

<a id="pr-27066"></a>
### [#27066](https://github.com/apache/datafusion/pull/27066) fix: preserve join predicates during reordering

已合并 · Join、聚合与执行优化

~~~~text
> [!IMPORTANT]
>
> **Fork CI setup:** For pull requests from a fork to `main`, enable workflows in your fork's **Actions** tab before you push.
> See the [fork CI setup guide](https://datafusion.apache.org/contributor-guide/#pull-requests-from-forks).

## Which issue does this PR close?

<!--
We generally require a GitHub issue to be filed for all bug fixes and enhancements and this helps us generate change logs for our releases. You can link an issue to this PR using the GitHub syntax. For example `Closes #123` indicates that this PR will close issue #123.
-->

- Closes #26058.
- Closes #25704. 

## Rationale for this change

<!--
 Why are you proposing this change? If this is already explained clearly in the issue then this section is not needed.
 Explaining clearly why changes are proposed helps reviewers understand your changes and offer better suggestions for fixes.

Please explain the problem you are trying to solve in terms of the user-visible
behavior, rather than the implementation.

For example, "The code in `foo.rs` doesn't handle nulls" is a symptom of the
implementation. "COUNT(DISTINCT) returns wrong results when the column contains
nulls" is the user-visible problem.
-->
Join reordering can drop predicates and return incorrect results. For example:
```SQL
SELECT *
FROM (VALUES (1)) AS a(x)
CROSS JOIN (VALUES (1)) AS k(x)
JOIN (VALUES (1)) AS b(x)
  ON a.x = b.x
 AND a.x + k.x = b.x;
```

This query should return no rows because 1 + 1 = 1 is false. However, EliminateCrossJoin can reorder the inputs into (a JOIN b) CROSS JOIN k and drop the second condition, incorrectly returning one row.

Rebuilding joins can also overwrite individual keys’ NULL comparison semantics when ordinary equality and NULL-safe equality are mixed, causing missing or extra rows.

## What changes are included in this PR?

<!--
There is no need to duplicate the description in the issue here, but it is sometimes worth providing a summary of the individual changes in this PR.
-->

- Preserve original join predicates and retain conditions that rebuilt joins cannot enforce as residual filters.
- Track ordinary and NULL-safe join keys separately, removing predicates only when rebuilt joins enforce the same comparison semantics.
- Convert the existing NULL semantics unit test into four table-driven scenarios.

## What is the testing strategy for this PR?

<!--
We typically require tests for all PRs in order to:
1. Prevent the code from being accidentally broken by subsequent changes
2. Serve as another way to document the expected behavior of the code

Briefly describe how this PR is tested, and point to the specific tests you added. For example: 'This new feature is covered by the `sqllogictest` cases added in `foo.slt`'.

If this PR does not add tests, explain why. For example, if the change is already covered by existing tests, please mention it.

You should also check the `codecov` bot reply on this PR to confirm the changed code is exercised.
-->

Add five regression cases in joins.slt covering CASE predicate preservation, mixed NULL semantics in both directions, NULL-safe residual predicates, and ordinary equality on columns already joined with NULL-safe equality.

Validation passed:
- Optimizer unit, integration, and documentation tests.
- SQL logic tests selected by joins.slt.
- cargo fmt --all.
- cargo clippy --all-targets --all-features -- -D warnings.

## Are there any user-facing changes?

<!--
If there are user-facing changes then we may require documentation to be updated before approving the PR.

If there are any breaking changes to public APIs, please add the `api change` label.
-->

Affected queries now preserve all join conditions and their NULL comparison semantics, returning the correct rows. No public API changes.
~~~~

<a id="pr-27076"></a>
### [#27076](https://github.com/apache/datafusion/pull/27076) fix: keep volatile filters above aggregates

已合并 · Join、聚合与执行优化

~~~~text
## Which issue does this PR close?

Closes #27074.

## Rationale for this change

With two rows in the same group, applying `WHERE random() < 0.5` to the result of `COUNT(*)` should return either `2` or no rows. Pushing the filter below the aggregate evaluates it for each input row, so the count can incorrectly be `1`.

## What changes are included in this PR?

`PushDownFilter` keeps volatile predicates above an aggregate. It can still push a separate predicate on a grouping key below the aggregate, even when the two predicates appear in the same `WHERE` clause.

## What is the testing strategy for this PR?

The regression test in `push_down_filter_regression.slt` checks the logical plan for `column1 = 1 AND random() < 0.5`. It verifies that the grouping-key filter moves below the aggregate and the random filter stays above it. This reproduces the bug without relying on a particular random draw.

## Are there any user-facing changes?

Yes. A volatile filter on grouped results now decides which groups to return while preserving each group's count.
~~~~

<a id="pr-27117"></a>
### [#27117](https://github.com/apache/datafusion/pull/27117) fix: keep constant filters above grand totals

已合并 · Join、聚合与执行优化

~~~~text
## Which issue does this PR close?

Closes #26545.

## Rationale for this change

Filtering a constant column above a global aggregate can return an extra row. For example, this query should return no rows, but currently returns one row containing `0`.

```sql
SELECT c
FROM (
  SELECT 'all' AS k, COUNT(*) AS c
  FROM (VALUES (1)) AS t(a)
) AS s
WHERE k = 'none';
```

Pushing the false predicate below `COUNT(*)` empties its input, but the aggregate still produces a row. Aggregates with an empty grouping set, such as `ROLLUP(a)`, have the same problem.

## What changes are included in this PR?

- Keep predicates without column references above aggregates that produce a row on empty input.
- Share the empty-input check with `PropagateEmptyRelation`.
- Add regression queries for global aggregation and `ROLLUP`, and update a Substrait snapshot where a redundant `TRUE` scan filter is now eliminated.

Constant folding can still remove a true filter or replace a false-filtered aggregate with an empty relation. Ordinary grouping-key predicates can still be pushed below aggregation.

## What is the testing strategy for this PR?

Added two result-based regressions in `push_down_filter_regression.slt`, both verified to fail before the fix and pass afterward.

Passed locally at this commit

- `cargo fmt --all`
- `cargo clippy --all-targets --all-features -- -D warnings`
- The full extended workspace test suite with `avro,json,backtrace,extended_tests,recursive_protection,parquet_encryption`, including all 547 SQL logic test files and 228 Substrait integration tests.

Also checked optimized plans for false and true constant predicates and ordinary grouping-key filters, and checked query results for bound parameters, `CUBE`, and explicit empty grouping sets.

The additional `./dev/rust_lint.sh` suite stopped at the circular-dependency check because the local Cargo configuration replaces crates.io with the `tuna` registry. The complete lint suite therefore has not passed locally.

## Are there any user-facing changes?

Queries with constant filters above global aggregates or empty grouping sets now return the correct number of rows.

~~~~

<a id="pr-27159"></a>
### [#27159](https://github.com/apache/datafusion/pull/27159) fix: ignore ordering in approx_median

仍开放

~~~~text
> [!IMPORTANT]
>
> **Fork CI setup:** For pull requests from a fork to `main`, enable workflows in your fork's **Actions** tab before you push.
> See the [fork CI setup guide](https://datafusion.apache.org/contributor-guide/#pull-requests-from-forks).

## Which issue does this PR close?

- Closes #27157.

## Rationale for this change

`APPROX_MEDIAN(x ORDER BY y)` can fail with a misleading error:

```text
Execution error: Percentile value for APPROX_MEDIAN must be Float32 or Float64 (got Int64)
```

The query has no percentile argument, so this message gives users little guidance. We should explicitly report that `ORDER BY` is not supported for `APPROX_MEDIAN`.

## What changes are included in this PR?

Check for `ORDER BY` when creating the `APPROX_MEDIAN` accumulator and return a clear error before passing inputs to the shared percentile accumulator.

Add regression tests covering integer and floating-point sort keys, NULL input, and grouped aggregation.

## What is the testing strategy for this PR?

The regression tests in `datafusion/sqllogictest/test_files/aggregate.slt` check the error message and verify that `APPROX_MEDIAN` without `ORDER BY` still works. The four rejection tests fail with the previous order-insensitive implementation and pass with this change.

The aggregate SQLLogicTests, workspace extended tests, `cargo fmt --all`, and `cargo clippy --all-targets --all-features -- -D warnings` pass.

## Are there any user-facing changes?

Calls to `APPROX_MEDIAN` with an aggregate `ORDER BY` clause now return:

```text
This feature is not implemented: ORDER BY is not supported for APPROX_MEDIAN
```

## Additional context

In [#17805](https://github.com/apache/datafusion/pull/17805#issuecomment-3418476797), @Jefffrey proposed following PostgreSQL and rejecting inline `ORDER BY` for ordered-set aggregates. In [#20421](https://github.com/apache/datafusion/pull/20421), existing inline syntax was retained for backward compatibility. As @alamb [noted in that discussion](https://github.com/apache/datafusion/pull/20421#discussion_r2984167461), preserving existing syntax does not require extending it to other functions.

Currently, `APPROX_PERCENTILE_CONT` treats inline `ORDER BY` as `WITHIN GROUP`. It does not support computing a percentile of `x` while using an independent `y` to control input order. Since `APPROX_MEDIAN` is the `p = 0.5` case, adding that behavior only to `APPRO_MEDIAN` would leave the two functions inconsistent.

This PR therefore returns a clear unsupported-operation error. Supporting independent input ordering for both functions would require a separate change that also addresses compatibility with the existing APC syntax.

~~~~

<a id="pr-27256"></a>
### [#27256](https://github.com/apache/datafusion/pull/27256) fix: reject unbounded null-aware joins

已合并 · Join、聚合与执行优化

~~~~text
## Which issue does this PR close?

- Closes #27216.
- Closes https://github.com/apache/datafusion/pull/27226

## Rationale for this change

`NOT IN` queries over two unbounded inputs can return incorrect rows because converting a null-aware hash join to `SymmetricHashJoinExec` drops its NULL semantics. Projected `IN` subqueries can require the same semantics.

## What changes are included in this PR?

Return a planning error when a null-aware `HashJoinExec` would otherwise be converted to a symmetric hash join because both inputs are unbounded and emit incrementally. The error explains that `SymmetricHashJoinExec` does not support null-aware semantics. Inputs that only emit at the end retain the existing pipeline-breaking error from `SanityCheckPlan`.

## What is the testing strategy for this PR?

SQLLogicTests in `subquery.slt` cover four rejected unbounded cases: a `NOT IN` filter, `NOT IN` inside `OR`, `NOT IN` with NULLs excluded from the subquery, and projected `IN`. Additional cases verify that blocking aggregate and sort subqueries retain their pipeline-breaking errors, and that `NOT IN` with `NOT NULL` keys still executes over two unbounded inputs.

The two blocking-subquery tests fail with the earlier placement of the guard and pass with the updated conversion check. Local validation includes `subquery.slt`, the full workspace extended test suite, formatting, and `cargo clippy --all-targets --all-features -- -D warnings`.

## Are there any user-facing changes?

Affected streaming queries now return a specific planning error instead of potentially incorrect results. Bounded queries retain their existing behavior.

~~~~

<a id="pr-27285"></a>
### [#27285](https://github.com/apache/datafusion/pull/27285) perf: reuse evaluated hash join build keys

已合并 · Join、聚合与执行优化

~~~~text
## Which issue does this PR close?

Closes #26806.

## Rationale for this change

After #26793, computed integer build keys can be evaluated twice over the concatenated build batch under `NullEqualsNull`: once for the join and again just to check for nulls when selecting an `ArrayMap`.

## What changes are included in this PR?

Pass the already evaluated key arrays (`&left_values`) to `array_map_key_range`. Keep the single-key and supported-integer-type checks inside the function, using the evaluated arrays. Derive the build row count from `key.len()` inside the function instead of passing a separate `num_rows` argument. Remove the duplicate expression evaluation, row-count loop, and unused parameters.

## What is the testing strategy for this PR?

The existing 619 hash join execution tests pass. These cover NULL handling, non-integer and multiple keys, empty inputs, and map selection; no new tests are added because join behavior is unchanged. Formatting, `cargo clippy --all-targets --all-features -- -D warnings`, and the full workspace test suite with extended tests also pass.

A local example using a computed physical join key was also checked under LLDB: after entering `build_in_memory`, `BinaryExpr::evaluate` is now called once instead of twice. The example's NULL and non-NULL cases retain their results and map selection.

The existing `hash_join_semi_anti/right_semi_d100_h100/1000000` benchmark was compared with a local main baseline; Criterion reported the change within its noise threshold. This is a regression check, not a measurement of the computed-key improvement.

## Are there any user-facing changes?

No SQL result or public API changes. Avoids redundant build-key evaluation for eligible null-safe hash joins.

~~~~

<a id="pr-27420"></a>
### [#27420](https://github.com/apache/datafusion/pull/27420) chore: update rustix and clipboard-win dep

已合并 · 构建、CI 与依赖维护

~~~~text
## Which issue does this PR close?

Closes #27451.

## Rationale for this change

`cargo audit` reports an unsound `rustix 1.1.4` release ([RUSTSEC-2026-0486](https://rustsec.org/advisories/RUSTSEC-2026-0486)) and a yanked `clipboard-win 5.4.1` release.

The `rustix` issue can mark unwritten memory as initialized when extended-attribute functions receive a zero-length buffer. Updating to 1.1.6 fixes it. Updating `clipboard-win` to 5.4.3 selects a non-yanked release.

These are allowed warnings under the current audit configuration, rather than CI failures.

## What changes are included in this PR?

| Dependency | Before | After |
| --- | --- | --- |
| `rustix` | 1.1.4 | 1.1.6 |
| `clipboard-win` | 5.4.1 | 5.4.3 |

Only the two package versions and checksums in `Cargo.lock` change. Existing dependency relationships and `Cargo.toml` constraints are preserved.

## What is the testing strategy for this PR?

The existing security audit CI job covers the dependency findings. Running `bash ci/scripts/security_audit.sh` on the rebased local branch passes: neither the `rustix` nor the `clipboard-win` warning remains. The two unrelated unmaintained warnings are unchanged.

No new tests are added because this is a lockfile-only dependency update. The full local lint and extended test suites have not been completed for the rebased branch.

## Are there any user-facing changes?

Fixes the `rustix` memory-safety issue and replaces a yanked Windows clipboard dependency. No DataFusion API or configuration changes.

~~~~
