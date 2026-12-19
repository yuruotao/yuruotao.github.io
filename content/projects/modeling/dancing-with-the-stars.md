---
title: Performance and popularity in Dancing with the Stars
category: COMAP
order: 9
year: 2026
math: true
summary: How much can a loyal fan base offset low judges’ scores? We estimated audience votes and replayed eliminations under two scoring rules for MCM Problem C.
zh:
  title: 《与星共舞》中的舞技与人气
  summary: 当评委打分偏低时，粉丝的支持能让选手走多远？在美国大学生数学建模竞赛 C 题中，我们估算了每周观众投票，并比较了两种计分规则对淘汰结果的影响。
---

## Downloads

**2026 MCM · Problem C · Data With the Stars**

Team 2632341 · Advisor Ruotao Yu

- [Competition report · PDF](/archive/dancing-with-the-stars/report.pdf) · [Summary sheet · PDF](/archive/dancing-with-the-stars/summary.pdf)
- [Memo to the producers · PDF](/archive/dancing-with-the-stars/memo.pdf)
- [Problem statement · PDF](/archive/dancing-with-the-stars/problem-c.pdf) · [Two datasets · ZIP](/archive/dancing-with-the-stars/data.zip)

## Abstract

In season 27 of *Dancing with the Stars*, Bobby Bones finished last on the judges’ scorecard in the final two weeks and still won the competition. How much audience support would a result like that require? The show releases scores and elimination results but keeps the vote totals private.

We used the first 33 seasons to study how the rules translate audience support into a place in the next round. We estimated weekly votes by separating loyal fans from viewers who respond to that week’s performance. Then we held the estimates fixed and changed the scoring rule. Adding ranks limited the advantage of a landslide fan vote. Adding percentages preserved the full size of that lead.

> Several vote distributions can produce the same elimination. The estimates let us compare scoring rules under plausible voting patterns. The actual ballots remain unknown.

[![Diagram linking weekly scores and results to estimated fan votes, alternative scoring rules and contestant comparisons](/archive/dancing-with-the-stars/figure1.png)](/archive/dancing-with-the-stars/figure1.png)

Figure 1. How the analysis connects the public scorecards to estimates of audience support and simulations of weekly eliminations.

## Two ways to count votes

Suppose only two couples remain. A 51%–49% result and a 90%–10% result give them the same ranks. The gap matters only when the rules preserve the vote shares.

- **Rank scoring** adds each couple’s rank with the judges to its rank with the audience. A lower sum is better. We used this rule for seasons 1–2 and assumed it returned in season 28.
- **Percentage scoring** adds each couple’s share of all judges’ points to its share of all audience votes. A higher sum is better. We used this rule for seasons 3–27.

We replayed the eliminations with each rule and compared the fraction of contestants still competing as each season progressed. The biggest differences appeared in seasons 3–27. In these simulations, the survival curves tended to vary less across seasons when we added ranks. Replaying the other seasons made less difference.

[![Seasonal viewership and voting estimates above survival curves comparing rank and percentage scoring](/archive/dancing-with-the-stars/figure2.png)](/archive/dancing-with-the-stars/figure2.png)

Figure 2. Viewership, variation in estimated fan support and the share of contestants remaining under each scoring rule.

## Four contestants

Bristol Palin earned the lowest weekly judges’ total, including ties, in five of her ten weeks in season 11. She finished third. Jerry Rice finished second in a season that already used ranks. Both examples show how much room either rule leaves for viewers to disagree with the judges.

Table 1. Weekly judges’ totals and final placements from the competition dataset.

| Season | Contestant | Weeks scored | Weeks at the bottom | Finish |
| ---: | --- | ---: | ---: | ---: |
| 2 | Jerry Rice | 8 | 3 | 2nd |
| 4 | Billy Ray Cyrus | 8 | 3 | 5th |
| 11 | Bristol Palin | 10 | 5 | 3rd |
| 27 | Bobby Bones | 9 | 2 | 1st |

For each week we summed the available judges’ scores for each couple. We counted ties for the lowest positive total and excluded zeroes after elimination. Each contestant appears only for the season listed.

[![Paired distributions of judges’ scores and estimated audience votes for Jerry Rice, Billy Ray Cyrus, Bristol Palin and Bobby Bones](/archive/dancing-with-the-stars/figure3.png)](/archive/dancing-with-the-stars/figure3.png)

Figure 3. Each marker locates a contestant among the other competitors in that season. The judges’ points are observed and the audience votes are estimated.

## Data and assumptions

The [data archive](/archive/dancing-with-the-stars/data.zip) contains two CSV files. COMAP’s file has 421 contestant entries across 34 seasons. A separate Kaggle file covers 394 entries across 32 seasons. The report examines seasons 1–33.

We used weekly TVTango viewing figures for seasons 1–21. For seasons 22–33, we interpolated between the premiere and finale audiences reported on Wikipedia. We excluded season 31 from vote estimation because streaming figures were difficult to compare with broadcast audiences. Viewership gives the model a scale for weekly support. A viewer may cast several votes or none at all.

## Estimating the vote

Table 2. Quantities in the weekly voting model.

| Symbol | Meaning |
| --- | --- |
| $i$, $N$ | Contestant and number of contestants in the season |
| $w$, $W$ | Week and final week |
| $J_{i,w}$, $R_i$ | Judges’ total and observed finishing place |
| $E_i$, $A_w$ | Elimination cutoff and set of contestants still eligible |
| $V_w$, $V_{i,w}$ | Assumed weekly vote total and estimated votes for one contestant |
| $m$, $s_i$ | Share of loyal voters overall and share loyal to contestant $i$ |
| $\alpha_w$, $d_{i,w}$ | Sensitivity to judges’ points and share of performance-responsive votes |

### Loyal fans and weekly performance

We set aside a fraction $m$ of the audience for loyal fans. We draw a vector of shares from a symmetric Dirichlet distribution and scale it so those shares sum to $m$.

$$
\sum_{i=1}^{N} s_i=m,\qquad s_i\geq 0 \tag{1}
$$

$$
(s_1,\ldots,s_N)\sim m\,\mathrm{Dirichlet}(1,\ldots,1) \tag{2}
$$

The remaining voters respond to performance. As $\alpha_w$ increases, a given lead in judges’ points earns a larger share of these votes. We combine both groups to get a provisional total for each contestant.

$$
d_{i,w}(\alpha_w)=\frac{\exp(\alpha_w J_{i,w})}{\sum_{k=1}^{N}\exp(\alpha_w J_{k,w})} \tag{3}
$$

$$
\widetilde V_{i,w}=V_w\big[s_i+(1-m)d_{i,w}(\alpha_w)\big] \tag{4}
$$

### Redistributing support

After a couple leaves, its allocation falls to zero. We redistribute the weekly total among the remaining contestants in proportion to their provisional totals.

$$
\widetilde V_{i,w}=0\quad\text{if } E_i\leq w \tag{5}
$$

$$
A_w=\{i\mid E_i>w\} \tag{6}
$$

$$
V_{i,w}=\begin{cases}\displaystyle V_w\frac{\widetilde V_{i,w}}{\sum_{k\in A_w}\widetilde V_{k,w}} & i\in A_w\\[6pt]0 & i\notin A_w\end{cases} \tag{7}
$$

$$
\sum_{i=1}^{N}V_{i,w}=V_w \tag{8}
$$

### Fitting the model

We penalize pairs whose estimated vote order reverses their observed finishing order. We give the final week much more weight than an ordinary week ($\lambda_2\gg\lambda_1$). A third term checks that the votes add up.

$$
L_w(\alpha_w)=\lambda_1 L_{\mathrm{rank}}^{(w)}+\lambda_2 L_{\mathrm{final}}+L_{\mathrm{mass}} \tag{9}
$$

$$
L_{\mathrm{rank}}^{(w)}=\displaystyle\sum_{R_i<R_j}\max(0,V_{j,w}-V_{i,w}) \tag{10}
$$

$$
L_{\mathrm{final}}=\displaystyle\sum_{R_i<R_j}\max(0,V_{j,W}-V_{i,W}) \tag{11}
$$

$$
L_{\mathrm{mass}}=\left|\sum_{i=1}^{N}V_{i,w}-V_w\right| \tag{12}
$$

We vary the loyal share within the interval below and search over weekly response strengths in steps of 0.05. For each week we keep the value that minimizes the loss.

$$
m\in[0.05,0.70] \tag{13}
$$

$$
\alpha_w\in\{0.05,0.10,\ldots,0.75\} \tag{14}
$$

$$
\alpha_w^*=\mathop{\mathrm{arg\,min}}\limits_{\alpha_w}\,L_w(\alpha_w) \tag{15}
$$

The report also ranks contestants by their cumulative estimated votes and judges’ points. This season total is a separate check. The weekly simulations use the rank and percentage rules described above.

$$
\mathrm{Score}_i=\sum_w V_{i,w}^{\mathrm{est}}+\sum_w J_{i,w} \tag{16}
$$

$$
\mathrm{Rank}_i=\mathrm{rank}(\mathrm{Score}_i) \tag{17}
$$

### How well do the estimates fit?

We checked how often the contestant with the fewest estimated votes differed from the one eliminated. The median mismatch rate across seasons was **45%**. Since the show combines two signals and the fitting process uses the final standings, this comparison alone cannot establish how close the estimates are to the real vote counts.

## Who attracts support?

We fitted two random forests with 1,000 trees each. One predicted judges’ points and the other predicted estimated audience support. Each observation represented one contestant in one week with positive scores and estimated votes. We randomly held out 20% of these rows for testing.

Age, profession, home state or region, and professional dance partner were the inputs. We grouped rare industries and locations with fewer than ten observations, then encoded categorical variables as indicators. We used TreeSHAP to examine how individual features contributed to the predictions.

The test $R^2$ was **0.34 for judges’ scores** and **0.60 for estimated votes**. Age was important in both models. Profession, geography and partner identity helped explain variation in estimated support. Different weeks for the same contestant could appear in both sets, so these figures tell us little about how well the models would predict a new cast.

[![Maps and feature importance plots comparing age, profession, location and dance partner across the two random forests](/archive/dancing-with-the-stars/figure4.png)](/archive/dancing-with-the-stars/figure4.png)

Figure 4. The models associate contestant characteristics with judges’ scores and estimated votes. The comparisons cannot isolate the effect of changing dance partners.

## Recommendations

We recommended adding ranks to keep a large fan base from overwhelming a small difference in technical scores. For ties or unusually large disagreements, the producers could let the judges decide which of the bottom two couples leaves. Tracking the gap between the two rankings each week would show how often this safeguard comes into play.

[Read the memo to the producers](/archive/dancing-with-the-stars/memo.pdf) · [References in the full report](/archive/dancing-with-the-stars/report.pdf#page=21)

<!-- zh -->

## 资料下载

**2026 年美国大学生数学建模竞赛 · C 题 · Data With the Stars**

队伍编号 2632341 · 指导教师 Ruotao Yu

- [竞赛论文 · PDF](/archive/dancing-with-the-stars/report.pdf) · [论文摘要 · PDF](/archive/dancing-with-the-stars/summary.pdf)
- [致节目制作方的备忘录 · PDF](/archive/dancing-with-the-stars/memo.pdf)
- [赛题原文 · PDF](/archive/dancing-with-the-stars/problem-c.pdf) · [两份数据集 · ZIP](/archive/dancing-with-the-stars/data.zip)

## 摘要

在美国舞蹈真人秀《与星共舞》第 27 季中，Bobby Bones 在最后两周的评委总分均垫底，最终却拿到了冠军。他需要多少观众支持才能夺冠？节目组公布了每周的评委打分和淘汰结果，但观众的实际票数一直保密。

我们研究了前 33 季的比赛，想知道同样的观众支持在不同赛制下能让选手走多远。我们把观众分为两类，一类持续支持自己喜欢的选手，另一类根据当周表现投票。在估算每周得票数后，我们保持票数不变，按两种规则重新计算淘汰结果。按名次计分时，票数领先再多也只能排在第一。按得票比例计分时，领先幅度会直接计入总成绩。

> 同一个淘汰结果可能对应多种投票分布。我们可以借助这些估计比较不同赛制，但无法据此唯一还原观众的真实投票。

[![从评委打分和淘汰结果出发，估算观众投票、模拟赛制并比较选手表现的流程图](/archive/dancing-with-the-stars/figure1.png)](/archive/dancing-with-the-stars/figure1.png)

图 1。研究流程，从公开的比赛记录到观众投票估计及每周淘汰模拟。

## 两种计分规则

假设只剩两组选手，一组获得 51% 的选票，另一组获得 49%。如果得票比例变成 90% 和 10%，两组的名次保持不变，票数差距却从 2 个百分点扩大到 80 个百分点。两种计分规则处理这一差距的方式不同。

- **名次法**将每组选手的评委排名和观众投票排名相加，总和越小，名次越靠前。研究对第 1 至 2 季采用这一规则，并假设节目从第 28 季起恢复使用名次法。
- **比例法**将每组选手的评委得分占比和观众得票占比相加，总和越大，名次越靠前。研究对第 3 至 27 季采用这一规则。

我们分别用两种规则逐周模拟淘汰过程，比较每个赛季中仍留在场上的选手比例。第 3 至 27 季的差异最明显。改用名次法后，各季的留存曲线总体更为接近。其他赛季在转换规则后的变化相对较小。

[![各季收视人数、观众投票估计，以及两种计分规则下选手留存比例随赛程的变化](/archive/dancing-with-the-stars/figure2.png)](/archive/dancing-with-the-stars/figure2.png)

图 2。不同赛季的收视规模、观众支持分布及两种计分规则下的选手留存曲线。

## 四位选手的经历

第 11 季，Bristol Palin 在参赛的十周里有五周的评委总分最低或并列最低，最终获得季军。第 2 季采用名次法，Jerry Rice 也曾多次在评委打分中垫底，最终获得亚军。这两个例子说明，两种赛制都给观众留下了改变比赛结果的空间。

表 1。根据赛题数据逐周统计的评委打分情况及最终名次。

| 赛季 | 选手 | 有评分的周数 | 评分垫底的周数 | 最终名次 |
| ---: | --- | ---: | ---: | ---: |
| 2 | Jerry Rice | 8 | 3 | 亚军 |
| 4 | Billy Ray Cyrus | 8 | 3 | 第五名 |
| 11 | Bristol Palin | 10 | 5 | 季军 |
| 27 | Bobby Bones | 9 | 2 | 冠军 |

我们将每组选手当周获得的有效评委分数相加，统计其总分在当周所有正分选手中最低的周数。并列最低计入统计，淘汰后的零分不计。每位选手只统计表中所列赛季的成绩。

[![Jerry Rice、Billy Ray Cyrus、Bristol Palin 和 Bobby Bones 的评委得分与估计得票数在各自赛季中的位置](/archive/dancing-with-the-stars/figure3.png)](/archive/dancing-with-the-stars/figure3.png)

图 3。标记线表示四位选手在同季选手中的相对位置。评委分数来自公开记录，观众票数由模型估算。

## 数据与假设

[数据压缩包](/archive/dancing-with-the-stars/data.zip)中有两份 CSV 文件。COMAP 提供的数据覆盖 34 季，共 421 条选手参赛记录。另一份来自 Kaggle 的数据覆盖 32 季，共 394 条记录。论文的研究范围是前 33 季。

第 1 至 21 季的每周收视人数来自 TVTango。第 22 至 33 季采用维基百科记录的首播和决赛收视人数，利用线性插值估算中间各周的数值。由于第 31 季采用流媒体播出，缺少可与电视收视人数直接比较的数据，我们在估算观众投票时剔除了这一季。收视人数仅用于估计投票规模，一名观众可能投多票，也可能没有投票。

## 如何估算观众投票

表 2。每周投票模型的主要符号。

| 符号 | 含义 |
| --- | --- |
| $i$、$N$ | 选手编号及该季选手总数 |
| $w$、$W$ | 比赛周次及决赛周次 |
| $J_{i,w}$、$R_i$ | 当周评委总分及该季最终名次 |
| $E_i$、$A_w$ | 选手退出投票分配的周次及当周仍可获得选票的选手集合 |
| $V_w$、$V_{i,w}$ | 假设的当周总票数及单名选手的估计得票数 |
| $m$、$s_i$ | 固定支持者的总占比及固定支持选手 $i$ 的观众占比 |
| $\alpha_w$、$d_{i,w}$ | 观众对评委打分的敏感程度及选手在按表现投票的观众中获得的票数占比 |

### 固定支持与当周表现

我们假设有比例为 $m$ 的观众始终支持特定选手。先从对称狄利克雷分布中抽取各选手的份额，再按比例缩放，使这些份额之和等于 $m$。

$$
\sum_{i=1}^{N} s_i=m,\qquad s_i\geq 0 \tag{1}
$$

$$
(s_1,\ldots,s_N)\sim m\,\mathrm{Dirichlet}(1,\ldots,1) \tag{2}
$$

其余观众根据当周表现投票。评委分差相同时，$\alpha_w$ 越大，得分较高的选手从这部分观众中获得的优势就越大。两类选票相加，得到每位选手的初步估计票数。

$$
d_{i,w}(\alpha_w)=\frac{\exp(\alpha_w J_{i,w})}{\sum_{k=1}^{N}\exp(\alpha_w J_{k,w})} \tag{3}
$$

$$
\widetilde V_{i,w}=V_w\big[s_i+(1-m)d_{i,w}(\alpha_w)\big] \tag{4}
$$

### 淘汰后的选票分配

选手退出比赛后，其得票数归零。我们按其余选手的初步估计票数所占的比例，重新分配当周的全部选票。

$$
\widetilde V_{i,w}=0\quad\text{if } E_i\leq w \tag{5}
$$

$$
A_w=\{i\mid E_i>w\} \tag{6}
$$

$$
V_{i,w}=\begin{cases}\displaystyle V_w\frac{\widetilde V_{i,w}}{\sum_{k\in A_w}\widetilde V_{k,w}} & i\in A_w\\[6pt]0 & i\notin A_w\end{cases} \tag{7}
$$

$$
\sum_{i=1}^{N}V_{i,w}=V_w \tag{8}
$$

### 拟合模型

我们逐对比较选手。如果两人的估计得票顺序与最终名次相反，模型就会根据票数差距施加惩罚。决赛周的权重远高于普通比赛周（$\lambda_2\gg\lambda_1$）。损失函数的第三项用于核对分配后的总票数。

$$
L_w(\alpha_w)=\lambda_1 L_{\mathrm{rank}}^{(w)}+\lambda_2 L_{\mathrm{final}}+L_{\mathrm{mass}} \tag{9}
$$

$$
L_{\mathrm{rank}}^{(w)}=\displaystyle\sum_{R_i<R_j}\max(0,V_{j,w}-V_{i,w}) \tag{10}
$$

$$
L_{\mathrm{final}}=\displaystyle\sum_{R_i<R_j}\max(0,V_{j,W}-V_{i,W}) \tag{11}
$$

$$
L_{\mathrm{mass}}=\left|\sum_{i=1}^{N}V_{i,w}-V_w\right| \tag{12}
$$

我们在下列区间内调整固定支持者占比，以 0.05 为步长搜索每周的敏感度参数，并选取使当周损失最小的值。

$$
m\in[0.05,0.70] \tag{13}
$$

$$
\alpha_w\in\{0.05,0.10,\ldots,0.75\} \tag{14}
$$

$$
\alpha_w^*=\mathop{\mathrm{arg\,min}}\limits_{\alpha_w}\,L_w(\alpha_w) \tag{15}
$$

论文还将每位选手全季的估计票数与评委得分分别累加，再将两者相加并排序。这一指标用于核对整季结果。逐周模拟淘汰时，仍使用前文介绍的名次法和比例法。

$$
\mathrm{Score}_i=\sum_w V_{i,w}^{\mathrm{est}}+\sum_w J_{i,w} \tag{16}
$$

$$
\mathrm{Rank}_i=\mathrm{rank}(\mathrm{Score}_i) \tag{17}
$$

### 估计结果与实际淘汰有多一致？

我们逐季统计估计得票最少的选手与实际被淘汰选手不一致的周次占比，各季的中位数为 **45%**。实际淘汰同时取决于评委和观众，模型拟合时也使用了最终名次，因此仅凭这一比较无法判断估计票数与真实票数相差多少。

## 哪些因素与观众支持有关？

我们分别训练了两个包含 1,000 棵树的随机森林模型，用于预测评委打分和估计得票数。每条记录对应一名选手在某一周的表现。我们保留了评委分数和估计得票数均为正的记录，随机抽取其中 20% 作为测试集。

输入变量包括年龄、职业、家乡所在州或地区，以及职业舞伴。我们合并了出现次数少于十次的职业类别和地区，对分类变量进行独热编码，并用 TreeSHAP 分析各个变量对预测结果的贡献。

在测试集上，评委打分模型的 $R^2$ 为 **0.34**，估计得票数模型为 **0.60**。年龄在两个模型中都很重要，职业、地域和舞伴身份也有助于解释估计得票数的差异。由于同一选手在不同周的记录可能同时出现在训练集和测试集中，模型对全新阵容的预测能力仍有待检验。

[![选手地域分布图及年龄、职业、地域和职业舞伴在两个随机森林模型中的特征贡献](/archive/dancing-with-the-stars/figure4.png)](/archive/dancing-with-the-stars/figure4.png)

图 4。选手特征与评委打分及估计得票数的关联。仅凭这些结果无法确定更换舞伴对选手得分的影响。

## 给节目制作方的建议

我们建议采用名次法，限制悬殊票差对比赛结果的影响。遇到平局或评委与观众排名分歧特别大的情况时，可以让评委在排名最后的两组选手中决定淘汰哪一组。制作方还可以逐周记录两种排名之间的差距，了解这一机制需要多频繁地启用。

[阅读致节目制作方的备忘录](/archive/dancing-with-the-stars/memo.pdf) · [查阅论文参考文献](/archive/dancing-with-the-stars/report.pdf#page=21)
