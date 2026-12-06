# apache/maka 贡献核对记录

截至 2026-12-06，Phoenix500526 向该仓库提交了 23 个 PR，其中 21 个已合并，2 个关闭未合并，0 个仍开放。按仓库和作者查询，再与仓库 PR 列表逐条核对编号、标题、正文和状态。

[在 GitHub 查看 Phoenix500526 提交给 Maka 的全部 PR](https://github.com/apache/maka/pulls?q=is%3Apr+author%3APhoenix500526)

## 已合并贡献索引

点击编号可跳至原始描述。每个已合并 PR 按主要工作收录一次。

- **用量、活动日志与 Inspector**　[#3983](#pr-3983)、[#4000](#pr-4000)、[#4120](#pr-4120)、[#4122](#pr-4122)、[#4484](#pr-4484)、[#4539](#pr-4539)、[#4734](#pr-4734)

- **运行时协议、会话与启动**　[#4124](#pr-4124)、[#4431](#pr-4431)、[#4562](#pr-4562)、[#4705](#pr-4705)

- **任务导航、归档与交互**　[#4375](#pr-4375)、[#4450](#pr-4450)、[#4613](#pr-4613)、[#4988](#pr-4988)、[#5190](#pr-5190)

- **工程维护、协作与验证**　[#3725](#pr-3725)、[#3774](#pr-3774)、[#3871](#pr-3871)、[#4132](#pr-4132)、[#4333](#pr-4333)

## 已合并成果与验证依据

- **活动日志性能。** #4539 先在当前时间范围已加载的日志中搜索和筛选，再按每页 50 条显示。搜索或改变筛选后回到第一页；后端截断的历史记录不在此次筛选范围内。PR 报告了同一构建、409 条固定记录、每种方案交替运行 10 次的结果：全量渲染与分页渲染的中位数分别为 1,616.9 ms 和 74.0 ms，p95 分别为 1,670.2 ms 和 80.0 ms。计时只覆盖打开 Activity log 后的表格渲染，不含从后端读取历史记录。

- **Inspector 与用量视图。** #4000 让最新轮次优先显示；#4120 允许在加载到最早一页后将历史折回最近一页。#3983、#4122、#4484、#4734 分别整理上下文窗口、成本、用量数字及 Trace 的呈现。

- **Desktop 启动与会话生命周期。** #4705 从供浏览器使用的协议入口移出依赖 Node crypto 的身份哈希函数，修复 React 挂载前界面停在启动骨架的问题，并用 Vite 转换测试覆盖模块边界。#4562 让 Main/Preload 区分主动取消观察与真正初始化失败。#4431 让归档会话退出自动查询目标，并在等待归档或删除确认期间暂停 Skills 和 Plan 的自动刷新。#4124 对齐共享模型目录上限，使启用全部模型可以保存超过 64 条的目录，沿用 512 条的协议上限。

- **任务导航。** #4613 在按项目分组时显示全局置顶区，保留项目归属、计数及归档边界。#4988 修复 macOS 上鼠标右键松开时任务菜单立刻关闭的问题，并验证键盘交互。#4375 将取消归档与删除直接展示在归档设置中；#4450 清理重复的项目计数徽标；#5190 移除任务侧栏不可达的取消归档分支，保留其他恢复入口。

- **开发流程与质量检查。** #4132 最终合并了暂存内容的 Biome 检查、ASF 许可头、协议 epoch 和 diff 检查。PR 原文提到的 commit-msg 校验已在审阅期间移除。#3774 支持自助领取 issue，#4333 把架构文档中的后续工作关联到跟踪 issue，#3871 修复 macOS 路径别名导致的 CLI/MCP 测试失败，#3725 更新依赖以处理 npm audit 报告。

## 全部 PR 原始描述

按编号排列，保留 GitHub 标题、状态和原始描述。

<a id="pr-3725"></a>
### [#3725](https://github.com/apache/maka/pull/3725) deps: fix npm audit vulnerabilities

已合并 · 工程维护、协作与验证

~~~~text
## Summary

<!-- The problem this solves and the outcome it produces. If the approach
is not the obvious one, say why. -->

Update some dependencies since npm audit report three vulnerabilities. Read #3724 for more details.

Fixes #3724

<!-- Delete the line above if this PR closes no issue. Use "Refs #N" instead
when an issue is context only. -->

## Verification

<!-- The checks you actually ran and their results. Name relevant checks
you did not run. For user-visible changes, attach the lightest evidence
that demonstrates the behavior (screenshot, recording, or command output). -->

<!--
Add a section only when it changes how this PR should be reviewed,
released, or operated, and name it after the real risk: e.g.
Breaking change, Migration, Rollout, Root cause, Security, Review focus.
If work intentionally remains, open as a draft and track it with a
task list under its own section.
-->

## AI use

Select exactly one:

- [x] No generative tool made a substantive contribution
- [ ] Generative tooling made a substantive contribution

<!-- If the second option applies, name the tool(s) and briefly describe their
scope. If AI authored material contribution content, add Generated-by trailers
to the affected commits and ensure the final squash commit retains the trailer. -->

Tool(s) and scope:

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [ ] Yes — described under Summary above
- [x] No

~~~~

<a id="pr-3774"></a>
### [#3774](https://github.com/apache/maka/pull/3774) feat: add github action to self-assign the issue

已合并 · 工程维护、协作与验证

~~~~text

## Summary

<!-- The problem this solves and the outcome it produces. If the approach
is not the obvious one, say why. -->
Add a github action to enable self-assignment. 

Fixes #3773

<!-- Delete the line above if this PR closes no issue. Use "Refs #N" instead
when an issue is context only. -->

## Verification

<!-- The checks you actually ran and their results. Name relevant checks
you did not run. For user-visible changes, attach the lightest evidence
that demonstrates the behavior (screenshot, recording, or command output). -->

<!--
Add a section only when it changes how this PR should be reviewed,
released, or operated, and name it after the real risk: e.g.
Breaking change, Migration, Rollout, Root cause, Security, Review focus.
If work intentionally remains, open as a draft and track it with a
task list under its own section.
-->

## AI use

Select exactly one:

- [x] No generative tool made a substantive contribution
- [ ] Generative tooling made a substantive contribution

<!-- If the second option applies, name the tool(s) and briefly describe their
scope. If AI authored material contribution content, add Generated-by trailers
to the affected commits and ensure the final squash commit retains the trailer. -->

Tool(s) and scope:

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [ ] Yes — described under Summary above
- [x] No

~~~~

<a id="pr-3871"></a>
### [#3871](https://github.com/apache/maka/pull/3871) fix(test): fix CLI and MCP tests fail on macOS

已合并 · 工程维护、协作与验证

~~~~text

## Summary

<!-- The problem this solves and the outcome it produces. If the approach
is not the obvious one, say why. -->

CLI and MCP tests fail on macOS due to /var vs /private/var path mismatch

Fixes #3870

<!-- Delete the line above if this PR closes no issue. Use "Refs #N" instead
when an issue is context only. -->

## Verification

<!-- The checks you actually ran and their results. Name relevant checks
you did not run. For user-visible changes, attach the lightest evidence
that demonstrates the behavior (screenshot, recording, or command output). -->

<!--
Add a section only when it changes how this PR should be reviewed,
released, or operated, and name it after the real risk: e.g.
Breaking change, Migration, Rollout, Root cause, Security, Review focus.
If work intentionally remains, open as a draft and track it with a
task list under its own section.
-->

All the tests pass after this change. 


## AI use

Select exactly one:

- [x] No generative tool made a substantive contribution
- [ ] Generative tooling made a substantive contribution

<!-- If the second option applies, name the tool(s) and briefly describe their
scope. If AI authored material contribution content, add Generated-by trailers
to the affected commits and ensure the final squash commit retains the trailer. -->

Tool(s) and scope:

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [ ] Yes — described under Summary above
- [x] No

~~~~

<a id="pr-3983"></a>
### [#3983](https://github.com/apache/maka/pull/3983) ui(desktop): compact context window readout

已合并 · 用量、活动日志与 Inspector

~~~~text

## Summary

<!-- The problem this solves and the outcome it produces. If the approach
is not the obvious one, say why. -->

Fixes #3982

<!-- Delete the line above if this PR closes no issue. Use "Refs #N" instead
when an issue is context only. -->

## Verification

<!-- The checks you actually ran and their results. Name relevant checks
you did not run. For user-visible changes, attach the lightest evidence
that demonstrates the behavior (screenshot, recording, or command output). -->

<!--
Add a section only when it changes how this PR should be reviewed,
released, or operated, and name it after the real risk: e.g.
Breaking change, Migration, Rollout, Root cause, Security, Review focus.
If work intentionally remains, open as a draft and track it with a
task list under its own section.
-->

Before change: 
<img width="480" height="129" alt="image" src="https://github.com/user-attachments/assets/724a6a3c-81e9-4ccd-9d31-99c16d0acefd" />


After change:
<img width="480" height="124" alt="image" src="https://github.com/user-attachments/assets/1c4130f5-389a-410f-9b5a-462ed28a25bd" />


## AI use

Select exactly one:

- [x] No generative tool made a substantive contribution
- [ ] Generative tooling made a substantive contribution

<!-- If the second option applies, name the tool(s) and briefly describe their
scope. If AI authored material contribution content, add Generated-by trailers
to the affected commits and ensure the final squash commit retains the trailer. -->

Tool(s) and scope:

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4000"></a>
### [#4000](https://github.com/apache/maka/pull/4000) feat(inspector): show newest turns first

已合并 · 用量、活动日志与 Inspector

~~~~text


## Summary

<!-- The problem this solves and the outcome it produces. If the approach
is not the obvious one, say why. -->

Show the newest turn first in the timeline

Refs #3986

<!-- Delete the line above if this PR closes no issue. Use "Refs #N" instead
when an issue is context only. -->

## Verification

<!-- The checks you actually ran and their results. Name relevant checks
you did not run. For user-visible changes, attach the lightest evidence
that demonstrates the behavior (screenshot, recording, or command output). -->

<!--
Add a section only when it changes how this PR should be reviewed,
released, or operated, and name it after the real risk: e.g.
Breaking change, Migration, Rollout, Root cause, Security, Review focus.
If work intentionally remains, open as a draft and track it with a
task list under its own section.
-->

## AI use

Select exactly one:

- [x] No generative tool made a substantive contribution
- [ ] Generative tooling made a substantive contribution

<!-- If the second option applies, name the tool(s) and briefly describe their
scope. If AI authored material contribution content, add Generated-by trailers
to the affected commits and ensure the final squash commit retains the trailer. -->

Tool(s) and scope:

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4120"></a>
### [#4120](https://github.com/apache/maka/pull/4120) feat(inspector): collapse loaded history

已合并 · 用量、活动日志与 Inspector

~~~~text
## Summary

- show Hide all earlier records after the oldest timeline page is loaded
- collapse all loaded earlier pages back to the initial recent page
- add localized copy and regression coverage for the interaction

<!-- The problem this solves and the outcome it produces. If the approach
is not the obvious one, say why. -->

Refs #3986

<!-- Delete the line above if this PR closes no issue. Use "Refs #N" instead
when an issue is context only. -->

## Verification

node --test apps/desktop/dist/main/__tests__/use-session-trace.test.js (12 tests passed)

### Before chang
<img width="465" height="658" alt="image" src="https://github.com/user-attachments/assets/ae402090-8ec8-4228-bcef-1a0245bc0a10" />


### After Change
<img width="463" height="711" alt="image" src="https://github.com/user-attachments/assets/487fcc92-18eb-4ea4-a704-18a27ca50a9a" />



<!-- The checks you actually ran and their results. Name relevant checks
you did not run. For user-visible changes, attach the lightest evidence
that demonstrates the behavior (screenshot, recording, or command output). -->

<!--
Add a section only when it changes how this PR should be reviewed,
released, or operated, and name it after the real risk: e.g.
Breaking change, Migration, Rollout, Root cause, Security, Review focus.
If work intentionally remains, open as a draft and track it with a
task list under its own section.
-->

## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

<!-- If the second option applies, name the tool(s) and briefly describe their
scope. If AI authored material contribution content, add Generated-by trailers
to the affected commits and ensure the final squash commit retains the trailer. -->

Tool(s) and scope:

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4122"></a>
### [#4122](https://github.com/apache/maka/pull/4122) fix(inspector): align cost summary style

已合并 · 用量、活动日志与 Inspector

~~~~text
## Summary

<!-- The problem this solves and the outcome it produces. If the approach
is not the obvious one, say why. -->

Align Estimated cost with the Context window title/readout layout in the Inspector overview.

Fixes #4121

<!-- Delete the line above if this PR closes no issue. Use "Refs #N" instead
when an issue is context only. -->

## Verification

<!-- The checks you actually ran and their results. Name relevant checks
you did not run. For user-visible changes, attach the lightest evidence
that demonstrates the behavior (screenshot, recording, or command output). -->

<!--
Add a section only when it changes how this PR should be reviewed,
released, or operated, and name it after the real risk: e.g.
Breaking change, Migration, Rollout, Root cause, Security, Review focus.
If work intentionally remains, open as a draft and track it with a
task list under its own section.
-->

- Targeted Biome lint passed for both changed files.
- TypeScript syntax check and git diff check passed.
- Manually verified the updated layout in the running desktop app.
- Full renderer typecheck remains blocked by pre-existing Peer Mesh type errors in runtime-host-peer-mesh-dialog.tsx.

### Before Change
<img width="968" height="1506" alt="image" src="https://github.com/user-attachments/assets/99f72e90-6433-44f6-b560-39720480fd22" />


### After Change
<img width="476" height="660" alt="image" src="https://github.com/user-attachments/assets/b4a6bf4f-22ef-42bb-af03-2a5f202340ce" />


## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

<!-- If the second option applies, name the tool(s) and briefly describe their
scope. If AI authored material contribution content, add Generated-by trailers
to the affected commits and ensure the final squash commit retains the trailer. -->

Tool(s) and scope:

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4124"></a>
### [#4124](https://github.com/apache/maka/pull/4124) fix(runtime-host): align enabled model limit

已合并 · 运行时协议、会话与启动

~~~~text
## Summary

Use the shared connection catalog limit when validating enabled model IDs.
This allows Enable all to save provider catalogs larger than 64 entries while
keeping the existing 512-entry protocol bound.

Fixes #3993

## Verification

- `npm exec -- biome lint packages/runtime-host/src/protocol/runtime-policy.ts packages/runtime-host/src/__tests__/protocol.test.ts` — passed
- `npm exec -- biome format packages/runtime-host/src/protocol/runtime-policy.ts packages/runtime-host/src/__tests__/protocol.test.ts` — passed
- `npm --workspace @maka/runtime-host run typecheck` — passed
- `npm --workspace @maka/runtime-host test` — 1,356 tests, 0 failures

## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex investigated the limit mismatch, implemented
the fix, added the regression test, and ran verification.

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4127"></a>
### [#4127](https://github.com/apache/maka/pull/4127) ci: add issue welcome issue

已关闭未合并

~~~~text
## Summary

<!-- The problem this solves and the outcome it produces. If the approach
is not the obvious one, say why. -->

So many people don't know that they can reply a "take" or "untake" comment to self-assign or self-unassign an issue. This action is designed to leave a comment on an issue to let them know. 

<!-- Delete the line above if this PR closes no issue. Use "Refs #N" instead
when an issue is context only. -->

Refs #N

## Verification

<!-- The checks you actually ran and their results. Name relevant checks
you did not run. For user-visible changes, attach the lightest evidence
that demonstrates the behavior (screenshot, recording, or command output). -->

<!--
Add a section only when it changes how this PR should be reviewed,
released, or operated, and name it after the real risk: e.g.
Breaking change, Migration, Rollout, Root cause, Security, Review focus.
If work intentionally remains, open as a draft and track it with a
task list under its own section.
-->

## AI use

Select exactly one:

- [x] No generative tool made a substantive contribution
- [ ] Generative tooling made a substantive contribution

<!-- If the second option applies, name the tool(s) and briefly describe their
scope. If AI authored material contribution content, add Generated-by trailers
to the affected commits and ensure the final squash commit retains the trailer. -->

Tool(s) and scope:

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [ ] Yes — described under Summary above
- [x] No

~~~~

<a id="pr-4132"></a>
### [#4132](https://github.com/apache/maka/pull/4132) feat(ci): add fast local validation hooks

已合并 · 工程维护、协作与验证

~~~~text
## Summary

Agent-assisted changes can violate repository invariants that only surface
after a branch is pushed, causing an avoidable CI failure and another
edit-push cycle.

Install lightweight local Git hooks through the normal npm setup so agents
and developers receive that feedback at commit time:

- `pre-commit` checks staged formatting and lint, ASF headers for newly added
  files, Runtime Host protocol epoch changes, and basic diff errors.
- `commit-msg` validates Conventional Commit messages with the standard
  commitlint configuration.
- Installs that omit root development dependencies continue to work, and hook
  commands never download fallback packages.

## Discussion

Installing these hooks by default affects every local commit, including
intermediate commits. The project-policy question is open for community input
in [Discussion #4156](https://github.com/apache/maka/discussions/4156).

Developers can bypass the hooks once with `git commit --no-verify`, or disable
Husky for a command or environment with `HUSKY=0`. `npm ci --omit=dev` skips
Husky setup. If hooks already exist but local development dependencies are
later omitted, run a normal `npm install` to restore the tools, or bypass the
hooks intentionally. Missing local tools fail clearly instead of falling back
to cached or global packages.

## Verification

- `npm install --package-lock-only --ignore-scripts --no-audit --no-fund`
- `npm run lint`
- `npm run format:check`
- `node --test --test-concurrency=1 scripts/protocol-epoch-check.test.mjs scripts/asf-license-headers.test.mjs` (56 passed)
- `npm run check:asf-headers`
- `npm run build`
- `npm run typecheck`
- Confirmed `commit-msg` rejects a non-conventional message.
- Confirmed Husky setup skips cleanly when root development dependencies are
  omitted.
- Confirmed both hooks resolve executables from this checkout and fail clearly
  when their local tools are absent.

## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex implemented the hooks and staged checks,
added tests, and ran verification.

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes, described under Summary above
- [ ] No

~~~~

<a id="pr-4333"></a>
### [#4333](https://github.com/apache/maka/pull/4333) docs: link design work to issue trackers

已合并 · 工程维护、协作与验证

~~~~text
## Summary

Several architecture documents describe a shipped foundation alongside
remaining implementation work, but that follow-up work was either not linked
to its existing GitHub issue or existed only in prose. This made progress hard
to query, assign, and connect to child PRs, and made it easy for design and
implementation status to drift through ordinary contributor turnover.

This PR:

- links existing trackers at the exact architecture boundaries they cover;
- creates and links coordination trackers #4324, #4325, #4326, #4327, #4328,
  #4329, #4330, and #4331 for partially implemented routes that had no focused
  issue;
- keeps conditional ideas and explicit non-goals out of the tracker set.

The new issues are coordination surfaces, not requests to deliver each roadmap
as one large PR. Independent authority and failure boundaries should continue
to use focused child issues and PRs.

## Verification

- `git diff --check`
- `npm run format:check -- --files-ignore-unknown=true`
- `npm run check:asf-headers`

Typecheck and test suites were not run because this PR changes Markdown links
and tracking notes only.

## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex audited tracker coverage, drafted coordination
issues, and added the documentation links.

## Checklist

- [ ] Tests cover the change and fail without it
- [ ] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [ ] Yes — described under Summary above
- [x] No

~~~~

<a id="pr-4363"></a>
### [#4363](https://github.com/apache/maka/pull/4363) fix(desktop): remove duplicated task menu rename

已关闭未合并

~~~~text
## Summary

<!-- The problem this solves and the outcome it produces. If the approach
is not the obvious one, say why. -->

Task rows already support rename on double-click. Removing the duplicate menu action keeps one sidebar interaction while preserving project rename.

Fixes #4362

<!-- Delete the line above if this PR closes no issue. Use "Refs #N" instead
when an issue is context only. -->

## Verification

- `npm run format:check`
- `npm run lint`
- `npm run typecheck --workspace packages/ui`
- `npm --workspace @maka/ui run build`
- `node --test packages/ui/dist/__tests__/session-history-multi-select.test.js`
  (22 tests passed)

The targeted Desktop E2E was attempted locally, but its
`projectSidebarWindow` fixture timed out before reaching the assertions.
The hosted CI run covers the updated keyboard scenarios.

<!--
Add a section only when it changes how this PR should be reviewed,
released, or operated, and name it after the real risk: e.g.
Breaking change, Migration, Rollout, Root cause, Security, Review focus.
If work intentionally remains, open as a draft and track it with a
task list under its own section.
-->

<img width="411" height="462" alt="image" src="https://github.com/user-attachments/assets/e7340e1c-ed7b-4570-94c7-0aa04e00f2f6" />


## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

<!-- If the second option applies, name the tool(s) and briefly describe their
scope. If AI authored material contribution content, add Generated-by trailers
to the affected commits and ensure the final squash commit retains the trailer. -->

Tool(s) and scope: OpenAI Codex GPT 5.6 sol

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4375"></a>
### [#4375](https://github.com/apache/maka/pull/4375) fix(desktop): show archived actions inline

已合并 · 任务导航、归档与交互

~~~~text
## Summary

Archived task rows exposed Restore as a text button while hiding their only
other action, Delete, behind an overflow menu. Show both actions directly as
compact icon buttons, rename Restore to the more precise Unarchive, and use a
matched Archive/Unarchive icon pair so the inverse relationship is visible.

The existing permanent-delete confirmation and task cleanup flow are unchanged.

Fixes #4370

## Verification

- `npm run format:check -- apps/desktop/e2e/parent-session-deletion.spec.ts apps/desktop/src/renderer/locales/settings-tasks-copy.ts apps/desktop/src/renderer/settings/tasks-settings-page.tsx packages/ui/src/__tests__/icons.test.tsx packages/ui/src/icons.tsx` — passed
- `npm --workspace @maka/ui run typecheck` — passed
- `npm --workspace @maka/desktop run typecheck` — passed
- `npm --workspace @maka/ui run build` — passed
- `node --test packages/ui/dist/__tests__/icons.test.js` — 1 test passed
- Manually verified the inline actions and neutral default styling in the running Desktop UI
- Not run locally: `apps/desktop/e2e/parent-session-deletion.spec.ts`; CI is pending

### Before Change

<img width="2232" height="908" alt="image" src="https://github.com/user-attachments/assets/f4fb22e4-ee9d-4479-ac0b-83b56dc25e3c" />

<img width="1512" height="949" alt="image" src="https://github.com/user-attachments/assets/cf41e8c0-147b-4397-8925-ef23cad37df6" />


### After Change

<img width="928" height="325" alt="image" src="https://github.com/user-attachments/assets/719b38c5-ed2c-4a76-8063-1ccf43fa22e6" />

<img width="1512" height="949" alt="image" src="https://github.com/user-attachments/assets/273ac39f-d949-420d-bfb8-5076643a8607" />


## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: Codex — implementation, tests, and PR preparation.

## Checklist

- [x] Tests cover the change and fail without it
- [ ] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4431"></a>
### [#4431](https://github.com/apache/maka/pull/4431) fix(desktop): skip archived session queries

已合并 · 运行时协议、会话与启动

~~~~text
## Summary

Prevent archived sessions from remaining automatic query targets by:

- treating archived sessions as blocked in the shared session catalog
- holding a revision-family query block while archive or delete actions are pending
- pausing automatic Skills and Plan refreshes until that block is released

Renderer cleanup still happens only after the Runtime Host confirms the operation.

Fixes #4430

## Verification

- `npm --workspace @maka/desktop run build:main` — passed
- `npm --workspace @maka/desktop run typecheck` — passed
- `npm run check:app-shell-hooks` — passed
- `npm --workspace @maka/desktop run check:architecture` — passed (60 tests)
- Biome check on the changed TypeScript files — passed
- Relevant Desktop regression suites — passed (16 tests)

## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope:

OpenAI Codex assisted with diagnosis, implementation, regression tests, and code review.

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4450"></a>
### [#4450](https://github.com/apache/maka/pull/4450) fix(ui): remove project task-count badges

已合并 · 任务导航、归档与交互

~~~~text
## Summary

Remove task-count badges from Project and No project headers. The badges duplicate task totals already available in hover and focus details, and their notification-like shape can be mistaken for unread or pending items.

Task totals remain available in the contextual details. Project actions, availability warnings, and expand or collapse behavior are unchanged.

Fixes #4448

## Verification

- `npm run build:test`
- `npm run lint`
- `npm run format:check`
- `npm run typecheck`
- `npm --workspace @maka/desktop run typecheck:stories`
- `node --test packages/ui/dist/__tests__/session-history-row-actions.test.js` — 9 passed
- `npm --workspace @maka/desktop run e2e -- e2e/sidebar-project-row.spec.ts` — 4 passed
- Storybook `ProjectGroups` in dark mode confirmed that project headers render no badges while action and disclosure alignment remains intact:

  ```text
  { projectBadgeCount: 0, titleTexts: [ 'maka-agent', '产品文档', '旧版桌面端' ] }
  ```

Not run: the full `npm test` suite. The changed paths are covered by the focused UI and desktop E2E suites above.

### Before Change
<img width="1232" height="432" alt="image" src="https://github.com/user-attachments/assets/f029306d-b555-4858-af62-874c648b96e8" />


### After Change
<img width="648" height="268" alt="image" src="https://github.com/user-attachments/assets/4ca34696-8031-4639-8614-6c9b451ff970" />


## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex GPT 5.6 sol implemented the UI change and regression coverage, then ran local verification under human direction and review.

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4484"></a>
### [#4484](https://github.com/apache/maka/pull/4484) fix(desktop): improve usage summary readability

已合并 · 用量、活动日志与 Inspector

~~~~text

## Summary

- align Usage summary values at the top of their metric cards even when supporting copy has different lengths
- abbreviate large token totals and cache breakdown values with readable `K` and `M` suffixes

## Verification

- `npm run lint`
- `npm run format:check`
- `npm --workspace @maka/ui run build`
- `npm --workspace @maka/desktop run typecheck`
- `npm --workspace @maka/desktop run build:renderer`
- manually verified the Usage summary with large totals: metric values align and examples render as `12.6M` and `371.8K`

### Before
<img width="1037" height="646" alt="image" src="https://github.com/user-attachments/assets/b725cef6-0ed4-4c70-85a3-996b6cc97a3d" />

<img width="1054" height="609" alt="image" src="https://github.com/user-attachments/assets/81807f93-f05a-4950-82a3-652a2f22e1f9" />


### After
<img width="1161" height="811" alt="image" src="https://github.com/user-attachments/assets/246b4c82-25ac-47b0-a8d6-8b49656a28b8" />

<img width="1237" height="777" alt="image" src="https://github.com/user-attachments/assets/2b8d974b-fb74-480f-89c3-ce1629838c05" />



## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex diagnosed the layout and number-formatting issues, implemented the scoped renderer changes, and ran verification.

## Checklist

- [ ] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4539"></a>
### [#4539](https://github.com/apache/maka/pull/4539) perf(desktop): paginate usage activity

已合并 · 用量、活动日志与 Inspector

~~~~text
## Summary

The slowdown came from **Settings → Usage → Activity log** rendering every
matching record whenever the tab was opened. With hundreds of records, React
rebuilt the entire table—including per-row tooltips and actions—on every visit.

Paginate the log at 50 records per page so only the visible rows are mounted.
Searching, changing status, or clearing filters returns the table to the first
page.

Fixes #4531

## Verification

- `npm --workspace @maka/desktop run typecheck`
- `npm exec -- biome lint` on the changed TypeScript files
- `npm run format:check` (1,857 files)
- `npm run check:renderer-architecture -- --base upstream/main` (61 tests)
- `npm --workspace @maka/desktop run build-storybook`
- `npm --workspace @maka/desktop run smoke:storybook` (502 renders)
- Deterministic 409-record render benchmark, 10 alternating runs per variant
  on the same build: all rows median 1,616.9 ms / p95 1,670.2 ms; 50 per page
  median 74.0 ms / p95 80.0 ms; 21.9× faster by median

The benchmark measures Activity log rendering only; it does not include
loading the usage history from the backend.

### UI

#### Before Change
<img width="975" height="838" alt="image" src="https://github.com/user-attachments/assets/c4440f6f-9abe-44f3-82de-fddad5da01ba" />

#### After Change

<img width="923" height="918" alt="image" src="https://github.com/user-attachments/assets/93297484-5dc1-41c0-a54c-ed6d15bad571" />

### Benchmark result

Save this snippet as `/tmp/maka-usage-benchmark.cjs`, then run it from a Maka
checkout with dependencies and Playwright Chromium installed.

```javascript
/* benchmark.cjs */
const { execFileSync } = require('node:child_process');
const { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

const repo = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const temp = mkdtempSync(join(tmpdir(), 'maka-usage-benchmark-'));
const env = { ...process.env, CACHE_DIR: join(temp, 'cache') };
const run = (command, args, cwd) => execFileSync(command, args, { cwd, env, stdio: 'pipe' });
const { chromium } = require(require.resolve('playwright', { paths: [repo] }));
const vite = pathToFileURL(require.resolve('vite', { paths: [repo] }));

function patch(file, before, after) {
  const source = readFileSync(file, 'utf8');
  if (!source.includes(before)) throw new Error(`Benchmark fixture is outdated: ${before}`);
  writeFileSync(file, source.replace(before, after));
}

function prepare() {
  const source = join(temp, 'source');
  const archive = join(temp, 'source.tar');
  mkdirSync(source);
  run('npm', ['--workspace', '@maka/desktop', 'run', 'build:workspace-deps'], repo);
  run('git', ['archive', `--output=${archive}`, 'HEAD'], repo);
  run('tar', ['-xf', archive, '-C', source], repo);
  symlinkSync(join(repo, 'node_modules'), join(source, 'node_modules'), 'dir');
  const nestedModules = join(source, 'apps/desktop/node_modules');
  mkdirSync(join(nestedModules, '@vitejs'), { recursive: true });
  symlinkSync(join(repo, 'apps/desktop/node_modules/@vitejs/plugin-react'),
    join(nestedModules, '@vitejs/plugin-react'), 'dir');
  patch(join(source, 'apps/desktop/src/renderer/settings/usage-settings-page.tsx'),
    'pageSize={USAGE_REQUESTS_PAGE_SIZE}',
    "pageSize={Number(Reflect.get(globalThis, '__usageBenchmarkPageSize')) || USAGE_REQUESTS_PAGE_SIZE}");
  run('npm', ['run', 'sync:model-metadata'], source);
  run('npm', ['--workspace', '@maka/desktop', 'run', 'build-storybook'], source);
  return join(source, 'apps/desktop/storybook-static');
}

function waitForTable(page, columns, rows) {
  return page.waitForFunction(({ columns, rows }) => [...document.querySelectorAll('table')].some(
    (table) => table.querySelectorAll('thead th').length === columns
      && table.querySelectorAll('tbody tr').length === rows,
  ), { columns, rows }, { timeout: 10_000 });
}

async function setup(page, url) {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.maka?.settings?.usageStats);
  await page.evaluate(async () => {
    const stats = await window.maka.settings.usageStats();
    const logs = Array.from({ length: 409 }, (_, index) => ({
      id: String(index), ts: 1_800_000_000_000 - index * 60_000, kind: 'model',
      sessionId: `session-${index}`, sessionName: `Benchmark ${index}`,
      provider: 'openai', model: 'gpt-5', inputTokens: 12_400,
      outputTokens: 3_800, costUsd: 0.04, latencyMs: 1_000, status: 'success',
    }));
    window.maka.settings.usageStats = async () => ({
      ...stats, logs, summary: { ...stats.summary, totalRequests: logs.length },
    });
  });
  await page.getByRole('button', { name: 'Refresh usage' }).click();
  await page.getByRole('button', { name: /^Activity log/ }).click();
  await page.getByRole('button', { name: 'Show details' }).click();
  await page.getByRole('button', { name: /^Providers/ }).click();
  await waitForTable(page, 4, 1);
}

async function renderActivity(page, rows) {
  await page.evaluate((size) => Reflect.set(globalThis, '__usageBenchmarkPageSize', size), rows);
  const elapsed = await page.evaluate(async (expected) => {
    const button = [...document.querySelectorAll('button')]
      .find((item) => item.textContent?.trim().startsWith('Activity log'));
    const start = performance.now();
    button.click();
    while (performance.now() - start < 10_000) {
      const table = [...document.querySelectorAll('table')]
        .find((item) => item.querySelectorAll('thead th').length === 8);
      if (table?.querySelectorAll('tbody tr').length === expected) {
        void table.getBoundingClientRect();
        return performance.now() - start;
      }
      await new Promise(requestAnimationFrame);
    }
    throw new Error(`Expected ${expected} Activity Log rows.`);
  }, rows);
  await page.getByRole('button', { name: /^Providers/ }).click();
  await waitForTable(page, 4, 1);
  return elapsed;
}

function summarize(values) {
  const sorted = [...values].sort((left, right) => left - right);
  const middle = sorted.length / 2;
  return {
    median: (sorted[middle - 1] + sorted[middle]) / 2,
    p95: sorted[Math.ceil(sorted.length * 0.95) - 1],
  };
}

(async () => {
  let browser;
  let server;
  try {
    const staticDir = prepare();
    const { preview } = await import(vite);
    server = await preview({ configFile: false, root: join(staticDir, '..'),
      build: { outDir: 'storybook-static' }, logLevel: 'silent',
      preview: { host: '127.0.0.1', port: 0 } });
    const url = `http://127.0.0.1:${server.httpServer.address().port}/iframe.html?id=product-settings-pages--usage-single-provider&viewMode=story&globals=locale:en`;
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, timezoneId: 'UTC' });
    await setup(page, url);
    await renderActivity(page, 409);
    await renderActivity(page, 50);
    const all = [];
    const paginated = [];
    for (let run = 0; run < 10; run += 1) {
      const variants = run % 2 ? [[50, paginated], [409, all]] : [[409, all], [50, paginated]];
      for (const [rows, times] of variants) times.push(await renderActivity(page, rows));
    }
    const allRows = summarize(all);
    const fiftyRows = summarize(paginated);
    console.log(`All rows: median ${allRows.median.toFixed(1)} ms, p95 ${allRows.p95.toFixed(1)} ms`);
    console.log(`50/page:  median ${fiftyRows.median.toFixed(1)} ms, p95 ${fiftyRows.p95.toFixed(1)} ms`);
    console.log(`Speedup:  ${(allRows.median / fiftyRows.median).toFixed(1)}x by median`);
  } finally {
    await browser?.close();
    await server?.close();
    rmSync(temp, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
```

```bash
$ cd maka-agent
$ node /tmp/maka-usage-benchmark.cjs
All rows: median 1616.9 ms, p95 1670.2 ms
50/page:  median 74.0 ms, p95 80.0 ms
Speedup:  21.9x by median
```

## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex assisted with implementation, tests,
benchmarking, review, and verification.

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4562"></a>
### [#4562](https://github.com/apache/maka/pull/4562) fix(desktop): treat teardown as cancellation

已合并 · 运行时协议、会话与启动

~~~~text
## Summary

Pending Session and transcript observations rejected their readiness promises
when the renderer intentionally released them during startup. Those expected
teardowns escaped the Electron IPC handlers as errors.

Distinguish caller-initiated cancellation from genuine initialization failure,
then carry an explicit `ready` or `cancelled` result across the Main/Preload IPC
boundary. Preload now stops cancelled listeners without reporting a Session as
seeded or reading a missing transcript result. Genuine seed and transcript-open
failures continue to reject unchanged.

Fixes #4434

## Verification

- `npm --workspace @maka/desktop run typecheck`
- `npm --workspace @maka/desktop run build:test`
- Related Session observation and IPC suites: 68 passed
- Session observation release suite: 1 passed
- `npm --workspace @maka/desktop run check:architecture`: 71 fixture tests
  passed and the renderer architecture check passed
- Biome and diff checks passed for all changed files
- Manual Edit & resend/reset reproduction no longer prints the pending
  observation handler errors

## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex implemented the cancellation contract and
regression tests, then reviewed and verified the resulting diff.

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4613"></a>
### [#4613](https://github.com/apache/maka/pull/4613) feat(ui): show pinned tasks by project

已合并 · 任务导航、归档与交互

~~~~text
## Summary

Pinning a task in **By project** previously changed the menu action to
**Unpin**, but left the task in place with no visible indication that Pin had
taken effect. **By time** already presents pinned tasks in a dedicated global
section, so the same state looked different across the two grouping modes.

Add the global **Pinned** section above project groups in **By project**.
Pinned tasks appear there once instead of being duplicated in their project,
while their underlying project membership and project summary counts remain
unchanged. Tasks from archived projects stay inside the archived section.

This implements the behavior discussed in
[Discussion #4453](https://github.com/apache/maka/discussions/4453).

Fixes #4612

## Verification

- `npm run build -w @maka/ui`
- `node --test packages/ui/dist/__tests__/session-history-row-actions.test.js`
  (10 passed)
- `npm run typecheck:stories -w @maka/desktop`
- `npm exec -- biome check packages/ui/src/session-history-list.tsx packages/ui/src/__tests__/session-history-row-actions.test.tsx packages/ui/stories/session-list-panel.stories.tsx`
- Verified the **By project** layout in a live Desktop render using the
  production sidebar components.


### Before Change
<img width="263" height="522" alt="image" src="https://github.com/user-attachments/assets/90c211e3-2741-4781-84cc-adae16170a00" />
<img width="323" height="610" alt="image" src="https://github.com/user-attachments/assets/a9d3a1ce-398a-49e0-9f4f-36c87f609e42" />


### After Change
<img width="263" height="686" alt="image" src="https://github.com/user-attachments/assets/f796a8ed-c255-421a-b825-641b97e3af4c" />
<img width="254" height="625" alt="image" src="https://github.com/user-attachments/assets/560a03b7-7693-4291-9700-21f1c09315bd" />

## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex implemented the UI behavior, regression test,
Storybook fixture, and verification with the contributor's review.

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4705"></a>
### [#4705](https://github.com/apache/maka/pull/4705) fix(desktop): keep Node crypto out of renderer

已合并 · 运行时协议、会话与启动

~~~~text
## Summary

The Renderer loaded `@maka/runtime-host/protocol`, whose Client Capability
module imported `node:crypto`. Vite externalized that Node-only module in the
browser, and reading `createHash` threw before React mounted, leaving Desktop
stuck on the startup skeleton.

Move the identity hashing helper to an explicit Node-only Runtime Host export
used by Desktop main and CLI. Keep the browser-facing protocol entry free of
that dependency, and add a Vite transformation regression test for the
boundary.

Fixes #4700

## Verification

- `npm --workspace @maka/runtime-host run build`
- `npm --workspace @maka/desktop run build:main`
- `npm --workspace maka-agent run build`
- `npm --workspace @maka/desktop run build:renderer`
- `node --test apps/desktop/scripts/vite-workspace-packages.test.mjs`
- `node --test packages/runtime-host/dist/__tests__/client-capability-protocol.test.js packages/cli/dist/__tests__/cli.test.js`
- `npx biome lint` and `npx biome format` for the changed sources
- `npm run check:asf-headers`
- Manual `npm run dev`: the real Desktop window mounted successfully and its
  console contained no startup error

The programmatic real-window smoke reached an existing macOS first-load
`ERR_FAILED` path before it could capture diagnostics; the normal development
startup path above was verified directly.

### Before change
<img width="1512" height="949" alt="image" src="https://github.com/user-attachments/assets/e4e6e02e-b66d-4928-8169-a47c54a722e2" />

### After change
<img width="1512" height="949" alt="image" src="https://github.com/user-attachments/assets/d87a0023-657f-4f18-bbf9-0dded775c22e" />


## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex diagnosed the Renderer dependency boundary,
implemented the fix and regression test, and ran the checks listed above.

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-4734"></a>
### [#4734](https://github.com/apache/maka/pull/4734) fix(desktop): use sentence case in trace

已合并 · 用量、活动日志与 Inspector

~~~~text
## Summary

Normalize the Time breakdown labels to sentence case so they match the
adjacent Token usage labels.

- `Recorded Time` becomes `Recorded time`
- `LLM Calls` becomes `LLM calls`
- `Tool Runs` becomes `Tool runs`

## Verification

- `npm exec -- biome check apps/desktop/src/renderer/locales/conversation-copy.ts`
- `npm --workspace @maka/desktop run typecheck`
- Verified the hot-reloaded Trace panel in the actual Desktop; all three labels
  render in sentence case without changing the existing layout
- Automated behavioral tests were not added because this is a copy-only change

### Before
<img width="479" height="339" alt="image" src="https://github.com/user-attachments/assets/178b2bf0-78ff-4f41-bcf7-4cb8d67e05d6" />

### After 
<img width="468" height="333" alt="image" src="https://github.com/user-attachments/assets/35eddbcf-71ff-4a9b-ac1f-d728f7d26fec" />



## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex assisted with the copy edit, verification,
commit, and PR preparation.

## Checklist

- [ ] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes, the English labels now use sentence case
- [ ] No

~~~~

<a id="pr-4988"></a>
### [#4988](https://github.com/apache/maka/pull/4988) fix(ui): keep task context menu open

已合并 · 任务导航、归档与交互

~~~~text
## Summary

Delay opening a task's context menu until the secondary-button release and
its native default action have completed. This prevents Chromium's popover
light-dismiss behavior from immediately closing the menu on macOS while
preserving keyboard and post-release context-menu invocation.

Fixes #4983

## Verification

- `node --test packages/ui/dist/__tests__/session-history-multi-select.test.js`
  — 22 passed, including a regression test that fails before the fix
- `npx biome check packages/ui/src/session-history-list.tsx packages/ui/src/__tests__/session-history-multi-select.test.tsx`
  — passed
- `npm --workspace @maka/core run build` and
  `npm --workspace @maka/ui run build` — passed
- Manual Electron verification on macOS — the task menu remains open after
  the secondary button is released
- `npm test` — all reported assertions passed, but the parallel workspace
  runner returned code 1 once for MCP and once for CLI; isolated reruns passed
  186/186 and 861/861 respectively

## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: Codex diagnosed the pointer-event ordering, implemented
the focused fix and regression test, and ran verification. The commit includes
the required `Generated-by: Codex` trailer.

## Checklist

- [x] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [x] Yes — described under Summary above
- [ ] No

~~~~

<a id="pr-5190"></a>
### [#5190](https://github.com/apache/maka/pull/5190) refactor(ui): remove dead rail unarchive

已合并 · 任务导航、归档与交互

~~~~text
## Summary

Remove the unreachable task-rail Unarchive path. Archived sessions are
excluded before rail projection, so `SessionRowActions.onUnarchive` and its
rendering branch could not run in production.

Keep the active restore paths unchanged: Settings > Archived Tasks, the
session controller and IPC boundary, archived projects, and Work Board.

Fixes #5189

## Verification

- `npm exec biome lint -- <9 changed files>` — passed
- `npm run format:check` — passed (2,075 files)
- `npm --workspace @maka/ui run build` — passed
- `npm --workspace @maka/ui run test:dist` — passed (430 tests)
- `npm --workspace @maka/desktop run typecheck` — passed
- Storybook smoke was not run; this removes an unreachable rail branch and
  does not change a rendered reachable state.

## AI use

Select exactly one:

- [ ] No generative tool made a substantive contribution
- [x] Generative tooling made a substantive contribution

Tool(s) and scope: OpenAI Codex analyzed reachability, implemented the cleanup,
updated fixtures, ran verification, and drafted this pull request.

## Checklist

- [ ] Tests cover the change and fail without it
- [x] Lint, format, typecheck and the affected suites pass locally

Does this PR entail a change in behavior?

- [ ] Yes — described under Summary above
- [x] No

~~~~
