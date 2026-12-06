# apache/datasketches-rust 贡献核对记录

截至 2026-12-06，Phoenix500526 共提交 3 个 PR，其中 2 个已合并，1 个关闭未合并。核对 GitHub 的全状态 PR 列表、作者搜索结果、文件差异与上游 CI 记录。以下按编号保存原标题与原始描述。

[查看 Phoenix500526 在该仓库提交的全部 PR](https://github.com/apache/datasketches-rust/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献与验证依据

- [#159](#pr-159)　**简化 CPC 和 HLL 的逆幂计算。** 删除 256 项浮点查找表，通过构造 `f64` 的指数位直接得到 2 的负整数次幂，供 CPC 和 HLL 的估计逻辑共用。合入版本的单元测试按 0 至 255 遍历全部指数，与 `2f64.powf(-i)` 的结果逐项比较。[实现与单元测试](https://github.com/apache/datasketches-rust/blob/3668658f3d0a415f4ee157cf769c8db024364603/datasketches/src/common/inv_pow2.rs) · [上游 CI](https://github.com/apache/datasketches-rust/actions/runs/30009576171)
- [#160](#pr-160)　**复用跨语言序列化样本。** 更改 Python 脚本，从 `apache/datasketches-tck` 的 main 分支下载 Java 和 C++ 已生成的 `.sk` 文件，保留按语言下载的选项，并更新贡献指南。CI 移除了 Java 安装步骤，无需为准备样本而构建 Java 和 C++ 仓库。Ubuntu、macOS 和 Windows 上的 Rust 1.86.0 与 stable 六个测试任务均通过。[样本下载脚本](https://github.com/apache/datasketches-rust/blob/4dec1541c3387a2975487e7ee88d84f5e47b9857/tools/generate_serialization_test_data.py) · [上游 CI](https://github.com/apache/datasketches-rust/actions/runs/30103564131)

## 关闭未合并的投稿

- [#273](#pr-273) 提议统一 T-Digest、KLL 和 REQ 对空 sketch 与无效查询参数的处理。维护者在关闭讨论中指出由 [#295](https://github.com/apache/datasketches-rust/pull/295) 取代。后者由 tisonkun 提交并合入，个人卡片仅展示上面两个已合并 PR 的工作。

## 全部 PR 原始描述

<a id="pr-159"></a>
### [#159](https://github.com/apache/datasketches-rust/pull/159) refactor(common): compute inverse powers inline

已合并 · 2026-07-23 · [合入版本](https://github.com/apache/datasketches-rust/commit/3668658f3d0a415f4ee157cf769c8db024364603)

~~~~text
Closes #157
~~~~

<a id="pr-160"></a>
### [#160](https://github.com/apache/datasketches-rust/pull/160) ci: download snapshots from apache/dataSketches-tck

已合并 · 2026-07-24 · [合入版本](https://github.com/apache/datasketches-rust/commit/4dec1541c3387a2975487e7ee88d84f5e47b9857)

~~~~text
This avoids rebuilding Java and C++ in every CI job.

CLOSES #54
~~~~

<a id="pr-273"></a>
### [#273](https://github.com/apache/datasketches-rust/pull/273) fix: unify sketch query semantics

已关闭未合并 · 2026-10-20

~~~~text
Distinguish valid empty sketches from invalid query arguments across T-Digest, KLL, and REQ without changing deserialization errors.

CLOSES #266
~~~~
