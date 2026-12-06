# bpftrace/bpftrace 贡献核对记录

截至 2026-12-06，Phoenix500526 向该仓库提交了 28 个 PR，其中 27 个已合并，1 个关闭未合并，0 个仍开放。按目标仓库与作者分页查询，再与仓库 PR 列表核对编号、标题、正文和状态。

[在 GitHub 查看 Phoenix500526 提交给 bpftrace 的全部 PR](https://github.com/bpftrace/bpftrace/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献索引

每条按主要工作归入一个主题。点击编号可跳至原始描述。

- **用户态探针、ELF 与命名空间**　[#4192](#pr-4192)、[#4196](#pr-4196)、[#4217](#pr-4217)、[#4218](#pr-4218)、[#4429](#pr-4429)、[#4569](#pr-4569)、[#4593](#pr-4593)

- **异步事件、map 输出与丢失计数**　[#4071](#pr-4071)、[#4086](#pr-4086)、[#4092](#pr-4092)、[#4103](#pr-4103)、[#4109](#pr-4109)、[#4123](#pr-4123)、[#4135](#pr-4135)、[#4154](#pr-4154)、[#4181](#pr-4181)、[#4216](#pr-4216)

- **诊断、测试输出与文档**　[#3675](#pr-3675)、[#3710](#pr-3710)、[#3975](#pr-3975)、[#4061](#pr-4061)、[#4066](#pr-4066)、[#4070](#pr-4070)

- **构建、编辑器与 CI**　[#4046](#pr-4046)、[#4072](#pr-4072)、[#4116](#pr-4116)、[#4225](#pr-4225)

## 已合并成果与验证依据

- **USDT 和 uprobe 的附加。** #4196 在 BCC 上下文初始化时传入探针路径。#4217、#4218 将用户态探针的附加迁到 libbpf；#4217 的最终实现调用 bpf_program__attach_usdt，并增加 USDT 参数提升、语义分析与 LLVM 代码生成。其原始描述提到的 uprobe_opts 是较早的 USDT 实现方案；#4218 的 uprobe/uretprobe 路径实际采用 bpf_program__attach_uprobe_opts。#4217 将原有多位置 USDT 通配符用例拆成两个按内核特性选择的用例，支持 uprobe_multi 时预期 3 次附加，不支持时预期 6 次。#4429 修复链接顺序，避免 libbcc_bpf.so 中的同名符号遮蔽静态 libbpf 的实现。

- **探针发现与容器路径。** #4593 通过 libelf/GElf 读取 ELF 中的 USDT 注记，枚举可执行文件和共享库中的探针，并换算 semaphore 的文件偏移。#4569 相对于 `/proc/<pid>/root` 解析目标进程的可执行文件和映射路径，修复宿主机和容器路径视图不一致的问题。

- **事件输出。** #4071、#4086 重构 join 的事件结构和解码。#4092 至 #4154 的已合并工作拆分 perf_event_printer 中的处理逻辑，涵盖 join、time、格式化输出、watchpoint 和 map 操作。#4098 本身关闭未合并，其 helpererror 重构随后包含在 #4103 的提交中。#4154 为 map 输出增加排序、top、div、直方图等测试；该 PR 说明 clear_map 和 zero_map 没有各自专门的测试。#4216 将 AsyncAction 枚举移至处理器所在头文件。

- **丢失事件计数与诊断。** #4181 将 ring buffer 的丢失事件计数器由独立 map 改为全局变量，更新计数时省去 map 查找及其失败分支。#3710、#4066 改进彩色诊断，#4061 为内部错误日志的中止行为补充测试，#3975 让测试程序捕获标准错误输出，成功时隐藏、失败时回放。

- **开发维护。** 修正 retval 和 join 的文档，清理编译警告，开启编辑器保存时格式化并升级 CodeQL Action。

## 全部 PR 原始描述

按编号排列，保留 GitHub 标题、状态和完整描述。

<a id="pr-3675"></a>
### [#3675](https://github.com/bpftrace/bpftrace/pull/3675) docs: correct the retval type in bpftrace.adoc

已合并 · 诊断、测试输出与文档

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

According to the [code](https://github.com/bpftrace/bpftrace/blob/master/src/ast/passes/semantic_analyser.cpp#L418), the `retval` type is uint64, not int64. This PR corrects the document.

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-3710"></a>
### [#3710](https://github.com/bpftrace/bpftrace/pull/3710) enhance: colorize semantic analyser output

已合并 · 诊断、测试输出与文档

~~~~text
Close issue #3529 

<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

##### Checklist

- [X] Language changes are updated in `man/adoc/bpftrace.adoc`
- [X] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [X] The new behaviour is covered by tests

~~~~

<a id="pr-3975"></a>
### [#3975](https://github.com/bpftrace/bpftrace/pull/3975) test: suppress extraneous output in `bpftrace_test` when tests pass

已合并 · 诊断、测试输出与文档

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This commit introduces the `BPFTRACE_SUPPRESS_TEST_SPEW` environment variable, which allows users to suppress expected error and warning outputs during bpftrace unit tests. When set to "1", it captures and hides these outputs, maintaining clean test output while still allowing relevant messages to be viewed if a test fails.

Additionally, a new OutputSuppressorListener class is implemented to manage the suppression of output during test execution.

Closes: #3711

Before Change:
```bash
$ bprtrace_test --gtest_filter=bpftrace_bad_btf.parse_invalid_btf:clang_parser.parse_fail:clang_parser.redefined_types:clang_parser_btf.btf_arrays_multi_dim:clang_parser_btf.btf_type_override:ConfigSetter.set_stack_mode:ConfigSetter.set_user_symbol_cache_type:ConfigSetter.set_missing_probes:field_analyser_btf.btf_arrays_multi_dim:field_analyser_dwarf.parse_struct_anonymous_fields:Parser.builtin_variables:semantic_analyser.call_lhist_posparam:semantic_analyser.call_buf_posparam:semantic_analyser.call_pton:semantic_analyser_btf.call_percpu_kaddr:semantic_analyser.call_stack:semantic_analyser.array_access:semantic_analyser.unroll:semantic_analyser.positional_parameters:semantic_analyser.signal:semantic_analyser.strncmp_posparam:probe.short_name

Note: Google Test filter = clang_parser.parse_fail:clang_parser.redefined_types:clang_parser_btf.btf_arrays_multi_dim:clang_parser_btf.btf_type_override:ConfigSetter.set_stack_mode:ConfigSetter.set_user_symbol_cache_type:ConfigSetter.set_missing_probes:field_analyser_btf.btf_arrays_multi_dim:field_analyser_dwarf.parse_struct_anonymous_fields:Parser.builtin_variables:semantic_analyser.call_lhist_posparam:semantic_analyser.call_buf_posparam:semantic_analyser.call_pton:semantic_analyser_btf.call_percpu_kaddr:semantic_analyser.call_stack:semantic_analyser.array_access:semantic_analyser.unroll:semantic_analyser.positional_parameters:semantic_analyser.signal:semantic_analyser.strncmp_posparam:probe.short_name
[==========] Running 19 tests from 8 test suites.
[----------] Global test environment set-up.
[----------] 1 test from bpftrace_bad_btf
[ RUN      ] bpftrace_bad_btf.parse_invalid_btf
WARNING: BTF: failed to parse BTF from /tmp/btf_datae42Vlv
WARNING: BTF: failed to parse BTF from /tmp/btf_datae42Vlv
[       OK ] bpftrace_bad_btf.parse_invalid_btf (0 ms)
[----------] 1 test from bpftrace_bad_btf (0 ms total)

[----------] 2 tests from clang_parser
[ RUN      ] clang_parser.parse_fail
definitions.h:2:28: error: field has incomplete type 'struct b'
definitions.h:2:26: note: forward declaration of 'struct b'
[       OK ] clang_parser.parse_fail (44 ms)
[ RUN      ] clang_parser.redefined_types
definitions.h:3:8: error: redefinition of 'a'
definitions.h:2:8: note: previous definition is here
WARNING: Cannot take type definitions from BTF since there is a redefinition conflict with user-defined types.
definitions.h:3:8: error: redefinition of 'a'
definitions.h:2:8: note: previous definition is here
WARNING: Cannot take type definitions from BTF since there is a redefinition conflict with user-defined types.
[       OK ] clang_parser.redefined_types (69 ms)
[----------] 2 tests from clang_parser (114 ms total)

[----------] 1 test from clang_parser_btf
[ RUN      ] clang_parser_btf.btf_type_override
definitions.h:2:27: error: field has incomplete type 'struct Foo2'
definitions.h:2:22: note: forward declaration of 'struct Foo2'
definitions.h:2:27: error: field has incomplete type 'struct Foo2'
definitions.h:2:22: note: forward declaration of 'struct Foo2'
[       OK ] clang_parser_btf.btf_type_override (118 ms)
[----------] 1 test from clang_parser_btf (118 ms total)

[----------] 3 tests from ConfigSetter
[ RUN      ] ConfigSetter.set_stack_mode
ERROR: invalid is not a valid StackMode
[       OK ] ConfigSetter.set_stack_mode (0 ms)
[ RUN      ] ConfigSetter.set_user_symbol_cache_type
ERROR: Invalid value for cache_user_symbols: valid values are PER_PID, PER_PROGRAM, and NONE.
[       OK ] ConfigSetter.set_user_symbol_cache_type (0 ms)
[ RUN      ] ConfigSetter.set_missing_probes
ERROR: Invalid value for missing_probes: valid values are "ignore", "warn", and "error".
[       OK ] ConfigSetter.set_missing_probes (0 ms)
[----------] 3 tests from ConfigSetter (0 ms total)

[----------] 1 test from Parser
[ RUN      ] Parser.builtin_variables
[       OK ] Parser.builtin_variables (252 ms)
[----------] 1 test from Parser (252 ms total)

[----------] 9 tests from semantic_analyser
[ RUN      ] semantic_analyser.call_lhist_posparam
[       OK ] semantic_analyser.call_lhist_posparam (95 ms)
[ RUN      ] semantic_analyser.call_buf_posparam
[       OK ] semantic_analyser.call_buf_posparam (95 ms)
[ RUN      ] semantic_analyser.call_pton
ERROR: Expected string literal, got int64
ERROR: Expected string literal, got uint8[4]
[       OK ] semantic_analyser.call_pton (1403 ms)
[ RUN      ] semantic_analyser.call_stack
[       OK ] semantic_analyser.call_stack (2980 ms)
[ RUN      ] semantic_analyser.array_access
[       OK ] semantic_analyser.array_access (1763 ms)
[ RUN      ] semantic_analyser.unroll
[       OK ] semantic_analyser.unroll (393 ms)
[ RUN      ] semantic_analyser.positional_parameters
[       OK ] semantic_analyser.positional_parameters (836 ms)
[ RUN      ] semantic_analyser.signal
[       OK ] semantic_analyser.signal (1728 ms)
[ RUN      ] semantic_analyser.strncmp_posparam
[       OK ] semantic_analyser.strncmp_posparam (83 ms)
[----------] 9 tests from semantic_analyser (9381 ms total)

[----------] 1 test from probe
[ RUN      ] probe.short_name
libbpf: elf: skipping unrecognized data section(14) .eh_frame
libbpf: elf: skipping relo section(15) .rel.eh_frame for section(14) .eh_frame
libbpf: elf: skipping unrecognized data section(14) .eh_frame
libbpf: elf: skipping relo section(15) .rel.eh_frame for section(14) .eh_frame
libbpf: elf: skipping unrecognized data section(14) .eh_frame
libbpf: elf: skipping relo section(15) .rel.eh_frame for section(14) .eh_frame
libbpf: elf: skipping unrecognized data section(14) .eh_frame
libbpf: elf: skipping relo section(15) .rel.eh_frame for section(14) .eh_frame
[       OK ] probe.short_name (392 ms)
[----------] 1 test from probe (392 ms total)

[----------] 1 test from semantic_analyser_btf
[ RUN      ] semantic_analyser_btf.call_percpu_kaddr
ERROR: Expected string literal, got int64
[       OK ] semantic_analyser_btf.call_percpu_kaddr (304 ms)
[----------] 1 test from semantic_analyser_btf (304 ms total)

[----------] Global test environment tear-down
[==========] 18 tests from 7 test suites ran. (10564 ms total)
[  PASSED  ] 18 tests.
```

After Change
```bash
$ BPFTRACE_SUPPRESS_TEST_SPEW=1 bpftrace_test --gtest_filter=clang_parser.parse_fail:clang_parser.redefined_types:clang_parser_btf.btf_arrays_multi_dim:clang_parser_btf.btf_type_override:ConfigSetter.set_stack_mode:ConfigSetter.set_user_symbol_cache_type:ConfigSetter.set_missing_probes:field_analyser_btf.btf_arrays_multi_dim:field_analyser_dwarf.parse_struct_anonymous_fields:Parser.builtin_variables:semantic_analyser.call_lhist_posparam:semantic_analyser.call_buf_posparam:semantic_analyser.call_pton:semantic_analyser_btf.call_percpu_kaddr:semantic_analyser.call_stack:semantic_analyser.array_access:semantic_analyser.unroll:semantic_analyser.positional_parameters:semantic_analyser.signal:semantic_analyser.strncmp_posparam:probe.short_name
Note: Google Test filter = clang_parser.parse_fail:clang_parser.redefined_types:clang_parser_btf.btf_arrays_multi_dim:clang_parser_btf.btf_type_override:ConfigSetter.set_stack_mode:ConfigSetter.set_user_symbol_cache_type:ConfigSetter.set_missing_probes:field_analyser_btf.btf_arrays_multi_dim:field_analyser_dwarf.parse_struct_anonymous_fields:Parser.builtin_variables:semantic_analyser.call_lhist_posparam:semantic_analyser.call_buf_posparam:semantic_analyser.call_pton:semantic_analyser_btf.call_percpu_kaddr:semantic_analyser.call_stack:semantic_analyser.array_access:semantic_analyser.unroll:semantic_analyser.positional_parameters:semantic_analyser.signal:semantic_analyser.strncmp_posparam:probe.short_name
[==========] Running 19 tests from 8 test suites.
[----------] Global test environment set-up.
[----------] 1 test from bpftrace_bad_btf
[ RUN      ] bpftrace_bad_btf.parse_invalid_btf
[       OK ] bpftrace_bad_btf.parse_invalid_btf (0 ms)
[----------] 1 test from bpftrace_bad_btf (0 ms total)

[----------] 2 tests from clang_parser
[ RUN      ] clang_parser.parse_fail
[       OK ] clang_parser.parse_fail (42 ms)
[ RUN      ] clang_parser.redefined_types
[       OK ] clang_parser.redefined_types (68 ms)
[----------] 2 tests from clang_parser (111 ms total)

[----------] 1 test from clang_parser_btf
[ RUN      ] clang_parser_btf.btf_type_override
[       OK ] clang_parser_btf.btf_type_override (110 ms)
[----------] 1 test from clang_parser_btf (110 ms total)

[----------] 3 tests from ConfigSetter
[ RUN      ] ConfigSetter.set_stack_mode
[       OK ] ConfigSetter.set_stack_mode (0 ms)
[ RUN      ] ConfigSetter.set_user_symbol_cache_type
[       OK ] ConfigSetter.set_user_symbol_cache_type (0 ms)
[ RUN      ] ConfigSetter.set_missing_probes
[       OK ] ConfigSetter.set_missing_probes (0 ms)
[----------] 3 tests from ConfigSetter (0 ms total)

[----------] 1 test from Parser
[ RUN      ] Parser.builtin_variables
[       OK ] Parser.builtin_variables (241 ms)
[----------] 1 test from Parser (241 ms total)

[----------] 9 tests from semantic_analyser
[ RUN      ] semantic_analyser.call_lhist_posparam
[       OK ] semantic_analyser.call_lhist_posparam (86 ms)
[ RUN      ] semantic_analyser.call_buf_posparam
[       OK ] semantic_analyser.call_buf_posparam (91 ms)
[ RUN      ] semantic_analyser.call_pton
[       OK ] semantic_analyser.call_pton (1368 ms)
[ RUN      ] semantic_analyser.call_stack
[       OK ] semantic_analyser.call_stack (2891 ms)
[ RUN      ] semantic_analyser.array_access
[       OK ] semantic_analyser.array_access (1757 ms)
[ RUN      ] semantic_analyser.unroll
[       OK ] semantic_analyser.unroll (403 ms)
[ RUN      ] semantic_analyser.positional_parameters
[       OK ] semantic_analyser.positional_parameters (863 ms)
[ RUN      ] semantic_analyser.signal
[       OK ] semantic_analyser.signal (1737 ms)
[ RUN      ] semantic_analyser.strncmp_posparam
[       OK ] semantic_analyser.strncmp_posparam (82 ms)
[----------] 9 tests from semantic_analyser (9284 ms total)

[----------] 1 test from probe
[ RUN      ] probe.short_name
[       OK ] probe.short_name (377 ms)
[----------] 1 test from probe (377 ms total)

[----------] 1 test from semantic_analyser_btf
[ RUN      ] semantic_analyser_btf.call_percpu_kaddr
[       OK ] semantic_analyser_btf.call_percpu_kaddr (295 ms)
[----------] 1 test from semantic_analyser_btf (295 ms total)

[----------] Global test environment tear-down
[==========] 19 tests from 8 test suites ran. (10422 ms total)
[  PASSED  ] 19 tests.
```

If a test failed, say `bpftrace_bad_btf.parse_invalid_btf`, the output will be like this:
```bash
$ BPFTRACE_SUPPRESS_TEST_SPEW=1 bpftrace_test --gtest_filter=bpftrace_bad_btf.parse_invalid_btf:clang_parser.parse_fail:clang_parser.redefined_types:clang_parser_btf.btf_arrays_multi_dim:clang_parser_btf.btf_type_override:ConfigSetter.set_stack_mode:ConfigSetter.set_user_symbol_cache_type:ConfigSetter.set_missing_probes:field_analyser_btf.btf_arrays_multi_dim:field_analyser_dwarf.parse_struct_anonymous_fields:Parser.builtin_variables:semantic_analyser.call_lhist_posparam:semantic_analyser.call_buf_posparam:semantic_analyser.call_pton:semantic_analyser_btf.call_percpu_kaddr:semantic_analyser.call_stack:semantic_analyser.array_access:semantic_analyser.unroll:semantic_analyser.positional_parameters:semantic_analyser.signal:semantic_analyser.strncmp_posparam:probe.short_name
Note: Google Test filter = bpftrace_bad_btf.parse_invalid_btf:clang_parser.parse_fail:clang_parser.redefined_types:clang_parser_btf.btf_arrays_multi_dim:clang_parser_btf.btf_type_override:ConfigSetter.set_stack_mode:ConfigSetter.set_user_symbol_cache_type:ConfigSetter.set_missing_probes:field_analyser_btf.btf_arrays_multi_dim:field_analyser_dwarf.parse_struct_anonymous_fields:Parser.builtin_variables:semantic_analyser.call_lhist_posparam:semantic_analyser.call_buf_posparam:semantic_analyser.call_pton:semantic_analyser_btf.call_percpu_kaddr:semantic_analyser.call_stack:semantic_analyser.array_access:semantic_analyser.unroll:semantic_analyser.positional_parameters:semantic_analyser.signal:semantic_analyser.strncmp_posparam:probe.short_name
[==========] Running 19 tests from 8 test suites.
[----------] Global test environment set-up.
[----------] 1 test from bpftrace_bad_btf
[ RUN      ] bpftrace_bad_btf.parse_invalid_btf
/bpftrace/tests/bpftrace.cpp:1248: Failure
Value of: !bpftrace.has_btf_data()
  Actual: true
Expected: false

WARNING: BTF: failed to parse BTF from /tmp/btf_datae42Vlv
WARNING: BTF: failed to parse BTF from /tmp/btf_datae42Vlv
[  FAILED  ] bpftrace_bad_btf.parse_invalid_btf (0 ms)
[----------] 1 test from bpftrace_bad_btf (0 ms total)

[----------] 2 tests from clang_parser
[ RUN      ] clang_parser.parse_fail
[       OK ] clang_parser.parse_fail (46 ms)
[ RUN      ] clang_parser.redefined_types
[       OK ] clang_parser.redefined_types (67 ms)
[----------] 2 tests from clang_parser (114 ms total)

[----------] 1 test from clang_parser_btf
[ RUN      ] clang_parser_btf.btf_type_override
[       OK ] clang_parser_btf.btf_type_override (112 ms)
[----------] 1 test from clang_parser_btf (112 ms total)

[----------] 3 tests from ConfigSetter
[ RUN      ] ConfigSetter.set_stack_mode
[       OK ] ConfigSetter.set_stack_mode (0 ms)
[ RUN      ] ConfigSetter.set_user_symbol_cache_type
[       OK ] ConfigSetter.set_user_symbol_cache_type (0 ms)
[ RUN      ] ConfigSetter.set_missing_probes
[       OK ] ConfigSetter.set_missing_probes (0 ms)
[----------] 3 tests from ConfigSetter (1 ms total)

[----------] 1 test from Parser
[ RUN      ] Parser.builtin_variables
[       OK ] Parser.builtin_variables (242 ms)
[----------] 1 test from Parser (242 ms total)

[----------] 9 tests from semantic_analyser
[ RUN      ] semantic_analyser.call_lhist_posparam
[       OK ] semantic_analyser.call_lhist_posparam (97 ms)
[ RUN      ] semantic_analyser.call_buf_posparam
[       OK ] semantic_analyser.call_buf_posparam (95 ms)
[ RUN      ] semantic_analyser.call_pton
[       OK ] semantic_analyser.call_pton (1447 ms)
[ RUN      ] semantic_analyser.call_stack
[       OK ] semantic_analyser.call_stack (2964 ms)
[ RUN      ] semantic_analyser.array_access
[       OK ] semantic_analyser.array_access (1790 ms)
[ RUN      ] semantic_analyser.unroll
[       OK ] semantic_analyser.unroll (409 ms)
[ RUN      ] semantic_analyser.positional_parameters
[       OK ] semantic_analyser.positional_parameters (816 ms)
[ RUN      ] semantic_analyser.signal
[       OK ] semantic_analyser.signal (1717 ms)
[ RUN      ] semantic_analyser.strncmp_posparam
[       OK ] semantic_analyser.strncmp_posparam (87 ms)
[----------] 9 tests from semantic_analyser (9427 ms total)

[----------] 1 test from probe
[ RUN      ] probe.short_name
[       OK ] probe.short_name (415 ms)
[----------] 1 test from probe (415 ms total)

[----------] 1 test from semantic_analyser_btf
[ RUN      ] semantic_analyser_btf.call_percpu_kaddr
[       OK ] semantic_analyser_btf.call_percpu_kaddr (313 ms)
[----------] 1 test from semantic_analyser_btf (313 ms total)

[----------] Global test environment tear-down
[==========] 19 tests from 8 test suites ran. (10628 ms total)
[  PASSED  ] 18 tests.
[  FAILED  ] 1 test, listed below:
[  FAILED  ] bpftrace_bad_btf.parse_invalid_btf

 1 FAILED TEST
```

##### Checklist

- [ x ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ x ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ x ] The new behaviour is covered by tests

~~~~

<a id="pr-4046"></a>
### [#4046](https://github.com/bpftrace/bpftrace/pull/4046) bpftrace: fix compilation warnings

已合并 · 构建、编辑器与 CI

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

The compiler generated unused parameter warnings during the bpftrace build process. The warning messages are pasted below::
```bash
[ 79%] Building CXX object src/ast/CMakeFiles/ast.dir/attachpoint_parser.cpp.o
/bpftrace/src/ksyms.cpp: In member function 'std::vector<std::__cxx11::basic_string<char> > bpftrace::Ksyms::resolve(uint64_t, bool, bool, bool)':
/bpftrace/src/ksyms.cpp:185:46: warning: unused parameter 'perf_mode' [-Wunused-parameter]
  185 |                                         bool perf_mode,
      |                                         ~~~~~^~~~~~~~~
/bpftrace/src/ksyms.cpp:186:46: warning: unused parameter 'show_debug_info' [-Wunused-parameter]
  186 |                                         bool show_debug_info)
      |                                         ~~~~~^~~~~~~~~~~~~~~
[ 79%] Building CXX object src/ast/CMakeFiles/ast.dir/codegen_helper.cpp.o
[ 80%] Building CXX object src/ast/CMakeFiles/ast.dir/diagnostic.cpp.o
/bpftrace/src/usyms.cpp: In member function 'std::vector<std::__cxx11::basic_string<char> > bpftrace::Usyms::resolve(uint64_t, int32_t, const std::string&, bool, bool, bool)':
/bpftrace/src/usyms.cpp:407:46: warning: unused parameter 'show_debug_info' [-Wunused-parameter]
  407 |                                         bool show_debug_info)
      |                                         ~~~~~^~~~~~~~~~~~~~~


##### Checklist

- [x] Language changes are updated in `man/adoc/bpftrace.adoc`
- [x] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [x] The new behaviour is covered by tests

~~~~

<a id="pr-4061"></a>
### [#4061](https://github.com/bpftrace/bpftrace/pull/4061) test: add an unit test to cover LogStreamBug

已合并 · 诊断、测试输出与文档

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

In this pr, I add a unit test `LogBugStream::log_bug_should_be_aborted` to cover the implementation of `LogStreamBug`. 


##### Checklist

- [x] Language changes are updated in `man/adoc/bpftrace.adoc`
- [x] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [x] The new behaviour is covered by tests

~~~~

<a id="pr-4066"></a>
### [#4066](https://github.com/bpftrace/bpftrace/pull/4066) fix: colorized LogStreamBug output

已合并 · 诊断、测试输出与文档

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This pr enable colorized feature for LogStreamBug.

##### Checklist

- [x] Language changes are updated in `man/adoc/bpftrace.adoc`
- [x] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [x] The new behaviour is covered by tests

~~~~

<a id="pr-4070"></a>
### [#4070](https://github.com/bpftrace/bpftrace/pull/4070) doc: update join function's description

已合并 · 诊断、测试输出与文档

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This pr modifies the description of the join function from `Print the array` to `Join all the string array into one string` in `bpftrace.adoc`

##### Checklist

- [x] Language changes are updated in `man/adoc/bpftrace.adoc`
- [x] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [x] The new behaviour is covered by tests

~~~~

<a id="pr-4071"></a>
### [#4071](https://github.com/bpftrace/bpftrace/pull/4071) refactor: refactor the join function logic

已合并 · 异步事件、map 输出与丢失计数

~~~~text


<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

I added the `AsyncAction::Join` struct with its asLLVMType method and updated the `createJoinCall` function to support the new join logic.

I run the bpftrace manually, and tested the refactored result by running the shell command `ls -l /tmp`. The tested results are pasted below:

Before refactor:
```bash
# original bpftrace
$ bpftrace -e 'tracepoint:syscalls:sys_enter_execve { join(args.argv) }'
Attaching 1 probe...
# omit some output ...
ls --color=auto -l /tmp
# omit some output ...
...
```

After refactor:
```bash
# refactored bpftrace
$ ./build/src/bpftrace -e 'tracepoint:syscalls:sys_enter_execve { join(args.argv) }'
Attaching 1 probe...
# omit some output ...
ls --color=auto -l /tmp
# omit some output ...
```

It proves that, from the user’s point of view, the refactored join function behaves the same way as the original join function. 

So far, the refactored implementation currently doesn't satisfy the existing test cases (`codegen.call_join` and `codegen.call_join_with_debug`) because I haven’t updated the `tests/codegen/llvm/call_join.ll` and `tests/codegen/llvm/call_join_with_debug.ll` yet. 

Therefore, I have two questions:
1. How to update these two files?
2. If we update these two files, we may not ensure that the refactored join is the same as its previous version, because their test cases become different. Do we have a better way to test it?

@jordalgo @danobi 

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4072"></a>
### [#4072](https://github.com/bpftrace/bpftrace/pull/4072) editor:enable editor to format on save

已合并 · 构建、编辑器与 CI

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This PR enables the `formatOnSave` feature of the editor. It goes a long way toward improving the developer efficiency, preventing the CI failures from forgetting to run clang-format manually. 

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4086"></a>
### [#4086](https://github.com/bpftrace/bpftrace/pull/4086) refactor: update join_id extraction logic in `perf_event_printer`

已合并 · 异步事件、map 输出与丢失计数

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This pr update the `join_id` extraction logic in the `perf_event_printer` function. 

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4092"></a>
### [#4092](https://github.com/bpftrace/bpftrace/pull/4092) Refactor join and time in `perf_event_printer`

已合并 · 异步事件、map 输出与丢失计数

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This PR is the first part of a larger refactoring effort related to the issues mentioned in #3712.

Due to the significant code modifications required, I plan to split this work across approximately 4-5 separate PRs. The planned breakdown is as follows:

| AsyncAction        | Description                        | Unit Test Focus                                                                       | Done |
|--------------------|------------------------------------|---------------------------------------------------------------------------------------|------|
| print              | Print map content                  | `bpftrace->bytecode_.getMap(print->mapid)`, `bpftrace->print_map()`                      | ❌    |
| print_non_map      | Print non-map data                 | `bpftrace->out_->value()`                                                              | ❌    |
| clear              | Clear map                          | `bpftrace->clear_map()`                                                                | ❌    |
| zero               | Set all map elements to zero       | `bpftrace->zero_map()`                                                                 | ❌    |
| time               | Print timestamp                    | `bpftrace->out_->message()`                                                            | ✅    |
| join               | Join strings                       | `bpftrace->resources.join_args()`, `bpftrace->out_->message()`                           | ✅    |
| helper_error       | Handle helper function errors      | `bpftrace->out_->helper_error()`                                                       | ❌    |
| watchpoint_attach  | Attach watchpoint                  | `bpftrace->attach_probe()`, `bpftrace->child_->pid()`, `bpftrace->procmon_->pid()`         | ❌    |
| watchpoint_detach  | Detach watchpoint                  | `bpftrace->attached_probes_.erase()`                                                   | ❌    |
| skboutput          | Network packet capture             | `bpftrace->write_pcaps()`                                                              | ❌    |
| syscall            | Execute system command             | `bpftrace->out_->message()`                                                            | ❌    |
| cat                | Read file content                  | `bpftrace->get_arg_values()`, `bpftrace->out_->message()`                                | ❌    |

@jordalgo @danobi 

This specific PR focuses on the changes related to the `time` and `join` actions.
##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [x] The new behaviour is covered by tests

~~~~

<a id="pr-4098"></a>
### [#4098](https://github.com/bpftrace/bpftrace/pull/4098) Refactor `helpererror` in `perf_event_printer`

已关闭未合并

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->
Extract helpererror logic into a separate function and add a unit test to cover it. This is the second pr of issue #3712 

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [x] The new behaviour is covered by tests

~~~~

<a id="pr-4103"></a>
### [#4103](https://github.com/bpftrace/bpftrace/pull/4103) Refactor `syscall`, `cat` and `printf` in `perf_event_printer`

已合并 · 异步事件、map 输出与丢失计数

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

Extract the `syscall`, the `cat`, and the `printf` logic into separate functions and add tests to cover them. 

This pr is the third pr of issue #3712  and it bases on pr #4098 

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [x] The new behaviour is covered by tests

~~~~

<a id="pr-4109"></a>
### [#4109](https://github.com/bpftrace/bpftrace/pull/4109) refactor:  clean up `print_non_map` arm implementation in `perf_event…

已合并 · 异步事件、map 输出与丢失计数

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

refactor:  clean up `print_non_map` arm implementation in `perf_event_printer`

* extract the `print_non_map` logic into a seperate function
* add unit tests to cover the `async_action::print_non_map_handler`

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [x] The new behaviour is covered by tests

~~~~

<a id="pr-4116"></a>
### [#4116](https://github.com/bpftrace/bpftrace/pull/4116) ci: bump codeql-action from v2 to v3

已合并 · 构建、编辑器与 CI

~~~~text
Signed-off-by: Jiawei Zhao <Phoenix500526@163.com>

<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

bump codeql action from v2 to v3. FYI:  https://github.blog/changelog/2025-01-10-code-scanning-codeql-action-v2-is-now-deprecated/

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4123"></a>
### [#4123](https://github.com/bpftrace/bpftrace/pull/4123) refactor:  clean up `exit`, `skboutput` and `watchpoint_detach` arm implementation in `perf_event…

已合并 · 异步事件、map 输出与丢失计数

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This pr extracts `watchpoint_detach`, `exit`, and `skboutput` arm implementation in `perf_event_printer`.

Unit tests don't cover these three functions on the following grounds:
1. The `watchpoint_detach` is very simple. It just removes some elements in `bpftrace.attached_probes_`
2. The only test point in `exit` is the `request_finalize` method, whose test point has already been covered by `childproc.terminate`
3. The only test point of `skboutput` is the `write_pcaps` function and it's a simple wrapper of a third library function `pcap_dump` 


##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4135"></a>
### [#4135](https://github.com/bpftrace/bpftrace/pull/4135) refactor: clean up `watchpoint_attach` arm implementation in `perf_ev…

已合并 · 异步事件、map 输出与丢失计数

~~~~text
…ent_printer`

* extract the `watchpoint_attach` logic into a seperate function `watchpoint_attach_handler`
* add unit tests to cover the `watchpoint_attach_handler` implementation

<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

Extract the watchpoint_attach logic into a separate function and add tests to cover it. This is the fifth pr of issue #3712 

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [x] The new behaviour is covered by tests

~~~~

<a id="pr-4154"></a>
### [#4154](https://github.com/bpftrace/bpftrace/pull/4154) refactor: clean up print arm implementation in `perf_event_printer`

已合并 · 异步事件、map 输出与丢失计数

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This is the last pr of issue #3712. 


## Key changes
### Refactored BpfMap

* move some map relevant operations from `Bpftrace` to `BpfMap`

### Extracted handler functions and added comprehensive tests

* Moved `clear_map`, `zero_map`, and `print_map` handling from `perf_event_printer` to a dedicated handler function
* Created tests for `print_map` with various map types (`avg`, `max`, `lhist`, `hist`)
* Added tests for key sorting, `top` parameter, and `div` parameter behavior

## Not covered
The `clear_map` and `zero_map` handlers weren't specifically tested due to their simple logic.

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [x] The new behaviour is covered by tests

~~~~

<a id="pr-4181"></a>
### [#4181](https://github.com/bpftrace/bpftrace/pull/4181) refactor: make ringbuf loss counter use global variable

已合并 · 异步事件、map 输出与丢失计数

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This pr replaces the `EventLossCounter` map with a global variable `EventLossCounter`. Please read the issue #3916 for more details. 

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4192"></a>
### [#4192](https://github.com/bpftrace/bpftrace/pull/4192) chore: remove unused attributes of `usdt_sem_up` function

已合并 · 用户态探针、ELF 与命名空间

~~~~text
Remove the unused [[maybe_unused]] of `usdt_sem_up` function

<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

Remove unused [[maybe_unused]] attributes for `usdt_sem_up` function. 

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4196"></a>
### [#4196](https://github.com/bpftrace/bpftrace/pull/4196) usdt: update context initialization to use probe path

已合并 · 用户态探针、ELF 与命名空间

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

Pass probe_.path to `bcc_usdt_new_frompid` since iovisor/bcc #2064 has already merged.
FYI: https://github.com/iovisor/bcc/pull/2064

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4216"></a>
### [#4216](https://github.com/bpftrace/bpftrace/pull/4216) refactor: move enum AsyncAction to async_action.h

已合并 · 异步事件、map 输出与丢失计数

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This commit fulfills a previously promised refactoring task by moving the
AsyncAction enum from async_event_types.h to async_action.h. The change was
originally suggested by @jordalgo, and I had left a TODO comment to implement
this move after issue https://github.com/bpftrace/bpftrace/issues/3712 was completed. But I finally forgot it.

While reviewing the code, I noticed my own TODO comment and completed this
pending refactoring task. This improves code organization by placing the
AsyncAction enum in a more logical location alongside its related handler
implementations.
##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4217"></a>
### [#4217](https://github.com/bpftrace/bpftrace/pull/4217) attached_probe: usdt: Use libbpf attachment API

已合并 · 用户态探针、ELF 与命名空间

~~~~text
Use libbpf API instead of bcc. libbpf is not only the maintained path 
forward, but it allows us to access APIs only available to link based
kernel API.

Currently, this PR uses `bpf_program__attach_uprobe_opts` instead 
of `bpf_program__attach_usdt` because BCC employs `bpf_attach_uprobe` 
to attach USDT probes, which requires integration with other `bpf_usdt_xxx` 
APIs. Libbpf's `bpf_program__attach_uprobe_opts` is more similar to 
`bpf_attach_uprobe`, so I have opted to use `bpf_program__attach_uprobe_opts` 
as a replacement for `bpf_attach_uprobe`. I will gradually transition to using 
libbpf to replace BCC in `AttachedUSDTProbe::make`, and at that point, I will 
revisit whether `bpf_program__attach_uprobe_usdt` can be used instead of 
`bpf_program__attach_uprobe_opts`.

Closes: #4151

<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4218"></a>
### [#4218](https://github.com/bpftrace/bpftrace/pull/4218) attached_probe: uprobe: Use libbpf attachment API

已合并 · 用户态探针、ELF 与命名空间

~~~~text
Use libbpf API instead of bcc. libbpf is not only the maintained path forward, but it allows us to access APIs only available to link based kernel API.

Closes: #4152.

<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4225"></a>
### [#4225](https://github.com/bpftrace/bpftrace/pull/4225) refactor: remove unused structured binding to fix compiler warning

已合并 · 构建、编辑器与 CI

~~~~text
This change eliminates the following compiler warning during build: 
```bash
...
[ 87%] Building CXX object src/ast/CMakeFiles/ast.dir/passes/resolve_imports.cpp.o
/bpftrace/src/ast/passes/resolve_imports.cpp: In member function 'bpftrace::Result<> bpftrace::ast::ResolveImports::importObject(bpftrace::ast::Node&, const std::string&, const std::filesystem::__cxx11::path&)':
/bpftrace/src/ast/passes/resolve_imports.cpp:153:8: warning: structured binding declaration set but not used [-Wunused-but-set-variable]
  153 |   auto [_, added] = imports.objects.emplace(name, ExternalObject(path));
      |        ^~~~~~~~~~
/bpftrace/src/ast/passes/resolve_imports.cpp: In member function 'bpftrace::Result<> bpftrace::ast::ResolveImports::importBitcode(bpftrace::ast::Node&, const std::string&, const std::string&)':
/bpftrace/src/ast/passes/resolve_imports.cpp:166:8: warning: structured binding declaration set but not used [-Wunused-but-set-variable]
  166 |   auto [_, added] = imports.bitcode.emplace(name, Bitcode(contents));
      |        ^~~~~~~~~~
[ 87%] Building CXX object src/ast/CMakeFiles/ast.dir/passes/return_path_analyser.cpp.o
...
```
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

##### Checklist

- [ ] Language changes are updated in `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4429"></a>
### [#4429](https://github.com/bpftrace/bpftrace/pull/4429) fix: libbpf.a symbols shadow by libbcc_bpf.so

已合并 · 用户态探针、ELF 与命名空间

~~~~text
Since the libbcc_bpf.so has defined same symbols as libbpf does and libbcc_bpf.so is linked before libbpf.a, some symbols in libbpf.a, like `bpf_program__attach_usdt`, will be shadowed by libbcc_bpf.so. Therefore, the libbpf.a should be linked before libbcc_bpf.so

```bash
nm /lib/x86_64-linux-gnu/libbcc_bpf.so.0 | grep bpf_program__attach_*
00000000000e1c60 T bpf_program__attach
00000000000e0dc0 T bpf_program__attach_cgroup
00000000000e15e0 T bpf_program__attach_freplace
00000000000e1770 T bpf_program__attach_iter
00000000000dd860 T bpf_program__attach_kprobe
00000000000ddc50 T bpf_program__attach_kprobe_multi_opts
00000000000dcf70 T bpf_program__attach_kprobe_opts
00000000000dd8c0 T bpf_program__attach_ksyscall
00000000000e0c10 T bpf_program__attach_lsm
00000000000e19e0 T bpf_program__attach_netfilter
00000000000e13d0 T bpf_program__attach_netkit
00000000000e0ec0 T bpf_program__attach_netns
00000000000dcd90 T bpf_program__attach_perf_event
00000000000dc970 T bpf_program__attach_perf_event_opts
00000000000e0700 T bpf_program__attach_raw_tracepoint
00000000000e0540 T bpf_program__attach_raw_tracepoint_opts
00000000000e0fc0 T bpf_program__attach_sockmap
00000000000e11c0 T bpf_program__attach_tcx
00000000000e0830 T bpf_program__attach_trace
00000000000e09e0 T bpf_program__attach_trace_opts
00000000000e0420 T bpf_program__attach_tracepoint
00000000000e0190 T bpf_program__attach_tracepoint_opts
00000000000dfda0 T bpf_program__attach_uprobe
00000000000de940 T bpf_program__attach_uprobe_multi
00000000000df030 T bpf_program__attach_uprobe_opts
00000000000dfe10 T bpf_program__attach_usdt
00000000000e10c0 T bpf_program__attach_xdp

nm /lib/x86_64-linux-gnu/libbpf.a | grep bpf_program__attach_*
000000000002231d T bpf_program__attach
0000000000020e9d t bpf_program__attach_btf_id
000000000002142e T bpf_program__attach_cgroup
0000000000021a50 T bpf_program__attach_freplace
0000000000021c4f T bpf_program__attach_iter
000000000001c9df T bpf_program__attach_kprobe
000000000001d430 T bpf_program__attach_kprobe_multi_opts
000000000001c465 T bpf_program__attach_kprobe_opts
000000000001ca85 T bpf_program__attach_ksyscall
00000000000211d7 T bpf_program__attach_lsm
0000000000021fac T bpf_program__attach_netfilter
000000000002179f T bpf_program__attach_netkit
000000000002145e T bpf_program__attach_netns
000000000001b68f T bpf_program__attach_perf_event
000000000001b0cd T bpf_program__attach_perf_event_opts
0000000000020cfa T bpf_program__attach_raw_tracepoint
0000000000020a7b T bpf_program__attach_raw_tracepoint_opts
000000000002148e T bpf_program__attach_sockmap
00000000000214ee T bpf_program__attach_tcx
000000000002118b T bpf_program__attach_trace
00000000000211ae T bpf_program__attach_trace_opts
0000000000020907 T bpf_program__attach_tracepoint
0000000000020686 T bpf_program__attach_tracepoint_opts
000000000001fe98 T bpf_program__attach_uprobe
000000000001ec45 T bpf_program__attach_uprobe_multi
000000000001f331 T bpf_program__attach_uprobe_opts
000000000001ff6f T bpf_program__attach_usdt
00000000000214be T bpf_program__attach_xdp
                 U bpf_program__attach_uprobe_multi
                 U bpf_program__attach_uprobe_opts
```


before change, the link sequence looks like:
```bash
$ nm src/bpftrace | grep bpf_program__attach_usdt                                                                           
                 U bpf_program__attach_usdt 
```

after change, the link sequence looks like 
```bash
$ nm src/bpftrace | grep bpf_program__attach_usdt                                                                           
000000000011c556 T bpf_program__attach_usdt   
```





<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

##### Checklist

- [ ] Language changes are updated in `docs/language.md`, `docs/stdlib.md`, or `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4569"></a>
### [#4569](https://github.com/bpftrace/bpftrace/pull/4569) fix: add pid filesystem namespace root support

已合并 · 用户态探针、ELF 与命名空间

~~~~text
This commit adds support for handling filesystem namespace roots when working with process mappings. The changes include:

- Add get_pid_fsns_root() functions to retrieve the filesystem namespace root path for a given process ID
- Modify get_mapped_paths_for_pid() to prepend the filesystem namespace root to all mapped file paths
- This ensures that file paths are correctly resolved when the target process is running in a different filesystem namespace (e.g., in a container)

The fix addresses issues where bpftrace might fail to find or attach to probes in processes running in different filesystem namespaces, as the file paths would be relative to the target process's root rather than the host system's root.

Close: #4568

<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

##### Checklist

- [ ] Language changes are updated in `docs/language.md`, `docs/stdlib.md`, or `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~

<a id="pr-4593"></a>
### [#4593](https://github.com/bpftrace/bpftrace/pull/4593) refactor: migrate USDT probe discovery from BCC to libbpf

已合并 · 用户态探针、ELF 与命名空间

~~~~text
<!--
Please provide a description of your change below this comment.

Then please complete the checklist.

Useful contribution guidelines and tips are in docs/developers.md.

Warning: please make sure that you have implemented and tested your
         change against the latest version of bpftrace (unless opening a
         PR for a release branch).
-->

This PR contains a related refactoring improvement aimed at improving code quality and consistency: USDT probe discovery mechanism migration: From BCC to libbpf ecosystem

Major Changes
USDT Probe Discovery Mechanism Refactoring (refactor: migrate USDT probe discovery from BCC to libbpf)
Background: Current codebase uses libbpf for USDT attachment but still relies on BCC APIs for probe discovery. This inconsistency increases maintenance complexity and dependency management overhead

Changes:
✅ Add new ELF parser utility (src/util/elf_parser.{h,cpp}) for USDT probe enumeration
✅ Implement USDTProbeEnumerator class with proper resource management (RAII)
✅ Replace bcc_usdt_new_frompath/bcc_usdt_foreach with custom ELF parsing
✅ Add support for .note.stapsdt section parsing and semaphore offset calculation
✅ Unify codebase around libbpf ecosystem


Technical Details:
* Uses libelf and gelf for native ELF file parsing
* Supports USDT probe enumeration for both executables and shared libraries
* Properly handles semaphore address to file offset conversion
* Implements comprehensive error handling and resource management

##### Checklist

- [ ] Language changes are updated in `docs/language.md`, `docs/stdlib.md`, or `man/adoc/bpftrace.adoc`
- [ ] User-visible and non-trivial changes updated in `CHANGELOG.md`
- [ ] The new behaviour is covered by tests

~~~~
