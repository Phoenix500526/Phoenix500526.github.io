# linux/libbpf 邮件投稿核对记录

截至 2026-12-06，以 Jiawei Zhao 的投稿地址 `phoenix500526@163.com` 检索内核邮件（含大小写变体）。通过 Patchwork 提取补丁说明，按 Message-ID 合并不同列表中的同一封邮件，并用 LKML 镜像补回两封初版。收到的回复和普通讨论不计入补丁数。以 Linux 主线提交中的作者与邮件 Link 为合入依据。

[作者的内核邮件](https://lore.kernel.org/all/?q=f%3Aphoenix500526%40163.com) · [Patchwork 作者补丁索引](https://patchwork.kernel.org/api/1.2/patches/?submitter=217118&per_page=100)

## 核对结果

| 投稿主题 | 主线结果 |
| --- | --- |
| USDT 文档勘误 | 修订 `tools/lib/bpf/usdt.c` 对探针附加机制的说明，共 1 笔提交。 |
| x86 USDT 的 Scale-Index-Base 参数 | 从初版迭代到 v16，最终合入解析与取值修复、回归自测各 1 笔。自测使用内联汇编固定寻址形式，在 x86 上检查探针触发次数、cookie、参数个数、读取结果、值与字节数。Linux 6.18 包含这组改动。 |
| 简化 USDT note 解析 | 从内部函数 `parse_usdt_note` 及其调用处移除未使用的 `elf` 和 `path` 参数，共 1 笔提交。 |
| BPF 自测缺少 kfunc 声明 | 找到初版与 v2。提议集中声明以解决编译错误；未查到对应的作者主线提交，仅归档。 |

共核对 43 封补丁邮件和 16 封系列封面信。SIB 系列的部分版本有重发，同一版本号下保留各次投稿的 Message-ID。卡片展示有主线提交佐证的三个主题，共四笔提交。

## SIB 系列封面信

v1 到 v3 是单封补丁。下列封面信记录后续拆分、评审和测试方案的演进。早期版本尝试强制编译器优化；合入版本在现有 USDT 自测中用内联汇编生成目标操作数。

- 2025-08-01 · v4 · [20250801161531.816845-1-phoenix500526@163.com](https://lore.kernel.org/r/20250801161531.816845-1-phoenix500526@163.com)
- 2025-08-02 · v5 · [20250802015336.823054-1-phoenix500526@163.com](https://lore.kernel.org/r/20250802015336.823054-1-phoenix500526@163.com)
- 2025-08-02 · v6 · [20250802084803.108777-1-phoenix500526@163.com](https://lore.kernel.org/r/20250802084803.108777-1-phoenix500526@163.com)
- 2025-08-06 · v7 · [20250806092458.111972-1-phoenix500526@163.com](https://lore.kernel.org/r/20250806092458.111972-1-phoenix500526@163.com)
- 2025-08-07 · bpf-next,v8 · [20250807023430.4566-1-phoenix500526@163.com](https://lore.kernel.org/r/20250807023430.4566-1-phoenix500526@163.com)
- 2025-08-14 · bpf-next,v8 · [20250814064504.103401-1-phoenix500526@163.com](https://lore.kernel.org/r/20250814064504.103401-1-phoenix500526@163.com)
- 2025-08-14 · bpf-next,v9 · [20250814135609.74738-1-phoenix500526@163.com](https://lore.kernel.org/r/20250814135609.74738-1-phoenix500526@163.com)
- 2025-08-14 · bpf-next,v9 · [20250814141741.77698-1-phoenix500526@163.com](https://lore.kernel.org/r/20250814141741.77698-1-phoenix500526@163.com)
- 2025-08-14 · bpf-next,v10 · [20250814160740.96150-1-phoenix500526@163.com](https://lore.kernel.org/r/20250814160740.96150-1-phoenix500526@163.com)
- 2025-08-18 · bpf-next,v11 · [20250818074632.433008-1-phoenix500526@163.com](https://lore.kernel.org/r/20250818074632.433008-1-phoenix500526@163.com)
- 2025-08-21 · bpf-next,v12 · [20250821140623.971621-1-phoenix500526@163.com](https://lore.kernel.org/r/20250821140623.971621-1-phoenix500526@163.com)
- 2025-08-21 · bpf-next,v12 · [20250821152713.1024982-1-phoenix500526@163.com](https://lore.kernel.org/r/20250821152713.1024982-1-phoenix500526@163.com)
- 2025-08-22 · bpf-next,v13 · [20250822151611.1084244-1-phoenix500526@163.com](https://lore.kernel.org/r/20250822151611.1084244-1-phoenix500526@163.com)
- 2025-08-23 · bpf-next,v14 · [20250823065005.1187181-1-phoenix500526@163.com](https://lore.kernel.org/r/20250823065005.1187181-1-phoenix500526@163.com)
- 2025-08-23 · bpf-next,v15 · [20250823071839.1191350-1-phoenix500526@163.com](https://lore.kernel.org/r/20250823071839.1191350-1-phoenix500526@163.com)
- 2025-08-27 · bpf-next,v16 · [20250827053128.1301287-1-phoenix500526@163.com](https://lore.kernel.org/r/20250827053128.1301287-1-phoenix500526@163.com)

## 补丁邮件和原始说明

按投递时间列出标题、Message-ID 和正文中的补丁说明。链接保留完整原信、差异及评审上下文。

### 2025-05-31 · [PATCH] libbpf: correct some typos and syntax issues in usdt doc

[20250531095111.57824-1-Phoenix500526@163.com](https://lore.kernel.org/r/20250531095111.57824-1-Phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250531095111.57824-1-Phoenix500526@163.com/) · [主线提交 919319b4edfa](https://git.kernel.org/linus/919319b4edfa2c7f82f98cac570354075ad79196)

~~~~text
Fix some incorrect words, such as "and" -> "an", "it's" -> "its"
Fix some grammar issues, such as removing redundant "will",
  "would complicated" -> "would complicate".
~~~~

### 2025-07-29 · [PATCH] libbpf: add SIB addressing mode support for x86-64 USDT arguments

[20250729125244.28364-1-Phoenix500526@163.com](https://lore.kernel.org/r/20250729125244.28364-1-Phoenix500526@163.com) · [归档副本](https://lkml.iu.edu/hypermail/linux/kernel/2507.3/05912.html)

~~~~text
Add support for Scale-Index-Base (SIB) addressing mode in USDT argument
parsing to handle complex memory addressing patterns commonly used in
x86-64 assembly. This enables tracing of USDT probes that reference
arguments using SIB addressing format like "1@-96(%rbp,%rax,8)".
~~~~

### 2025-07-29 · [PATCH v2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250729152744.34057-1-Phoenix500526@163.com](https://lore.kernel.org/r/20250729152744.34057-1-Phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250729152744.34057-1-Phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
`__bpf_usdt_arg_spec` to represent SIB addressing parameters.

Change since v1 (https://lore.kernel.org/lkml/20250729125244.28364-1-Phoenix500526@163.com/):
- refactor the code to make it more readable
- modify the commit message to explain why and how
~~~~

### 2025-07-29 · [PATCH v3] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250729161722.35462-1-Phoenix500526@163.com](https://lore.kernel.org/r/20250729161722.35462-1-Phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250729161722.35462-1-Phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
`__bpf_usdt_arg_spec` to represent SIB addressing parameters.

Change since v1(https://lore.kernel.org/lkml/20250729125244.28364-1-Phoenix500526@163.com/):
- refactor the code to make it more readable
- modify the commit message to explain why and how

Change since v2:
- fix the `scale` uninitialized error
~~~~

### 2025-07-31 · [PATCH] selftests/bpf: Add missing kfunc declarations to fix build errors

[20250731082951.439101-1-phoenix500526@163.com](https://lore.kernel.org/r/20250731082951.439101-1-phoenix500526@163.com) · [归档副本](https://lists.openwall.net/linux-kernel/2025/07/31/367)

~~~~text
A number of BPF selftests that utilize kernel functions (kfuncs) fail
to build due to missing function prototypes. This results in compilation
errors, as implicit function declarations are treated as errors:

  error: call to undeclared function 'bpf_copy_from_user_task_str';
         ISO C99 and later do not support implicit function declarations

Unlike BPF helpers, kfuncs are not automatically available to BPF
programs and must be explicitly declared before use.

To resolve this, centralize all the necessary kfunc declarations into
the `bpf_kfuncs.h` header file. This header is then included in all the
test programs that were previously missing these declarations.

This approach also allows for the removal of redundant local `extern`
declarations from individual source files (e.g., in `irq.c`), leading
to cleaner and more maintainable code.
~~~~

### 2025-07-31 · [PATCH v2] selftests/bpf: Add missing kfunc declarations to fix build errors

[20250731140748.533395-1-phoenix500526@163.com](https://lore.kernel.org/r/20250731140748.533395-1-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/linux-kselftest/patch/20250731140748.533395-1-phoenix500526@163.com/)

~~~~text
A number of BPF selftests that utilize kernel functions (kfuncs) fail
to build due to missing function prototypes. This results in compilation
errors, as implicit function declarations are treated as errors:

  error: call to undeclared function 'bpf_copy_from_user_task_str';
         ISO C99 and later do not support implicit function declarations

Unlike BPF helpers, kfuncs are not automatically available to BPF
programs and must be explicitly declared before use.

To resolve this, centralize all the necessary kfunc declarations into
the `bpf_kfuncs.h` header file. This header is then included in all the
test programs that were previously missing these declarations.

This approach also allows for the removal of redundant local `extern`
declarations from individual source files (e.g., in `irq.c`), leading
to cleaner and more maintainable code.

Change since v1:
- Add a kfunc declaration for __bpf_trap in bpf_kfuncs.h
~~~~

### 2025-08-01 · [PATCH v4 1/1] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250801161531.816845-2-phoenix500526@163.com](https://lore.kernel.org/r/20250801161531.816845-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/linux-kselftest/patch/20250801161531.816845-2-phoenix500526@163.com/)

~~~~text
From: Jiawei Zhao <Phoenix500526@163.com>

On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
`__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-02 · [PATCH v5 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250802015336.823054-2-phoenix500526@163.com](https://lore.kernel.org/r/20250802015336.823054-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250802015336.823054-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-02 · [PATCH v5 2/2] selftests/bpf: Force -O2 for USDT selftests to cover SIB handling logic

[20250802015336.823054-3-phoenix500526@163.com](https://lore.kernel.org/r/20250802015336.823054-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250802015336.823054-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- force -O2 optimization for usdt.test.o to generate SIB addressing usdt
  argument spec.
- change the global variable t1 to a local variable, to avoid compiler
  generating PC-relative addressing mode for it.
~~~~

### 2025-08-02 · [PATCH v6 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250802084803.108777-2-phoenix500526@163.com](https://lore.kernel.org/r/20250802084803.108777-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250802084803.108777-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-02 · [PATCH v6 2/2] selftests/bpf: Force -O2 for USDT selftests to cover SIB handling logic

[20250802084803.108777-3-phoenix500526@163.com](https://lore.kernel.org/r/20250802084803.108777-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250802084803.108777-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- force -O2 optimization for usdt.test.o to generate SIB addressing usdt
  argument spec.
- change the global variable t1 to a local variable, to avoid compiler
  generating PC-relative addressing mode for it.
~~~~

### 2025-08-06 · [PATCH v7 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250806092458.111972-2-phoenix500526@163.com](https://lore.kernel.org/r/20250806092458.111972-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250806092458.111972-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-06 · [PATCH v7 2/2] selftests/bpf: Force -O2 for USDT selftests to cover SIB handling logic

[20250806092458.111972-3-phoenix500526@163.com](https://lore.kernel.org/r/20250806092458.111972-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250806092458.111972-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- add usdt_o2 test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-07 · [PATCH bpf-next v8 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250807023430.4566-2-phoenix500526@163.com](https://lore.kernel.org/r/20250807023430.4566-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250807023430.4566-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-07 · [PATCH bpf-next v8 2/2] selftests/bpf: Add an usdt_o2 test case in selftests to cover SIB handling logic

[20250807023430.4566-3-phoenix500526@163.com](https://lore.kernel.org/r/20250807023430.4566-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250807023430.4566-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- add usdt_o2 test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-07 · [PATCH bpf-next v7 2/2] selftests/bpf: Force -O2 for USDT selftests to cover SIB handling logic

[20250807023430.4566-4-phoenix500526@163.com](https://lore.kernel.org/r/20250807023430.4566-4-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250807023430.4566-4-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- add usdt_o2 test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-14 · [PATCH bpf-next v8 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250814064504.103401-2-phoenix500526@163.com](https://lore.kernel.org/r/20250814064504.103401-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250814064504.103401-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-14 · [PATCH bpf-next v8 2/2] selftests/bpf: Add an usdt_o2 test case in selftests to cover SIB handling logic

[20250814064504.103401-3-phoenix500526@163.com](https://lore.kernel.org/r/20250814064504.103401-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250814064504.103401-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- add usdt_o2 test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-14 · [PATCH bpf-next v9 1/3] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250814135609.74738-2-phoenix500526@163.com](https://lore.kernel.org/r/20250814135609.74738-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/linux-kselftest/patch/20250814135609.74738-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-14 · [PATCH bpf-next v9 2/3] selftests/bpf: Add an usdt_o2 test case in selftests to cover SIB handling logic

[20250814135609.74738-3-phoenix500526@163.com](https://lore.kernel.org/r/20250814135609.74738-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/linux-kselftest/patch/20250814135609.74738-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- add usdt_o2 test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-14 · [PATCH bpf-next v9 3/3] selftests/bpf: make usdt_o2 reliably generate SIB USDT arg spec

[20250814135609.74738-4-phoenix500526@163.com](https://lore.kernel.org/r/20250814135609.74738-4-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250814135609.74738-4-phoenix500526@163.com/)

~~~~text
usdt_o2 is intended to exercise the SIB (Scale-Index-Base) argument
handling in libbpf’s USDT path. With GCC 13 this reliably produced a
SIB-form argument (e.g. 8@(%rdx,%rax,8)), but with newer GCC (e.g. 15)
the compiler frequently optimizes the probe argument into a plain
register (e.g. 8@%rax) or a stack slot, so the test stops covering the
SIB code path and becomes flaky across toolchains.

Force a SIB memory operand in the probe by:
* placing the base pointer into %rdx and the index into %rax using an
  empty inline asm with output constraints (“=d”, “=a”) and matching
  inputs
* immediately passing base[idx] to STAP_PROBE1.

This makes the compiler encode the operand as SIB (base + index8),
which in .note.stapsdt shows up as 8@(%rdx,%rax,8) regardless of GCC
version. A memory clobber and noinline prevent reordering/re-allocation
around the probe site.

This change is x86_64-specific and does not alter program semantics; it
only stabilizes the USDT argument shape so the test consistently
validates SIB handling. Clang historically prefers stack temporaries for
such operands, but the selftests build with GCC, and this keeps behavior
stable across GCC versions without introducing a separate .S file.
~~~~

### 2025-08-14 · [PATCH bpf-next v9 1/3] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250814141741.77698-2-phoenix500526@163.com](https://lore.kernel.org/r/20250814141741.77698-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250814141741.77698-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-14 · [PATCH bpf-next v9 2/3] selftests/bpf: Add an usdt_o2 test case in selftests to cover SIB handling logic

[20250814141741.77698-3-phoenix500526@163.com](https://lore.kernel.org/r/20250814141741.77698-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250814141741.77698-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- add usdt_o2 test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-14 · [PATCH bpf-next v9 3/3] selftests/bpf: make usdt_o2 reliably generate SIB USDT arg spec

[20250814141741.77698-4-phoenix500526@163.com](https://lore.kernel.org/r/20250814141741.77698-4-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250814141741.77698-4-phoenix500526@163.com/)

~~~~text
usdt_o2 is intended to exercise the SIB (Scale-Index-Base) argument
handling in libbpf's USDT path. With GCC 13 this reliably produced a
SIB-form argument (e.g. 8@(%rdx,%rax,8)), but with newer GCC (e.g. 15)
the compiler frequently optimizes the probe argument into a plain
register (e.g. 8@%rax) or a stack slot, so the test stops covering the
SIB code path and becomes flaky across toolchains.

Force a SIB memory operand in the probe by:
* placing the base pointer into %rdx and the index into %rax using an
  empty inline asm with output constraints ("=d", "=a") and matching
  inputs
* immediately passing base[idx] to STAP_PROBE1.

This makes the compiler encode the operand as SIB (base + index8),
which in .note.stapsdt shows up as 8@(%rdx,%rax,8) regardless of GCC
version. A memory clobber and noinline prevent reordering/re-allocation
around the probe site.

This change is x86_64-specific and does not alter program semantics; it
only stabilizes the USDT argument shape so the test consistently
validates SIB handling. Clang historically prefers stack temporaries for
such operands, but the selftests build with GCC, and this keeps behavior
stable across GCC versions without introducing a separate .S file.
~~~~

### 2025-08-14 · [PATCH bpf-next v10 1/3] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250814160740.96150-2-phoenix500526@163.com](https://lore.kernel.org/r/20250814160740.96150-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250814160740.96150-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-14 · [PATCH bpf-next v10 2/3] selftests/bpf: Add an usdt_o2 test case in selftests to cover SIB handling logic

[20250814160740.96150-3-phoenix500526@163.com](https://lore.kernel.org/r/20250814160740.96150-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250814160740.96150-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- add usdt_o2 test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-14 · [PATCH bpf-next v10 3/3] selftests/bpf: make usdt_o2 reliably generate SIB USDT arg spec

[20250814160740.96150-4-phoenix500526@163.com](https://lore.kernel.org/r/20250814160740.96150-4-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250814160740.96150-4-phoenix500526@163.com/)

~~~~text
usdt_o2 is intended to exercise the SIB (Scale-Index-Base) argument
handling in libbpf's USDT path. With GCC 13 this reliably produced a
SIB-form argument (e.g. 8@(%rdx,%rax,8)), but with newer GCC (e.g. 15)
the compiler frequently optimizes the probe argument into a plain
register (e.g. 8@%rax) or a stack slot, so the test stops covering the
SIB code path and becomes flaky across toolchains.

Force a SIB memory operand in the probe by:
* placing the base pointer into %rdx and the index into %rax using an
  empty inline asm with output constraints ("=d", "=a") and matching
  inputs
* immediately passing base[idx] to STAP_PROBE1.
* only enable on x86 platform.

This makes the compiler encode the operand as SIB (base + index8),
which in .note.stapsdt shows up as 8@(%rdx,%rax,8) regardless of GCC
version. A memory clobber and noinline prevent reordering/re-allocation
around the probe site.

This change is x86_64-specific and does not alter program semantics; it
only stabilizes the USDT argument shape so the test consistently
validates SIB handling. Clang historically prefers stack temporaries for
such operands, but the selftests build with GCC, and this keeps behavior
stable across GCC versions without introducing a separate .S file.
~~~~

### 2025-08-18 · [PATCH bpf-next v11 1/3] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250818074632.433008-2-phoenix500526@163.com](https://lore.kernel.org/r/20250818074632.433008-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250818074632.433008-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-18 · [PATCH bpf-next v11 2/3] selftests/bpf: Add an usdt_o1 test case in selftests to cover SIB handling logic

[20250818074632.433008-3-phoenix500526@163.com](https://lore.kernel.org/r/20250818074632.433008-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250818074632.433008-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- add usdt_o1 test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-18 · [PATCH bpf-next v11 3/3] selftests/bpf: make usdt_o1 reliably generate SIB USDT arg spec

[20250818074632.433008-4-phoenix500526@163.com](https://lore.kernel.org/r/20250818074632.433008-4-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250818074632.433008-4-phoenix500526@163.com/)

~~~~text
usdt_o1 is intended to exercise the SIB (Scale-Index-Base) argument
handling in libbpf's USDT path. With GCC 13 this reliably produced a
SIB-form argument (e.g. 8@(%rdx,%rax,8)), but with newer GCC (e.g. 15)
the compiler frequently optimizes the probe argument into a plain
register (e.g. 8@%rax) or a stack slot, so the test stops covering the
SIB code path and becomes flaky across toolchains.

Force a SIB memory operand in the probe by:
* placing the base pointer into %rdx and the index into %rax using an
  empty inline asm with output constraints ("=d", "=a") and matching
  inputs
* immediately passing base[idx] to STAP_PROBE1.
* only enable on x86 platform.

This makes the compiler encode the operand as SIB (base + index8),
which in .note.stapsdt shows up as 8@(%rdx,%rax,8) regardless of GCC
version. A memory clobber and noinline prevent reordering/re-allocation
around the probe site.

This change is x86_64-specific and does not alter program semantics; it
only stabilizes the USDT argument shape so the test consistently
validates SIB handling. Clang historically prefers stack temporaries for
such operands, but the selftests build with GCC, and this keeps behavior
stable across GCC versions without introducing a separate .S file.
~~~~

### 2025-08-21 · [PATCH bpf-next v12 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250821140623.971621-2-phoenix500526@163.com](https://lore.kernel.org/r/20250821140623.971621-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250821140623.971621-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-21 · [PATCH bpf-next v12 2/2] selftests/bpf: Enrich subtest_basic_usdt case in selftests to cover SIB handling logic

[20250821140623.971621-3-phoenix500526@163.com](https://lore.kernel.org/r/20250821140623.971621-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250821140623.971621-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- enrich subtest_basic_usdt test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-21 · [PATCH bpf-next v12 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250821152713.1024982-2-phoenix500526@163.com](https://lore.kernel.org/r/20250821152713.1024982-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250821152713.1024982-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-21 · [PATCH bpf-next v12 2/2] selftests/bpf: Enrich subtest_basic_usdt case in selftests to cover SIB handling logic

[20250821152713.1024982-3-phoenix500526@163.com](https://lore.kernel.org/r/20250821152713.1024982-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250821152713.1024982-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- enrich subtest_basic_usdt test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-22 · [PATCH bpf-next v13 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250822151611.1084244-2-phoenix500526@163.com](https://lore.kernel.org/r/20250822151611.1084244-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250822151611.1084244-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-22 · [PATCH bpf-next v13 2/2] selftests/bpf: Enrich subtest_basic_usdt case in selftests to cover SIB handling logic

[20250822151611.1084244-3-phoenix500526@163.com](https://lore.kernel.org/r/20250822151611.1084244-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250822151611.1084244-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- enrich subtest_basic_usdt test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-23 · [PATCH bpf-next v14 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250823065005.1187181-2-phoenix500526@163.com](https://lore.kernel.org/r/20250823065005.1187181-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250823065005.1187181-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-23 · [PATCH bpf-next v14 2/2] selftests/bpf: Enrich subtest_basic_usdt case in selftests to cover SIB handling logic

[20250823065005.1187181-3-phoenix500526@163.com](https://lore.kernel.org/r/20250823065005.1187181-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250823065005.1187181-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- enrich subtest_basic_usdt test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-23 · [PATCH bpf-next v15 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250823071839.1191350-2-phoenix500526@163.com](https://lore.kernel.org/r/20250823071839.1191350-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250823071839.1191350-2-phoenix500526@163.com/)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-23 · [PATCH bpf-next v15 2/2] selftests/bpf: Enrich subtest_basic_usdt case in selftests to cover SIB handling logic

[20250823071839.1191350-3-phoenix500526@163.com](https://lore.kernel.org/r/20250823071839.1191350-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250823071839.1191350-3-phoenix500526@163.com/)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array and PC-relative addressing mode for global variable,
e.g. "1@-96(%rbp,%rax,8)" and "-1@4+t1(%rip)".

In this patch:
- enrich subtest_basic_usdt test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-08-27 · [PATCH bpf-next v16 1/2] libbpf: fix USDT SIB argument handling causing unrecognized register error

[20250827053128.1301287-2-phoenix500526@163.com](https://lore.kernel.org/r/20250827053128.1301287-2-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250827053128.1301287-2-phoenix500526@163.com/) · [主线提交 758acb9ccfdb](https://git.kernel.org/linus/758acb9ccfdbf854b55abaceaf1f3f229cde3d19)

~~~~text
On x86-64, USDT arguments can be specified using Scale-Index-Base (SIB)
addressing, e.g. "1@-96(%rbp,%rax,8)". The current USDT implementation
in libbpf cannot parse this format, causing `bpf_program__attach_usdt()`
to fail with -ENOENT (unrecognized register).

This patch fixes this by implementing the necessary changes:
- add correct handling for SIB-addressed arguments in `bpf_usdt_arg`.
- add adaptive support to `__bpf_usdt_arg_type` and
  `__bpf_usdt_arg_spec` to represent SIB addressing parameters.
~~~~

### 2025-08-27 · [PATCH bpf-next v16 2/2] selftests/bpf: Enrich subtest_basic_usdt case in selftests to cover SIB handling logic

[20250827053128.1301287-3-phoenix500526@163.com](https://lore.kernel.org/r/20250827053128.1301287-3-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250827053128.1301287-3-phoenix500526@163.com/) · [主线提交 69424097ee10](https://git.kernel.org/linus/69424097ee1061280dce111ca43b7bc17868413c)

~~~~text
When using GCC on x86-64 to compile an usdt prog with -O1 or higher
optimization, the compiler will generate SIB addressing mode for global
array, e.g. "1@-96(%rbp,%rax,8)".

In this patch:
- enrich subtest_basic_usdt test case to cover SIB addressing usdt argument spec
  handling logic
~~~~

### 2025-09-04 · [PATCH v1] libbpf: remove unused args in parse_usdt_note

[20250904030525.1932293-1-phoenix500526@163.com](https://lore.kernel.org/r/20250904030525.1932293-1-phoenix500526@163.com) · [归档副本](https://patchwork.kernel.org/project/netdevbpf/patch/20250904030525.1932293-1-phoenix500526@163.com/) · [主线提交 b338cf849ec8](https://git.kernel.org/linus/b338cf849ec82a3063119c9902c5ae21bc9dccb1)

~~~~text
Remove unused 'elf' and 'path' parameters from parse_usdt_note function
signature. These parameters are not referenced within the function body
and only add unnecessary complexity.

The function only requires the note header, data buffer, offsets, and
output structure to perform USDT note parsing.

Update function declaration, definition, and the single call site in
collect_usdt_targets() to match the simplified signature.

This is a safe internal cleanup as parse_usdt_note is a static function.
~~~~
