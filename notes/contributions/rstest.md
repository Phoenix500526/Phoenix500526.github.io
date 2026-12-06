# la10736/rstest 贡献核对记录

截至 2026-12-06，Phoenix500526 共提交 3 个 PR，其中 2 个已合并，1 个关闭未合并。已对照仓库全状态 PR 列表、公开投稿搜索结果及合入差异。

[查看 Phoenix500526 提交给 rstest 的全部 PR](https://github.com/la10736/rstest/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献与验证依据

- [#363](#pr-363) 修复生成的测试包装代码和 `#[trace]` 引发的 Clippy 误报。当 `#[case]` 通过 `_marker` 等参数提供泛型类型时，测试正文可以不使用该参数，但宏仍须读取它。修复让 Clippy 将这次读取归于宏展开。CI 对开启 trace 的泛型参数化用例单独运行 Clippy，并禁止 `used_underscore_binding`。[回归测试](https://github.com/la10736/rstest/blob/45e8c48a07c7e030b739cf29d0f5b6904ce3e14e/rstest/tests/used_underscore_binding.rs)
- [#366](#pr-366) 清理工作区中的 Clippy 警告，主要涉及测试代码。PR 原文记录工作区全特性测试 840 项通过、3 项忽略。严格 Clippy 的两组特性配置是在同时应用 #370 后验证的。

## 关闭未合并的投稿

- [#365](#pr-365) 提议对 `pin!` 的导入加上与异步超时实现一致的特性条件，避免关闭 `async-timeout` 后出现未使用导入的警告。

## 全部 PR 原始描述

<a id="pr-363"></a>
### [#363](https://github.com/la10736/rstest/pull/363) Fix used_underscore_binding in rstest wrappers

已合并 · 2026-11-29 · [合入版本](https://github.com/la10736/rstest/commit/45e8c48a07c7e030b739cf29d0f5b6904ce3e14e)

~~~~text
## Problem

A `#[case]` value can supply a generic type while the test body leaves the corresponding `_marker` parameter unused. The wrapper still has to pass the value to the test. It copies the parameter's source span to that generated read, so Clippy reports `used_underscore_binding` at the test signature.

## Fix

Clippy skips reads from external macro expansions for `used_underscore_binding`. For parameters with a single leading underscore, the wrapper and `#[trace]` pass the generated read through a helper macro. The helper re-emits the identifier with its `call_site` span, so the read still resolves to the same local binding and Clippy recognizes it as macro-generated. A hygienic `$crate` path resolves the helper in the exact instance of `rstest_macros` that generated the wrapper.

## Testing

- Reproduced #362 with `#![forbid(clippy::used_underscore_binding)]`. Clippy passes with the fix, and all five cases run.
- All 538 `rstest_macros` unit tests pass.
- Workspace Clippy and formatting checks pass.

Closes #362

~~~~

<a id="pr-365"></a>
### [#365](https://github.com/la10736/rstest/pull/365) Fix unused pin import when async-timeout is disabled

已关闭未合并 · 2026-11-24

~~~~text
Both `pin!` calls are in the async timeout implementation. When `async-timeout` is disabled, the unconditional import triggers an unused import warning. Move `pin::pin` into the existing import gated by `async-timeout`.

## Testing

- Clippy with `-D unused_imports` passes with default features enabled and with `--no-default-features`.
- All 11 timeout tests pass.

Closes #364

~~~~

<a id="pr-366"></a>
### [#366](https://github.com/la10736/rstest/pull/366) Fix Clippy warnings across the workspace

已合并 · 2026-11-29 · [合入版本](https://github.com/la10736/rstest/commit/1a176998c794327f983ac781b0bc4d07ff743c56)

~~~~text
## Changes

Fix Clippy warnings across the Cargo workspace, most of which come from test code.

## Verification

- Strict Clippy on Rust 1.97 and 1.100 for all workspace targets, with `--all-features` and `--no-default-features` after applying #370
- `cargo test --workspace --all-features` reported 840 passing tests and 3 ignored
- `cargo fmt --all -- --check`

~~~~
