# apache/asyncband 贡献核对记录

截至 2026-12-06，Phoenix500526 在该仓库共提交 1 个 PR，已合并。按作者检索所有状态的 PR，与 GitHub 搜索结果逐项核对编号、标题、描述和合入时间。

[查看 Phoenix500526 在该仓库提交的全部 PR](https://github.com/apache/asyncband/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献与验证依据

- [#174](#pr-174) 将信号量已有的两种扣减操作改名。`Semaphore::forget` 改为 `drain_permits`，只扣除当前可用的许可并返回实际扣除数，新增 `#[must_use]` 提醒调用方检查返回值。`Semaphore::forget_exact` 改为 `reduce_permits`，立即按指定数额扣减逻辑余额；当余额不足时，后续释放的许可优先偿还差额。文档示例分别展示两种行为，并澄清了已持有许可上的 `forget` 方法。[公共 API 与用法示例](https://github.com/apache/asyncband/blob/d871591151688cb72f9c7caf85ad7dca6778bd5f/asyncband/src/semaphore/mod.rs)
- 集成测试在零许可时先将一个获取请求排队，再扣减一个许可。释放一次后，请求仍然等待；第二次释放后，请求可以完成。另将现有的等待节点回收测试和反复扣减、偿还的基准用例迁移至新名称。[队列优先级测试](https://github.com/apache/asyncband/blob/d871591151688cb72f9c7caf85ad7dca6778bd5f/tests-integration/tests/semaphore_test.rs) · [基准用例](https://github.com/apache/asyncband/blob/d871591151688cb72f9c7caf85ad7dca6778bd5f/benchmarks/semaphore.rs)
- 上游 CI 中，Ubuntu、macOS 和 Windows 上的 Rust 1.86.0 与 stable 共六个测试任务，以及基准任务，均通过。[上游 CI](https://github.com/apache/asyncband/actions/runs/32582220703)

## 全部 PR 原始描述

<a id="pr-174"></a>
### [#174](https://github.com/apache/asyncband/pull/174) refactor(semaphore): replace forget APIs

已合并 · 2026-08-22 · [合入版本](https://github.com/apache/asyncband/commit/d871591151688cb72f9c7caf85ad7dca6778bd5f)

~~~~text
The old names hid the difference between bounded draining and exact logical balance reduction. Distinct names make both contracts explicit.

CLOSES #171
~~~~
