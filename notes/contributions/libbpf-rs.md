# libbpf/libbpf-rs 贡献核对记录

截至 2026-12-06，Phoenix500526 向 libbpf/libbpf-rs 提交了 4 个 PR，全部已合并。按仓库和作者检索所有状态，对照 PR 列表逐项核对标题、正文和合入时间，再检查文件差异及合入版本。下方保留原始描述，包括命令输出；验证结果引用自各 PR。

[查看 Phoenix500526 在该仓库提交的全部 PR](https://github.com/libbpf/libbpf-rs/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献与验证依据

- [#1186](#pr-1186)　**修复示例的增量构建。** 给 `capable` 和 `runqslower` 的 Cargo 构建脚本各补一条 `rerun-if-changed`。只改对应的 BPF 头文件也会重新生成 skeleton。改动范围是这两个示例。
- [#1188](#pr-1188)　**移植长时间占用 CPU 的任务追踪示例。** PR 标题使用 `task_perf`，合入的目录和可执行文件名为 `task_longrun`。它在调度切换时计算任务连续运行时长，在调度时钟中断时采集内核栈，超过阈值后由 Rust 程序用 blazesym 解析栈地址。PR 给出了 BCC 原版和 Rust 版的运行输出，Rust 版以 10 ms 为阈值展示了 11.79 ms 和 21.59 ms 的运行片段。
- [#1483](#pr-1483)　**恢复依赖策略检查。** 将传递依赖 `zlib-rs` 使用的 Zlib 许可证加入允许清单，移除未用的 LGPL-2.1 条目，并显式允许已有的 `vmlinux.h` Git 来源。PR 记录 `cargo deny check` 的 advisories、bans、licenses、sources 四项通过，仍有重复版本警告。
- [#1484](#pr-1484)　**合并重复依赖版本。** 三个示例更新了 `nix`，同时移除了旧版 `cfg_aliases`；锁文件中的 `indexmap` 更新后可以与 `gimli` 共用 `hashbrown`。PR 记录在 Ubuntu ARM64 上以 `--locked --offline` 检查四个示例通过，格式和依赖禁用规则检查也通过。剩余的重复版本警告来自 `syn`。

## 全部 PR 原始描述

<a id="pr-1186"></a>
### [#1186](https://github.com/libbpf/libbpf-rs/pull/1186) Rebuild BPF skeleton when header files change

已合并 · 2025-06-10 · [合入版本](https://github.com/libbpf/libbpf-rs/commit/7b9d04ef7833462237680bedb2f66de32299bdc5)

~~~~text
Thank you for considering a contribution!

In order to streamline review experience for contributors and reviewers, please
be sure to *read* and *follow* the [Contributor's Guide][cont-guide]. It
lays out basic best practices, which, if followed will reduce unnecessary back
and forth and, ultimately, minimize the time it takes to get your change into
the library.

[cont-guide]: https://github.com/libbpf/libbpf-rs/blob/master/CONTRIBUTING.md

Add monitoring of related header files (*.h) in build.rs to trigger skeleton rebuilding when they are modified, not just when the BPF source (*.bpf.c) changes.
~~~~

<a id="pr-1188"></a>
### [#1188](https://github.com/libbpf/libbpf-rs/pull/1188) example: add task_perf example

已合并 · 2025-06-12 · [合入版本](https://github.com/libbpf/libbpf-rs/commit/d5906f939c13287920798594cfb693fd4f7b2167)

~~~~text
Cover [the BCC python binding](https://gist.github.com/danielocfb/a294ed6125ac2140d36cad2b6f67a8af) to Rust and libbpf-rs.

The BCC python binding output:
```bash
$ sudo python3 bcc-example.py
...
python3[65497] ran_for=326.51ms bt_seq=17

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  widen_string
  vsnprintf
  seq_printf
  s_show
  seq_read_iter
  seq_read
  proc_reg_read
  vfs_read
  ksys_read
  __x64_sys_read
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  number
  pointer
  vsnprintf
  seq_printf
  s_show
  seq_read_iter
  seq_read
  proc_reg_read
  vfs_read
  ksys_read
  __x64_sys_read
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  number
  pointer
  vsnprintf
  seq_printf
  s_show
  seq_read_iter
  seq_read
  proc_reg_read
  vfs_read
  ksys_read
  __x64_sys_read
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  number
  pointer
  vsnprintf
  seq_printf
  s_show
  seq_read_iter
  seq_read
  proc_reg_read
  vfs_read
  ksys_read
  __x64_sys_read
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  __lruvec_stat_mod_folio
  do_anonymous_page
  handle_pte_fault
  __handle_mm_fault
  handle_mm_fault
  do_user_addr_fault
  exc_page_fault
  asm_exc_page_fault

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  bsearch
  module_get_kallsym
  update_iter_mod
  update_iter
  s_start
  seq_read_iter
  seq_read
  proc_reg_read
  vfs_read
  ksys_read
  __x64_sys_read
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  clear_page_erms
  get_page_from_freelist
  __alloc_pages
  alloc_pages_mpol
  vma_alloc_folio
  alloc_anon_folio
  do_anonymous_page
  handle_pte_fault
  __handle_mm_fault
  handle_mm_fault
  do_user_addr_fault
  exc_page_fault
  asm_exc_page_fault

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  number
  pointer
  vsnprintf
  seq_printf
  s_show
  seq_read_iter
  seq_read
  proc_reg_read
  vfs_read
  ksys_read
  __x64_sys_read
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  number
  pointer
  vsnprintf
  seq_printf
  s_show
  seq_read_iter
  seq_read
  proc_reg_read
  vfs_read
  ksys_read
  __x64_sys_read
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  vsnprintf
  seq_printf
  s_show
  seq_read_iter
  seq_read
  proc_reg_read
  vfs_read
  ksys_read
  __x64_sys_read
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  do_user_addr_fault
  exc_page_fault
  asm_exc_page_fault
...
```

The `task_longrun` output:
```bash
$ sudo ./task_longrun -t 10
...
sh[95413] ran_for=11.79ms bt_samples=1
  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  up_write
  __mmap_region
  mmap_region
  do_mmap
  vm_mmap_pgoff
  ksys_mmap_pgoff
  __x64_sys_mmap
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe


sed[95415] ran_for=21.59ms bt_samples=2
  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  __mmap_region
  mmap_region
  do_mmap
  vm_mmap_pgoff
  ksys_mmap_pgoff
  __x64_sys_mmap
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe

  scheduler_tick
  tick_sched_handle
  tick_nohz_highres_handler
  __hrtimer_run_queues
  hrtimer_interrupt
  __sysvec_apic_timer_interrupt
  sysvec_apic_timer_interrupt
  asm_sysvec_apic_timer_interrupt
  cgroup_exit
  do_exit
  do_group_exit
  __x64_sys_exit_group
  x64_sys_call
  do_syscall_64
  entry_SYSCALL_64_after_hwframe
...
```

Closes: #1125

Thank you for considering a contribution!

In order to streamline review experience for contributors and reviewers, please
be sure to *read* and *follow* the [Contributor's Guide][cont-guide]. It
lays out basic best practices, which, if followed will reduce unnecessary back
and forth and, ultimately, minimize the time it takes to get your change into
the library.

[cont-guide]: https://github.com/libbpf/libbpf-rs/blob/master/CONTRIBUTING.md
~~~~

<a id="pr-1483"></a>
### [#1483](https://github.com/libbpf/libbpf-rs/pull/1483) fix: update cargo-deny license and source allowlists

已合并 · 2026-11-09 · [合入版本](https://github.com/libbpf/libbpf-rs/commit/11d2600e03b7f65fe8f3c6366f0f2b3682b57844)

~~~~text
`cargo deny check` fails because the `task_longrun` dependency chain now includes `zlib-rs`, whose `Zlib` license is absent from the allowlist. Allow that license and remove the unused `LGPL-2.1` allowance.

Also explicitly allow the existing `https://github.com/libbpf/vmlinux.h.git` source, resolving its source warning without excluding the crate from the dependency graph.

Validation: `cargo deny check --hide-inclusion-graph` passes with exit code 0 (`advisories ok, bans ok, licenses ok, sources ok`). The four existing duplicate-version warnings remain. `git diff --check` also passes.

Closes #1482.
~~~~

<a id="pr-1484"></a>
### [#1484](https://github.com/libbpf/libbpf-rs/pull/1484) fix(deps): deduplicate nix and hashbrown

已合并 · 2026-11-09 · [合入版本](https://github.com/libbpf/libbpf-rs/commit/b9842b5f5eea1311423ea0cde79cc64193c49b2c)

~~~~text
The workspace resolves two versions each of `nix`, `cfg_aliases`, and `hashbrown`, producing duplicate-version warnings in `cargo deny`.

Update the three examples using `nix 0.28` to `0.31`, reusing the locked `nix 0.31.2` and removing the older `cfg_aliases`. Update the locked `indexmap` to `2.14.2` so it shares `hashbrown 0.17.1` with `gimli`. No Rust source changes are needed.

`nix 0.31.2` requires Rust 1.69. The newer `indexmap` requires Rust 1.85, but it is only used through `task_longrun`'s `blazesym`/`gimli` dependency chain, which already requires Rust 1.88. The existing minimum-version CI job excludes `task_longrun`.

Validation:

- Ubuntu ARM64, Rust 1.97.0: `cargo check --locked --offline -p bpf_query -p tc_whitelist_ports -p tproxy -p task_longrun` passed.
- `cargo +nightly fmt --all -- --check` passed.
- `cargo deny check bans --hide-inclusion-graph` passed; only the existing `syn 2`/`syn 3` duplicate warning remains.
- `git diff --check` passed.

The license and Git-source allowlist changes are handled separately in #1483.
~~~~
