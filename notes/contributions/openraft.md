# databendlabs/openraft 贡献核对记录

截至 2026-12-06，Phoenix500526 向该仓库提交了 104 个 PR，其中 99 个已合并，5 个关闭未合并，0 个仍开放。按目标仓库与作者分页获取 PR，再与仓库 PR 列表逐条核对编号、标题、正文和状态。

[在 GitHub 查看 Phoenix500526 提交给 OpenRaft 的全部 PR](https://github.com/databendlabs/openraft/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献索引

每条按主要工作归入一个主题。编号可跳至原始描述。

- **选举、复制与成员变更**　[#2079](#pr-2079)、[#2086](#pr-2086)、[#2089](#pr-2089)、[#2098](#pr-2098)、[#2107](#pr-2107)、[#2110](#pr-2110)、[#2112](#pr-2112)、[#2115](#pr-2115)、[#2121](#pr-2121)、[#2124](#pr-2124)、[#2128](#pr-2128)、[#2129](#pr-2129)、[#2196](#pr-2196)、[#2198](#pr-2198)、[#2200](#pr-2200)、[#2206](#pr-2206)、[#2207](#pr-2207)

- **存储、快照与 KV 示例**　[#1133](#pr-1133)、[#1842](#pr-1842)、[#1848](#pr-1848)、[#1915](#pr-1915)、[#1936](#pr-1936)、[#2185](#pr-2185)、[#2187](#pr-2187)、[#2188](#pr-2188)

- **Jepsen 工作负载、判定与 CI**　[#1843](#pr-1843)、[#1855](#pr-1855)、[#1908](#pr-1908)、[#1911](#pr-1911)、[#1913](#pr-1913)、[#1921](#pr-1921)、[#1926](#pr-1926)、[#1927](#pr-1927)、[#1928](#pr-1928)、[#1929](#pr-1929)、[#1943](#pr-1943)、[#1954](#pr-1954)、[#1955](#pr-1955)、[#1962](#pr-1962)、[#1971](#pr-1971)、[#1972](#pr-1972)、[#1978](#pr-1978)、[#1980](#pr-1980)、[#2006](#pr-2006)、[#2012](#pr-2012)、[#2014](#pr-2014)、[#2016](#pr-2016)、[#2018](#pr-2018)、[#2020](#pr-2020)、[#2023](#pr-2023)、[#2193](#pr-2193)

- **故障注入、客户端切换与恢复验证**　[#1858](#pr-1858)、[#1870](#pr-1870)、[#1879](#pr-1879)、[#1904](#pr-1904)、[#1917](#pr-1917)、[#1919](#pr-1919)、[#1942](#pr-1942)、[#1956](#pr-1956)、[#1966](#pr-1966)、[#1977](#pr-1977)、[#1982](#pr-1982)、[#1985](#pr-1985)、[#2030](#pr-2030)、[#2032](#pr-2032)、[#2034](#pr-2034)、[#2037](#pr-2037)、[#2042](#pr-2042)、[#2052](#pr-2052)、[#2053](#pr-2053)、[#2055](#pr-2055)、[#2060](#pr-2060)、[#2065](#pr-2065)、[#2081](#pr-2081)、[#2102](#pr-2102)、[#2189](#pr-2189)、[#2191](#pr-2191)

- **工程维护、构建、文档与测试清理**　[#1132](#pr-1132)、[#1136](#pr-1136)、[#1354](#pr-1354)、[#1358](#pr-1358)、[#1359](#pr-1359)、[#1837](#pr-1837)、[#1844](#pr-1844)、[#1849](#pr-1849)、[#1860](#pr-1860)、[#1867](#pr-1867)、[#1939](#pr-1939)、[#2038](#pr-2038)、[#2040](#pr-2040)、[#2094](#pr-2094)、[#2119](#pr-2119)、[#2136](#pr-2136)、[#2164](#pr-2164)、[#2165](#pr-2165)、[#2201](#pr-2201)、[#2203](#pr-2203)、[#2209](#pr-2209)、[#2210](#pr-2210)

## 已合并成果与验证依据

- **部分网络分区中的选举停滞。** #2079 建立五投票节点的活性场景。#2086 补记复制冲突和部分成功响应反映的 leader 活动。#2089 加入可选的失去 quorum 后暂停常规流量并定期探测的机制。该 PR 记录的独立 Jepsen 验证中，关闭机制时分区内没有成功写入；探测间隔设为 700 ms 时，连通多数派在分区持续期间选出新 leader 并恢复写入。网络愈合后五个投票节点恢复，线性一致性检查通过。

- **成员移除与恢复。** #2098 允许仍属于已提交配置的节点在最终移除配置尚未提交时竞选，选举 quorum 仍按生效配置计算。#2124 验证崩溃重启后能提交最终配置并读回旧值。#2196 修复已被移除但仍在领导的节点发起下一次变更时的 debug 断言。#2200、#2207 覆盖连续缩容；只有指定不自动退位策略且至少五节点时才强制要求完成两次缩容。

- **Jepsen 检查什么。** 从 Docker 冒烟测试扩展到带版本的 CAS、多寄存器逐 key 线性一致性检查和恢复后读回。将工作负载错误、故障注入结果不确定、测试框架失效分别记录，避免没有有效流量或测试中断时仍然报通过。引入影响 Jepsen 的 PR 检查及 Rust 测试应用 CI。见 #1843、#1848、#1855、#1911、#1926、#1943、#1962、#1971、#2006 至 #2020 的已合并记录。

- **故障覆盖。** 增加网络分区、进程终止与暂停、成员增减、包延迟或丢失、节点时钟偏移和组合故障。#2112 的第二种五节点拓扑还要求启用 pre-vote 时保持原有 leader 与任期，持续写入并在愈合后追平。#2189、#2191 修复暂停期间客户端切换及过短 CI 窗口造成的覆盖缺口。

- **存储与快照。** #2187 将 Jepsen 接到共享 RocksDB 状态机和 checkpoint 流程；#2188 修复相对路径下启动清理误删活动数据库，新增写入并创建快照的回归测试。#2185 在 OpenDAL 示例中持锁比较日志 ID，防止旧快照上传晚完成后覆盖新快照。该 PR 描述记录了本地回归测试，其测试文件未随 PR 合并。

- **示例与工程维护。** #1133 补充多节点启动示例，#2107 接入示例的 pre-vote RPC，#2094 增加独立 feature 构建检查，#2164 自动刷新贡献者信息。

## 全部 PR 原始描述

按编号排列，保留 GitHub 标题、状态和完整描述。关闭未合并的条目仅用于核对。

<a id="pr-1132"></a>
### [#1132](https://github.com/databendlabs/openraft/pull/1132) Chore: adjust the comment of VecProgress::update_with method

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->


This PR only modifies the comment of the VecProgress::update_with method to make it easier to understand.

**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/datafuselabs/openraft/1132)
<!-- Reviewable:end -->

~~~~

<a id="pr-1133"></a>
### [#1133](https://github.com/databendlabs/openraft/pull/1133) Example: add initialize multi nodes cluster for raft-kv-memstore

已合并 · 存储、快照与 KV 示例

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Add a multi-nodes cluster initialization example in raft-kv-memstore.


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/datafuselabs/openraft/1133)
<!-- Reviewable:end -->

~~~~

<a id="pr-1136"></a>
### [#1136](https://github.com/databendlabs/openraft/pull/1136) Refactor: remove some duplicated code in append_memvership_test.rs

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

There is no need to execute `eng.state.server_state = ServerState::Leader` and `eng.state.vote = UTime::new(TokioInstant::now(), Vote::new_committed(2, 2))` since the eng has already done so. 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/datafuselabs/openraft/1136)
<!-- Reviewable:end -->

~~~~

<a id="pr-1354"></a>
### [#1354](https://github.com/databendlabs/openraft/pull/1354) doc: correct a typo in the raft-essentials.md

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

correct a typo in the raft-essentials.md


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1354)
<!-- Reviewable:end -->

~~~~

<a id="pr-1356"></a>
### [#1356](https://github.com/databendlabs/openraft/pull/1356) refactor: remove implicit `Send` trait bound from the `add_async_trait` macro

已关闭未合并

~~~~text
Remove implicit `Send` trait bound from the `add_async_trait` macro. It's better to require explicit `Send`/`Sync` declarations for async traits from the trait designer's own.


<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1356)
<!-- Reviewable:end -->

~~~~

<a id="pr-1358"></a>
### [#1358](https://github.com/databendlabs/openraft/pull/1358) doc: remove some unused links in relevant docs

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

This pr includes three modifications:
1. Fix indentation in some docs, like `log_pointers.md` and `snapshot_replication.md`.
2. Remove some unused link definitions (e.g., `Adapter` in `architecture.md`)
3. Update some stale or incorrect link definitions (e.g., `RaftNetwork::full_snapshot` to `RaftNetworkV2::full_snapshot`).

**Checklist**

- [ ] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [ ] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1358)
<!-- Reviewable:end -->

~~~~

<a id="pr-1359"></a>
### [#1359](https://github.com/databendlabs/openraft/pull/1359) CI: make clippy happy

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

This pr adds the `#allow[(clippy::uninlined_format_args)]` in the `lib.rs` and modifies `last()` to `next_back()`. 

FYI: https://rust-lang.github.io/rust-clippy/master/index.html#double_ended_iterator_last


**Checklist**

- [ ] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [ ] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1359)
<!-- Reviewable:end -->

~~~~

<a id="pr-1837"></a>
### [#1837](https://github.com/databendlabs/openraft/pull/1837) chore: add symlink for CLAUDE.md

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->
Add AGENTS.md as a symlink to CLAUDE.md so codex won't ask to migrate CLAUDE.md to AGENTS.md. 



**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1837)
<!-- Reviewable:end -->

~~~~

<a id="pr-1842"></a>
### [#1842](https://github.com/databendlabs/openraft/pull/1842) examples(rocksdb): add data-dir option

已合并 · 存储、快照与 KV 示例

~~~~text

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Jepsen needs explicit control over each node's RocksDB state directory so setup can remove old state while restart tests can preserve it. Deriving the path from api_addr makes the harness depend on example-specific naming and changes the storage path when addresses vary.

Keeping the old api_addr.db default preserves existing scripts while allowing tests to pass stable per-node data dirs.


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1842)
<!-- Reviewable:end -->

~~~~

<a id="pr-1843"></a>
### [#1843](https://github.com/databendlabs/openraft/pull/1843) test(jepsen): add Docker smoke harness

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
It adds a `jepsen/` Clojure/Leiningen project inside the OpenRaft repo and sets up a Docker-based Jepsen smoke harness for the `raft-kv-rocksdb` example.

The Docker topology has one Jepsen control node and three OpenRaft db nodes. The node image builds the RocksDB KV example with a Linux multi-stage build, then runs `raft-key-value-rocks` on each db node. The control node uses Jepsen to start the cluster, bootstrap membership, and drive a small client workload.

The initial workload writes one key/value pair and reads it back to verify that the three-node OpenRaft cluster is running and serving requests.

Refs #1597

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1843)
<!-- Reviewable:end -->

~~~~

<a id="pr-1844"></a>
### [#1844](https://github.com/databendlabs/openraft/pull/1844) chore: silence lint recipe comments

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

This PR hides internal Makefile comments from the `make lint` output.

The `lint` recipe has a few comments explaining why `unused_crate_dependencies` is only checked for the lib target. Because those comments were written as recipe lines, `make lint` printed them during normal runs. Prefixing them with `@#` keeps the explanation in the Makefile without adding noise to the command output.


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1844)
<!-- Reviewable:end -->

~~~~

<a id="pr-1845"></a>
### [#1845](https://github.com/databendlabs/openraft/pull/1845) refactor: map API errors to status in app-http

已关闭未合并

~~~~text
This PR maps OpenRaft app-http API errors to HTTP status codes.

The app-http server used to return `200 OK` whenever it could serialize the handler response, even when the response body was `Result::Err`. That forced external clients to parse the JSON body before they could tell whether an API
request had failed.

This change keeps the existing `Ok` / `Err` JSON response shape, but derives the HTTP status from the response value:

- `Ok(_)` returns `200 OK`
- redirect-to-leader and quorum errors return `503 Service Unavailable`
- invalid membership requests return `400 Bad Request`
- conflicting cluster operations return `409 Conflict`

This makes the example APIs easier to use from black-box clients such as Jepsen, where HTTP status should match the request outcome.

Refs #1597


<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1845)
<!-- Reviewable:end -->

~~~~

<a id="pr-1848"></a>
### [#1848](https://github.com/databendlabs/openraft/pull/1848) Support versioned-based CAS in examples

已合并 · 存储、快照与 KV 示例

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

This PR adds version-based CAS support to the KV examples:

- Uses the applied Raft log index as the version of each updated value.
- Returns `VersionedValue` from both write and read operations.
- Adds `CompareAndSet` to the existing `/write` API. CAS compares the   expected version atomically during state-machine apply, preventing ABA   issues.

For `rocksstore`, writes in a `WriteBatch` are not visible through RocksDB until the batch is committed. A temporary `pending_values` map ensures that CAS operations can observe earlier updates from the same apply batch.

Closes #1847 

**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1848)
<!-- Reviewable:end -->

~~~~

<a id="pr-1849"></a>
### [#1849](https://github.com/databendlabs/openraft/pull/1849) fix: lint all standalone crates

已合并 · 工程维护、构建、文档与测试清理

~~~~text
The hand-maintained lint list skipped standalone crates. Local checks could therefore miss formatting and Clippy failures caught by CI.

Include every standalone crate and resolve the warnings exposed by the expanded checks.

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1849)
<!-- Reviewable:end -->

~~~~

<a id="pr-1855"></a>
### [#1855](https://github.com/databendlabs/openraft/pull/1855) test(jepsen): add error-aware CAS workload

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!
-->
Part of #1597.

## Summary

This PR extends the initial OpenRaft Jepsen infrastructure with:

- A concurrent read/write/CAS workload targeting `raft-kv-rocksdb`.
- A Knossos CAS-register checker for linearizability.
- Leader-aware request routing.
- Operation-aware client error handling.
- Unit tests for leader routing and the main error classifications.

The workload operates on one versioned key. It performs an initial seed write, runs an equal mix of linearizable reads, writes, and CAS operations, and finishes with a final read.

## Error model

Jepsen distinguishes between operation outcomes:

- `:fail`: the operation definitely did not take effect. This does not by itself make the whole test invalid.
- `:info`: the operation may have taken effect, but the client could not determine its result. The checker must consider both possibilities.
- Unexpected protocol or harness errors are marked with `:unexpected?`. A separate checker makes the test invalid if any such errors occur.

Knossos history contains only logical string values. OpenRaft versions are kept as client-side `:expected-version` request metadata for CAS and are not exposed to the model.

## Leader routing

Each client maintains a cached leader endpoint.

`ForwardToLeader` and connection-establishment failures are safe to retry because the request was not applied by the contacted node. The client follows the advertised leader when available; otherwise, it searches the remaining nodes. Each endpoint is attempted at most once per logical operation.

Errors that may occur after sending a request are not retried. Retrying an indeterminate write or CAS could execute the mutation twice or turn a successful CAS into an apparent version mismatch.

## Handled outcomes

| Outcome | Retry | Jepsen result | Reason |
|---|---|---|---|
| Successful read/write/CAS | No | `:ok` | History records logical values only; versions remain client-side request metadata |
| CAS version mismatch | No | `:fail :version-mismatch` | The CAS definitely did not modify the key |
| `ForwardToLeader` | Yes | `:fail :not-leader` if routing is exhausted | A follower rejected the request before applying it |
| Connect failure or connect timeout | Yes | `:fail :unreachable` if all nodes fail | No connection was established |
| Request timeout | No | Mutation: `:info`; read: `:fail` | A mutation may have committed before its response was lost |
| Other HTTP I/O error | No | Mutation: `:info`; read: `:fail` | The point of failure is unknown |
| HTTP 4xx | No | `:fail`, unexpected | The request was rejected before application handling |
| HTTP non-4xx error | No | Mutation: `:info`; read: `:fail`; unexpected | A mutation may have completed before response generation failed |
| Invalid response JSON | No | Mutation: `:info`; read: `:fail`; unexpected | The response cannot determine the operation result |
| `QuorumNotEnough` | No | `:fail :quorum-not-enough` | The linearizable read was rejected |
| Unknown OpenRaft error | No | Mutation: `:info`; read: `:fail`; unexpected | Its application semantics are not known |
| Thread interruption | No | Rethrown | This is a Jepsen control signal, not an operation result |

## HTTP and OpenRaft errors

This PR does not change `app-http` status-code behavior.

The example API is RPC over HTTP. Transport and request-processing failures use non-200 HTTP statuses. A successfully processed RPC returns HTTP 200, and its body contains either `Ok` or `Err`.

The client therefore checks both layers:

1. HTTP status and transport failures.
2. The serialized OpenRaft `Result` in the response body.

## Errors not specifically handled yet

- `InitializeError` is only possible during cluster bootstrap. Bootstrap runs before workload history starts, so these errors are thrown and abort setup instead of being classified as `:fail` or `:info`.
- `ChangeMembershipError` variants are not classified individually because this workload keeps membership fixed. Membership grow/shrink will require its own nemesis and operation-specific policy.
- `FollowerReadError` is not used because the workload only performs linearizable reads.
- Valid JSON outside the expected `Ok`/`Err` response format is not strictly schema-validated. The selected endpoints currently have a stable Rust `Result` response contract.
- Individual handling is not provided for every possible Java HTTP exception. Unknown failures use the conservative fallback and invalidate the test.
- Network partitions, process crashes, and restarts are not introduced by this PR. Those nemeses will exercise these error paths against real faults in follow-up work.

## Verification

Verified on commit `51366e9c`:

- `lein test`: 10 tests, 47 assertions, 0 failures and 0 errors.
- Full Docker Jepsen test: valid.
- 571 operations: 562 successful, 9 expected CAS version mismatches, and 0 indeterminate operations.
- Knossos linearizability checker: valid.
- Unexpected error checker: valid, with 0 unexpected errors.

**Checklist**

- [x] Updated guide with pertinent info.
- [x] Squashed commits into logical changes.
- [x] Added and ran unit tests.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1855)
<!-- Reviewable:end -->
~~~~

<a id="pr-1858"></a>
### [#1858](https://github.com/databendlabs/openraft/pull/1858) Jepsen: add network partition nemesis

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Part of #1597, based on #1855

## Summary

This PR adds a Jepsen network partition nemesis on top of the
error-aware CAS workload introduced by #1855.

It exercises two partition scenarios:

- The current leader remains in the majority component.
- The current leader is isolated in the minority component.

Ordinary read, write, and CAS traffic continues while the partition is
active and while the network is healing. After the final heal, the test
waits for every node to agree on a leader and performs a final write and
read to verify recovery.

## Design

The partition layout is calculated from the current test nodes rather
than assuming a fixed three-node topology. A partition test requires at
least three nodes.

Before each partition, the nemesis reads metrics from every node and
requires:

- Every node to report the same leader ID.
- Exactly one node to report the `Leader` state.
- All other nodes to be in a ready state.
- The reported leader ID to match the node in the `Leader` state.

The partition schedule alternates between:

1. Leader in the majority for 10 seconds.
2. Heal the network.
3. Leader in the minority for 10 seconds.
4. Heal the network.

Jepsen's partitioner applies the network rules. Docker nodes receive the
`NET_ADMIN` capability required to manage those rules.

## Client behavior during partitions

A leader isolated in the minority may remain reachable through its HTTP
endpoint while being unable to commit through Raft.

The client therefore:

- Safely retries `ForwardToLeader` and connection-establishment
  failures on another node.
- Allows side-effect-free reads to retry request timeouts, transport
  errors, and `QuorumNotEnough`.
- Does not retry writes or CAS operations after ambiguous failures,
  because the mutation may already have committed.
- Moves the next operation to another endpoint after an ambiguous
  leader-related failure, preventing workers from remaining pinned to
  an obsolete leader.

## Checking

The existing Knossos CAS-register checker continues to validate
linearizability.

An additional checker verifies that:

- Both partition modes occurred.
- The final healed cluster elected and agreed on a leader.

The final write/read phase also verifies that the recovered cluster can
serve client operations.

## Scope

This PR covers one network partition at a time. It does not yet combine
partitions with process crashes, restarts, membership changes, or clock
faults.

## Verification

- `lein test`: 17 tests, 71 assertions, 0 failures.
- Full Docker Jepsen test: valid.
- Both partition modes observed.
- Cluster recovery confirmed.
- Knossos linearizability checker: valid.
- Unexpected error checker: valid with 0 unexpected errors.


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1858)
<!-- Reviewable:end -->

~~~~

<a id="pr-1860"></a>
### [#1860](https://github.com/databendlabs/openraft/pull/1860) ci: use repository Rust toolchain

已合并 · 工程维护、构建、文档与测试清理

~~~~text

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Closes: #1859




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1860)
<!-- Reviewable:end -->

~~~~

<a id="pr-1867"></a>
### [#1867](https://github.com/databendlabs/openraft/pull/1867) chore: remove the duplicated line in Makefile

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Remove a duplicated line in Makefile. 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1867)
<!-- Reviewable:end -->

~~~~

<a id="pr-1870"></a>
### [#1870](https://github.com/databendlabs/openraft/pull/1870) feat: add process nemesis

已合并 · 故障注入、客户端切换与恢复验证

~~~~text

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Part of #1597.

## Summary

This PR adds a quorum-aware process nemesis to the OpenRaft Jepsen test suite.

The nemesis exercises two process failure scenarios:

- `leader-survives`: stop one or more followers while keeping the current leader alive.
- `leader-killed`: stop a quorum-safe set of voters containing the current leader and require the surviving voters to elect a new leader.

Normal read, write, and CAS traffic continues while processes are stopped, restarted, and the cluster is recovering. The existing Knossos checker continues to verify linearizability throughout these failures.

## Quorum-aware fault selection

The process nemesis does not derive fault limits from the number of configured Jepsen nodes. Instead, it reads OpenRaft’s effective voter configurations from metrics.

OpenRaft node IDs are mapped to Jepsen node names, and a shared quorum helper enumerates the sets that contain a majority of every voter configuration.

A fault set is eligible only when:

- it is non-empty;
- removing it leaves a valid quorum;
- it satisfies the requested leader mode.

This means:

- a three-voter cluster may lose one voter;
- a five-voter cluster may lose one or two voters;
- a joint membership must retain a majority of every voter configuration.

The same quorum helper is now also used by the partition nemesis, replacing its previous node-count-based majority calculation.

## Process nemesis lifecycle

Before injecting a process failure, the nemesis waits for the cluster to agree on a leader and reads the current voter configuration.

It then runs the following cycle:

1. Keep the cluster healthy for 5 seconds.
2. Stop a quorum-safe voter set that excludes the leader.
3. Keep those processes unavailable for 10 seconds.
4. Restart the exact same processes.
5. Wait for the cluster to recover.
6. Keep the cluster healthy for another 5 seconds.
7. Stop a quorum-safe voter set containing the leader.
8. Keep those processes unavailable for 10 seconds.
9. Restart the exact same processes.
10. Wait for the cluster to recover.

The selected disruption is stored by the nemesis so that the restart operation always targets the processes stopped by the preceding kill operation. Overlapping process failures are rejected.

The final generator also restarts any remaining stopped processes and waits until every node agrees on a leader.

## Validation

A dedicated checker verifies that:

- the `leader-survives` scenario occurred;
- the `leader-killed` scenario occurred;
- the cluster successfully recovered.

The existing workload checker independently verifies that the read, write, and CAS history remains linearizable.

Unit tests cover:

- stable-membership quorum enumeration;
- joint-membership quorum enumeration;
- fault sets whose survivors retain a quorum;
- mapping OpenRaft voter IDs to Jepsen node names;
- selecting process targets for both leader modes;
- restarting the exact process set previously stopped;
- process nemesis coverage and recovery requirements;
- the partition nemesis using the shared quorum definition.

## CLI and CI

The Jepsen CLI now accepts:

```text
--nemesis partition
--nemesis process
```

The partition nemesis remains the default.

The process nemesis can be run locally with:

```bash
make -C jepsen jepsen NEMESIS=process
```

The Jepsen GitHub Actions workflow now runs `partition` and `process` as separate matrix jobs. Matrix fail-fast is disabled so that one nemesis failure does not prevent the other from completing, and failure artifacts are named by nemesis type.

## Documentation

The Jepsen README now documents:

- the new process nemesis;
- how to run it locally;
- its quorum-aware target selection;
- its leader and follower failure coverage.

## Current scope

This PR intentionally does not cover:

- removing enough voters to lose quorum;
- combining process failures with network partitions;
- concurrent membership changes;
- clock manipulation;
- disk corruption or persistent data loss.

The current node-name-to-OpenRaft-ID conversion still relies on the configured node order. An explicit mapping should be introduced before adding membership-change nemeses.



**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1870)
<!-- Reviewable:end -->

~~~~

<a id="pr-1879"></a>
### [#1879](https://github.com/databendlabs/openraft/pull/1879) fix: track partition nemesis recovery state

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
Partition recovery was treated as a historical boolean, which could not distinguish a confirmed timeout from an indeterminate heal. Track the lifecycle state so the harness reports each result accurately.

Closes #1878

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1879)
<!-- Reviewable:end -->

~~~~

<a id="pr-1904"></a>
### [#1904](https://github.com/databendlabs/openraft/pull/1904) Add jepsen membership nemesis

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Closes #1903 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1904)
<!-- Reviewable:end -->

~~~~

<a id="pr-1908"></a>
### [#1908](https://github.com/databendlabs/openraft/pull/1908) Refactor Jepsen to own its test application

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

## Summary

This PR gives the Jepsen harness its own dedicated RocksDB-backed OpenRaft
application.

The new application lives under `jepsen/openraft-test-app` and uses each
Jepsen container hostname, such as `n1`, directly as its OpenRaft node ID.

## Motivation

The existing `raft-kv-rocksdb` example uses numeric node IDs, while Jepsen
identifies nodes by container hostnames. This previously required the Jepsen
harness to:

- Restrict node names to the `n<ID>` format.
- Derive numeric OpenRaft node IDs from node names.
- Maintain explicit mappings between the two identity spaces.
- Convert membership observations back to Jepsen node names.

Changing the general-purpose example solely for Jepsen would introduce
test-specific requirements into an unrelated example. A dedicated application
keeps those requirements local to the Jepsen harness.

## Changes

- Add `jepsen/openraft-test-app`, derived from the RocksDB KV example.
- Use `String` as the application's OpenRaft node ID type.
- Use container hostnames directly for bootstrap, learner addition, and
  membership changes.
- Remove Jepsen's numeric node ID derivation and conversion logic.
- Update cluster and membership tests to use string node IDs.
- Build and run the dedicated application in the Jepsen node image.
- Exclude the application from the root Cargo workspace.
- Document the new Jepsen project structure and node identity model.
- Add `make -C jepsen lint` for Rust and Clojure checks:
  - `cargo fmt --check`
  - `cargo clippy`
  - `clj-kondo`
  - `cljfmt check`

The existing `raft-kv-rocksdb` example remains unchanged.

## Verification

- `make -C jepsen lint`
- `make -C jepsen jepsen NEMESIS=membership`

Closes #1906


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1908)
<!-- Reviewable:end -->

~~~~

<a id="pr-1911"></a>
### [#1911](https://github.com/databendlabs/openraft/pull/1911) fix: reject jepsen vacuous test results

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
Successful bootstrap and final operations could make a Jepsen run appear valid even when all main-phase traffic failed under a nemesis.

Track operation outcomes by phase and return unknown unless main-phase reads, writes, and CAS operations each succeed.

Closes #1910

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1911)
<!-- Reviewable:end -->

~~~~

<a id="pr-1913"></a>
### [#1913](https://github.com/databendlabs/openraft/pull/1913) test: improve Jepsen failure diagnostics

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

## Summary

- report unhandled worker, client, and Nemesis exceptions in checker results
- fail a run when OpenRaft logs contain Rust panic or fatal runtime messages
- generate and record a random seed for every Jepsen run
- allow a recorded seed to be reused through `--seed` or `SEED`
- document the limits of seed-based reproduction

## Motivation

A Jepsen run could previously appear valid while background exceptions or
node crashes were overlooked.

Random fault choices were also difficult to investigate because the seed used
by `jepsen.random` was not recorded. Preserving it makes failed runs easier to
analyze and allows similar fault selections to be exercised again.

The history remains the authoritative record of a run. Reusing a seed does not
fully reproduce concurrent scheduling, network timing, elections, or client
generator timing.

## Verification

- added tests for generated and explicitly supplied seeds
- added tests for applying the recorded seed to `jepsen.random`
- added tests for unhandled-exception reporting
- added tests for panic and fatal-runtime log matching
- passed Clojure formatting and lint checks

## Dependency

This PR is based on #1911 and should be reviewed after that PR.



**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1913)
<!-- Reviewable:end -->

~~~~

<a id="pr-1915"></a>
### [#1915](https://github.com/databendlabs/openraft/pull/1915) test: configure snapshot pressure

已合并 · 存储、快照与 KV 示例

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

The default OpenRaft threshold is too high for short Jepsen runs. Use a lower configurable threshold so ordinary writes exercise snapshots.
    
Closes #1914

Based on #1913 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1915)
<!-- Reviewable:end -->

~~~~

<a id="pr-1917"></a>
### [#1917](https://github.com/databendlabs/openraft/pull/1917) Jepsen: add a pause/resume nemesis

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Closes #1916 
Based on #1915 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1917)
<!-- Reviewable:end -->

~~~~

<a id="pr-1919"></a>
### [#1919](https://github.com/databendlabs/openraft/pull/1919) Add a Jepsen chaos mode for overlapping faults

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Closes #1918 

Based on #1917 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1919)
<!-- Reviewable:end -->

~~~~

<a id="pr-1921"></a>
### [#1921](https://github.com/databendlabs/openraft/pull/1921) Make Jepsen node panic detection reliable

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Closes #1920 
Based on #1919 

**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1921)
<!-- Reviewable:end -->

~~~~

<a id="pr-1926"></a>
### [#1926](https://github.com/databendlabs/openraft/pull/1926) ci: check Jepsen changes on pull requests

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
Jepsen harness changes were only exercised after they reached main. Run the cheap lint and unit-test checks on affected pull requests so failures are reported before merge.

CLOSES #1922

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1926)
<!-- Reviewable:end -->

~~~~

<a id="pr-1927"></a>
### [#1927](https://github.com/databendlabs/openraft/pull/1927) test: declare the tools.cli dependency

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
The CLI tests require tools.cli directly but previously received it only through Jepsen. Pin the currently resolved version so Jepsen dependency changes cannot silently remove it.

CLOSES #1925

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [ ] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [ ] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1927)
<!-- Reviewable:end -->

~~~~

<a id="pr-1928"></a>
### [#1928](https://github.com/databendlabs/openraft/pull/1928) Document Jepsen result outcomes and seed recovery in the README

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->


Closes #1923 

**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1928)
<!-- Reviewable:end -->

~~~~

<a id="pr-1929"></a>
### [#1929](https://github.com/databendlabs/openraft/pull/1929) Refactor: Move the OpenRaft Jepsen checkers out of cli.clj

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Closes #1924 
Based on #1921 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1929)
<!-- Reviewable:end -->

~~~~

<a id="pr-1936"></a>
### [#1936](https://github.com/databendlabs/openraft/pull/1936) test: validate snapshot threshold configuration

已合并 · 存储、快照与 KV 示例

~~~~text
Snapshot pressure depends on each node receiving the configured threshold. Reject malformed or zero values before startup and verify that every test-app argument is forwarded without hidden defaults.

CLOSES #1932

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1936)
<!-- Reviewable:end -->

~~~~

<a id="pr-1939"></a>
### [#1939](https://github.com/databendlabs/openraft/pull/1939) chore: disable unused tabled features

已合并 · 工程维护、构建、文档与测试清理

~~~~text
OpenRaft only uses tabled's builder and styling APIs. Disabling its default features removes the unmaintained proc-macro-error2 dependency.

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1939)
<!-- Reviewable:end -->

~~~~

<a id="pr-1942"></a>
### [#1942](https://github.com/databendlabs/openraft/pull/1942) Follow-ups for the Jepsen pause nemesis

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Closes #1934 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1942)
<!-- Reviewable:end -->

~~~~

<a id="pr-1943"></a>
### [#1943](https://github.com/databendlabs/openraft/pull/1943) test: run Jepsen app tests in CI

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
Clippy compiles the Rust test targets without executing their assertions. Run the test app suite on Jepsen pull requests so parser regressions cannot pass CI unnoticed.

CLOSES #1940

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1943)
<!-- Reviewable:end -->

~~~~

<a id="pr-1954"></a>
### [#1954](https://github.com/databendlabs/openraft/pull/1954) test: assert complete panic checker results

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
Partial assertions could miss checker metadata regressions and the panic-over-missing-log precedence rule.

CLOSES #1944

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1954)
<!-- Reviewable:end -->

~~~~

<a id="pr-1955"></a>
### [#1955](https://github.com/databendlabs/openraft/pull/1955) test: verify composed checker wiring

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
Behavior tests construct checkers directly, so they cannot detect entries removed from openraft-test's composed checker map.

CLOSES #1946

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1955)
<!-- Reviewable:end -->

~~~~

<a id="pr-1956"></a>
### [#1956](https://github.com/databendlabs/openraft/pull/1956) test: fix model resume invocation accurately

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
Jepsen journals nemesis invocations as :info operations. Keep in-flight resumes indeterminate and align tests with real histories.

CLOSES #1947

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1956)
<!-- Reviewable:end -->

~~~~

<a id="pr-1962"></a>
### [#1962](https://github.com/databendlabs/openraft/pull/1962) test: check multiple independent registers

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
A single register limits state-machine and snapshot coverage. Exercise five keys and partition histories by key so Knossos checks each register independently while server versions remain CAS metadata.

Preserve ambiguous mutations and verify generated traffic spans the configured keys.

CLOSES #1961

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [ ] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [ ] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1962)
<!-- Reviewable:end -->

~~~~

<a id="pr-1966"></a>
### [#1966](https://github.com/databendlabs/openraft/pull/1966) test: jepsen: fix partition teardown analysis

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
A best-effort network heal could abort the run before Jepsen analyzed an already completed history. Preserve checker analysis while continuing to propagate interruption signals.

CLOSES #1965

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [ ] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [ ] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1966)
<!-- Reviewable:end -->

~~~~

<a id="pr-1971"></a>
### [#1971](https://github.com/databendlabs/openraft/pull/1971) test: jepsen: verify every register after recovery

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
Only the first independent register was checked after fault cleanup, leaving recovery of the other keys unverified. Exercise every register and document the per-key checker output.

CLOSES #1963

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1971)
<!-- Reviewable:end -->

~~~~

<a id="pr-1972"></a>
### [#1972](https://github.com/databendlabs/openraft/pull/1972) test: jepsen: fix swallowed Jepsen interruptions

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
SSH and NIO can report thread interruption without using InterruptedException. Treating those exceptions as ordinary cleanup failures lets teardown or metrics collection ignore Jepsen's stop signal.

Centralize interruption classification and exercise each production call path so future cleanup changes preserve interruption semantics.

CLOSES #1967

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1972)
<!-- Reviewable:end -->

~~~~

<a id="pr-1977"></a>
### [#1977](https://github.com/databendlabs/openraft/pull/1977) test: jepsen: fix recovery after partial process kills

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
A multi-node kill may partially succeed before the delegate reports an error. Keeping the planned targets lets final cleanup restart every node that may have been stopped.

CLOSES #1976

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [ ] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [ ] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1977)
<!-- Reviewable:end -->

~~~~

<a id="pr-1978"></a>
### [#1978](https://github.com/databendlabs/openraft/pull/1978) jepsen: assert per-key CAS versions, and drop the register count from the README prose

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

CLOSES #1973 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1978)
<!-- Reviewable:end -->

~~~~

<a id="pr-1980"></a>
### [#1980](https://github.com/databendlabs/openraft/pull/1980) jepsen: interruption? accepts SocketTimeoutException, and the new namespace is missing from the README

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

CLOSES #1974 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1980)
<!-- Reviewable:end -->

~~~~

<a id="pr-1982"></a>
### [#1982](https://github.com/databendlabs/openraft/pull/1982) refactor: jepsen: unify disruption tracking

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
Partial disruptions can succeed before delegation reports an error. Retaining the plan first keeps recovery state and history accurate.

CLOSES #1979

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1982)
<!-- Reviewable:end -->

~~~~

<a id="pr-1985"></a>
### [#1985](https://github.com/databendlabs/openraft/pull/1985) test: jepsen: cover failed pause tracking

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
Retaining a failed pause plan prevents another pause from stacking a second fault set and preserves recovery history.

CLOSES #1983

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [ ] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [ ] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/1985)
<!-- Reviewable:end -->

~~~~

<a id="pr-2005"></a>
### [#2005](https://github.com/databendlabs/openraft/pull/2005) test: jepsen: enforce error-handling semantics

已关闭未合并

~~~~text
## Summary

This PR defines and enforces a consistent error-handling model for the OpenRaft Jepsen suite.

A failed operation is not necessarily a failed test. Timeouts, connection failures, routing responses, and skipped fault injection can be valid evidence about OpenRaft. Conversely, a Client, Nemesis, checker, configuration, or control-plane failure makes the test Harness untrustworthy and must not be silently converted into an ordinary operation result.

The suite now distinguishes two runtime classes:

- **Outcome**: an observation produced by a valid Workload or Nemesis request.
- **Harness failure**: a failure in the test implementation, controller, configuration, dependencies, or execution environment.

Checker verdicts are derived from those observations; they are not a third runtime event class. Interruption remains a lifecycle signal and propagates without being converted into either class.

## Outcome handling

Outcomes are written to Jepsen history and interpreted by checkers.

### Workload outcomes

The suite records modeled Client observations as normal Jepsen outcomes, including successful operations, request timeouts, connection failures, leader-routing and quorum responses, and CAS version mismatches.

A mutating request whose effect cannot be determined remains an info history event, allowing the linearizability checker to reason about it with later reads and writes.

A valid request that receives an out-of-contract SUT response is also retained as an Outcome, marked unexpected-sut-response. This covers malformed JSON, ambiguous Ok/Err envelopes, invalid payloads, and responses that contradict the request. A dedicated checker reports these responses and rejects the run.

### Nemesis outcomes

Nemesis operations use explicit, closed outcomes:

- installed: the fault or recovery is confirmed;
- skipped: the action is known not to have been installed;
- indeterminate: the action was attempted, but its effect is unknown.

Examples of modeled skips include no safe target, no reachable leader, and a membership change already in progress. Attempted actions with an uncertain effect remain indeterminate rather than being reported as success.

## Harness failure handling

The suite treats the following as Harness failures:

- unknown exceptions from Client or Nemesis code, including setup, invocation, close, teardown, and recovery paths;
- DB setup and teardown failures;
- configuration, dependency, command-construction, permission, and environment failures;
- SSH and other control-plane failures;
- unexpected teardown or recovery execution failures;
- checker implementation exceptions; and
- escaped worker exceptions found later by the strict history checker.

The first non-interruption Harness failure is retained as run-level state, including its source and original exception. Later failures remain diagnostics without replacing the primary cause.

After a Harness failure, the suite performs a controlled stop:

1. stop scheduling new ordinary Workload and Nemesis operations;
2. allow in-flight operations to complete and retain their history;
3. run final Nemesis recovery to remove installed faults;
4. skip final Workload operations because the run is already untrustworthy; and
5. run applicable analysis while preserving nested checker results.

The final aggregate checker consumes direct Harness state and strict escaped-worker evidence. Either source forces the top-level verdict to false and produces a nonzero exit status without discarding nested checker results or established counterexamples.

Checker exceptions reject a run consistently whether the checker runs alone or as a child of a composed checker. Interruptions and fatal JVM errors still propagate unchanged.

## Scope

Jepsen core owns test-store creation, history/results/log persistence, and remote artifact download. This suite declares OpenRaft artifacts but does not replace Jepsen core artifact lifecycle.

## Verification

- Java 26 Jepsen unit suite: 173 tests, 1,213 assertions, 0 failures/errors.
- Clojure lint and formatting: clj-kondo and cljfmt clean.
- Diff validation: git diff --check.

Closes #1975

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2005)
<!-- Reviewable:end -->

~~~~

<a id="pr-2006"></a>
### [#2006](https://github.com/databendlabs/openraft/pull/2006) test: jepsen: handle harness failures

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
## Summary

This is the foundation of a planned five-part Jepsen error-handling series.

A Jepsen run previously had no shared distinction between an observation from OpenRaft and a failure in the test Harness. Unknown Client or Nemesis exceptions could be converted into ordinary operation results, allowing untrustworthy test runs to continue.

This PR defines that boundary and introduces the runtime mechanism for acting on it.

## What changes

- Documents the Outcome and Harness failure model for the OpenRaft Jepsen suite.
- Adds shared run-level Harness failure state that retains the first
  non-interruption failure and later diagnostic failures.
- Records unknown Client and Nemesis worker exceptions at their execution
  boundaries while preserving the original exception.
- Stops scheduling new ordinary Workload and Nemesis operations after a
  Harness failure, while allowing in-flight operations to complete.
- Runs final Nemesis recovery but skips final Workload operations after a
  Harness failure.

Modeled SUT observations remain Outcomes. They continue through history and
checker analysis rather than triggering controlled stop.

## Why

A Harness failure makes the experiment untrustworthy, but abruptly killing the
run would discard in-flight evidence and leave installed faults behind. The
controlled-stop path rejects the run while preserving necessary recovery and
available analysis.

## Planned series

The complete implementation is 31 files, with 6,509 additions and 837
deletions. It is split into the following reviewable steps:

1. **Harness foundation** (this PR): define the model, record direct Harness
   failures, and stop ordinary work in a controlled way.
2. **Workload outcomes and response contracts**: validate Client responses and
   keep modeled SUT observations separate from unexpected SUT responses.
3. **Control Nemesis outcomes**: close Partition, Process, and Pause outcomes
   around confirmed evidence, control failures, and interruption.
4. **Membership outcomes**: define Membership and final membership-recovery
   behavior for attempted, skipped, and indeterminate changes.
5. **Final rejection and lifecycle boundaries**: reject direct and post-hoc
   Harness failures in the final verdict; cover setup, teardown, and checker
   exceptions.

If maintainers prefer to review the entire cross-cutting change as one larger
PR, I can instead submit the complete series as a single PR.

## Verification

- Java 26 Jepsen unit suite: 102 tests, 405 assertions, 0 failures/errors.
- Clojure lint and formatting: clj-kondo and cljfmt clean.
- Diff validation: git diff --check.

Refs #1975

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2006)
<!-- Reviewable:end -->

~~~~

<a id="pr-2007"></a>
### [#2007](https://github.com/databendlabs/openraft/pull/2007) test: jepsen: enforce error-handling semantics

已关闭未合并

~~~~text
## Summary

This PR gives the OpenRaft Jepsen suite one consistent error-handling model.

A failed operation is not necessarily a failed test. Timeouts, connection
failures, routing responses, and skipped fault injection can be valid evidence
about OpenRaft. Conversely, a Client, Nemesis, checker, configuration, or
control-plane failure makes the test Harness untrustworthy and must not be
silently converted into an ordinary operation result.

The suite now distinguishes two runtime classes:

- **Outcome**: an observation produced by a valid Workload or Nemesis request.
- **Harness failure**: a failure in the test implementation, controller,
  configuration, dependencies, or execution environment.

Checker verdicts are derived from those observations; they are not a third
runtime event class. Interruption remains a lifecycle signal and propagates
without being converted into either class.

## Outcome handling

Outcomes are written to Jepsen history and interpreted by checkers.

### Workload outcomes

The suite records modeled Client observations as normal Jepsen outcomes,
including successful operations, request timeouts, connection failures,
leader-routing and quorum responses, and CAS version mismatches.

A mutating request whose effect cannot be determined remains an info history
event, allowing the linearizability checker to reason about it with later reads
and writes.

A valid request that receives an out-of-contract SUT response is also retained
as an Outcome, marked unexpected-sut-response. This covers malformed JSON,
ambiguous Ok/Err envelopes, invalid payloads, and responses that contradict the
request. A dedicated checker reports these responses and rejects the run.

### Nemesis outcomes

Nemesis operations use explicit, closed outcomes:

- installed: the fault or recovery is confirmed;
- skipped: the action is known not to have been installed;
- indeterminate: the action was attempted, but its effect is unknown.

Examples of modeled skips include no safe target, no reachable leader, and a
membership change already in progress. Attempted actions with an uncertain
effect remain indeterminate rather than being reported as success.

## Harness failure handling

The suite treats the following as Harness failures:

- unknown exceptions from Client or Nemesis code, including setup, invocation,
  close, teardown, and recovery paths;
- DB setup and teardown failures;
- configuration, dependency, command-construction, permission, and environment
  failures;
- SSH and other control-plane failures;
- unexpected teardown or recovery execution failures;
- checker implementation exceptions; and
- escaped worker exceptions found later by the strict history checker.

The first non-interruption Harness failure is retained as run-level state,
including its source and original exception. Later failures remain diagnostics
without replacing the primary cause.

After a Harness failure, the suite performs a controlled stop:

1. stop scheduling new ordinary Workload and Nemesis operations;
2. allow in-flight operations to complete and retain their history;
3. run final Nemesis recovery to remove installed faults;
4. skip final Workload operations because the run is already untrustworthy; and
5. run applicable analysis while preserving nested checker results.

The final aggregate checker consumes direct Harness state and strict
escaped-worker evidence. Either source forces the top-level verdict to false
and produces a nonzero exit status without discarding nested checker results or
established counterexamples.

Checker exceptions reject a run consistently whether the checker runs alone or
as a child of a composed checker. Interruptions and fatal JVM errors still
propagate unchanged.

## Scope

Jepsen core owns test-store creation, history/results/log persistence, and
remote artifact download. This suite declares OpenRaft artifacts but does not
replace Jepsen core artifact lifecycle.

## Verification

- Java 26 Jepsen unit suite: 173 tests, 1,213 assertions, 0 failures/errors.
- Clojure lint and formatting: clj-kondo and cljfmt clean.
- Diff validation: git diff --check.

Closes #1975

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2007)
<!-- Reviewable:end -->

~~~~

<a id="pr-2012"></a>
### [#2012](https://github.com/databendlabs/openraft/pull/2012) test: jepsen: validate SUT responses

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
## Summary

This PR makes the Jepsen Client/Workload boundary distinguish modeled SUT
outcomes from responses that violate the OpenRaft application protocol.

- validate that an HTTP 200 body is one complete JSON object with exactly one
  `Ok` or `Err` arm
- validate operation-specific successful payloads, including unsigned versions,
  write echoes, and CAS version advancement
- keep modeled timeouts, connectivity failures, routing, quorum outcomes, and
  CAS mismatches as ordinary Outcomes
- record malformed or unmodeled SUT replies as structured unexpected-response
  Outcomes for the checker to reject
- preserve interruption identity and propagation; unknown client exceptions
  continue to escape to the Harness-failure boundary

This prevents malformed replies from silently corrupting the workload model or
being misclassified as Harness failures.

## Verification

- `JAVA_CMD=/opt/homebrew/opt/openjdk@26/bin/java make -C jepsen unit-test`
  — 119 tests, 668 assertions, 0 failures/errors
- `JAVA_CMD=/opt/homebrew/opt/openjdk@26/bin/java make -C jepsen clojure-lint`
  — clj-kondo and cljfmt passed
- `git diff --check upstream/main...HEAD`

Refs #1975

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2012)
<!-- Reviewable:end -->

~~~~

<a id="pr-2014"></a>
### [#2014](https://github.com/databendlabs/openraft/pull/2014) test: jepsen: close control nemesis outcomes

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
## Summary

This PR gives the control-oriented Nemeses — partition, process kill, and
pause/resume — closed, evidence-backed outcomes. A fault is no longer reported
as installed merely because a control command was attempted.

- report only `:installed`, `:skipped`, or `:indeterminate` public outcomes
- require observed per-node control evidence before checkers award fault or
  recovery credit
- distinguish confirmed idempotent no-target cases from failed SSH, permission,
  configuration, and control-plane operations
- preserve interruption identity and restore the receiving worker thread
  interrupt flag after multi-node control work
- retry only modeled readiness conditions; unexpected local failures continue
  to the Harness-failure boundary
- keep checkers compatible with the exact confirmed-success shapes in stored
  histories created before these outcome statuses existed

This keeps SUT uncertainty in the Nemesis history while preventing Harness or
control-plane failures from being reported as successful fault injection.

## Verification

- `JAVA_CMD=/opt/homebrew/opt/openjdk@26/bin/java make -C jepsen unit-test`
  — 141 tests, 905 assertions, 0 failures/errors
- `JAVA_CMD=/opt/homebrew/opt/openjdk@26/bin/java make -C jepsen clojure-lint`
  — clj-kondo and cljfmt passed
- `git diff --check upstream/main...HEAD`

Refs #1975

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2014)
<!-- Reviewable:end -->

~~~~

<a id="pr-2016"></a>
### [#2016](https://github.com/databendlabs/openraft/pull/2016) test: jepsen: close membership outcomes

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
## Summary

Membership operations can be accepted asynchronously, rejected before a write,
or leave their effect unknowable. This PR gives the Membership Nemesis explicit
Outcome semantics instead of allowing those cases to be misreported as either
success or a Harness failure.

- report membership actions as `:installed`, `:skipped`, or `:indeterminate`
  with bounded, structured evidence
- preserve attempted-but-unknown membership changes across later recovery work
  instead of demoting them to a less informative result
- treat only modeled progress/readiness conditions as retryable; unexpected
  local exceptions continue to the Harness-failure boundary
- make final membership recovery bounded and state-driven: wait for an
  in-progress change, re-read membership, then continue only when safe
- classify malformed or impossible add-learner responses as indeterminate SUT
  observations, rather than silently accepting or misclassifying them

The checker and final recovery now retain the distinction between confirmed
membership state and an attempted mutation whose effect cannot be known.

## Verification

- `JAVA_CMD=/opt/homebrew/opt/openjdk@26/bin/java make -C jepsen unit-test`
  — 157 tests, 1086 assertions, 0 failures/errors
- `JAVA_CMD=/opt/homebrew/opt/openjdk@26/bin/java make -C jepsen clojure-lint`
  — clj-kondo and cljfmt passed
- `git diff --check upstream/main...HEAD`

Refs #1975

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2016)
<!-- Reviewable:end -->

~~~~

<a id="pr-2018"></a>
### [#2018](https://github.com/databendlabs/openraft/pull/2018) test: jepsen: finalize error semantics

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
## Summary

This PR closes the remaining lifecycle and verdict path for the Jepsen
error-handling model. Once the test Harness itself becomes unreliable, the run
must be rejected without turning that failure into a fabricated SUT Outcome or
discarding independent cleanup and analysis evidence.

- retain one run-scoped primary Harness failure plus later diagnostic failures
- record setup and teardown failures while allowing independent cleanup to
  continue where it remains safe
- stop normal work after a Harness failure, while preserving the required
  recovery and analysis paths
- make the aggregate checker reject any recorded Harness failure while
  retaining its nested checker results
- turn escaped worker exceptions found post-hoc in history into explicit
  strict-fallback Harness evidence rather than an ambiguous `:unknown` result
- give checker implementation failures the same explicit rejection semantics
  whether a checker runs alone or inside a composition

Modeled SUT Outcomes remain in history for workload and Nemesis checkers.
Harness failures instead make the overall result unusable and produce a
nonzero exit after the applicable cleanup and analysis work has completed.

## Verification

- `JAVA_CMD=/opt/homebrew/opt/openjdk@26/bin/java make -C jepsen unit-test`
  — 174 tests, 1222 assertions, 0 failures/errors
- `JAVA_CMD=/opt/homebrew/opt/openjdk@26/bin/java make -C jepsen clojure-lint`
  — clj-kondo and cljfmt passed
- `git diff --check upstream/main...HEAD`

Closes #1975

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2018)
<!-- Reviewable:end -->

~~~~

<a id="pr-2020"></a>
### [#2020](https://github.com/databendlabs/openraft/pull/2020) test: jepsen: close error semantics follow-ups

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
## Summary

This PR resolves the follow-up issues identified after the Jepsen error-handling semantics series merged.

- Centralize the suite error-semantics documentation and remove stale duplicate guidance.
- Bound client response evidence, make interruption propagation explicit, and simplify unreachable response validation.
- Tighten control-Nemesis checkers: preserve indeterminate states, remove obsolete pid-file and legacy-history paths, and clarify pause state naming.
- Preserve unresolved Membership ambiguity across retries, centralize Membership evidence and status-reason handling, and recognize modeled await timeouts generically.
- Align suite Harness failures with Jepsen lifecycle ownership. Jepsen core-managed setup, close, and DB lifecycle failures now propagate under Jepsen native semantics instead of being recorded in a suite state that may never reach analysis.

The final point follows the documented Jepsen `run!` lifecycle: DB and OS teardown precede checker analysis, so a lifecycle exception can terminate the run before `analyze!`. Suite-controlled invocation, recovery, teardown, and checker failures retain their existing Harness-failure behavior.

## Verification

- `make -C jepsen unit-test` — 170 tests, 1,185 assertions
- `make -C jepsen clojure-lint` — clj-kondo and cljfmt clean
- `git diff --check upstream/main...HEAD`

Closes #2010
Closes #2013
Closes #2015
Closes #2017
Closes #2019

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2020)
<!-- Reviewable:end -->

~~~~

<a id="pr-2023"></a>
### [#2023](https://github.com/databendlabs/openraft/pull/2023) test: jepsen: simplify suite boundaries

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
## Summary

This follow-up removes an obsolete suite-level DB wrapper and keeps the
Jepsen harness boundary aligned with core lifecycle ownership.

- pass the original DB directly to Jepsen instead of forwarding a fixed set
  of DB protocols
- always install the Nemesis teardown guard, because every package composition
  now receives shared failure state
- verify the final checker through its returned analysis result, without
  inspecting wrapper or `checker/compose` internals
- fix the remaining error-semantics Markdown wrapping

The real-process Docker smoke test is intentionally not added. As explained
in #2021, it would either move Docker integration work into PR CI or provide
no earlier signal than the existing post-merge Jepsen matrix.

## Verification

- `make -C jepsen unit-test` — 171 tests, 1,183 assertions
- `make -C jepsen clojure-lint`
- `git diff --check`

Closes #2021

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2023)
<!-- Reviewable:end -->

~~~~

<a id="pr-2030"></a>
### [#2030](https://github.com/databendlabs/openraft/pull/2030) test: jepsen: add a quorum-aware Packet Nemesis

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
## Summary

Add a quorum-aware Packet Nemesis to the OpenRaft Jepsen suite. Packet models
degraded-but-reachable links and remains separate from the existing hard
Network Partition Nemesis.

- Add focused `slow` and `flaky` Packet modes.
- Select fixed, quorum-safe voter targets for each fault episode.
- Cover both leader-included and leader-excluded target sets.
- Compose Packet with the existing Chaos profile.
- Run focused Slow and Flaky jobs in the post-merge/manual Jepsen matrix.

## Design

Slow applies a 300 ms base delay with a 50 ms normally distributed jitter
scale and 25% correlation. Flaky uses Jepsen's default 20% loss with 75%
correlation. The two modes are mutually exclusive because they share the same
root qdisc; focused runs select one explicitly, while Chaos selects one per
Packet episode.

For stable and joint voter configurations, each focused target set leaves a
quorum alive. If there is no quorum-supported leader or no safe target for the
requested role, the operation is recorded as skipped and retried. Installation
and cleanup errors remain Harness failures. Stop, final recovery, and teardown
all clear packet shaping before the suite confirms that the cluster is intact.

The Packet checker verifies role coverage, cleanup, and final recovery. The
workload checker remains responsible for linearizability; Packet does not
require every episode to trigger an election, timeout, or indeterminate
mutation.

## Verification

- `make -C jepsen unit-test` — 183 tests, 1241 assertions
- `make -C jepsen clojure-lint`
- `git diff --check upstream/main...HEAD`
- `make -C jepsen test NEMESIS=packet PACKET_MODE=slow` — valid

Closes #2029
Refs #1597

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2030)
<!-- Reviewable:end -->

~~~~

<a id="pr-2032"></a>
### [#2032](https://github.com/databendlabs/openraft/pull/2032) test: jepsen: address packet follow-ups

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
Keep Packet reports, documentation, and CLI behavior aligned.

CLOSES #2031

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [ ] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [ ] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2032)
<!-- Reviewable:end -->

~~~~

<a id="pr-2034"></a>
### [#2034](https://github.com/databendlabs/openraft/pull/2034) fix(jepsen): validate packet mode selection

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
## Summary

- reject `--packet-mode` unless Packet is the only selected Nemesis
- report a missing Packet mode as a normal CLI argument error
- reflow and clarify the Packet README sections

## Verification

- `make -C jepsen unit-test`
- `make -C jepsen clojure-lint`
- verified both invalid CLI combinations exit with status 254 without a stack trace

Closes #2033

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2034)
<!-- Reviewable:end -->

~~~~

<a id="pr-2037"></a>
### [#2037](https://github.com/databendlabs/openraft/pull/2037) test: jepsen: avoid false packet errors

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
When an unrelated CLI option fails to parse, the normalized Nemesis selection is unavailable. Packet validation previously treated that unknown state as a non-Packet selection and added a misleading error.

This skips derived Packet validation until Nemesis normalization is available and adds a regression test that checks the complete error list.

Tests:
- `make -C jepsen unit-test`
- `make -C jepsen clojure-lint`

Closes #2035

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2037)
<!-- Reviewable:end -->

~~~~

<a id="pr-2038"></a>
### [#2038](https://github.com/databendlabs/openraft/pull/2038) fix: center OpenRaft banner lockup

已合并 · 工程维护、构建、文档与测试清理

~~~~text
The previous banner centered the mark itself, then placed the OpenRaft wordmark to the right of that centered mark. As a result, the visual center of the complete mark-and-wordmark lockup was shifted to the right of the canvas center.

This calculates the combined width of the mark, gap, and wordmark first, then centers that complete lockup as one unit. The light and dark SVG banners are regenerated from the updated script.

Validation:
- regenerated both SVGs with `generate_banner.py`
- visually inspected the rendered light banner
- `git diff --check`

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2038)
<!-- Reviewable:end -->

~~~~

<a id="pr-2040"></a>
### [#2040](https://github.com/databendlabs/openraft/pull/2040) fix: center banner by ink bounds

已合并 · 工程维护、构建、文档与测试清理

~~~~text
The previous lockup calculation centered the mark viewBox and wordmark advance box. Their unequal transparent bearings left the visible artwork about 6 px to the right of the canvas center.

This lays out the banner from the ring and wordmark ink extents instead. It also defines `GAP` as the visible distance between the ring and the wordmark while preserving the existing 26.5 px spacing. The regenerated light and dark banners now have ink bounds centered at x=450.

Validation:
- regenerated both SVGs with `generate_banner.py`
- confirmed the generated files produce no diff
- `python3 -m py_compile assets/logo/generate_banner.py`
- `git diff --check`

Closes #2039

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2040)
<!-- Reviewable:end -->

~~~~

<a id="pr-2042"></a>
### [#2042](https://github.com/databendlabs/openraft/pull/2042) test: jepsen: add wall-clock nemesis

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
## Summary

- inject node-local wall-clock faults into the OpenRaft Jepsen application
  with `libfaketime`, without changing the host or container clock
- add multi-scale forward/backward bumps, randomized fast/slow rates,
  synchronous strobes, external verification, and idempotent reset
- allow focused Clock runs to target minority, majority, or all nodes while
  recording leader and target evidence
- compose Clock faults into Chaos and add standalone CI coverage

## Validation

- `make -C jepsen unit-test`
- `make -C jepsen lint`
- `make -C jepsen test NEMESIS=clock`
- `make -C jepsen test NEMESIS=chaos`
- full Rust workspace test suite

Focused Clock and Chaos runs both completed with `valid? true`.

CLOSES #2041

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2042)
<!-- Reviewable:end -->

~~~~

<a id="pr-2052"></a>
### [#2052](https://github.com/databendlabs/openraft/pull/2052) test: jepsen: broaden process fault targets

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
## Summary

- wait for recovered state machines before serving client requests
- allow standalone Process Kill to target any non-empty node subset
- apply the same target selection and availability checks to Process Pause
- preserve safety requirements when a target set removes the voter quorum

## Verification

- `lein test jepsen.openraft.nemesis.process-test jepsen.openraft.nemesis-test`
- 44 tests, 295 assertions, 0 failures, 0 errors
- standalone Kill and Pause Jepsen runs completed with `valid? true` before rebase

CLOSES #2043

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2052)
<!-- Reviewable:end -->

~~~~

<a id="pr-2053"></a>
### [#2053](https://github.com/databendlabs/openraft/pull/2053) test: jepsen: address clock follow-ups

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
## Summary

- report the number of completed strobe control-file updates
- document the fixed Clock fault cycle and syscall-wait limitation
- use one canonical list of concrete Nemesis types

## Rationale

These changes address the actionable follow-ups from #2045 without adding
target-category aggregation or a long-running rate probe to every Jepsen run.
The reasoning and the remaining rate-evidence question are documented in the
issue discussion.

## Verification

- `make -C jepsen unit-test`
- `bash -n jepsen/docker/strobe-faketime`
- `git diff --check`

Refs #2045

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2053)
<!-- Reviewable:end -->

~~~~

<a id="pr-2055"></a>
### [#2055](https://github.com/databendlabs/openraft/pull/2055) docs: jepsen: explain fixed clock cycle

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
## Summary

- explain why focused Clock runs use a fixed fault order
- document the coupling between the default 60-second run and mode coverage
- clarify that random ordering could fail because of missing coverage

## Testing

- git diff --check

CLOSES #2045

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2055)
<!-- Reviewable:end -->

~~~~

<a id="pr-2060"></a>
### [#2060](https://github.com/databendlabs/openraft/pull/2060) test: jepsen: refine process evidence

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
## Summary

- report observed process target categories without failing randomized runs
- align process availability evidence names and documentation
- keep the no-local-deadline recovery policy explicit at its call site

## Testing

- `cargo test --manifest-path jepsen/openraft-test-app/Cargo.toml`
- `make -C jepsen unit-test` (209 tests, 1858 assertions)

CLOSES #2054

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2060)
<!-- Reviewable:end -->

~~~~

<a id="pr-2065"></a>
### [#2065](https://github.com/databendlabs/openraft/pull/2065) test: jepsen: report clock target coverage

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
## Summary

- share one target-category classifier between Clock and Process faults
- report observed Clock target categories without changing validity
- exclude other Nemesis events when Clock analyzes a Chaos history

## Testing

- `lein test jepsen.openraft.nemesis.clock-test jepsen.openraft.nemesis.process-test`
- `make -C jepsen unit-test` (210 tests, 1860 assertions)

CLOSES #2061

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2065)
<!-- Reviewable:end -->

~~~~

<a id="pr-2079"></a>
### [#2079](https://github.com/databendlabs/openraft/pull/2079) test: jepsen: add partial-network liveness test

已合并 · 选举、复制与成员变更

~~~~text
## Purpose

Add a dedicated Jepsen liveness regression, separate from the existing random
Chaos safety tests. Linearizability alone does not establish progress: a
cluster that never completes a write can still have no safety violation.
This test asks whether a connected voter quorum can complete a new write
while a specific partial-network fault remains in place.

CLOSES #2078

## Network topology

All five nodes stay running and remain voters, so a quorum is three votes.
The test discovers the current leader and assigns the other roles at runtime.

```text
       a -------- b             isolated
        \        /
         \      /
          bridge
             |
         old leader
```

Lines are retained bidirectional Raft connections. All other Raft connections
are cut: the old leader cannot reach `a` or `b`, and the isolated voter cannot
reach any peer. The group `{a, bridge, b}` is fully connected and constitutes
a quorum. Only Raft-port traffic is filtered; SSH, metrics, and client HTTP
remain reachable. No process Kill or Restart is involved.

## The liveness problem this exercises

The old leader can reach only itself and the bridge, which is insufficient
for a quorum. Once its quorum lease expires, it cannot accept new writes,
but it continues sending heartbeats to the bridge.

Those heartbeats renew the bridge's follower-side leader lease. While that
lease remains valid, the bridge rejects election requests from `a` and `b`.
Even if `a` and `b` vote for the same candidate, they have only two votes and
need the bridge's vote to elect a replacement.

Without the quorum-loss heartbeat gate, this can leave the old leader
unable to commit and the connected majority unable to elect a leader that
can commit. The Jepsen test application enables the gate with
`quorum_loss_probe_interval: Some(700)` for #2080. It lets the bridge's
lease expire so the connected quorum can elect a leader and complete a write.
The regression checks progress, not which node wins the election. It does
not enable PreVote.

## Test procedure and oracle

1. Wait for a ready cluster and equal, applied logs, then install the topology.
2. Use the normal KVClient and read/write/CAS workload. Delay client operations
   by 600 ms after installation so an early uncommitted write does not
   independently make the bridge's log newer. The deadline still starts at
   installation, not after that delay.
3. Observe the unchanged topology for ten seconds. Require at least one write
   invoked after installation to complete successfully within 1.5 seconds of
   installation: five configured maximum election timeouts of 300 ms. This
   is an engineering bound, not a Raft timing guarantee.
4. Record all-node metrics in history for diagnosis and membership evidence.
   Do not require a separate interval of Leader stability: one successful
   write establishes progress, not sustained availability.
5. Heal the network, await recovery, and run the normal final read/write
   checks. Writes during or after cleanup cannot satisfy fault-period liveness.

The ordinary linearizability, panic, harness-error, and final-workload checks
remain in place. Missing evidence or failed recovery also rejects the run.
There is no diagnostic control phase that disconnects the old leader from
the bridge to force recovery during observation.

## Running and scope

```bash
make -C jepsen jepsen LIVENESS=1
# Or, with freshly built and running containers:
make -C jepsen test LIVENESS=1
```

Default Chaos runs are unchanged. A separate `Jepsen Liveness` job runs with
those scenarios on pushes to main and manual Jepsen workflow dispatches.
Ordinary pull-request events still run only lint and unit tests. The new job
runs `make -C jepsen jepsen LIVENESS=1`, uploads results and failure diagnostics,
and always attempts Docker cleanup. It does not use `continue-on-error` or
invert the test verdict: a liveness failure fails the job and workflow.
The test app enables the #2080 heartbeat gate. The scenario is expected
to pass; a liveness failure indicates a regression of #2080.

The README separates Safety and Liveness, documents the topology and verdict,
and retains the implemented-coverage checklist. Unit tests exercise topology
assignment and checker boundaries, including late writes, writes invoked
before installation, missing observations, and missing recovery.

## Validation

- `make clojure-lint`: passed.
- `lein -o test`: 217 tests, 1958 assertions, zero failures or errors.
- Repository `make verify`: passed.

The reviewer ran `make -C jepsen test LIVENESS=1` locally with Docker:
9 of 9 runs passed, with the first successful write 618–942 ms after fault
installation. A control run with `quorum_loss_probe_interval: None` failed
with `:successful-writes 0`. Partition, pause, clock, and chaos scenarios
also passed locally with the gate enabled.

## Reference

[Raft does not Guarantee Liveness in the face of Network Faults](https://decentralizedthoughts.github.io/2020-12-12-raft-liveness-full-omission/)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2079)
<!-- Reviewable:end -->


~~~~

<a id="pr-2081"></a>
### [#2081](https://github.com/databendlabs/openraft/pull/2081) fix: jepsen: stabilize coverage reporting

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
## Summary

- sort Clock observed modes for deterministic coverage output
- move the shared target-category test into outcome_test.clj
- document target-category precedence and its minority boundary
- cover the single-node classification boundary without adding a single-node Jepsen scenario

The outcome namespace import remains in process_test.clj because the pause coverage test also calls target-category.

## Testing

- make -C jepsen unit-test
- make -C jepsen lint
- make verify

CLOSES #2069

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2081)
<!-- Reviewable:end -->

~~~~

<a id="pr-2086"></a>
### [#2086](https://github.com/databendlabs/openraft/pull/2086) change: replication: refresh clock progress

已合并 · 选举、复制与成员变更

~~~~text
## Background

`clock_progress` records the sending time of the latest RPC response that acknowledges the current leader. A follower refreshes its leader lease when it accepts the request vote, before checking log consistency. Therefore, both `Conflict` and strict `PartialSuccess` responses prove that the follower received the request and refreshed its leader lease.

The leader, however, did not advance that follower’s `clock_progress` for either response. This left valid activity evidence out of the leader-side clock.

## Changes

### Conflict

Track both `prev_log_id` and `last_log_id` for every request in `InflightAppendQueue`. A conflict response carries the request’s `prev_log_id`, so the queue can now locate the corresponding request and report its conservative sending time to `clock_progress`.

### Partial success

Preserve the distinction between full and partial stream-append success by introducing `StreamAppendSuccess::{Full, Partial}`. Previously both outcomes became `Ok(matching)`, even though `matching` has different control-flow semantics in the two cases.

A strict partial success can now locate the in-flight request containing `matching`, refresh `clock_progress`, report the replicated prefix, and terminate the current stream because later pipelined requests are no longer valid.

## Breaking change

`StreamAppendResult` now returns `StreamAppendSuccess` instead of `Option<LogId>` on success. Custom streaming network implementations must preserve the `Full` versus `Partial` variant across their transport representation.

## Verification

- Added regression coverage for Conflict and strict PartialSuccess clock updates.
- Added unit coverage for in-flight request lookup and success conversion.
- Ran `make verify`.

Closes #2085

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2086)
<!-- Reviewable:end -->

~~~~

<a id="pr-2089"></a>
### [#2089](https://github.com/databendlabs/openraft/pull/2089) change: core: add quorum-loss inactivity

已合并 · 选举、复制与成员变更

~~~~text
This PR is based on and depends on #2086.

## Background

Issue #2080 demonstrates a liveness deadlock in a five-voter partial-network
topology. The old Leader can reach only itself and one bridge voter, so it can
neither obtain a quorum nor commit new writes. It nevertheless continues
sending Leader traffic to the bridge.

Those requests renew the bridge's follower-side Leader lease. The other two
connected voters therefore cannot obtain the bridge's vote and elect a
replacement, even though the three nodes form a reachable voter quorum.

This is a liveness failure, not a Raft safety violation. Suppressing only
periodic heartbeats is insufficient: normal replication, snapshots, and
ReadIndex-triggered heartbeats can also renew the bridge's lease.

PR #2086 makes Conflict and prefix-only PartialSuccess responses update
`clock_progress`. Both responses prove that the follower processed the
AppendEntries request and refreshed its follower-side lease. This PR uses that
complete activity evidence to decide when ordinary Leader traffic should be
paused and resumed.

## Design overview

The Leader does **not** step down merely because it loses quorum. It keeps its
committed Vote, `ServerState::Leader`, and public Leader identity. Only the
current Leader session's outbound activity changes between two internal
states:

```text
              now >= next_check_at && quorum == false
       +------------------------------------------------+
       |                                                v
+--------------+                                +--------------+
|    Active    |                                |   Inactive   |
| normal sends |                                | probes only  |
+--------------+                                +--------------+
       ^                                                |
       | check_quorum == true                           | R expires
       |                                                | submit one probe
       +------------------------------------------------+
                                                        |
                                                        +-- quorum still false:
                                                            remain Inactive
```

There is no intermediate waiting state, additional grace period, durable
retirement marker, or quorum-loss call to `become_following()`.

### Opt-in configuration

This PR adds:

```rust
pub quorum_loss_probe_interval: Option<u64>
```

The value is milliseconds:

- `None` disables the controller and preserves the existing runtime behavior.
- `Some(R)` enables quorum-loss inactivity and uses `R` as the recovery-probe
  interval.

`R` must be at least:

```text
leader_lease + election_timeout_max
```

This creates a nominal quiet interval in which the previous follower lease can
expire and another voter can complete an election. Deployments should still add
margin for network and scheduling delay.

The behavior is optional because it is a stability-versus-liveness policy:

- Leaving it disabled avoids pause/resume churn during intermittent network
  loss, but the topology from #2080 can remain stuck.
- Enabling it gives the connected quorum an election opportunity, but unstable
  connectivity may pause and resume Leader traffic more often.

The controller is driven by normal tick processing. If tick is disabled, the
current state, deadlines, and send permit are preserved; response processing
and HigherVote handling continue normally.

## Activity evidence and quorum

`Leader::clock_progress` remains the only stored source of activity evidence.
No second active-node set or map is introduced. For every tracked node, it
stores the latest acknowledged RPC **sending time** in the current Leader
session.

The sending time, rather than response receive time, keeps the lease estimate
conservative. Qualifying responses include:

- full AppendEntries success, including heartbeat responses;
- prefix-only PartialSuccess;
- AppendEntries Conflict;
- successful snapshot responses.

A HigherVote ends the current Leader session through the existing Vote path.
Responses from stale Leader sessions or replication streams are rejected
before updating the clock.

Let:

```text
W = leader_lease (currently election_timeout_max)
Q = sending time acknowledged by the effective voter quorum
R = configured recovery-probe interval
```

Evidence from time `t` is fresh while:

```text
now < t + W
```

The existing effective-membership quorum abstraction evaluates the fresh
voters. Learners do not count. Joint membership therefore requires a quorum
from every voter configuration without a separate joint-consensus branch.

Election Vote acknowledgements do not seed `clock_progress`: they acknowledge
a candidate Vote, not an RPC from the committed Leader.

## Active state

A new multi-voter Leader has no remote Leader-RPC evidence, so it receives one
complete observation window:

```text
next_check_at = leader_created_at + W
```

This window is granted once; an incomplete set of acknowledgements cannot keep
moving it forward.

After a fresh quorum has been observed, the next check is scheduled at the
exact evidence expiry:

```text
next_check_at = Q + W
```

Fresh quorum evidence may extend that deadline, but already expired or
less-than-quorum evidence cannot. When the deadline is due:

```text
now >= next_check_at && check_quorum(now, W) == false
```

the session enters `Inactive` immediately. There is no extra `G` interval.

## Inactive state and traffic admission

Inactive mode closes a session-scoped permit for ordinary outbound RPCs that
could renew a follower's Leader lease:

- periodic, explicit, and ReadIndex-triggered heartbeat;
- regular and commit-only AppendEntries;
- conflict retry and partial-success continuation;
- snapshot initiation and retry.

The gate applies to learners as well as voters. Existing replication workers,
commands, progress, and inflight state are retained, but each new concrete send
must wait for the permit to reopen.

An RPC already admitted or handed to the transport may finish. Its response may
still update `clock_progress` and restore quorum. Terminal Leader-session
cancellation remains stronger than the activity permit, so a parked old worker
cannot resume under a new Leader session.

Heartbeat workers remain alive while inactive because recovery probes reuse the
existing empty AppendEntries heartbeat protocol. Ordinary heartbeat publication
is suppressed at RaftCore instead.

## Recovery probes

When RaftCore actually closes ordinary admission, it starts the first interval:

```text
next_probe_at = permit_closed_at + R
```

At a due deadline, one best-effort probe round is submitted to every remote
voter in the current effective membership. The existing membership quorum
abstraction aggregates the responses. A probe is a distinct internal send
intent, so ReadIndex traffic cannot bypass inactivity and recreate the original
deadlock.

After actual submission, the next deadline is anchored from that time:

```text
next_probe_at = probe_submitted_at + R
```

Delayed ticks do not generate catch-up rounds. If a stale probe command is
discarded before submission, it does not advance the deadline.

Responses continue updating `clock_progress` while ordinary traffic is paused.
As soon as fresh evidence satisfies the effective quorum, the same Leader
session returns immediately to:

```text
Active { next_check_at: Q + W }
```

Ordinary admission reopens without waiting for another tick or probe interval.
If another Leader has already been elected, a HigherVote response follows the
normal Leader transition instead.

## Membership changes

Changing the effective membership rebuilds quorum tracking and may introduce
new voters whose evidence is `None`. The activity controller intentionally adds
no membership-specific grace period:

- retained nodes keep their existing evidence;
- the current `Active` or `Inactive` state is preserved;
- the current `next_check_at` or `next_probe_at` is preserved;
- later checks and probes use the new effective membership.

Consequently, a healthy membership change can temporarily move a Leader to
`Inactive` if the new quorum has not responded by the existing deadline. A
probe to the latest effective voters restores normal traffic once they form a
fresh quorum. This is an accepted availability trade-off in favor of a small,
membership-agnostic state machine; Raft safety is unchanged.

## Ownership and lifecycle

Engine owns the activity state and decides transitions. RaftCore executes the
resulting commands, owns the runtime send permit, and reports actual permit
closure or probe submission time back to Engine.

```text
tick
  -> check a due Active deadline or Inactive probe deadline
  -> transition state or emit one probe command

Core command execution
  -> close/open ordinary admission, or submit a probe round
  -> anchor the next R deadline after the concrete action

worker response
  -> validate Leader session and stream
  -> update clock_progress
  -> refresh Q + W or recover immediately
```

The activity channel belongs to one runtime Leader session and is shared by
that session's workers. A new Leader session receives a new channel. No storage
API, persisted marker, network message, Vote format, or public `ServerState` is
added.

## Disabled behavior

When `quorum_loss_probe_interval` is `None`, the feature is structurally absent:

- no activity controller or deadline is created;
- tick performs no additional quorum-loss check;
- workers receive no activity permit receiver;
- no ordinary send is suppressed;
- no recovery probe is scheduled.

Existing `clock_progress` maintenance remains enabled because other OpenRaft
features already use it. Given the same inputs, disabled mode preserves the
runtime behavior of the #2086 base.

## Breaking changes

The default runtime behavior is unchanged, but the PR has source-level breaking
changes:

- `Config` gains `quorum_loss_probe_interval`; exhaustive struct literals must
  set it or use `..Default::default()`. Older named-field serde configuration
  loads it as `None`.
- `ConfigError` gains `QuorumLossProbeIntervalTooSmall`.
- exhaustive matches over `engine::CommandName` must handle
  `SetLeaderActivity` and `QuorumProbe`.

There are no storage-format or Raft-network-format changes.

## Verification

- All current PR CI checks pass.
- Unit tests cover new-Leader initialization, exact expiry boundaries,
  less-than-quorum evidence, direct Active/Inactive transitions, immediate
  recovery, membership rebuilds, session isolation, send admission, probe
  timing, heartbeat behavior, and disabled mode.
- The implementation was also exercised with the five-voter bridge topology
  from #2080 on a separate Jepsen validation branch. With the feature disabled,
  the partition produced no successful writes. With a 700 ms probe interval,
  the connected quorum elected a replacement and resumed writes while the
  partition remained installed; healing recovered all five voters and the
  linearizability checker passed.

Closes #2080.

**Checklist**

- [x] Updated guide with pertinent info.
- [x] Squash down commits to one or two logical commits which clearly describe
      the work.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2089)
<!-- Reviewable:end -->

~~~~

<a id="pr-2094"></a>
### [#2094](https://github.com/databendlabs/openraft/pull/2094) chore: build: check isolated feature builds

已合并 · 工程维护、构建、文档与测试清理

~~~~text
Building `openraft` without default features exposed missing Tokio dependencies in benchmark helpers and tests. Make `bench` enable `tokio-rt`, use the existing runtime dev-dependency directly in tests, and gate macro tests that require the default Tokio runtime. Update the `bench` feature documentation to describe the Criterion benchmarks.

Add `make feature-check` to check the library without default features, each supported feature separately, and all targets without default features (also with `single-threaded`). Run it from `make verify` and the default CI feature-test job so workspace feature unification cannot hide these failures.

Validation: `make verify`.

**Checklist**

- [x] Updated guide with pertinent info (may not always apply).
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2094)
<!-- Reviewable:end -->

~~~~

<a id="pr-2098"></a>
### [#2098](https://github.com/databendlabs/openraft/pull/2098) fix: openraft: allow committed voters to campaign

已合并 · 选举、复制与成员变更

~~~~text
An uncommitted final membership can remove the only node with the newest log from the effective voter set. If that node loses leadership, the cluster can remain leaderless even after all nodes and network connections recover.

Allow a node to campaign when it is a voter in either its effective or committed membership, and preserve its Candidate/Leader state while its removal is not yet locally known to be committed. Election and replication quorums still use only effective membership; a removed voter does not count its own vote and still observes the timeout and PreVote requirements for obtaining remote votes.

Adds unit coverage for campaign eligibility, effective quorums, startup, and role refresh, plus a two-node regression covering automatic recovery, failed-election retries, explicit election triggers, learner retention, and PreVote. Updates the vote and membership documentation.

Closes #2091.

**Validation**

- `make verify` passed in an isolated source copy matching this commit.
- Both #2091 integration regression tests passed; the membership test suite passed all 60 tests.

**Checklist**

- [x] Updated guide with pertinent info (may not always apply).
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2098)
<!-- Reviewable:end -->

~~~~

<a id="pr-2102"></a>
### [#2102](https://github.com/databendlabs/openraft/pull/2102) test: jepsen: use thread-safe libfaketime

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
Clock faults make OpenRaft's multi-threaded Tokio runtime reload faketime configuration frequently. Use the synchronized library variant to prevent concurrent parser failures.

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2102)
<!-- Reviewable:end -->

~~~~

<a id="pr-2107"></a>
### [#2107](https://github.com/databendlabs/openraft/pull/2107) change: examples: wire pre-vote RPCs

已合并 · 选举、复制与成员变更

~~~~text
Examples need real pre-vote RPCs to avoid disruptive elections. Enable pre-vote in the memstore example.

BREAKING CHANGE: GroupRouter implementors must provide pre_vote.

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [ ] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [ ] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2107)
<!-- Reviewable:end -->

~~~~

<a id="pr-2110"></a>
### [#2110](https://github.com/databendlabs/openraft/pull/2110) test: jepsen: address liveness review

已合并 · 选举、复制与成员变更

~~~~text
## Summary

Closes #2109. Addresses the six follow-ups from the review of #2079.

- Stop liveness sampling and ordinary workload generation after a harness failure, preserve recovery, and skip final workload checks.
- Validate five distinct nodes during CLI preparation and reject explicit `--nemesis`, `--packet-mode`, and `--time-limit` options in liveness mode. Document the fixed ten-second observation window.
- Rename `cut!` parameters to describe the node and its peers.
- Document the heartbeat gate across all scenarios and explain the lease expiry, election retry, and observed margin behind the 1.5-second progress deadline.
- Run liveness through the shared CI matrix.

## Testing

- `make verify` passed.
- `make -C jepsen clojure-lint` passed.
- `make -C jepsen unit-test` passed: 220 tests, 1,989 assertions, no failures or errors.
- Docker scenarios were not rerun. The nine runs cited in the README are earlier measurements from the review.

**Checklist**

- [x] Updated documentation with pertinent information.
- [x] Squashed changes into one logical commit.
- [x] Added unit tests.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2110)
<!-- Reviewable:end -->

~~~~

<a id="pr-2112"></a>
### [#2112](https://github.com/databendlabs/openraft/pull/2112) test: jepsen: add two-leaf partition scenario

已合并 · 选举、复制与成员变更

~~~~text
Adds a fixed five-voter two-leaf partition test: node 1 remains connected to a quorum while node 4 can reach only node 2. With pre-vote enabled, the test requires unchanged leadership and terms, recurring successful writes during the 20-second partition, and catch-up after healing. Recovery reads precede new writes so overwrites cannot hide lost acknowledged values.

Separates `make -C jepsen safety` and `make -C jepsen liveness SCENARIO=...`. The combined `test` target runs both sequentially, and the dedicated liveness CI job runs bridge-partition and two-leaf-partition independently.

Validation: both live liveness scenarios passed with seed 123456; 234 Jepsen unit tests, app tests, Clojure lint, and `make verify` passed. The final cleanup removed unused pre-heal counters and was verified with the unit suite, lint, and `make verify`.

Closes #2111

**Checklist**

- [x] Updated guide with pertinent info.
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2112)
<!-- Reviewable:end -->

~~~~

<a id="pr-2115"></a>
### [#2115](https://github.com/databendlabs/openraft/pull/2115) test: jepsen: clean up liveness scenarios

已合并 · 选举、复制与成员变更

~~~~text
The two Jepsen liveness scenarios used different internal names from their CLI names, and the two-leaf scenario depended on helpers defined by the bridge scenario. This aligns namespaces, operation names, firewall chains, configuration keys, tests, and documentation with `bridge-partition` and `two-leaf-partition`, then moves metrics and history queries into shared namespaces.

The cleanup also removes the constant `:rules-verified?` field, moves shared Make target documentation to the harness section, and expresses the pre-vote option directly as `Some(enable_pre_vote)`. Scenario behavior and timing remain unchanged.

Validation:

- `make verify`
- 234 Jepsen unit tests with 2,158 assertions
- Clojure lint
- `make -C jepsen liveness SCENARIO=all SEED=123456`

Closes #2113

**Checklist**

- [x] Updated guide with pertinent info.
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2115)
<!-- Reviewable:end -->

~~~~

<a id="pr-2119"></a>
### [#2119](https://github.com/databendlabs/openraft/pull/2119) chore: reverse the CLAUDE.md-AGENTS.md symlink direction

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Now claude-code supports AGENTS.md as its agent instruction file. So I reverse the CLAUDE.md-AGENTS.md symlink direction. 



**Checklist**

- [ ] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [ ] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [ ] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2119)
<!-- Reviewable:end -->

~~~~

<a id="pr-2121"></a>
### [#2121](https://github.com/databendlabs/openraft/pull/2121) test: jepsen: clean up liveness guidance

已合并 · 选举、复制与成员变更

~~~~text
Keep CLI validation in one place and make fixed observation windows visible in help. Keep the Packet timing derivation together.

CLOSES #2114

<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->




**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2121)
<!-- Reviewable:end -->

~~~~

<a id="pr-2124"></a>
### [#2124](https://github.com/databendlabs/openraft/pull/2124) test: jepsen: add leader removal recovery

已合并 · 选举、复制与成员变更

~~~~text
## Summary

Add a Jepsen liveness scenario for recovery when a leader has appended its own removal but has not committed it. The test commits a joint configuration on two nodes, partitions their Raft traffic, appends the final configuration on the leader, then kills and restarts it with the same storage. After healing, the remaining voter must lead, commit and apply that exact final configuration, and preserve both a pre-crash write and a fresh write through linearizable reads.

Leader restoration is disabled only for this scenario so the restart exercises campaigning by a committed voter. The scenario uses the existing `make -C jepsen liveness` selection and leaves other Jepsen modes unchanged.

## Validation

- `make verify`
- `make -C jepsen unit-test` — 243 tests, 2,229 assertions
- `make -C jepsen clojure-lint`
- Repeated real Jepsen runs of this scenario, plus a negative run with committed-voter campaigning disabled

Closes #2123. Relates to #2091.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2124)
<!-- Reviewable:end -->

~~~~

<a id="pr-2128"></a>
### [#2128](https://github.com/databendlabs/openraft/pull/2128) test: jepsen: address leader removal review

已合并 · 选举、复制与成员变更

~~~~text
## Summary

Address the follow-up findings from the leader-removal-recovery scenario review. The membership endpoint now returns the same flat error shape as the other write routes, and partition installation uses one remote shell command per node so the final membership proposal does not race the 300 ms leader lease.

The cleanup also fixes the stale CLI assertion, evaluates node validation once, uses the shared Raft port default, and keeps readiness retries outside the client-operation error handler.

## Validation

- `make verify`
- `make -C jepsen app-lint`
- `make -C jepsen app-test`
- `make -C jepsen clojure-lint`
- `make -C jepsen unit-test` — 244 tests, 2,236 assertions
- `make -C jepsen liveness SCENARIO=leader-removal-recovery` — valid with full scenario coverage and recovery in 597 ms

Closes #2125.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2128)
<!-- Reviewable:end -->

~~~~

<a id="pr-2129"></a>
### [#2129](https://github.com/databendlabs/openraft/pull/2129) test: jepsen: clean up liveness docs

已合并 · 选举、复制与成员变更

~~~~text
## Summary

Clean up the Jepsen liveness documentation and remove duplicated history filtering from the bridge and two-leaf scenario checkers. The README now has one current module inventory and explicit run examples for all three liveness scenarios, while each scenario namespace states the property its checker requires.

The shared `history/nemesis-events` query preserves the existing checker behavior and avoids maintaining identical filters in both scenarios.

## Validation

- `make verify`
- `make -C jepsen clojure-lint`
- `make -C jepsen unit-test` — 243 tests, 2,227 assertions

Closes #2122.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2129)
<!-- Reviewable:end -->

~~~~

<a id="pr-2136"></a>
### [#2136](https://github.com/databendlabs/openraft/pull/2136) chore: remove an unexist dir from typos phony

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Remove a nonexistent directory from the typos phony. 


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2136)
<!-- Reviewable:end -->

~~~~

<a id="pr-2164"></a>
### [#2164](https://github.com/databendlabs/openraft/pull/2164) chore: ci: refresh contributors monthly

已合并 · 工程维护、构建、文档与测试清理

~~~~text
Contributor resources and the README contributor section currently require manual refreshes. Add a workflow that runs on the first day of each month at 01:17 UTC, with a manual trigger, and opens or updates one PR when generated files change.

The workflow reuses `make -C scripts/contributors` and preserves the existing contributor policy, including removals. It copies the generated Markdown into the README contributor section and limits commits to the README and contributor resources. Unchanged output creates no PR. Repository settings must allow GitHub Actions to create pull requests.

**Validation**

- `make verify` passed.
- `actionlint .github/workflows/contributors.yml` passed.
- Local checks confirmed README synchronization is idempotent, preserves surrounding content, and handles an empty contributor list.

**Checklist**

- [x] Updated guide with pertinent info (not applicable).
- [x] Squashed into one logical commit.
- [x] Validated the workflow and README update behavior locally; the hosted workflow has not been run yet.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2164)
<!-- Reviewable:end -->

~~~~

<a id="pr-2165"></a>
### [#2165](https://github.com/databendlabs/openraft/pull/2165) chore: scripts: format and lint Python

已合并 · 工程维护、构建、文档与测试清理

~~~~text
Normalize formatting and resolve Ruff findings across the Python maintenance scripts. Modernize type annotations and string formatting, guard optional module docstrings, and use `itertools.pairwise()` for adjacent logo rays while retaining the local lambda helpers. Mark the banner, contributor SVG, and required-check scripts executable.

Validation:
- `make verify` passed.
- Ruff 0.17.1 passed for all nine changed Python files; Python compilation passed.
- Light and dark logo SVG output matches the original output exactly.
- A temporary-directory smoke check verified versioned changelog input and combined output.

**Checklist**

- [x] Updated guide with pertinent info (not applicable).
- [x] One logical commit.
- [x] Existing tests and targeted checks passed.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2165)
<!-- Reviewable:end -->

~~~~

<a id="pr-2185"></a>
### [#2185](https://github.com/databendlabs/openraft/pull/2185) fix: examples: prevent snapshot regression

已合并 · 存储、快照与 KV 示例

~~~~text
A local OpenDAL snapshot upload can finish after a newer snapshot has been installed. For example, snapshot 100 starts uploading, snapshot 200 is installed, and the completed upload then replaces `current_snapshot` with snapshot 100.

Compare `last_log_id` while holding the `current_snapshot` mutex and publish the completed snapshot only when no current snapshot exists or its log ID is strictly greater. This keeps a late upload from replacing an equal or newer snapshot.

Closes #2183.

**Validation**

- `make verify` passed.
- `make test-example-raft-kv-memstore-opendal-snapshot-data` passed, including the existing cluster test and a local single-worker regression test that failed before the fix and passed afterward. The regression test files are not included in this PR.

**Checklist**

- [x] Updated guide with pertinent info (not applicable).
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:) — regression verified locally as described above.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2185)
<!-- Reviewable:end -->

~~~~

<a id="pr-2187"></a>
### [#2187](https://github.com/databendlabs/openraft/pull/2187) test: jepsen: reuse sm-rocks storage

已合并 · 存储、快照与 KV 示例

~~~~text
The Jepsen test app was derived from the RocksDB example but missed its migration to `sm-rocks`. It still maintained a separate in-memory state machine and JSON snapshots, so fixes to the shared RocksDB state machine did not reach Jepsen.

Replace the duplicated store with `sm-rocks` and `log-rocks` in separate databases, read through the state-machine worker, and reuse the RocksDB example's checkpoint HTTP transport. Snapshot requests use the same 10-second timeout as the example. Jepsen's string node IDs, HTTP API, configuration flags, and restart recovery gate are preserved.

The old single-database layout is not migrated. Each Jepsen run starts with clean storage; manual upgrades must also use a fresh directory.

Closes #2186.

Validation:
- `CARGO_NET_OFFLINE=true make verify`
- `CARGO_NET_OFFLINE=true make -C jepsen app-test`
- Full Docker Jepsen fault runs were not run locally.

**Checklist**

- [x] Updated documentation with the storage layout and upgrade behavior.
- [x] One logical commit describing the change.
- [x] Existing tests pass; shared storage and snapshot tests remain in the RocksDB components and example.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2187)
<!-- Reviewable:end -->

~~~~

<a id="pr-2188"></a>
### [#2188](https://github.com/databendlabs/openraft/pull/2188) fix: sm-rocks: preserve relative-path stores

已合并 · 存储、快照与 KV 示例

~~~~text
When `sm-rocks` is opened with a relative base directory, startup cleanup compares relative directory entries with an absolute active-generation path and deletes the live database directory. After #2187 switched `openraft-test-app` to `sm-rocks`, Jepsen's default relative data paths exposed this bug: the first checkpoint failed with a missing WAL file and stopped Raft.

Create and canonicalize the base directory before opening the state machine so cleanup compares paths in the same form. Add a focused regression test that opens a relative path, checks that the active directory survives, writes a value, and builds a snapshot. Update the existing directory-layout assertion to account for canonical paths.

Validation:
- The regression's active-directory assertion fails before the fix and passes after it.
- `make test-example-sm-rocks`: all 19 tests pass.
- `make verify`: passes after simplifying the regression test.
- Local five-node Jepsen `partition` and `process` runs, each with a 60-second workload and seed `3675436379784668397`: both report `valid? true`; snapshots succeed with no panics or missing-file errors. These ran on ARM64 Docker with a temporary native library-path adjustment; the full CI matrix has not been run locally.

Refs #2186. Follow-up to #2187.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2188)
<!-- Reviewable:end -->

~~~~

<a id="pr-2189"></a>
### [#2189](https://github.com/databendlabs/openraft/pull/2189) test: jepsen: preserve failover during pauses

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
The [pause job](https://github.com/Phoenix500526/openraft/actions/runs/39227952812/job/117978768768) reported `no-success-with-quorum` after pausing the cached leader. Its roughly five-second pause window ended before the client's five-second HTTP timeout could trigger failover. Extending the window exposed another problem: an indeterminate mutation caused Jepsen to recreate the client and reset its selected endpoint to the initial node. Consecutive mutation timeouts could also bounce between the first two paused endpoints.

Increase the pause scheduling interval to 30 seconds (15–45 seconds with jitter, before subtracting installation time), reuse the HTTP client across logical processes to retain routing state, and rotate the next operation's endpoint past the failed node. Indeterminate mutations still return `:info` and are not retried automatically. Availability checks still require success before paused nodes resume.

Add regression tests for the shortest pause interval with installation latency and for successive indeterminate writes through Jepsen's real `ClientWorker`.

Validation:
- Both regression tests fail before their fixes and pass afterward.
- Clojure suite: 249 tests, 2,260 assertions, no failures or errors.
- `make -C jepsen clojure-lint` and `make verify`: pass, including the final review run.
- Local five-node ARM64 Docker pause test: 120 seconds with the failing CI seed `386993844692290790`, `valid? true`. The first pause of n1 and n5 completed 115 successful operations before resumption. The full CI fault matrix has not been rerun for this change.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2189)
<!-- Reviewable:end -->

~~~~

<a id="pr-2191"></a>
### [#2191](https://github.com/databendlabs/openraft/pull/2191) test: jepsen: restore pause CI coverage

已合并 · 故障注入、客户端切换与恢复验证

~~~~text
The longer pause interval reduced each default 60-second CI run from about three complete pause/resume episodes to one. Add optional `TIME_LIMIT` forwarding in the Jepsen Makefile and run the pause matrix entry for 180 seconds to restore coverage while retaining the 15-second minimum pause window.

Share `request-timeout-seconds` between the HTTP client and the pause-window regression test so future timeout changes cannot silently invalidate the test's bound.

Closes #2190

Validation:

- `make verify`
- `make -C jepsen clojure-lint`
- `make -C jepsen unit-test`: 249 tests, 2260 assertions, no failures or errors
- `actionlint .github/workflows/jepsen.yml`
- Makefile dry runs with the default arguments and custom `ARGS` confirm conditional `--time-limit` forwarding.
- Temporarily redefining the shared timeout to 8 seconds confirms the HTTP request uses it and the pause-window regression test fails as expected.

**Checklist**

- [x] Updated guide with pertinent info (not applicable).
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2191)
<!-- Reviewable:end -->

~~~~

<a id="pr-2193"></a>
### [#2193](https://github.com/databendlabs/openraft/pull/2193) test: jepsen: scope time limit to safety

已合并 · Jepsen 工作负载、判定与 CI

~~~~text
Setting `TIME_LIMIT` adds `--time-limit` to shared Makefile arguments, causing liveness runs to reject the option before starting. This also breaks the liveness phase of `test` and `jepsen`. Forward the time limit only from the safety recipe, following the existing `PACKET_ARGS` pattern.

Document the `TIME_LIMIT=180` example and clarify which Make variables apply to safety, liveness, or both. The final diff is limited to `jepsen/Makefile` and `jepsen/README.md`.

Closes #2192

Validation:

- `make verify`
- `make -C jepsen clojure-lint`
- `make -C jepsen unit-test`: 249 tests, 2260 assertions, no failures or errors
- One-time command inspection covered 16 combinations across `safety`, `liveness`, `test`, and `jepsen`, with empty/set `TIME_LIMIT` and default/custom `ARGS`. Verified that time-limit and packet-mode options reach only safety, while seed, snapshot threshold, and custom common arguments reach both categories. Docker was replaced with an output command and SSH key creation was skipped for this inspection.

**Checklist**

- [x] Updated guide with pertinent info.
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2193)
<!-- Reviewable:end -->



~~~~

<a id="pr-2196"></a>
### [#2196](https://github.com/databendlabs/openraft/pull/2196) fix: membership: allow removed leader changes

已合并 · 选举、复制与成员变更

~~~~text
A leader removed from the committed membership can continue leading until it steps down. Proposing another membership entry in that window, including the uniform step after a joint configuration excludes the leader, currently panics in debug builds.

Remove the two debug assertions in `ReplicationHandler::append_membership()` and the unused import. This preserves the existing release behavior. Membership APIs still require an active `engine.leader`, no leadership transfer in progress, and a valid leader lease. Stepping down clears `engine.leader`, so subsequent proposals are rejected.

Fixes #2169.

Validation: `make verify` passed during implementation with this production diff. Two temporary regression tests reproduced the panic before the change and passed afterward, including rejection after step-down; they are not included in this PR.

**Checklist**

- [x] Updated guide with pertinent info (not applicable).
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:) Existing suite passed; no new tests included.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2196)
<!-- Reviewable:end -->

~~~~

<a id="pr-2198"></a>
### [#2198](https://github.com/databendlabs/openraft/pull/2198) docs: membership: clarify learner metadata

已合并 · 选举、复制与成员变更

~~~~text
The dynamic membership guide says that re-adding an existing learner or voter updates its metadata. Correct it to state that existing metadata is not overwritten.

`add_learner()` uses [`ChangeMembers::AddNodes`](https://github.com/databendlabs/openraft/blob/7e70d47693b5b03faff92009928e78bcd3dbbaf4/openraft/src/raft/api/management.rs#L239-L245). The [`AddNodes` implementation](https://github.com/databendlabs/openraft/blob/7e70d47693b5b03faff92009928e78bcd3dbbaf4/openraft/src/membership/membership.rs#L504-L510) calls `self.nodes.entry(node_id).or_insert(node)`, preserving metadata already stored for that ID.

Validation: `make verify` passed before the final wording adjustment; `git diff --check` passed on the final commit. This is a one-line documentation change.

**Checklist**

- [x] Updated guide with pertinent info.
- [x] One logical commit.
- [x] Existing verification passed; no new unit test needed for this documentation correction.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2198)
<!-- Reviewable:end -->

~~~~

<a id="pr-2200"></a>
### [#2200](https://github.com/databendlabs/openraft/pull/2200) test: jepsen: cover consecutive leader removals

已合并 · 选举、复制与成员变更

~~~~text
The membership nemesis currently covers ordinary shrink/grow operations, but does not require a leader removed from the configuration to complete a subsequent membership change.

Add `shrink-twice` to the existing membership schedule: send `{A,B,C,D,E} -> {B,C,D,E} -> {C,D,E}` directly to leader A. Before the second request, confirm that the first configuration is committed and A still leads despite being neither a voter nor a learner. Disable removed-leader automatic step-down only in the Jepsen application. Preserve the existing shrink/grow mix, four-node schedule, and chaos coverage policy.

Timeouts and leadership changes use ordinary recovery without earning double-shrink coverage. Complete initial growth before scheduling the double shrink so pending node startup cannot consume the required operation. Add regression tests for direct routing, recovery, coverage evidence, and the default 60-second schedule across ten seeds.

Related to #2174; this change adds coverage through the existing membership nemesis without introducing a separate scenario or a leader-transfer endpoint.

Validation:
- `make verify`
- `make -C jepsen clojure-lint`
- `make -C jepsen unit-test`: 258 tests, 2,362 assertions passed on this branch
- Earlier integration runs with this membership implementation, before moving it to this standalone branch: five-node membership (60 seconds, seed 3) and chaos (180 seconds, seed 3) both passed, exercised all three membership changes, and passed recovery and linearizability checks

**Checklist**

- [x] Updated guide with pertinent info.
- [x] Squashed to one logical commit.
- [x] Added unit and regression tests.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2200)
<!-- Reviewable:end -->

~~~~

<a id="pr-2201"></a>
### [#2201](https://github.com/databendlabs/openraft/pull/2201) refactor: remove unused progress and I/O helpers

已合并 · 工程维护、构建、文档与测试清理

~~~~text
Remove three unused crate-private helpers: `ProgressEntry::sending_start()`, `IOId::committed_leader_id()`, and `LogIOId::committed_vote()`. Also remove the now-unused `CommittedLeaderIdOf` import. This deletes dead code and its `allow(dead_code)` annotations without changing the public API.

Validation: `make verify`.

**Checklist**

- [x] Guide updates are not needed for this internal cleanup.
- [x] One logical commit.
- [x] Existing tests and checks pass; no new behavior to test.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2201)
<!-- Reviewable:end -->

~~~~

<a id="pr-2203"></a>
### [#2203](https://github.com/databendlabs/openraft/pull/2203) refactor: clean up dead code annotations

已合并 · 工程维护、构建、文档与测试清理

~~~~text
Remove redundant `#[allow(dead_code)]` attributes from existing code, and compile the test-only `ProgressEntry::testing_new` and `with_inflight` helpers only under `#[cfg(test)]`.

Also delete `reject_leadership.rs`, which was left behind after `RejectVote` replaced it and its module declaration was removed.

Validation: tests were not run for this change, as requested.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2203)
<!-- Reviewable:end -->

~~~~

<a id="pr-2206"></a>
### [#2206](https://github.com/databendlabs/openraft/pull/2206) test: replication: tolerate transfer log progress

已合并 · 选举、复制与成员变更

~~~~text
The leader-transfer backoff test can time out after replication has already recovered: node 2 may become leader and apply its no-op entry at index 7 before the metrics waiter observes index 6.

Wait for the applied index to reach at least the target index. The one-second deadline still verifies that transfer resets the five-second backoff, and the explicit `Some(false)` case continues to require the follower to remain behind.

https://github.com/databendlabs/openraft/actions/runs/39883531553/job/120186267340


Validation: `make verify` passed, including all three `t52_reset_backoff` tests.

**Checklist**

- [x] Updated guide with pertinent info (not applicable: test-only fix).
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2206)
<!-- Reviewable:end -->

~~~~

<a id="pr-2207"></a>
### [#2207](https://github.com/databendlabs/openraft/pull/2207) test: jepsen: restore default step-down coverage

已合并 · 选举、复制与成员变更

~~~~text
#2200 forced `StepDownPolicy::Never` in every Jepsen run, removing coverage of the default removed-leader step-down policy. Select the policy once from the seed: even seeds retain OpenRaft's default, and odd seeds select `Never`. Record the choice in the test configuration and startup logs, and preserve it across node restarts through an explicit test-app flag.

Require successful `shrink-twice` coverage only for `Never` runs with at least five nodes. Both modes still validate double-shrink evidence, and default-policy runs accept ordinary shrink recovery if the removed leader steps down before the second request.

Also reuse `shrink-candidates`, check the intermediate quorum once, replace the positional `direct?` flag and temporary atoms with a direct-request helper, log both direct requests, and correct the three-voter fixture name. OpenRaft's default policy is unchanged.

Validation:
- `make verify` passed.
- `make -C jepsen clojure-lint app-lint app-test` passed.
- `make -C jepsen unit-test`: 260 tests, 2389 assertions, zero failures or errors. New regression checks failed before the implementation.
- Two five-node, 90-second Jepsen membership runs with seeds 0 and 1 passed linearizability and final restoration/recovery checks. Both observed grow, shrink, and shrink-twice.
- Final code and independent architecture review found no outstanding issues.

Closes #2202.

**Checklist**

- [x] Updated guide with pertinent info (`jepsen/README.md`).
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2207)
<!-- Reviewable:end -->

~~~~

<a id="pr-2208"></a>
### [#2208](https://github.com/databendlabs/openraft/pull/2208) chore: remove duplicated dead_code annotation

已关闭未合并

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Remove a duplicated #[allow(dead_code)]


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2208)
<!-- Reviewable:end -->

~~~~

<a id="pr-2209"></a>
### [#2209](https://github.com/databendlabs/openraft/pull/2209) chore: remove duplicated dead_code annotation

已合并 · 工程维护、构建、文档与测试清理

~~~~text
<!--
Thank you for taking the time to open a pull request!
Please review the checklist below and perform each of
the applicable tasks. ❤️!

A great pull-request has only one commit:
Before publish a PR(already published PR should not be rebased), rebase your branch onto `main` and squash them into one commit with:
`git update-ref refs/heads/my_branch $(echo "commit_message" | git commit-tree my_branch^{tree} -p main)`

Replace `my_branch` and `commit_message` with actual values.
-->

Remove redundant #[allow(dead_code)] attributes from existing code


**Checklist**

- [x] Updated guide with pertinent info (may not always apply). <!-- Mark complete if nothing to do. -->
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:)

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2209)
<!-- Reviewable:end -->

~~~~

<a id="pr-2210"></a>
### [#2210](https://github.com/databendlabs/openraft/pull/2210) refactor: openraft: gate engine test helper

已合并 · 工程维护、构建、文档与测试清理

~~~~text
`Engine::calc_server_state` is only used by unit tests and benchmarks, but it was compiled into normal library builds with `#[allow(dead_code)]`.

Move the helper and its `ServerState` import into the existing `#[cfg(any(test, feature = "bench"))]` module. This removes the dead-code allowance while keeping both callers supported, with no runtime behavior or public API changes.

Validation: `make verify` passed, including formatting, feature checks, Clippy, documentation, doctests, benchmark and runtime tests, unit tests, integration tests, and macro expansion tests.

**Checklist**

- [x] Updated guide with pertinent info (not applicable: internal helper only).
- [x] Squash down commits to one or two logical commits which clearly describe the work you've done.
- [x] Unittest is a friend:) Existing tests pass via `make verify`.

<!-- Reviewable:start -->
- - -
This change is [<img src="https://reviewable.io/review_button.svg" height="34" align="absmiddle" alt="Reviewable"/>](https://reviewable.io/reviews/databendlabs/openraft/2210)
<!-- Reviewable:end -->

~~~~
