---
title: The Used Sailboat Market
category: COMAP
order: 8
summary: Estimate used sailboat prices from boat characteristics and regional market data.
zh:
  title: 二手帆船市场分析
year: 2023
---

## Downloads

- [Competition report · PDF](/archive/model8/comap2023revised.pdf)
- [Certificate · PDF](/archive/model8/2023comap.pdf)
- [Supporting files · RAR](/archive/sailboats-1.rar)

## Abstract

The trade of selling used sailboats is as successful as sailing and sailboats themselves. In order to offer a comprehensive viewpoint, we thoroughly analyzed both the cost of used sailboats and the differences between the Hong Kong (SAR) market and other marketplaces.

In addition to the given indicators, we chose economic parameters like GDP, GNI, and their growth rate, as well as geometrical boat parameters like overall length and rated power. We preprocess the data and determine their distribution state using Kalman smoothing.

We evaluate the correlation between indicators using correlation factors like the Gamma coefficient and Blomqvist coefficient. Based on this and ANOVA analysis, we draw the conclusion that there is a statistically significant regional effect that affects sailboat prices, with Europe being marginally less affected than the other two regions. Both varieties of sailboats come to the same result. Additionally, sailboat specifications, followed by the year of manufacture, have the biggest impact on the stated price.

To group the indicators into clusters and combine the indicators within a cluster into a single predictor, we used spectral clustering. We used Poisson regression to create a prediction expression for the predictors.

Finally, we show that the Hong Kong (SAR) used sailboat market is more dependable, stable, fair, and performs more in-depth market research using the data we scraped from the internet. The benefits, drawbacks, and potential refinement strategies are addressed. The report for Hong Kong (SAR) sailboat broker can be found at the end of the **Appendix**.

**Keywords: Kalman Smoothing, Correlation Coefficients, Minkowski
Distance, Similarity Matrix, Spectral Clustering, Poisson Regression**

## Introduction

### Problem Background

As Langston Hughes puts it, the sea is a desert of waves, a wilderness of water.1 The beauty of the sea is inspiring an increasing number of people to take up sailing as a form of entertainment as well as a way to connect with nature. Emerged in prehistorical periods, sailing serves as a means of transportation and communication.2 The flourishing of fast-sailing connects the world as one, through war and trade.3,4

In contemporary times, sailing, specifically sailboat sailing, is becoming more than just a recreational activity like fishing and cruising, but also a professional sport.5,6 This increasing enthusiasm inspired new sailboat structure designs and more effective controlling strategies, while also attracting international attention, resulting in higher speed, better materials, and broader recognition.7–9

Despite the thriving sailing business, the drawbacks are significant. To begin with, the cost of a sailboat is high, and the maintenance cost is even higher, accounting for approximately 10% of the initial cost.10 Not to mention the insurance and storage fee. Second, the retired sailboat is a pollution source to the atmosphere and must follow all applicable laws and regulations.11,12 As a result, used ship trading is important because it prevents further waste of resources and eliminates possible harm to the natural environment.

### Problem Restatement

In this article, we are required to conduct a statistical analysis of the used sailboat trading business. The tasks are summarized below.

*Task 1*. Find the predictors that affects the price of sailboats and analyze their relationships;

*Task 2*. Collect data of the predictors accordingly, document data sources;

*Task 3*. Analyze the precision of the model on sailboats;

*Task 4*. Quantify the effect of region on prices, and check the consistency on sailboat variants;

*Task 5*. Rationalize the utility of effect of region on price on informative subsets of data;

*Task 6*. Draw inferences from data analysis;

*Task 7*. Prepare a report for Hong Kong (SAR) sailboat broker;

### Analysis Workflow

We can split the tasks into three main processes by breaking down the problem: predictor selection, relationship quantification, and accuracy validation. The first stage is to gather and preprocess the raw data, as statistical noise and other types of errors may invalidate the analysis later on. The processed data is then subjected to correlation analysis. The purpose of performing correlation analysis on provided data is to see the relationship between indicators as well as the relationship between price and indicators. Price-related factors are referred to as predictors.

When the correlation study is finished, we eliminate the indicators that are statistically unrelated to the price. If the correlation between predictors is strong, it means the predictors are interacting with one another. To determine how much a predictor affects the price, we must perform weight calculation for each predictor. To make things easier, we can combine the correlated predictors so that the new predictors are statistically irrelevant. Clustering analysis is required to group the predictors, and the weight should be computed within each cluster to synthesize an output. The workflow is depicted in Figure 1.

![Workflow from data collection through model validation.](/archive/model8/figure1.png)

Figure 1. Workflow from data collection through model validation.

### Essay Structure

We structure our solutions in accordance with the workflow described above. Section 2 begins from the description of raw data. The analysis is then carried out in the subsequent sections, and the conclusions are reached in Section 7. Appendix A includes the references. Appendix B contains the formulas. Appendix C documents the sources of data, and Appendix D portrays the script structure and the flow of data.

## Correlation Analysis

Since the provided dataset includes few indicators about the initial price of a sailboat, we must first identify the indicators that affect the price of a sailboat. The first section introduces the collection of data and introduction of indicators, along with the preprocessing procedure of raw data. The following section analyzes the correlation between sailboat price and indicators, so that the predictors of a sailboat’s price can be determined.

### Data Collection and Preprocessing

After literature review on sailboat structure and data mining, we include the following 8 indicators to portray the sailboat: length overall (LOA), widest width (Beam), rated power (HP), sail area divided by displacement (SA/Disp), ballast divided by displacement (Ball/Disp), displacement divided by length (Disp/Len), comfort ratio (CR), and capsize screening formula (CSF).13–15

To account for economic variables, we include four coefficients, annual GDP per capita, GDP per capita growth, annual GNI per capita, and GNI per capita growth, to depict a country's cross-sectional economic features since GDP and GNI may not capture the full picture of economic status, growth terms are adjusted using PPP method. GDP per capita growth, according to the World Bank, depicts the change rate of average gross value contributed by all resident producers, whereas GNP per capita growth depicts the change rate of average dollar value of a country's final income.16

The data sources are documented in Appendix C. Due to the diverse categorization method of geological location, many missing values emerge in economic variables. In general cases, for both convenience for future analysis and maximum usage of information, the interpolation is applied. Here we adopt the Kalman Smoothing method on the state space representation of an ARIMA model for imputation. A representative figure of missing data before and after interpolation is shown in Figure 2 below. This figure portrays the missing value condition with respect to GDP per capita. The figure on the left is the raw data along with the imputed values while the figure on the right depicts the percentage of missing data on different levels of value.

![Preparing the listing data and handling missing observations.](/archive/model8/figure2.png)

Figure 2. Preparing the listing data and handling missing observations.

### Raw Data Statistical Features

In Table 1, we list some statistical features of the provided and collected data. For those whose missing values take up more than 1/3 of the whole dataset, we analyze their statistical features in the selected informative subset. We add the parameters skewness and kurtosis to portray the distribution of data, along with an illustration in Figure 3.

| Variable | Mean | SD | IQR | Skewness | Kurtosis | n | Missing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Price | 340919.6 | 209659.7 | 270722 | 2.06 | 11.97 | 4636 | 0 |
| Year | 2010.62 | 4.14 | 7 | 0.39 | −1.06 | 2346 | 2290 |
| GDP growth | 0.96 | 3.00 | 2.42 | −0.69 | 2.84 | 4068 | 568 |
| Disp/Len | 176.40 | 43.15 | 41.63 | 0.94 | 1.97 | 3470 | 1166 |
| CSF | 1.95 | 0.13 | 0.11 | 4.76 | 77.93 | 2884 | 1752 |
| MC | 0.75 | 0.43 | 0 | −1.17 | −0.62 | 4636 | 0 |

Table 1. Summary statistics and missing observations in the listing data.

The variables listed above include the information about the sailboats, such as manufacture year, CSF, and MC, which indicates the type of the sailboat, 1 for monohulled sailboats and 0 for catamarans.

![Distributions of boat types, regions and numerical indicators.](/archive/model8/figure3.png)

Figure 3. Distributions of boat types, regions and numerical indicators.

Figure 3-1 portrays the distribution of the type of sailboats with respect to geological regions. We can intuitively see that USA has the biggest percentage of monohulled sailboats than the other two, while Caribbean has the biggest percentage of catamarans. Also, monohulled sailboats takes up the larger part of market in all regions. Figure 3-2 plots the distribution of sailboats’ power among geological regions. We can see that sailboats of certain power level are preferred in all regions, especially the 2 peaks in Europe. Figure 3-3 has manufacture companies as horizontal axis and geological regions as vertical axis. This indicates the distribution of manufacture in different regions. Europe has a higher market occupancy rate and most manufacture companies, with USA and Caribbean following, same as surveyed in the citation here.17 Figure 3-4 has LOA values for horizontal axis and beam length for vertical axis. It is obvious that there are 2 major clusters in the figure, each corresponding to one type of sailboat.

### Correlation Between Sailboat Price and Indicators

The core idea of correlation analysis is to measure the relationship between data sets, specifically how changes in one variable affect changes in the other.18,19 If a shift in one variable causes little or no change in the other, the two variables are probably unrelated. Based on the categorization of data types, we select correlation coefficients accordingly.20–22

Only categorical and numerical statistics are included in our selection.23 Because categorical indicators are more difficult to manipulate, we transform each of them to dummy variables.24 We use the Blomqvist coefficient, which is based on the median and thus more robust, to evaluate the correlation between numerical indicators.25 The Gamma coefficient is used to measure correlation between categorical variables. Gamma coefficient is also used to measure the relationship between categorical and numerical indicators.26 Figure 4 depicts the correlation among numerical variables.

![Regional associations between asking prices and boat characteristics.](/archive/model8/figure4.png)

Figure 4. Regional associations between asking prices and boat characteristics.

From the result above, we can make a statement on the consistency of regional effect on sailboat price that the regional effect is significant on the price of sailboats. To further prove this point, we conduct the analysis of variance on region and sailboat variant.27 The ANOVA (formula: listing price ~ geological region) suggests that the main effect of geological region is statistically significant but very small (F(2, 4633) = 11.11, p < .001; Eta2 = 4.77e-03, 95% CI [1.85e-03, 1.00]). The effect sizes were labelled following Field's recommendations.28

A closer look at the sailboat variants reveals that Europe is slightly less impacted by regional effect than the other two areas. This, in our opinion, is owing to the distribution of sailboat variants. As shown in Figure 3-3, Europe is home to the majority of the variants, making it less susceptible to geological effects.

Similarly, for monohull sailboats and catamarans, we conclude that the manufacture year, Ball/Disp, CSF, Disp/Len, which are sailboat parameters, have the greatest effect on the listed price. The price is inversely linked to the year of manufacture. The price is only slightly affected by economic factors. As a result, we are confident to state that it is critical to consider the sailboat's parameters as well as the year of production when estimating the price. This will be discussed in later sections.

Aside from the regional impacts, we can draw other conclusions. The correlation among the design factors shows that they are highly correlated. According to our study of literature, this is because sailboats are designed to meet certain requirements for strength, speed, safety, and durability.8,9 Moreover, the manufacture year of the sailboat shows strong correlation with indicators like the type of sailboat and some design parameters. In general, catamarans are more likely to decay in comparison with monohulled sailboats. We can say that manufacture year is a significant parameter when purchasing catamarans.

Based on the calculated coefficients, we can visualize the correlation among categorical variables and numerical variables as shown in Figure 5. The figure on the left shows the categorical variable correlation network. The degree of correlation is indicated by the depth of hue.

![Correlations among categorical indicators (left) and numerical indicators (right).](/archive/model8/figure5.png)

Figure 5. Correlations among categorical indicators (left) and numerical indicators (right).

In conclusion, we discover that the impact of region on listing prices is statistically significant, but confined to a certain bound. For variants, the regional impact is greatest in the Caribbean and least in Europe. Although the regional impact is minor, due to regional inconsistency, strategies can be devised to exploit this information barrier.

## Clustering Analysis

The first step in clustering is to specify a distance measure that will be used to describe the proximity of indicators. Then, determine optimize the distance between clusters or the distance of all indicators to the center of their cluster. There is no one-size-fits-all clustering method, instead, there are numerous approaches for different goals.

### Distance and Optimization Objective

Since the number of indicators in our dataset is diverse, we choose Minkowski distance to measure the distance between data points because it works as a generalization of both the Euclidean distance and the Manhattan distance.29

Then we choose our optimization objective. Different optimization goals yield varying results. The optimization goal is chosen based on the reason of clustering, resulting in various clustering methods.30 When clustering analysis is applied to relationships, two kinds of relationships appear. The first is the connection within the clusters, and the second is the relationship between the clusters. Such connections can be described using the terms compactness and connectedness. Methods based on compactness seek to minimize distances within clusters, while methods based on connectedness seek to optimize dissimilarity between clusters.31

### Clustering Result

We used the elbow method to choose five clusters for the k-medoids model. The first two principal components show how the groups overlap. Comparing each group with the boats’ original regions showed that all Caribbean listings fell into clusters four and five. We then used spectral clustering as an independent check.

![Within-cluster distance as the number of clusters increases.](/archive/model8/figure6.png)

Figure 6. Within-cluster distance as the number of clusters increases.

![Five groups of boats projected onto the first two principal components.](/archive/model8/figure7_1.png)

Figure 7. Five groups of boats projected onto the first two principal components.

![Regional composition of the five clusters.](/archive/model8/figure7_2.png)

Figure 8. Regional composition of the five clusters.

![The similarity matrix and the corresponding spectral representation.](/archive/model8/figure8.png)

Figure 9. The similarity matrix and the corresponding spectral representation.

With the calculation of similarity matrix and state space, we are able to calculate the cluster for each sailboat. By examination, the result of clustering is consistent. Thus, we obtain equivalent independent predictors. Next, we determine the weight of indicators within each predictor.

### Weight Calculation

To combine indicators with different scales, we calculated entropy weights within each group and used the weighted values as regression predictors.

![Predictors after entropy weighting.](/archive/model8/figure9.png)

Figure 10. Predictors after entropy weighting.

## Regression Analysis

### Regression Model

We fitted a linear model to asking prices using the five weighted predictors. Every coefficient’s 95% confidence interval included zero. The adjusted R² was approximately zero, so the linear model explained little of the observed variation.

| Predictor | β | 95% CI | t | Standardized β |
| --- | --- | --- | --- | --- |
| V1 | −3.12e−08 | [−63.99, 63.99] | −9.55e−10 | 1.81e−17 |
| V2 | 1.61e−07 | [−53.97, 53.97] | 5.83e−09 | −3.11e−16 |
| V3 | −5.50e−12 | [−0.01, 0.01] | −8.91e−10 | 2.36e−16 |
| V4 | 4.89e−07 | [−81.43, 81.43] | 1.18e−08 | −1.27e−16 |
| V5 | 5.54e−08 | [−170.12, 170.12] | 6.39e−10 | 6.65e−17 |

Table 2. Linear regression coefficients for five weighted predictors.

The report labels its last two rows V4. The fifth row is shown here as V5, following the five-predictor specification in the text.

### Regression Result

A Poisson regression also fit the data poorly. The root mean squared error was close to the standard deviation of the original prices. The associations described above therefore offer little support for predicting the price of an individual boat.

| Measure | Value | Measure | Value |
| --- | --- | --- | --- |
| AIC | 2.42e+12 | RMSE | 209637.1 |
| AICc | 2.42e+12 | Sigma | 335.7989 |
| BIC | 2.42e+12 | Log score | −∞ |
| Nagelkerke R² | −9.1e−10 | Spherical score | 1.76e−05 |

Table 3. Poisson regression fit and prediction diagnostics.

## Potential Regional Effect of Hong Kong (SAR)

We collected comparable listings for Hong Kong and other markets, then used Blomqvist’s coefficient to compare asking prices with year of manufacture and hull type. The association between price and year was stronger in Hong Kong. Hull type also showed a different relationship with price across the two samples.

![Correlations among price, hull type and year of manufacture in other markets (left) and Hong Kong (right).](/archive/model8/figure10.png)

Figure 11. Correlations among price, hull type and year of manufacture in other markets (left) and Hong Kong (right).

## Model Assessment

### Strengths and limitations

The k-medoids and spectral methods produced broadly similar groups. However, several boat characteristics were missing from many listings, and neither regression captured the variation in asking prices well.

### Further work

The report proposes estimating variant-specific effects with a Bayesian model and comparing those estimates with nonlinear prediction methods.

## Conclusions

Region, hull type and year of manufacture helped distinguish groups of listings. Those patterns varied across markets and did not yield accurate price estimates for individual sailboats.

## Appendix B. Notation Table and Formulas

<table><thead><tr><th><b>Symbol</b></th><th><b>Description</b></th></tr></thead><tbody><tr><th><math display="block"><semantics><mover><mi>x</mi><mo>¯</mo></mover></semantics></math></th><td> The average value of statistic x </td></tr><tr><th><math display="block"><semantics><mi>n</mi></semantics></math></th><td> The size of the sample </td></tr><tr><th><math><semantics><mrow><mi>m</mi><mi>e</mi><mi>d</mi><mo stretchy="false">(</mo><mo stretchy="false">)</mo></mrow></semantics></math></th><td> The median of a variable </td></tr><tr><th><math display="block"><semantics><mi>σ</mi></semantics></math></th><td> The variance of the sample </td></tr><tr><th><math display="block"><semantics><mrow><mover><mrow><msub><mi>μ</mi><mn>3</mn></msub></mrow><mo stretchy="true">˜</mo></mover></mrow></semantics></math></th><td> Skewness </td></tr><tr><th><math><semantics><mrow><msub><mi>μ</mi><mn>4</mn></msub></mrow></semantics></math></th><td> The 4th central moment </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>D</mi><mi>M</mi></msub></mrow></semantics></math></th><td> Minkowski distance </td></tr><tr><th><math display="block"><semantics><mi>p</mi></semantics></math></th><td> The number of indicators </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>N</mi><mi>C</mi></msub></mrow></semantics></math></th><td> The number of concordant pairs </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>N</mi><mi>B</mi></msub></mrow></semantics></math></th><td> The number of disconcordant pairs </td></tr><tr><th><math><semantics><mi>E</mi></semantics></math></th><td> The entropy </td></tr><tr><th><math><semantics><mrow><mi>E</mi><mo stretchy="false">(</mo><mo stretchy="false">)</mo></mrow></semantics></math></th><td> The function of expectation </td></tr></tbody></table>

Table 4. The
table of notations.

Here contains the notations used in the essay and the mathematical expressions below.

**Skewness**:
<math display="block"><semantics><mrow><mover><mrow><msub><mi>μ</mi><mn>3</mn></msub></mrow><mo stretchy="true">˜</mo></mover><mo>=</mo><mfrac><mrow><munderover><mstyle><mo>∑</mo></mstyle><mi>i</mi><mi>n</mi></munderover><msup><mrow><mo stretchy="false">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover><mi>x</mi><mo>¯</mo></mover><mo stretchy="false">)</mo></mrow><mn>3</mn></msup></mrow><mrow><mo stretchy="false">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo><msup><mi>σ</mi><mn>3</mn></msup></mrow></mfrac></mrow></semantics></math>
**Kurtosis**:
<math display="block"><semantics><mrow><mi>K</mi><mi>u</mi><mi>r</mi><mi>t</mi><mo>=</mo><mfrac><mrow><msub><mi>μ</mi><mn>4</mn></msub></mrow><mrow><msup><mi>σ</mi><mn>4</mn></msup></mrow></mfrac></mrow></semantics></math>
**Blomqvist Correlation Coefficient**:
Divide the x-y plane using two lines, <math><semantics><mrow><mi>x</mi><mo>=</mo><mi>m</mi><mi>e</mi><mi>d</mi><mo stretchy="false">(</mo><mi>X</mi><mo stretchy="false">)</mo></mrow></semantics></math> and <math><semantics><mrow><mi>y</mi><mo>=</mo><mi>m</mi><mi>e</mi><mi>d</mi><mo stretchy="false">(</mo><mi>Y</mi><mo stretchy="false">)</mo></mrow></semantics></math>. <math><semantics><mrow><msub><mi>n</mi><mn>1</mn></msub></mrow></semantics></math> is the number of sample points on the 1st or the 3rd quadrant, <math><semantics><mrow><msub><mi>n</mi><mn>2</mn></msub></mrow></semantics></math> for the other 2 quadrants.
<math display="block"><semantics><mrow><mi>q</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>n</mi><mmultiscripts><mrow></mrow><mprescripts></mprescripts><mn>1</mn><mrow></mrow></mmultiscripts></mrow><mrow><mi>n</mi><mmultiscripts><mo>+</mo><mprescripts></mprescripts><mn>1</mn><mrow></mrow></mmultiscripts><mi>n</mi><mmultiscripts><mrow></mrow><mprescripts></mprescripts><mn>2</mn><mrow></mrow></mmultiscripts></mrow></mfrac><mo>−</mo><mn>1</mn></mrow></semantics></math>
**Gamma Correlation Coefficient**:
<math display="block"><semantics><mrow><mi>G</mi><mo>=</mo><mfrac><mrow><msub><mi>N</mi><mi>C</mi></msub><mo>−</mo><msub><mi>N</mi><mi>R</mi></msub></mrow><mrow><msub><mi>N</mi><mi>C</mi></msub><mo>+</mo><msub><mi>N</mi><mi>R</mi></msub></mrow></mfrac></mrow></semantics></math>
**Minkowski Distance** (<math><semantics><mover><mi>x</mi><mo>→</mo></mover></semantics></math>, <math><semantics><mover><mi>y</mi><mo>→</mo></mover></semantics></math>
are two example vectors):
<math display="block"><semantics><mrow><msub><mi>D</mi><mi>M</mi></msub><mo stretchy="false">(</mo><mover><mi>x</mi><mo>→</mo></mover><mo>,</mo><mover><mi>y</mi><mo>→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><msup><mrow><mo stretchy="false">(</mo><munderover><mstyle><mo>∑</mo></mstyle><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mrow><mo stretchy="true">|</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo stretchy="true">|</mo></mrow></mrow><mi>p</mi></msup><mo stretchy="false">)</mo></mrow><mrow><mfrac><mn>1</mn><mi>p</mi></mfrac></mrow></msup></mrow></semantics></math>
#### Spectral clustering procedure

Input: the similarity matrix <math><semantics><mrow><mi>S</mi><mo>∈</mo><msup><mi>ℝ</mi><mrow><mi>n</mi><mo>×</mo><mi>n</mi></mrow></msup></mrow></semantics></math>, number <math><semantics><mi>k</mi></semantics></math> of clusters to construct.
Let <math><semantics><mi>W</mi></semantics></math>
be the weighted adjacency matrix of the similarity graph.
1. Compute the normalized Laplacian matrix <math><semantics><mrow><msub><mi>L</mi><mrow><mi>s</mi><mi>y</mi><mi>m</mi></mrow></msub></mrow></semantics></math>
2. Compute the first <math><semantics><mi>k</mi></semantics></math>
eigenvectors <math><semantics><mrow><msub><mi>u</mi><mn>1</mn></msub><mo>,</mo><mo>⋅</mo><mo>⋅</mo><mo>⋅</mo><mo>⋅</mo><mo>,</mo><msub><mi>u</mi><mi>k</mi></msub></mrow></semantics></math>
of the Laplacian matrix
3. <math><semantics><mrow><mi>U</mi><mo>=</mo><mo stretchy="false">[</mo><msub><mi>u</mi><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>u</mi><mi>k</mi></msub><mo stretchy="false">]</mo></mrow></semantics></math>
4. Normalize <math><semantics><mi>U</mi></semantics></math>
and set the normalized matrix to be <math><semantics><mi>T</mi></semantics></math>, <math><semantics><mrow><mi>T</mi><mo>=</mo><mrow><mo stretchy="true">[</mo><mrow><mtable><mtr><mtd><mrow><msub><mi>y</mi><mn>1</mn></msub></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mi>y</mi><mi>k</mi></msub></mrow></mtd></mtr></mtable></mrow><mo stretchy="true">]</mo></mrow></mrow></semantics></math>
5. Cluster the points <math><semantics><mrow><msub><mrow><mo stretchy="false">(</mo><msub><mi>y</mi><mi>i</mi></msub><mo stretchy="false">)</mo></mrow><mrow><mi>i</mi><mo>=</mo><mn>1</mn><mo>,</mo><mo>⋅</mo><mo>⋅</mo><mo>⋅</mo><mo>⋅</mo><mo>,</mo><mi>n</mi></mrow></msub></mrow></semantics></math>
with k-means algorithm, into clusters <math><semantics><mrow><msub><mi>C</mi><mn>1</mn></msub><mo>,</mo><mo>⋅</mo><mo>⋅</mo><mo>⋅</mo><mo>⋅</mo><mo>,</mo><msub><mi>C</mi><mi>k</mi></msub></mrow></semantics></math>.
Output: the clusters <math><semantics><mrow><msub><mi>A</mi><mn>1</mn></msub><mo>,</mo><mo>⋅</mo><mo>⋅</mo><mo>⋅</mo><mo>⋅</mo><mo>,</mo><msub><mi>A</mi><mi>k</mi></msub></mrow></semantics></math>
with <math><semantics><mrow><msub><mi>A</mi><mi>i</mi></msub><mo>=</mo><mrow><mo stretchy="true">{</mo><mrow><mi>j</mi><mo>|</mo><msub><mi>y</mi><mi>i</mi></msub><mo>∈</mo><msub><mi>C</mi><mi>i</mi></msub></mrow><mo stretchy="true">}</mo></mrow></mrow></semantics></math>.

#### Entropy weight method

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>p</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mrow><msub><mi>x</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mrow><mstyle><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mrow><msub><mi>x</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></mstyle></mrow></mfrac></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>E</mi><mi>i</mi></msub><mo>=</mo><mo>−</mo><mfrac><mrow><mstyle><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mrow><msub><mi>p</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>⋅</mo><mi>ln</mi><msub><mi>p</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></mstyle></mrow><mrow><mi>ln</mi><mi>n</mi></mrow></mfrac></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>w</mi><mi>i</mi></msub><mo>=</mo><mfrac><mrow><mn>1</mn><mo>−</mo><msub><mi>E</mi><mi>i</mi></msub></mrow><mrow><mstyle><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>m</mi></msubsup><mrow><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><msub><mi>E</mi><mi>i</mi></msub><mo stretchy="false">)</mo></mrow></mstyle></mrow></mfrac></mrow></mtd></mtr></mtable></mrow></semantics></math>

**Poisson Regression**:
<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mi>log</mi><mo stretchy="false">(</mo><mi>E</mi><mo stretchy="false">(</mo><mi>Y</mi><mo>|</mo><mover><mi>x</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo stretchy="false">)</mo><mo>=</mo><mi>α</mi><mo>+</mo><msup><mi>β</mi><mo>'</mo></msup><mover><mi>x</mi><mo stretchy="true">→</mo></mover></mrow></mtd></mtr><mtr><mtd><mrow><mi>E</mi><mo stretchy="false">(</mo><mi>Y</mi><mo>|</mo><mover><mi>x</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><msup><mi>e</mi><mrow><msup><mi>θ</mi><mo>'</mo></msup><mover><mi>x</mi><mo stretchy="true">→</mo></mover></mrow></msup></mrow></mtd></mtr></mtable></mrow></semantics></math>

## Appendix C. Data Source

<table><thead><tr><th><b>Data</b></th><th><b>Data Source</b></th></tr></thead><tbody><tr><th> Raw Data </th><td> Provided by COMAP official </td></tr><tr><th> Economics Data </th><td> World Bank (https://databank.worldbank.org) </td></tr><tr><th> Sailboat Statistics </th><td> Sailboat Data (https://sailboatdata.com) </td></tr><tr><th> Sailboat Price 1 </th><td> Hongkong Boats (https://hongkongboats.hk) </td></tr><tr><th> Sailboat Price 2 </th><td> Sailboat Listings (https://www.sailboatlistings.com) </td></tr></tbody></table>

Table 5. The
source of data.

All of the data collected are listed here.

## Appendix D. Code Workflow

The code we wrote are uploaded to Github and archived to provide convenience for realization and improvements, named with our control number. Here we list the structure of our documents and explain the function in correspondence.
<pre>
<code># File Structure for analysis
COMAP-2332190                   # Name of the folder
├───code_py                     # Contains scripts written in Python
│   ├───crawler.py              # Crawl the sailboat prices
│   ├───another_crawler.py      # Crawl other sailboat prices
│   ├───economic.py             # Merge the collected economic data
│   ├───ship_price_split.py     # Split the crawled data
│   └───webdriver               # Contain the webdriver for data crawl
│
├───code_R                      # Contains scripts written in R
│   ├───main.R                  # Contains the main programs
│   ├───plot.R                  # Plot by data
│   ├───network.R               # Construct the correlation network
│   └───hk_analysis.R           # Analyze the Hong Kong boat market
│
├───raw_data                    # Contains the input data
│   ├───raw_data.xlsx           # Provided data
│   ├───eco_data.xlsx           # Economic data
│   ├───boat_data.xlsx          # Crawled boat data
│   └───boat_info.xlsx          # Crawled boat info
│
├───output
│   ├───figure                  # Contains the output figure
│   │   └───
│   └───data                    # Contains the output data
</code></pre>
For R scripts, analyses were conducted using the R Statistical language (version 4.2.2; R Core Team, 2022) on Windows 10 x64 (build 22621), using the packages qqplotr (version 0.0.6; Almeida A et al., 2018), ggdendro (version 0.1.23; de Vries A, Ripley BD, 2022), poorman (version 0.2.6; Eastwood N, 2022), creditmodel (version 1.3.1; Fan D, 2022), viridis (version 0.6.2; Garnier et al., 2021), viridisLite (version 0.4.1; Garnier et al., 2022), Hmisc (version 5.0.1; Harrell Jr F, 2023), ggmosaic (version 0.3.3; Jeppson H et al., 2021), factoextra (version 1.0.7; Kassambara A, Mundt F, 2020), caret (version 6.0.93; Kuhn M, 2022), lindia (version 0.9; Lee Y, Ventura S, 2017), sjPlot (version 2.8.13; Lüdecke D, 2023), performance (version 0.10.2; Lüdecke D et al., 2021), see (version 0.7.4; Lüdecke D et al., 2021), cluster (version 2.1.4; Maechler M et al., 2022), correlation (version 0.8.3; Makowski D et al., 2020), report (version 0.5.6; Makowski D et al., 2023), vcd (version 1.4.11; Meyer D et al., 2023), imputeTS (version 3.3; Moritz S, Bartz-Beielstein T, 2017), writexl (version 1.4.2; Ooms J, 2023), datawizard (version 0.6.5; Patil I et al., 2022), ggraph (version 2.1.0; Pedersen T, 2022), patchwork (version 1.1.2; Pedersen T, 2022), sClust (version 1.0; Poisson-Caillault E, Vincent E, 2021), hrbrthemes (version 0.8.0; Rudis B, 2020), lattice (version 0.20.45; Sarkar D, 2008), ggrepel (version 0.9.3; Slowikowski K, 2023), reshape2 (version 1.4.4; Wickham H, 2007), ggplot2 (version 3.4.1; Wickham H, 2016), readxl (version 1.4.2; Wickham H, Bryan J, 2023), dplyr (version 1.1.0; Wickham H et al., 2023), svglite (version 2.1.1; Wickham H et al., 2023) and tidyr (version 1.3.0; Wickham H et al., 2023).

## Acknowledgments

**Submit:** this article is the document of 2023 COMAP competition,
the manuscript is submitted and awarded with [**Meritorious Winner**](/archive/model8/2023comap.pdf).

**Author contributions:** All authors contributed to the setup of
mathematical model with extensive literature review. Yu Ruotao prepared the
manuscript, Wang Yichen and Yu Ruotao obtained and processed the data, Pang Bowen conducted literature review and shared thoughts.

**Competing interests:** no competing
interests.

**Data and materials availability:** All data
needed to evaluate the conclusions in the paper are present in the
paper
and/or the Supplementary Materials. [Download the Python and R code · ZIP](/archive/model8/sailboat-code.zip).

## References

1. Hughes, L. (2011). Selected Poems of Langston Hughes . Vintage.
2. Bogart, D., Dunn, O., Alvarez‐Palau, E. J., & Shaw‐Taylor, L. (2021). Speedier delivery: coastal shipping times and speeds during the Age of Sail. The Economic History Review , 74 (1), 87–114.
3. Gaynor, J. L. (2013). Ages of sail, ocean basins, and Southeast Asia. Journal of World History , 309–333.
4. Winfield, R. (2007). British Warships in the Age of Sail 1714-1792: design, Construction, Careers and Fates (Vol. 2). Seaforth Publishing.
5. SAILING - Olympics . (n.d.). Olympics Debut. Retrieved March 31, 2023, from https://olympics.com/en/sports/sailing/
6. World Sailing. (n.d.). World Sailing . Retrieved March 31, 2023, from https://www.sailing.org/
7. Pluijms, J. P., Cañal-Bruland, R., Hoozemans, M. J. M., van Beek, M. W., Böcker, K., & Savelsbergh, G. J. P. (2016). Quantifying external focus of attention in sailing by means of action sport cameras. Journal of Sports Sciences , 34 (16), 1588–1595.
8. Castegnaro, S., Gomiero, C., Battisti, C., Poli, M., Basile, M., Barucco, P., Pizzarello, U., Quaresimin, M., & Lazzaretto, A. (2017). A bio-composite racing sailboat: Materials selection, design, manufacturing and sailing. Ocean Engineering , 133 , 142–150.
9. Xiao, L., & Jouffroy, J. (2014). Modeling and Nonlinear Heading Control of Sailing Yachts. IEEE Journal of Oceanic Engineering , 39 (2), 256–268. https://doi.org/10.1109/JOE.2013.2247276
10. discover boating. (n.d.). Cost of Boat Ownership . Retrieved March 31, 2023, from https://www.discoverboating.com/buying/costs-of-boat-ownership
11. Eklund, B. (2013). Disposal of plastic end-of-life-boats . Nordisk Ministerråd.
12. Marsh, G. (2013). End-of-life boat disposal–a looming issue. Reinforced Plastics , 57 (5), 24–27.
13. An, Y., Yu, J., & Zhang, J. (2021). Autonomous sailboat design: A review from the performance perspective. Ocean Engineering , 238 , 109753.
14. Nazarov, A. (2019). Sailing Catamarans: Design for Cruising. SNAME 23rd Chesapeake Sailing Yacht Symposium .
15. MacKenzie, P. M., & Forrester, M. A. (2008). Sailboat propeller drag. Ocean Engineering , 35 (1), 28–40.
16. World Bank. (n.d.). GDP, GNI Definition . Retrieved March 31, 2023, from https://www.worldbank.org/en/home
17. Sailboat Market Size, Share & Trends Analysis Report By Hull Type (Monohull, Multi-hull), Length (Up to 20 ft., 20-50 ft., Above 50 ft.), By Region, And Segment Forecasts, 2021-2028 . (2021).
18. Schober, P., Boer, C., & Schwarte, L. A. (2018). Correlation coefficients: appropriate use and interpretation. Anesthesia & Analgesia , 126 (5), 1763–1768.
19. Asuero, A. G., Sayago, A., & González, A. G. (2006). The correlation coefficient: An overview. Critical Reviews in Analytical Chemistry , 36 (1), 41–59.
20. Gogtay, N. J., & Thatte, U. M. (2017). Principles of correlation analysis. Journal of the Association of Physicians of India , 65 (3), 78–81.
21. Anstey, N. A. (1964). Correlation techniques–a review. Geophysical Prospecting , 12 (4), 355–382.
22. Lindley, D. v. (1990). Regression and correlation analysis. Time Series and Statistics , 237–243.
23. Mosteller, F., & Tukey, J. W. (1977). Data Analysis and Regression: A Second Course in Statistics . Addison-Wesley Publishing Company. https://books.google.co.jp/books?id=pGlHAAAAMAAJ
24. Draper, N. R., & Smith, H. (1998). “Dummy” variables. Applied Regression Analysis , 299–325.
25. Goodman, L. A., & Kruskal, W. H. (1954). Measures of Association for Cross Classifications. Journal of the American Statistical Association , 49 (268), 732–764. https://doi.org/10.2307/2281536
26. Koike, T., & Hofert, M. (2020). Estimation and Comparison of Correlation-based Measures of Concordance. ArXiv Preprint ArXiv:2006.13975 .
27. St, L., & Wold, S. (1989). Analysis of variance (ANOVA). Chemometrics and Intelligent Laboratory Systems , 6 (4), 259–272.
28. Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: a practical primer for t-tests and ANOVAs. Frontiers in Psychology , 4 . https://www.frontiersin.org/articles/10.3389/fpsyg.2013.00863
29. Singh, A., Yadav, A., & Rana, A. (2013). K-means with Three different Distance Metrics. International Journal of Computer Applications , 67 (10).
30. Diday, E., & Simon, J. C. (1976). Clustering analysis. Digital Pattern Recognition , 47–94.
31. Park, H.-S., & Jun, C.-H. (2009). A simple and fast algorithm for K-medoids clustering. Expert Systems with Applications , 36 (2), 3336–3341.
32. von Luxburg, U. (2007). A tutorial on spectral clustering. Statistics and Computing , 17 , 395–416.
33. von Luxburg, U. (2007). A tutorial on spectral clustering. Statistics and Computing , 17 , 395–416.
34. Zhu, Y., Tian, D., & Yan, F. (2020). Effectiveness of entropy weight method in decision-making. Mathematical Problems in Engineering , 2020 , 1–5.
35. Nunez, E., Steyerberg, E. W., & Nunez, J. (2011). Regression modeling strategies. Revista Española de Cardiología (English Edition) , 64 (6), 501–507.
36. Ma, Y., & Zhu, L. (2013). A review on dimension reduction. International Statistical Review , 81 (1), 134–150.
37. Ward, M. D., & Ahlquist, J. S. (2018). Maximum likelihood for social science: Strategies for analysis . Cambridge University Press.
38. Livni, R., Shalev-Shwartz, S., & Shamir, O. (2014). On the computational efficiency of training neural networks. Advances in Neural Information Processing Systems , 27 .
39. Consul, P., & Famoye, F. (1992). Generalized Poisson regression model. Communications in Statistics-Theory and Methods , 21 (1), 89–109.
