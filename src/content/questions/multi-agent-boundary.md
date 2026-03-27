---
title: 面试官问：什么时候需要 Multi-Agent，而不是单 Agent？
summary: 这道题的关键不在“多”而在“分工是否真的带来收益”。
question: 如果一个单 Agent 已经能串多个工具，为什么还要做 Multi-Agent？什么场景下你会引入多 Agent？
shortAnswer: 只有当角色分工、上下文隔离和协作协议能显著降低复杂度时，我才会引入 Multi-Agent。单 Agent 已经足够解决的问题，不应该因为架构看起来更高级就拆成多个角色。Multi-Agent 的成本是协作开销、状态同步和调试难度，所以必须有明确收益。
followUps:
  - 多 Agent 间如何传递状态，避免信息丢失或重复？
  - 你会如何评估一个任务拆分是否合理？
  - 如果其中一个 Agent 输出质量很差，系统怎么兜底？
keyPoints:
  - 先证明任务能被清晰拆分，再讨论多角色协作。
  - 上下文隔离是收益之一，但协调也是显性成本。
  - 协作协议和可观测性必须先于“角色设定”。
pitfalls:
  - 把 prompt 里写了多个身份就叫 Multi-Agent。
  - 忽略协作过程的成本和失败模式。
  - 没有统一调度和日志，导致问题无法追踪。
roleFit:
  - Agent 平台工程师
  - AI 架构师
difficulty: 高阶
tags:
  - multi-agent
  - workflow-design
  - planning
publishDate: 2026-03-20
featured: false
---

## 这题的本质

面试官不是想听你背框架名，而是想知道你是否理解多角色协作的收益和代价。很多情况下，多 Agent 只是把一个难调试的问题拆成了多个更难调试的问题。

## 合理的引入时机

适合引入 Multi-Agent 的场景通常具备三个特点：任务天然可分工、不同子任务需要截然不同的上下文或工具、以及单个 Agent 已经难以在一个上下文窗口里稳定完成。

## 可复制的回答方式

你可以用“任务拆分收益 > 协作成本”作为中心句，然后举一个审稿 Agent、检索 Agent、执行 Agent 的例子来收束。

