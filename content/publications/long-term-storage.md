---
title: "Fast Solution Method for the Large-scale Unit Commitment Problem with Long-term Storage"
authors: "Bo Li, Chunjie Qin, Ruotao Yu, Wei Dai*, Mengjun Shen, Ziming Ma, Jianxiao Wang"
journal: "Chinese Journal of Electrical Engineering"
year: 2023
citation: "9 (3), 39–49"
doi: "10.23919/CJEE.2023.000033"
url: "https://www.sciopen.com/article/10.23919/CJEE.2023.000033"
role: contributed
order: 11
short: "Long-term storage"
keywords: [Planning]
summary: "We split long-term power scheduling into parallel calculations, cutting computation time by 97.8% with a 3.62% relative error on a modified IEEE 24-bus system."
toc: /papers/long-term-storage/figure.png
tocAlt: "Scheduling subproblems are solved in parallel, checked for feasibility and reconciled through the storage state of charge."
figure: 1
manuscript: /papers/long-term-storage/manuscript.pdf
zh:
  short: "长期储能"
  summary: "我们将含长期储能的机组组合问题拆分为可并行求解的子问题，在改进的 IEEE 24 节点系统上将计算时间缩短了 97.8%，相对误差为 3.62%。"
  tocAlt: "并行求解调度子问题，校验耦合约束，再用储能荷电状态协调各时段。"
---

Long-term storage (LTS) can provide various services to address seasonal fluctuations in variable renewable energy by reducing energy curtailment. However, long-term unit commitment (UC) with LTS involves mixed-integer programming with large-scale coupling constraints between consecutive intervals (state-of-charge (SOC) constraint of LTS, ramping rate, and minimum up/down time constraints of thermal units), resulting in a significant computational burden. Herein, an iterative-based fast solution method is proposed to solve the long-term UC with LTS. First, the UC with coupling constraints is split into several sub problems that can be solved in parallel. Second, the solutions of the sub problems are adjusted to obtain a feasible solution that satisfies the coupling constraints. Third, a decoupling method for long-term time-series coupling constraints is proposed to determine the global optimization of the SOC of the LTS. The price-arbitrage model of the LTS determines the SOC boundary of the LTS for each sub problem. Finally, the sub problem with the SOC boundary of the LTS is iteratively solved independently. The proposed method was verified using a modified IEEE 24-bus system. The results showed that the computation time of the unit combination problem can be reduced by 97.8%, with a relative error of 3.62%.
