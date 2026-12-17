---
title: Chemical Composition of Ancient Glass
category: CUMCM
order: 3
summary: Analyze correlations in ancient glass and the effects of weathering on its composition.
zh:
  title: 多视角下的古代玻璃制品数据相关性分析
year: 2022
---

## Downloads

- [Competition report · PDF](/archive/model3/CUMCM2022C.pdf)

## English overview

Weathering can change the measured composition of historical glass. The team examined how weathering relates to color, decoration and glass type, then used chemical measurements to group specimens and estimate their composition before weathering. The original Chinese abstract and competition submission follow.

## Abstract · 摘要

古代玻璃制品是中华文明的重要瑰宝之一，它不但记载着中国古代与外界往来的
历史，也是先民劳动智慧的重要结晶。同为硅酸盐制品，陶瓷有着致密的釉面防止其
侵蚀，而玻璃则不同，在长久的岁月洗刷下，古代玻璃制品大多遭到了严重的风化。
正因于此，寻找一个古代玻璃制品的聚类方案，研究其类别与风化的关系乃至于对严
重风化的玻璃制品进行风化前成分预测显得十分重要。

针对问题一，本文通过观察分析玻璃各特征的特点，将玻璃表面风化情况与玻璃
纹饰、玻璃种类、玻璃颜色这种一对多的关系转化成四个数据两两之间的相关性，形
成数据之间的列联表，并引入不确定系数作为数据相关性的重要参考标准，从而实现
对各组分相关性的梳理，最终得到结论：玻璃颜色、种类与纹饰均与玻璃表面风化情
况成正相关，其中，玻璃颜色的相关性最强，玻璃种类次之，玻璃纹饰最小。

同时，我们还引入了斯皮尔曼相关系数，对玻璃的化学组分进行了分析，深入探
讨了各组分与风化程度之间的关系，并通过多元线性回归得出不同种玻璃在风化前后
成分变化的重要数据，成功预测了风化玻璃在风化前的组分数据。

针对问题二、三，我们根据已知数据对玻璃进行了聚类，为了降低聚类的难度，
我们针对玻璃的各项参数进行了降维。最后根据聚类结果，我们将各类玻璃共分为 9
个大类，即：高铜高钾玻璃、高铜铅钡玻璃、高铝高钾玻璃、铝磷高钾玻璃、高锶铅
钡玻璃、铝镁铅钡玻璃、低硫铅钡玻璃、钙镁铅钡玻璃、风化高钾玻璃。而后，我们
通过多元线性回归，对表格三种的玻璃分类进行了总结：A2、A3、A8 系铅钡玻璃，
其余系高钾玻璃。

针对问题四，我们综合了前面问题的相关方法与答案，综合了自然与化学因素。

最后，我们对整个模型进行了敏感性分析和检验。在本文的分析模型中，关于最
核心的部分——即聚类部分，是通过机器学习反复迭代而得到的结果，数据结果在统
计学意义上具有一定的稳定性，但是，一旦出现了与附件所给数据差异较大的玻璃制
品时，聚类结果可能不理想。另外，在本模型的建立中，我们假设了玻璃风化的过程
不会反作用于玻璃化学成分的变化，但是在数据分析中，二氧化硅与风化程度的关系
出现了不正常的相关性，这很有可能是因为二氧化硅作为玻璃的主要载体，玻璃的风
化对其成分流失存在影响。

**关键词：不确定系数（Uncertainty coefficient），斯皮尔曼相关系数，层次分析法，逻辑斯蒂回归，K-Means 聚类**

## Acknowledgments

**Submit:**
本文为2022年国赛的提交论文，由于过程中出现一些问题，文章在提交前仅有14页正文，PDF文件可通过链接下载。本问题实质为相关性分析与趋势预测，而附件中提供样本数据过少，不满足小样本分析，故不再进行完善。

**Author contributions:** 于若涛、王怡陈负责程序编写、数据分析，刘欣润负责论文撰写与排版。
