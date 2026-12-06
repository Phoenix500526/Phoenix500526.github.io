# xline-kv/Xline 贡献核对记录

核对日期为 2026-12-06。按目标仓库和作者 Phoenix500526 查询 GitHub，包含全部 128 个 PR。110 个已合并，18 个关闭未合并，0 个仍开放。以 PR 的合并时间判定合并状态。

[在 GitHub 上查看 Phoenix500526 提交给 Xline 的全部 PR](https://github.com/xline-kv/Xline/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献索引

每个 PR 按主要工作归入一组。编号指向下方原始描述。

- **存储、吞吐与压缩**　[#185](#pr-185)、[#187](#pr-187)、[#192](#pr-192)、[#225](#pr-225)、[#227](#pr-227)、[#311](#pr-311)、[#380](#pr-380)、[#393](#pr-393)、[#401](#pr-401)、[#776](#pr-776)

- **共识、修订号与成员变更**　[#238](#pr-238)、[#269](#pr-269)、[#276](#pr-276)、[#286](#pr-286)、[#302](#pr-302)、[#636](#pr-636)、[#639](#pr-639)、[#658](#pr-658)

- **Watch、租约、锁与服务接口**　[#132](#pr-132)、[#191](#pr-191)、[#239](#pr-239)、[#243](#pr-243)、[#249](#pr-249)、[#260](#pr-260)、[#340](#pr-340)、[#444](#pr-444)、[#451](#pr-451)、[#459](#pr-459)、[#477](#pr-477)、[#480](#pr-480)、[#665](#pr-665)、[#678](#pr-678)、[#683](#pr-683)、[#820](#pr-820)

- **配置、部署、基准与测试基础设施**　[#116](#pr-116)、[#123](#pr-123)、[#145](#pr-145)、[#175](#pr-175)、[#177](#pr-177)、[#204](#pr-204)、[#294](#pr-294)、[#341](#pr-341)、[#359](#pr-359)、[#362](#pr-362)、[#462](#pr-462)、[#538](#pr-538)、[#560](#pr-560)、[#605](#pr-605)、[#651](#pr-651)、[#786](#pr-786)

- **发布、CI、文档、依赖与社区维护**　[#124](#pr-124)、[#131](#pr-131)、[#140](#pr-140)、[#147](#pr-147)、[#152](#pr-152)、[#167](#pr-167)、[#196](#pr-196)、[#207](#pr-207)、[#208](#pr-208)、[#257](#pr-257)、[#261](#pr-261)、[#265](#pr-265)、[#266](#pr-266)、[#274](#pr-274)、[#295](#pr-295)、[#298](#pr-298)、[#305](#pr-305)、[#307](#pr-307)、[#313](#pr-313)、[#314](#pr-314)、[#315](#pr-315)、[#326](#pr-326)、[#347](#pr-347)、[#349](#pr-349)、[#354](#pr-354)、[#381](#pr-381)、[#383](#pr-383)、[#411](#pr-411)、[#442](#pr-442)、[#475](#pr-475)、[#488](#pr-488)、[#490](#pr-490)、[#492](#pr-492)、[#525](#pr-525)、[#530](#pr-530)、[#532](#pr-532)、[#534](#pr-534)、[#539](#pr-539)、[#559](#pr-559)、[#578](#pr-578)、[#599](#pr-599)、[#600](#pr-600)、[#606](#pr-606)、[#622](#pr-622)、[#634](#pr-634)、[#637](#pr-637)、[#662](#pr-662)、[#727](#pr-727)、[#744](#pr-744)、[#754](#pr-754)、[#758](#pr-758)、[#768](#pr-768)、[#781](#pr-781)、[#783](#pr-783)、[#785](#pr-785)、[#794](#pr-794)、[#817](#pr-817)、[#839](#pr-839)、[#849](#pr-849)、[#866](#pr-866)

## 从描述中容易遗漏的修复

| 故障或限制 | 已合并 PR | 核对依据 |
| --- | --- | --- |
| 并发执行顺序与 revision 分配顺序不一致，导致 KV 读测试偶发失败 | #238、#269 | issue #228、#254。后续改为调整 revision 生成逻辑，另增并发顺序回归测试。 |
| 偶数节点时 CURP superquorum 算错，集群扩容也有边界问题 | #636、#639、#658 | issue #635、#661。分别涉及阈值计算、单节点扩容以及已有集群新增成员后无法启动。 |
| 压缩恢复测试中，工作线程创建快照时触发错误的调试断言 | #286 | issue #285 的复现用例是 `recovery_after_compaction`。合并代码在 `ce.snapshot().await` 成功后，将已应用索引与快照索引的相等断言改为小于等于。 |
| 租约服务可能从客户端缓存取得过期的 leader ID | #302 | issue #299 和 lease_server 的调用变更。 |
| Watch 的退出通知可能丢失；另一处 revision 通知遗漏会导致 kubeadm init 超时 | #340、#678 | 分别核对 issue #339、#677。前者加入响应端关闭后的任务退出测试，后者跟踪已通知的 revision。 |
| 锁在使用期间因租约未续期而失效 | #820 | issue #664、#684。合并的是 session 自动续租方案，早期尝试 #666 已关闭未合并。 |
| RocksDB 批写事务遇到暂时性竞争就失败 | #776 | issue #774 和合并代码。仅对 Busy 或 TryAgain 有界重试。 |
| 基准在集群就绪前发请求而 panic，模拟 WAN 的延迟超过 RPC 超时，基准客户端还曾连不上服务端 | #123、#204、#462 | PR 描述和 issue #461，均属基准工具或其运行配置。 |
| 锁 RPC 验证用例有时卡住 | #665 | PR 描述将影响范围限定在验证用例。 |

## 项目设计、性能与维护工作的依据

- #185、#187、#380 记录了三个环节：定义存储接口并实现内存测试引擎、接入 RocksDB、让 CURP 也能选择后端并从磁盘恢复投票和日志。
- #393 将 revision 索引的插入推迟到数据 flush 成功之后，省去再次查找并标记为可用的操作。作者在 10 个客户端、10 万 key 空间的 put 对照实验中测得，移除标记步骤后 RocksDB 吞吐从 339 增至 1,686 请求/秒。这个数字只适用于该实验。#227 单独改进了 CURP 日志复制的批处理。[实验条件和原始数据](https://github.com/xline-kv/Xline/issues/324#issuecomment-1637295726)
- #451 将 protobuf 定义抽成服务端与 SDK 共用的子模块。#477、#480 梳理业务服务、CURP 和客户端的错误传递，并测试 CURP 错误与 gRPC 状态的转换。#145、#177 提供集群启动配置和默认值文档。
- #265、#266、#354、#383 涉及维护者名单、评审资料和组织迁移。CNCF 的 onboarding 讨论另有本人协调 GitHub 组织迁移、DCO 和许可扫描的记录。#207、#307、#326 涉及版本发布、发布说明和镜像自动化。[CNCF onboarding 记录](https://github.com/cncf/sandbox/issues/156)
- 项目经历自 2022 年 10 月起、本人撰写 Jepsen 分析，均来自作者提供的贡献附件。此仓库最早的署名 PR 是 2022 年 12 月的 #116。CNCF 文章署名为 DatenLord，正文记录了异步持久化与 revision 顺序的分析。[Jepsen 分析原文](https://www.cncf.io/blog/2024/02/19/analysis-of-xline-jepsen-tests/)

## 全部 PR 原始描述

按编号排列。每条保留 GitHub 标题、状态和描述；原文使用代码块显示。空描述单独标明。

<a id="pr-116"></a>
### [#116](https://github.com/xline-kv/Xline/pull/116) fix proto compile error

已合并 · 配置、部署、基准与测试基础设施

~~~~text
This pr aims to fix issue #115.  It added a build option `--experimental_allow_proto3_optional` to make the `cargo build --release` run successfully.

Signed-off-by: Phoeniix Zhao <Phoenix500526@163.com>
~~~~

<a id="pr-121"></a>
### [#121](https://github.com/xline-kv/Xline/pull/121) Adding an independent section to describe the dependencies.

已关闭未合并

（原始描述为空）

<a id="pr-123"></a>
### [#123](https://github.com/xline-kv/Xline/pull/123) fix panic in a benchmark

已合并 · 配置、部署、基准与测试基础设施

~~~~text
A panic happened in the first bench case when I run the `benchmark.sh`.  That's because the benchmark program sent requests to the cluster while it is not yet booted up. 
~~~~

<a id="pr-124"></a>
### [#124](https://github.com/xline-kv/Xline/pull/124) adding a dependencies section in CONTRIBUTING.md

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Adding some dependencies information for building the latest protoc from the source code. Extracting them into a new section to make the doc structure neater.
~~~~

<a id="pr-131"></a>
### [#131](https://github.com/xline-kv/Xline/pull/131) Update readme doc and add some template files

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
update the `Roadmap` section in README.md and add a pr and some issue template files
~~~~

<a id="pr-132"></a>
### [#132](https://github.com/xline-kv/Xline/pull/132) using AtomicBool to replace Mutex<bool> for better efficiency

已合并 · Watch、租约、锁与服务接口

~~~~text
Using AtomicBool to replace Mutex<bool> in the `AuthStoreBackend` definition. There is no need to use mutex here. Using AtomicBool would be better.
~~~~

<a id="pr-135"></a>
### [#135](https://github.com/xline-kv/Xline/pull/135) [feature] enable xline server to boot from a config file

已关闭未合并

~~~~text
adding some configuration definitions and making it compatible with the command line arguments.
~~~~

<a id="pr-140"></a>
### [#140](https://github.com/xline-kv/Xline/pull/140) update the contributing guide doc

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Update the contributing guide doc.

* what changes does this pull request make?
Update the contributing guide doc. 

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-145"></a>
### [#145](https://github.com/xline-kv/Xline/pull/145) Make everything configurable

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Please briefly answer these questions:
Enable XlineServer to boot from a given configuration file, including log config, cluster config, auth config, trace config

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Enables Xline server to boot from a configuration file, avoiding hard-coding some parameters, like `HEARTBEAT_INTERVAL`(#98 ) 

* what changes does this pull request make?
Add a config module in the util crate. 
Change the init logic of XlineServer, CurpServer and CurpClient

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-147"></a>
### [#147](https://github.com/xline-kv/Xline/pull/147) add Coverage check in .mergify.yml

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
The auto merge should be blocked when `Coverage` failed in the CI workflow.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-152"></a>
### [#152](https://github.com/xline-kv/Xline/pull/152) restrict clap version to [4.0.32, 4.1.0)

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
fix the issue that the CI workflow run failed for the clap version dependency

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
fix the issue that the CI workflow run failed for the clap version dependency

* what changes does this pull request make?
restrict the clap version in xline/Cargo.toml

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-167"></a>
### [#167](https://github.com/xline-kv/Xline/pull/167) update CHANGELOG.md for release v0.2.0

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Update CHANGELOG.md for the new release v0.2.0 publishing

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-175"></a>
### [#175](https://github.com/xline-kv/Xline/pull/175) Refactor shutdown

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Please briefly answer these questions:
Refactor the shutdown channel #174 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Refactor the shutdown channel, modify some variable names, comments and fix some typos in the code

* what changes does this pull request make?
Use a simple event listener to replace the Shutdown struct
Rename some variable names, fix some typos and modify some code comments to keep the code style consistent.

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-177"></a>
### [#177](https://github.com/xline-kv/Xline/pull/177) Add config doc

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Please briefly answer these questions:
add configuration doc and their default values in `USAGE.md`.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
#155 

* what changes does this pull request make?
add doc about the configuration file


* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-185"></a>
### [#185](https://github.com/xline-kv/Xline/pull/185) Persistent Layer Implementation

已合并 · 存储、吞吐与压缩

~~~~text
Please briefly answer these questions:
Given that a large pr will increase the review burden, I am preparing to split this feature into two pull requests. 
The first pr is to refactor the original storage layer to conform to the design described in issue #183. 
The second pr is to add rocksdb engine implementation.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
This is the first pull request.

* what changes does this pull request make?
Refactor the original persistent layer:
1. Define the interface between the middle DB layer and the lower storage layer, including the StorageEngine trait, WriteOperation struct, and the EngineError.
2. Implement a MemoryEngine to support tests.
3. Deine the interface between the upper store layer and the middle DB layer, including the StorageApi trait
4. Modify some XXStore logic, and add some error process logic.

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-187"></a>
### [#187](https://github.com/xline-kv/Xline/pull/187) Feature/rocksdb engine

已合并 · 存储、吞吐与压缩

~~~~text
Please briefly answer these questions:
This is the second pr based on #185, described in issue #183

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
- [X] implement RocksEngine and add tests to cover it
- [x] add configuration setting
- [ ] fail point test

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-191"></a>
### [#191](https://github.com/xline-kv/Xline/pull/191) Refactor/auth store

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:
refactor AuthStoreBackend implementation, including:
1. use a simple kv store model to replace the mvcc in that we don't need to store the event history of auth data.
2. extract some logic, especially the execute, after sync and permission check, from AuthStoreBackend;
3. add some test to improve test coverage.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-192"></a>
### [#192](https://github.com/xline-kv/Xline/pull/192) [refactor]: refactor engine error

已合并 · 存储、吞吐与压缩

~~~~text
Please briefly answer these questions:
refactor rocksdb engine implement

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
modify `EngineError::IoError` and refactor the rocksdb `From<RocksError>` trait.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-196"></a>
### [#196](https://github.com/xline-kv/Xline/pull/196) add cache action to speed up github action workflow

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Use GitHub cache action to speed up our workflows.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-204"></a>
### [#204](https://github.com/xline-kv/Xline/pull/204) add some necessary config to boot up an xline cluster in benchmark

已合并 · 配置、部署、基准与测试基础设施

~~~~text
We set 100ms to simulate the latency on the WAN, but our retry timeout and rpc timeout is only 50ms. Therefore,we need to extent the rpc timeout and retry timeout

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-207"></a>
### [#207](https://github.com/xline-kv/Xline/pull/207) Release Xline v0.3.0

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Update CHANGELOG.md for release v0.3.0.
Add a release workflow to upload the release.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-208"></a>
### [#208](https://github.com/xline-kv/Xline/pull/208) fix: correct rust toolchain version in release.yml

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
correct rust toolchain version in release.yml

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-222"></a>
### [#222](https://github.com/xline-kv/Xline/pull/222) Introduce batching logic in sync_task

已关闭未合并

~~~~text
Please briefly answer these questions:
Improving Xline throughput by batching in the high-load scenario. This pr is based on #217.  Close #220.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Improving Xline throughput by batching in the high-load scenario.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-225"></a>
### [#225](https://github.com/xline-kv/Xline/pull/225) test: add test coverage for write_all and read_exact

已合并 · 存储、吞吐与压缩

~~~~text
Please briefly answer these questions:
Add test coverage for `write_all` and `read_exact` in snapshot

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-227"></a>
### [#227](https://github.com/xline-kv/Xline/pull/227) New batching

已合并 · 存储、吞吐与压缩

~~~~text
Please briefly answer these questions:
Improving Xline throughput by batching in the high-load scenario. This pr is based on #224 . Close #220 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Improving Xline throughput by batching in the high-load scenario.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
  No
~~~~

<a id="pr-238"></a>
### [#238](https://github.com/xline-kv/Xline/pull/238) fix/bug-228

已合并 · 共识、修订号与成员变更

~~~~text
Closes #228

Please briefly answer these questions:
* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
   fix the issue #228 
* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
  No. I have already done a regressive benchmark, and this pr won't affect our performance.
~~~~

<a id="pr-239"></a>
### [#239](https://github.com/xline-kv/Xline/pull/239) Refactor: improve install_snapshot_stream generation logic

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:
use async_stream::stream! to generate install_snapshot stream, closes #230 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Viewing #230 for more details.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-243"></a>
### [#243](https://github.com/xline-kv/Xline/pull/243) refactor: improve lease server lease_keep_alive implementation

已合并 · Watch、租约、锁与服务接口

~~~~text
use async_stream::stream! to generate lease_keep_alive stream, closes #158 

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Reading #158  for more details.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-246"></a>
### [#246](https://github.com/xline-kv/Xline/pull/246) Refactor/dependencies

已关闭未合并

~~~~text
Please briefly answer these questions:
refactor kv server dependencies, close #250, #259
This pr is based on #245 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Viewing #250 , #259 for details.

* what changes does this pull request make?
1. Merge `KvWatcherInner` and `KvWatcher` into a `KvWatcher`. All the things a `KvWatcherInner` does is spawn a watcher task and construct a `KvWatcherInner` object. A function `watcher` is better suited to do such a thing than a concrete structure `KvWatcher` in that a function is stateless, making the dependency graph clearer.
2. Merge `KvStoreBackend` and `KvStore` together. The reason why we need a `KvStoreBackend` is that the `KvStore` need to keep a `KvWatcher` as its member variable. But it's unnecessary, the `KvStore` never uses the `KvWatcher`. 
3. Place the `KvWatcher` constructed logic into XlineServer.
4. Make some data structures depend on interfaces rather than concrete data types.

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-249"></a>
### [#249](https://github.com/xline-kv/Xline/pull/249) refactor: use async::stream macro to generate stream

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:
Generate a stream in a more human-readable way.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Reading #248 for more details.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-257"></a>
### [#257](https://github.com/xline-kv/Xline/pull/257) docs: update CHANGLOG.md and README.md to prepare release v0.4.0

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Update CHANGELOG and README doc, prepare for release 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-258"></a>
### [#258](https://github.com/xline-kv/Xline/pull/258) ci/coverage

已关闭未合并

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-260"></a>
### [#260](https://github.com/xline-kv/Xline/pull/260) Refactor/dependencies

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:
refactor kv server dependencies, close [#250], [#259] 
This pr is based on [#245]

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Viewing #250, and #259 for more details. 

* what changes does this pull request make?
1. Merge `KvWatcherInner` and `KvWatcher` into a `KvWatcher`. All the things a `KvWatcherInner` does is spawn a watcher task and construct a `KvWatcherInner` object. A function watcher is better suited to do such a thing than a concrete structure `KvWatcher` in that a function is stateless, making the dependency graph clearer.
2. Merge `KvStoreBackend` and `KvStore` together. The reason why we need a `KvStoreBackend` is that the `KvStore` need to keep a `KvWatcher` as its member variable. But it's unnecessary, the `KvStore` never uses the `KvWatcher`.
3. Place the `KvWatcher` constructed logic into `XlineServer`.
4. Make some data structures depend on interfaces rather than concrete data types.

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-261"></a>
### [#261](https://github.com/xline-kv/Xline/pull/261) Ci/coverage

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
1. refactor the coverage.sh in a more human-readable way.
2. add coverage for the engine crate
3. modify .mergifyl.yml to prevent auto-merge when the patch and project coverage dropdown

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-265"></a>
### [#265](https://github.com/xline-kv/Xline/pull/265) doc: update MAINTAINERS file

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

update the MAINTAINER file

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-266"></a>
### [#266](https://github.com/xline-kv/Xline/pull/266) doc: add curp blog for cncf sandbox review

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-269"></a>
### [#269](https://github.com/xline-kv/Xline/pull/269) Refactor/issue 254

已合并 · 共识、修订号与成员变更

~~~~text
Please briefly answer these questions:
Refactor the revision generation logic. Closes #254 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Read #254  for more details.

* what changes does this pull request make?
1. revert the commit cc64f3b24729770387177749750b5eabd195917b. I have run the `test_kv_get` for more than 50000 times and add a new integration test `concurrent_cmd_order_should_have_correct_revision` to make sure the issue #228  has already been fixed in this pr.
2. refactor the revision generation logic. Read #254 for more details.

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-274"></a>
### [#274](https://github.com/xline-kv/Xline/pull/274) doc: update documents

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Update some docs.  Closes: #271, #272, #273

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-276"></a>
### [#276](https://github.com/xline-kv/Xline/pull/276) Refactor/issue-251

已合并 · 共识、修订号与成员变更

~~~~text
Please briefly answer these questions:
Refactor lease server, based on pr #269. Closes #251 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Read #251 for more details. 

* what changes does this pull request make?
1. Inline `LeaseStoreBackend` into `LeaseStore`
2. Add a `RoleChange` trait and a new `State`, Read issue #251 for more details.
3. Add an integration test to cover

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-286"></a>
### [#286](https://github.com/xline-kv/Xline/pull/286) Fix/issue 285

已合并 · 共识、修订号与成员变更

~~~~text
Please briefly answer these questions:
Fix issue #285 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Read #285 for more details 

* what changes does this pull request make?
1. Modify a wrong assertion in the `cmd_worker`
2. Add some diagnostic messages for some assertions.

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-294"></a>
### [#294](https://github.com/xline-kv/Xline/pull/294) Refactor/XlineServer

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Please briefly answer these questions:
Refactor XlineServer.  Based on pr #276 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Read #293 for more details

* what changes does this pull request make?
1. remove some useless variables in the XlineServer 
2. break init_server into some small functions.

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-295"></a>
### [#295](https://github.com/xline-kv/Xline/pull/295) Ci/commit msg validation

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Validate commit messages in this pr

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-296"></a>
### [#296](https://github.com/xline-kv/Xline/pull/296) Ci/replace codecov

已关闭未合并

~~~~text
Please briefly answer these questions:
replace our code coverage tool in our current ci progress.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-298"></a>
### [#298](https://github.com/xline-kv/Xline/pull/298) Ci/cargo llvmcov

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
replace our code coverage tool in our current ci progress.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-302"></a>
### [#302](https://github.com/xline-kv/Xline/pull/302) Fix/issue 299

已合并 · 共识、修订号与成员变更

~~~~text
Please briefly answer these questions:
Fix issue #299 .

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Read issue #299  for more details.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-305"></a>
### [#305](https://github.com/xline-kv/Xline/pull/305) ci: skip commit message check job when executing scheduled ci on master branch

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Close issue #304.

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Read issue #304 for more detail.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-307"></a>
### [#307](https://github.com/xline-kv/Xline/pull/307) ci: auto generate release note when pushing a tag to repo

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
generate release note automatically when pushing a tag to the repo
* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-311"></a>
### [#311](https://github.com/xline-kv/Xline/pull/311) feat/compactor

已合并 · 存储、吞吐与压缩

~~~~text
Read #188 for more details.

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-313"></a>
### [#313](https://github.com/xline-kv/Xline/pull/313) fix/auto-merge

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
update .mergify.yml file

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-314"></a>
### [#314](https://github.com/xline-kv/Xline/pull/314) Release/v0.4.1

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Based on #312, prepare for publishing release v0.4.1

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-315"></a>
### [#315](https://github.com/xline-kv/Xline/pull/315) ci/release.yml

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
fix tag error in release.yml. Read [issue](https://github.com/adlerhsieh/prepare-release/issues/4) for more details.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-326"></a>
### [#326](https://github.com/xline-kv/Xline/pull/326) Ci/upload container image

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Update the MAINTAINER doc and upload a container image when publishing a new release. Closes #325.  

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Read #325 for more details.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-340"></a>
### [#340](https://github.com/xline-kv/Xline/pull/340) Codecov/fluctuation

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:
1. remove some non-determinism in tests. #338 
2. fix bug #339 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?
Add some test cases to cover some code branch determinism.
Fix bug #339 and add a test `test_watch_task_should_be_terminated_when_response_tx_is_closed` to cover it.

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-341"></a>
### [#341](https://github.com/xline-kv/Xline/pull/341) chore: check Cargo.lock in git

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Closes: #337

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-347"></a>
### [#347](https://github.com/xline-kv/Xline/pull/347) Update pre commit config

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
1. forbidden to commit directly to the main or master branch
2. run unit tests before every commit 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-349"></a>
### [#349](https://github.com/xline-kv/Xline/pull/349) chore: add commit-msg hook to validate commit message

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
add commit message hook to validate commit messages locally

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-354"></a>
### [#354](https://github.com/xline-kv/Xline/pull/354) Update readme and mergify

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
1. update Xline org from datenlord to xline-kv
2. update .mergify.yml file


* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-359"></a>
### [#359](https://github.com/xline-kv/Xline/pull/359) update xline binary version

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Closes: #327

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-362"></a>
### [#362](https://github.com/xline-kv/Xline/pull/362) test: add test case information in abort_on_panic macros

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Closes: #360

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-380"></a>
### [#380](https://github.com/xline-kv/Xline/pull/380) refactor: refactor curp_server storage implementation

已合并 · 存储、吞吐与压缩

~~~~text
Please briefly answer these questions:
make curp storage engine configurable.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-381"></a>
### [#381](https://github.com/xline-kv/Xline/pull/381) Typos/spell checker

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
add a spell-check tool to catch and correct any spelling errors in our code and comments

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-383"></a>
### [#383](https://github.com/xline-kv/Xline/pull/383) docs: add OpenSSF Best Practices Badge in README doc

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Add OpenSSF Best Practices Badge in the README doc to meet the requirement from cncf toc.  FYI: https://github.com/cncf/sandbox/issues/156
* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-393"></a>
### [#393](https://github.com/xline-kv/Xline/pull/393) Perf/txn

已合并 · 存储、吞吐与压缩

~~~~text
Please briefly answer these questions:
Improve txn put performance. Read issue #324 for more details

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-401"></a>
### [#401](https://github.com/xline-kv/Xline/pull/401) Feature/auto compactor

已合并 · 存储、吞吐与压缩

~~~~text
Please briefly answer these questions:
based on pr #399 and #394
1. implement auto-compaction logic, read #188 for more details
2. break down the dependencies between CurpServer and CurpClient.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-411"></a>
### [#411](https://github.com/xline-kv/Xline/pull/411) chore(release): update CHANGELOG.md and README.md for v0.5.0

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Prepare for publishing v0.5.0
* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-440"></a>
### [#440](https://github.com/xline-kv/Xline/pull/440) Perf/inner client batch

已关闭未合并

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-442"></a>
### [#442](https://github.com/xline-kv/Xline/pull/442) docs: modify the docker pulling command in quick-start.md

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
As the title description.
* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-444"></a>
### [#444](https://github.com/xline-kv/Xline/pull/444) refactor: refactor ProposeId implement

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
At present, the definition of `ProposeId` is `struct ProposeId(String)`. The reason for using a tuple struct is to implement some methods for the `ProposeId`, such as `new` and `into_inner`. However, this is unnecessary since the traits derived by `ProposeId` are already implemented by `String`, and `String` also provides a `from` method that can replace the `new` method. Therefore, defining `ProposeId` as an alias for `String` can make `ProposeId` more user-friendly. Additionally, whether `ProposeId` is defined as a type alias or as a tuple struct, the amount of work required to change the `ProposeId` type is roughly the same because all the call sites for the `new` method would need to be modified.

Furthermore, many business servers currently define their own `generate_propose_id`, but their implementations are identical. Therefore, I have extracted a common `generate_propose_id` method to reduce code duplication

* what changes does this pull request make?
1. modify ProposeId as a type alias
2. extract a shared function `generate_propose_id` to reuse

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-451"></a>
### [#451](https://github.com/xline-kv/Xline/pull/451) Refactor/dedup protobuf

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Extract the protobuf definition files (curp/proto and xlineapi/proto) as two submodules, and reuse them between xline server and xline client sdk.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-455"></a>
### [#455](https://github.com/xline-kv/Xline/pull/455) refactor/error-handling

已关闭未合并

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-459"></a>
### [#459](https://github.com/xline-kv/Xline/pull/459) Refactor/remove xline client

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:
In the previous releases, for testing purposes, we conducted functional tests on the lock server's RPC using the etcd client. However, starting from v0.4.1, since the xline-client has been preliminarily completed, we can re-implement some of the testing scenarios based on the xline-client.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-462"></a>
### [#462](https://github.com/xline-kv/Xline/pull/462) fix: benchmark client cannot connect to server

已合并 · 配置、部署、基准与测试基础设施

~~~~text
closes: 461

Please briefly answer these questions:
FYI: issue #461 
* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
~~~~

<a id="pr-475"></a>
### [#475](https://github.com/xline-kv/Xline/pull/475) chore: update curp/proto submodule's version

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
update the version of the submodule (curp/proto) from iGxnon/curp-proto 7e45d1 to xline-kv/curp-proto 669ed1

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-477"></a>
### [#477](https://github.com/xline-kv/Xline/pull/477) Refactor/error handling business module

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:
1. Refactor the Error handling logic in Xline Business Module. Read issue #463 for more detail.
2. Update the submodule xline-proto's version.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-480"></a>
### [#480](https://github.com/xline-kv/Xline/pull/480) Refactor/error handling curp and client

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:
Refactor the error-handling logic in Curp module and its client. FYI: #463 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-487"></a>
### [#487](https://github.com/xline-kv/Xline/pull/487) ci: add cache clean ci

已关闭未合并

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-488"></a>
### [#488](https://github.com/xline-kv/Xline/pull/488) Ci/clean cache

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
1. add a cache clean-up ci to remove the action cache when the pr is closed.
2. make all different jobs to reuse a same cache.
* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-489"></a>
### [#489](https://github.com/xline-kv/Xline/pull/489) Pre commit/update

已关闭未合并

~~~~text
Please briefly answer these questions:

Just a test, don't approve

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-490"></a>
### [#490](https://github.com/xline-kv/Xline/pull/490) chore: update submodules' versions

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
update the submodule's version.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-492"></a>
### [#492](https://github.com/xline-kv/Xline/pull/492) chore: update curp-proto's version

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
update curp-proto's version

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-523"></a>
### [#523](https://github.com/xline-kv/Xline/pull/523) chore: update curp-proto's version

已关闭未合并

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-525"></a>
### [#525](https://github.com/xline-kv/Xline/pull/525) Prepare to release Xline 0.6.0

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
This pr should be merged when #524  and #511 have been merged.


* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Update some docs

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-530"></a>
### [#530](https://github.com/xline-kv/Xline/pull/530) ci: checkout submodule in release ci processs

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-532"></a>
### [#532](https://github.com/xline-kv/Xline/pull/532) ci: pin cargo outdated's version to v0.13.1

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-534"></a>
### [#534](https://github.com/xline-kv/Xline/pull/534) docs: update README and CONTRIBUTING doc

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-538"></a>
### [#538](https://github.com/xline-kv/Xline/pull/538) build: modify the dockerfile and bootup logic

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Please briefly answer these questions:
Add a startup_xline.sh script to boot up xline service in docker. Therefore, we can generate the k8s pod template more smoothly.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-539"></a>
### [#539](https://github.com/xline-kv/Xline/pull/539) ci: fix rust toolchain's version for cargo-outdated

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-558"></a>
### [#558](https://github.com/xline-kv/Xline/pull/558) Ci/generate rsa key pair

已关闭未合并

~~~~text
Please briefly answer these questions:
generate a key pair in ci process

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-559"></a>
### [#559](https://github.com/xline-kv/Xline/pull/559) ci: remove validation_lock_client compile in validation action

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
The `cargo build --release` will compile validation_lock_client too. We don't need to compile one more time. 
* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-560"></a>
### [#560](https://github.com/xline-kv/Xline/pull/560) chore: boot up xline server from env

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-574"></a>
### [#574](https://github.com/xline-kv/Xline/pull/574) feat: add dns support

已关闭未合并

~~~~text
Please briefly answer these questions:
add dns resolve when xline server boot up

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-578"></a>
### [#578](https://github.com/xline-kv/Xline/pull/578) chore: update curp-proto's version

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-599"></a>
### [#599](https://github.com/xline-kv/Xline/pull/599) chore: update submodule's version

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-600"></a>
### [#600](https://github.com/xline-kv/Xline/pull/600) ci: running pull_request check on every branch

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Running pull_request ci check on every branch.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-605"></a>
### [#605](https://github.com/xline-kv/Xline/pull/605) chore: remove start_xline.sh script

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Please briefly answer these questions:
We don't need to use environment variables to specify the bootup args in that we can directly generate the xline boot up command. FYI: https://github.com/xline-kv/xline-operator/pull/43

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-606"></a>
### [#606](https://github.com/xline-kv/Xline/pull/606) Release/v0.6.1

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Update CHANGELOG for releasing 0.6.1, based on #605 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-608"></a>
### [#608](https://github.com/xline-kv/Xline/pull/608) Feat v0.7.0

已关闭未合并

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-622"></a>
### [#622](https://github.com/xline-kv/Xline/pull/622) docs: add dependency on protobuf-compiler in xline-client/README.md

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
add dependency on protobuf-compiler in xline-client/README.md

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-634"></a>
### [#634](https://github.com/xline-kv/Xline/pull/634) docs: update README doc

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-636"></a>
### [#636](https://github.com/xline-kv/Xline/pull/636) fix: fix the calculation logic of superquorum

已合并 · 共识、修订号与成员变更

~~~~text
Please briefly answer these questions:
Closes #635 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-637"></a>
### [#637](https://github.com/xline-kv/Xline/pull/637) chore: update xline version in Cargo.toml

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-639"></a>
### [#639](https://github.com/xline-kv/Xline/pull/639) Fix/check new config

已合并 · 共识、修订号与成员变更

~~~~text
Please briefly answer these questions:
allow a single node cluster to scale out to a multiple cluster. Based on pr #636 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-651"></a>
### [#651](https://github.com/xline-kv/Xline/pull/651) refactor: modify --client-use-backoff commandline arg

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
refactor the `client-use-backoff` cmd line arg.

* what changes does this pull request make?
1. rename the `client-use-backoff` as `client-fixed-backoff` 
2. modify the type of `client-fixed-backoff` from Option<bool> to bool
3. modify the default value of `client-fixed-backoff`


* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-658"></a>
### [#658](https://github.com/xline-kv/Xline/pull/658) fix:  fix xline member add bug

已合并 · 共识、修订号与成员变更

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
1. close issue #661 

* what changes does this pull request make?
1. enrich the `cluster_validation` test case to cover the whole member add process.
3. sort the `self_peer_urls` to match the `member.peer_urls` and add client URLs 
4. add a single node cluster mode flag to specify a special case —— scale out from one node cluster to a two nodes clsuter.

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-662"></a>
### [#662](https://github.com/xline-kv/Xline/pull/662) chore: update xlineapi proto's version

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
update xlineapi proto's version

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-665"></a>
### [#665](https://github.com/xline-kv/Xline/pull/665) Fix/lock rpc validation

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
fix the lock_rpc_validation test case will be stuck in some situations.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-666"></a>
### [#666](https://github.com/xline-kv/Xline/pull/666) fix: add keep alive logic for xlinectl lock command

已关闭未合并

~~~~text
Closes: #664

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
fix issue #664 

* what changes does this pull request make?
1. remove the lease client from LockClient
2. add keep alive logic for xlinectl lock cmd

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-678"></a>
### [#678](https://github.com/xline-kv/Xline/pull/678) fix: xline watcher will loss event

已合并 · Watch、租约、锁与服务接口

~~~~text
Closes: #677

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Add a HashSet to track all notified revision. 

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-683"></a>
### [#683](https://github.com/xline-kv/Xline/pull/683) Refactor/better debug

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:
Currently, some gRPC requests and responses consist of bytes and are not human-readable. I implemented the Display trait for these requests and responses so they can be output in a more developer-friendly format. The reason for implementing Display instead of Debug is that Prost automatically derives Debug for all requests and responses. This pr can reduce the log content size which mentioned in issue #516 .

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Implement Display trait for some requests and responses

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
no
~~~~

<a id="pr-726"></a>
### [#726](https://github.com/xline-kv/Xline/pull/726) chore: ignore hyper dependency update

已关闭未合并

~~~~text
Please briefly answer these questions:
Prevent automatic upgrade of hyper from 0.14.28 to 1.0.0, as tonic depends on deprecated data structures, such as `AddrStream` and `AddrIncoming`.
FYI: https://github.com/hyperium/hyper/issues/2850

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-727"></a>
### [#727](https://github.com/xline-kv/Xline/pull/727) chore: add an issue bot

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
add an issue bot so that contributors can assign the issue to themselves.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-744"></a>
### [#744](https://github.com/xline-kv/Xline/pull/744) fix: switch help command permission level to read

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-754"></a>
### [#754](https://github.com/xline-kv/Xline/pull/754) ci: fix crate-ci/typos version to v1.19.0

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-758"></a>
### [#758](https://github.com/xline-kv/Xline/pull/758) chore: bump ruct toolchain version from 1.71.0 to 1.74.0

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Depends-On: #776 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
bump rustc toolchain version from 1.71.0 to 1.74.0 

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-759"></a>
### [#759](https://github.com/xline-kv/Xline/pull/759) ci: ignore RUSTSEC-2024-0332 in audit

已关闭未合并

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
fix cargo-audit failed issue in ci. The root cause can be viewed in [CONTINUATION Flood](https://rustsec.org/advisories/RUSTSEC-2024-0332.html). The `tonic` depends on this `h2` crate. And this `--ignore` option will be removed after [pr 1670](https://github.com/hyperium/tonic/pull/1670) merge.

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-768"></a>
### [#768](https://github.com/xline-kv/Xline/pull/768) ci: use codecov action to upload coverage

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
fix the codecov upload failed issue. 

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
fix the codecov upload failed issue. 

* what changes does this pull request make?
use codecov action to replace the ci/scripts/upload-codecov.sh

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-771"></a>
### [#771](https://github.com/xline-kv/Xline/pull/771) ci: update .mergeify bot

已关闭未合并

~~~~text
Please briefly answer these questions:
update modify bot to track e2e-kube status

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-776"></a>
### [#776](https://github.com/xline-kv/Xline/pull/776) fix: add txn retry logic

已合并 · 存储、吞吐与压缩

~~~~text
Refs: #774
Closes: #774

Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
FYI: #774 

* what changes does this pull request make?
Add a retry logic in `write_batch`.

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
There is nothing to change breakingly, but we need to do a performance regression test for this modification.
~~~~

<a id="pr-781"></a>
### [#781](https://github.com/xline-kv/Xline/pull/781) ci(Mergify): configuration update

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Depends-On: #776 
This change has been made by @Phoenix500526 from Mergify config editor.
~~~~

<a id="pr-783"></a>
### [#783](https://github.com/xline-kv/Xline/pull/783) mergify best practice

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-785"></a>
### [#785](https://github.com/xline-kv/Xline/pull/785) Pr/stale bot

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
add a workflow to handle stale issues and prs

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-786"></a>
### [#786](https://github.com/xline-kv/Xline/pull/786) refactor: remove sleep_secs method when waiting the cluster to shutdown

已合并 · 配置、部署、基准与测试基础设施

~~~~text
Please briefly answer these questions:
Using a notify logic to instead the sleep logic in some integration test cases

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-794"></a>
### [#794](https://github.com/xline-kv/Xline/pull/794) Bump/tonic and opentelementry

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
bump versions of tonic, opentelemetry-xxx, etcd-client and madsim
remove some deprecated methods

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-817"></a>
### [#817](https://github.com/xline-kv/Xline/pull/817) ci: update workflow

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:
Currently, our depend-bot update is a little bit frequent, therefore I reduce the `open-pull-requests-limit` from 10 to 3 per week.

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
1. reduce the `open-pull-requests-limit` from 10 to 3 per week.
2. update the correct release slash-assign-action

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-820"></a>
### [#820](https://github.com/xline-kv/Xline/pull/820) Fix/issue 684

已合并 · Watch、租约、锁与服务接口

~~~~text
Please briefly answer these questions:
Close the issue #664 and #684

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
Close the issue #664 and #684

* what changes does this pull request make?
Implement a session structure to auto renew the lock lease. 
Implement an `Xutex`, which means Xline Mutex, to describe a lock instance
Provide an RAII implementation `XutexGuard` for `Xutex`
Remove the LockRequest and UnlockRequest in xline-client
Remove some unless test cases, like `lock_should_timeout_when_ttl_is_set`. Actually, whether the ttl is set or not, the lock in etcd won't timeout. The ttl of a lock is only used to liveness checking.  FYI: https://github.com/etcd-io/etcd/issues/6736
Remove the validation_lock_client.rs

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
no
~~~~

<a id="pr-839"></a>
### [#839](https://github.com/xline-kv/Xline/pull/839) chore: bump etcd-client to 0.13.0

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
bump etcd-client to 0.13.0

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~

<a id="pr-849"></a>
### [#849](https://github.com/xline-kv/Xline/pull/849) Remove some stale docs

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)
remove some stale docs 

* what changes does this pull request make?
remove some stale docs

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)
No
~~~~

<a id="pr-866"></a>
### [#866](https://github.com/xline-kv/Xline/pull/866) chore: update xlineapi proto submodule

已合并 · 发布、CI、文档、依赖与社区维护

~~~~text
Please briefly answer these questions:

* what problem are you trying to solve? (or if there's no problem, what's the motivation for this change?)

* what changes does this pull request make?

* are there any non-obvious implications of these changes? (does it break compatibility with previous versions, etc)

~~~~
