# 0xPlaygrounds/rig 贡献核对记录

截至 2026-12-06，Phoenix500526 向该仓库提交了 10 个 PR，其中 6 个已合并，4 个关闭未合并，0 个仍开放。按仓库与作者检索，再与仓库 PR 列表逐条核对编号、标题、描述和状态。

[在 GitHub 查看 Phoenix500526 提交给 Rig 的全部 PR](https://github.com/0xPlaygrounds/rig/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献索引

每个已合并 PR 归入一个主题。点击编号可跳至原始描述。

- **流式调用、历史与错误处理**　[#1200](#pr-1200)、[#1210](#pr-1210)、[#1443](#pr-1443)

- **工具执行控制**　[#1284](#pr-1284)

- **网络配置与使用示例**　[#1160](#pr-1160)、[#1442](#pr-1442)

## 已合并成果与验证依据

- **修复流式工具调用串线。** #1443 处理兼容 OpenAI 的网关在同一索引上开始另一个工具调用的情况：如果新的非空调用 ID 与正在累积的 ID 不同，就先输出前一个调用，再收集下一个。回归用例模拟两个不同 ID 都使用索引 0、参数分段到达，检查最终分别得到正确的函数名和参数。PR 另记录该模块的 8 项测试全部通过。

- **让宿主决定是否执行工具。** #1284 为普通和流式 prompt 钩子引入 ToolCallHookAction。默认 Continue；Skip 携带的原因作为工具结果返回给模型，便于模型选择下一步。两个权限控制集成示例需要 API key，默认忽略。较早的 #1261 使用 Result 返回值，关闭未合并。

- **流式会话的公共 API。** #1210 的原始描述仅引用 issue。合并实现让通过 `with_history` 提供历史的调用方从 `FinalResponse::history()` 取回更新后的对话。未提供历史时返回 `None`。覆盖该行为的 `test_chat_history_in_final_response` 需要 API key，默认忽略。#1200 将已有的 `StreamingError` 从 `rig::agent` 公开导出，让多提供方应用能够匹配或转换错误。

- **网络与示例。** #1442 在 rig-core 的 reqwest-rustls feature 中启用 reqwest/system-proxy，让使用该配置的应用重新支持代理环境变量。#1160 修正 AgentBuilder 示例传入未定义变量的问题。

ToolResultReviewer、流式请求 Content-Type 修改、旧版拒绝接口以及初始化 call_id 的提案均为关闭未合并的记录。

## 全部 PR 原始描述

按编号排列，保留 GitHub 标题、状态和完整描述。

<a id="pr-1160"></a>
### [#1160](https://github.com/0xPlaygrounds/rig/pull/1160) Fix incorrect variable name in AgentBuilder doc examples

已合并 · 网络配置与使用示例

~~~~text
This PR fixes a minor documentation issue in AgentBuilder where the example code used an undefined variable name model instead of the correctly defined gpt4o.

Before
```rust
let gpt4o = openai.completion_model("gpt-4o");
let agent = AgentBuilder::new(model)  // ❌ `model` is undefined
```
After
```rust
let gpt4o = openai.completion_model("gpt-4o");
let agent = AgentBuilder::new(gpt4o)  // ✅ correct variable name
```

~~~~

<a id="pr-1192"></a>
### [#1192](https://github.com/0xPlaygrounds/rig/pull/1192) feat(agent): add ToolResultReviewer trait for critiquing tool results

已关闭未合并

~~~~text
- Add `ToolResultReviewer` trait with `critique()` method returning the final output
- Extend `PromptRequest` with generic parameter `R` and `with_reviewer()` builder
- Only critique successful tool executions; skip on failure
- Reviewer controls the final output format (useful for JSON tool results)
- Add example demonstrating usage with a small model reviewer

Closes: #1191 
~~~~

<a id="pr-1200"></a>
### [#1200](https://github.com/0xPlaygrounds/rig/pull/1200) feat(agent): export StreamingError to public API

已合并 · 流式调用、历史与错误处理

~~~~text
Export `StreamingError` from the `rig::agent` module to enable proper error handling in multi-provider abstractions.

## Motivation

When building applications that support multiple LLM providers, a common pattern is to create an enum wrapper to abstract over different model types:

```rust
  pub enum AgentBuilder {
      Anthropic(agent::AgentBuilder<anthropic::completion::CompletionModel>),
      OpenAI(agent::AgentBuilder<openai::completion::CompletionModel>),
      Gemini(agent::AgentBuilder<gemini::completion::CompletionModel>),
      OpenRouter(agent::AgentBuilder<openai::completion::CompletionModel>),
  }
```

To unify error handling across these providers, users need to define their own error types and implement conversions from the underlying errors:

```rust
  pub enum MyStreamingError {
      Streaming(StreamingError),
      // ...
  }

  impl From<StreamingError> for MyStreamingError {
      fn from(e: StreamingError) -> Self {
          MyStreamingError::Streaming(e)
      }
  }
```

However, StreamingError was not re-exported from the agent module, making this pattern impossible.

## The Problem
StreamingResult<R> is defined as:
```rust
  pub type StreamingResult<R> =
      Pin<Box<dyn Stream<Item = Result<MultiTurnStreamItem<R>, StreamingError>> + Send>>;
```

- MultiTurnStreamItem — exported, users can pattern match on Ok variants
- StreamingError — not exported, users cannot pattern match on Err variants

This inconsistency prevents users from implementing fine-grained error handling or building provider-agnostic abstractions.

Closes: #1208 
~~~~

<a id="pr-1207"></a>
### [#1207](https://github.com/0xPlaygrounds/rig/pull/1207) fix(client): add Content-Type header to send_streaming

已关闭未合并

~~~~text
Unlike `send`, `send_streaming` was not setting Content-Type header, causing 503 errors on strict API providers like OpenRouter.

Closes: #1206
~~~~

<a id="pr-1210"></a>
### [#1210](https://github.com/0xPlaygrounds/rig/pull/1210) Fix/shared history in streaming

已合并 · 流式调用、历史与错误处理

~~~~text
Closes: #1209 
~~~~

<a id="pr-1261"></a>
### [#1261](https://github.com/0xPlaygrounds/rig/pull/1261) feat(agent): allow on_tool_call hook to reject tool execution

已关闭未合并

~~~~text
Change on_tool_call return type from () to Result<(), String>. Returning Err(message) will skip tool execution and return the rejection message to the LLM as the tool result.

Run the example: 
```rust
  cargo run --example permission_control -p rig-core   
```

output:
```txt
✓ Created test.txt with content: 'hello world'

=== Starting Permission Control Demo ===
Expected flow:
1. Agent tries to read test.txt
2. First tool call (likely read_file_head) gets rejected
3. Agent receives rejection message suggesting read_file_tail
4. Agent calls read_file_tail which gets approved
5. Successfully reads 'hello world'

2026-01-16T15:51:49.183311Z  INFO Current conversation depth: 1/5
✗ [Hook] Rejected 'read_file_head' (call #1)
2026-01-16T15:51:52.060281Z  INFO execute_tool{gen_ai.operation.name="execute_tool" gen_ai.tool.type="function" gen_ai.tool.name="read_file_head" gen_ai.tool.call.id="fc_0a441c2d850f0b2100696a5e9782508197b99135a7883d8494" gen_ai.tool.call.arguments="{}"}: Tool read_file_head rejected: Tool 'read_file_head' is currently unavailable. Please use 'read_file_tail' instead to read the file.
✓ [Hook] Approved 'read_file_tail' (call #2)
[ReadFileTail] Executing: tail -1 test.txt
2026-01-16T15:51:52.065706Z  INFO execute_tool{gen_ai.operation.name="execute_tool" gen_ai.tool.type="function" gen_ai.tool.name="read_file_tail" gen_ai.tool.call.id="fc_0a441c2d850f0b2100696a5e97d5c48197bf0cd0cea3b7da4b" gen_ai.tool.call.arguments="{}" gen_ai.tool.call.result="\"hello world\""}: executed tool read_file_tail with args {}. result: "hello world"
2026-01-16T15:51:52.065751Z  INFO Current conversation depth: 2/5
2026-01-16T15:51:54.442051Z  INFO Depth reached: 2/5

=== Final Response ===
The last line of the file `test.txt` is: "hello world".

✓ Cleaned up test.txt
```

Closes: #1260 
~~~~

<a id="pr-1284"></a>
### [#1284](https://github.com/0xPlaygrounds/rig/pull/1284) feat(agent): allow on_tool_call hook to reject tool execution

已合并 · 工具执行控制

~~~~text
Change on_tool_call return type from () to ToolCallHookAction. Returning ToolCallHookAction::Skip{reason} will skip tool execution and return the rejection reason to the LLM as the tool result.

Closes: #1260 
~~~~

<a id="pr-1285"></a>
### [#1285](https://github.com/0xPlaygrounds/rig/pull/1285) fix(message): initialize ToolCall::call_id as Some(id)

已关闭未合并

~~~~text
In issue #1161, we agreed to pass `tool_call_id` into `PromptHook` and `StreamingPromptHook` (`on_tool_call` / `on_tool_result`). However, `ToolCall` / `RawStreamToolCall` were always constructed with `call_id` = `None`, which meant `tool_call_id` was always None in those callbacks.

It prevented external clients (e.g., ACP) from matching tool execution results with their corresponding tool calls. This change initializes ToolCall::call_id as Some(id) so the hook callbacks always receive a usabletool_call_id.

~~~~

<a id="pr-1442"></a>
### [#1442](https://github.com/0xPlaygrounds/rig/pull/1442) fix(deps): enable reqwest system-proxy for proxy env var support

已合并 · 网络配置与使用示例

~~~~text
reqwest 0.13 moved system proxy support behind a feature flag (system-proxy), unlike 0.12 where it was always enabled. Without this feature, reqwest ignores $http_proxy/$https_proxy environment variables and attempts direct TCP connections, which fails in environments that require a proxy for external access.
~~~~

<a id="pr-1443"></a>
### [#1443](https://github.com/0xPlaygrounds/rig/pull/1443) fix(streaming): handle duplicate tool call index from API gateways 

已合并 · 流式调用、历史与错误处理

~~~~text
## Summary

Some API gateways (e.g. LiteLLM, OneAPI) do not follow the OpenAI streaming convention of assigning each parallel tool call a unique `index`. Instead, they emit multiple distinct tool calls all at index 0, distinguishing them only by their `id` field.

The previous accumulation logic keyed solely on index, causing later tool calls to overwrite and corrupt earlier ones — merging names and arguments into a single broken entry.

### Changes

- **Detect index reuse by comparing `id`**: when a new non-empty `id` arrives at an index that already holds a different `id`, flush the old entry as a completed tool call before starting fresh accumulation
- **Add regression test**: `test_duplicate_index_different_id_tool_calls` reproduces the exact gateway behavior with two tool calls both at index 0
- **Extract `MockStreamingClient`** into `http_client::mock` to deduplicate test boilerplate
- **Remove dead `final_tool_calls`** accumulator that was pushed to but never read
- **Fix inconsistent indentation** in tool call delta handling

## Test plan

- [x] `cargo test --lib providers::openai::completion::streaming::tests` — all 8 tests pass
- [x] Verify with a real LiteLLM/OneAPI gateway that parallel tool calls are no longer merged
~~~~
