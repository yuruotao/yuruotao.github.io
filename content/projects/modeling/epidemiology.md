---
title: Breast Cancer Epidemiology
category: iGEM
order: 4
summary: A statistical analysis of population-level patterns in breast cancer incidence.
zh:
  title: 乳腺癌流行病学相关性分析
year: 2022
---

## Downloads

- [Competition report · PDF](/archive/model4/epi_essay.pdf)
- [Appendix-A · PDF](/archive/model4/Appendix-A.pdf)
- [Appendix-C · PDF](/archive/model4/Appendix-C.pdf)
- [Appendix B · RAR](/archive/epidemiology-1.rar)
- [Appendix D · RAR](/archive/epidemiology-2.rar)

## Abstract

The epidemiology survey is crucial in determining the causes of medical
diseases and offering future treatment possibilities. Many statistical
methods, such as regression, weight calculation, and cluster analysis,
have been utilized in this area to determine the relationship between
factors and the disease. We conducted a cross-sectional epidemiological
survey in South China, distributed questionnaires, and analyzed the data
to better understand the primary factors influencing breast cancer and
the treatment approaches associated with them. Our findings show that in
the group we studied, behavioral and reproductive factors have the
strongest link with breast cancer, which has been determined as causal
and supported by biological evidence. Our model's predicted accuracy was
93.50 percent. The most common symptoms of breast cancer include a lump
or thickening in/near the breast or underarm area, irregular
menstruation, and feelings of anxiety or depression. The majority of our
responders chose general breast inspection and mammogram for inspection,
resection surgery, and medications for therapy.

**Keywords: Breast Cancer, Epidemiology, Correlation Analysis, Phi
Coefficient, Phi-K Coefficient, Pearson Correlation Coefficient,
Principle Component Analysis**

## Introduction

### Breast Cancer Overview

Breast cancer is a disease characterized by the growth of malignant cells in
the mammary glands.(*1*)
According to the data gathered by International Agency
for Research on Cancer, breast cancer takes up 11.7% of the new cancer
incidence, second to none, and 6.9% of the deaths in 2020.(*2*) Besides its
occurrence rate, its geological distribution is also noteworthy. Breast
cancer affects men and women worldwide despite diverse races, but the
underlying socioeconomic status.(*3*) Some risk factors and protective factors
have been established and many are still under investigation.(*4*-*6*)

Breast cancer often emerges in the form of a lump in the breast, which is
regarded as the first visible sign.(*7*) The early symptoms of breast cancer
include swelling of all or part of a breast, skin dimpling, breast or nipple
pain, nipple retraction, nipple or breast skin that is red, dry, flaking, or
thickened, nipple discharge, swollen lymph nodes under the arm or near the
collar bone.(*8*-*10*) The trend of the report on the
symptoms in the last year of life includes the increase of the prevalence of
any pain for all decedents, prevalence of depression, congestive heart
failure or chronic lung disease, and frailty.(*11*) Currently, a lot
of effort is being made to gather the related information as accurately and
effectively as possible due to the vastness of information. Many novel
methods are applied to electronic health records to extract the symptoms
described by the patients such as machine learning, natural language
processing, and automatic recognition.(*12*
-*16*) Those techniques
are also applicable
to other forms of illness.

### Pathogenesis

According to the relevant research, breast cancer is not categorized as an
infectious disease.(*17*) Currently there is no evidence
supporting that breast cancer is caused by a virus or bacterial infection,
which is distinct from cervical cancer.(*18*-*20*) The occurrence of breast cancer is due
to a genetic mutation in mammary gland epithelial cells, most significantly,
the mutation in BRCA1, BRCA2, TP53, CDH1, and PTEN.(*5*, *21*) The proteins
coded by BRCA1 and BRCA2 make an important impact on suppressing the
tumorigenesis of breast cancer.(*22*, *23*) The related genes are inherited, hence
the clustering phenomenon of breast cancer in families.(*24*) Normally, those
who have a family history of breast cancer are more likely to have a higher
risk. However, the occurrence of breast cancer is the result of the
interactions between genes and the environment, while certain environmental
factors can also make an impact on tumorigenesis.(*4*, *5*, *25*)

### Inspection, Treatment, and Prognosis

Due to the high mortality rate and severe prevalence, it’s of vital
importance to develop inspection methods as well as treatment methods. The
major inspection methods can be categorized by whether intrusive or by
inspection accuracy. Mammography diagnosis is performed the most frequently,
followed by MRI and ultrasound.(*26*) Besides the old school inspection
methods, small-scale, affordable instruments are coming into public sight.
Based on the differences in physical properties between the normal tissue
and tumor tissue, such as impedance, surface tension, local temperature, and
absorption ability to microwave in different wavelengths, many inspection
methods are developed.(*27*-*34*) In recent years,
the photoacoustic
effect is drawing more and more attention for its physical advantage in
imaging.(*35*-*37*)

With the advancement in molecular biology, the stratification of breast
cancer is now based on the expression status of certain receptors, for
instance, estrogen receptor, progesterone receptor, and HER2.(*38*, *39*)Such a
stratification method lays a foundation for more targeted treatment. The
current stratification of breast cancer cannot satisfy the demand for
targeting therapy.(*40*) Nowadays many researchers focus on a
more detailed classification of the subtypes of cancer using clustering
methods as well as machine learning techniques.(*41*, *42*) Current treatment
methods mainly consist of surgery, radiation therapy, chemotherapy,
radiotherapy, endocrine therapy, and targeted therapy.(*5*, *9*, *43*) Some methods of
treatment are used as adjuvant treatment. The treatment prognosis analysis
is getting more attention, for it plays a central role in medical
decision-making.(*44*, *45*) The prognosis is highly dependent on
the stratification of breast cancer. For instance, the luminal-A type of
tumors grow slowly and have the highest survival rate. For comparison,
luminal-B type tumors and HER-2 overexpressing tumors have a relatively
worse prognosis but a higher survival rate. The TNBC type of tumor has the
worst prognosis, lowest survival rate, and highest recurrence rate.(*46*, *47*)

## Association Analysis

### Factors’ Determination

Here we adopt the categorization method used in multiple studies.(*4*-*6*, *25*, *48*) To
elucidate the causation of breast cancer, we firstly select factors for a
primary epidemiological survey, which are: age, gender, educational level
(>=undergraduate or college), family history of related illness, behavioral
factors, and reproductive factors. Furthermore, to gather the symptoms
emerging when suffering from breast cancer, which serves as indicators for
later detection of the disease, we focus on the emergence of implications
and symptoms in the early stage of the disease.

Although we are willing to extend the possible factors as many as possible,
due to the limitations of time and resources, we can only cover a narrow
range of all possible factors in favor. More still require future
exploration. For instance, social connection level, exposure to artificial
light, exposure to certain chemicals or radiations, ethnicity, and vitamin
supplementation.(*5*, *21*, *49*, *50*)

### Conduct of Research

To conduct the study, we firstly designed a questionnaire based on previous
studies. The correlation between possible factors and questions on our
questionnaire is reflected in Table 1. Besides, we also
surveyed the
inspection methods as well as treatment methods, which will be further
discussed in Section 4. Moreover, to roughly understand
crowd awareness of
the disease, we asked about their familiarity with the condition, as well as
methods of treatment. The entire content of the questionnaire can be found
in **Appendix A**. Even though many potential
factors are worth investigating,
they are difficult to quantify most of the time. Instead of measuring the
quantity by gradient, such as how many cigarettes one smokes in a week on
average, we specifically designed the questions to be binary. Although the
precision of the data is reduced to a certain level, we obtain more accuracy
by making the respondents less dependent on their subjective memory, which
is a major source of error.(*51*, *52*)

<table><thead><tr><th><b>Risk Factors</b></th><th colspan=""><b>Specification</b></th></tr></thead><tbody><tr><th> Age </th><td colspan=""></td></tr><tr><th> Gender </th><td colspan=""></td></tr><tr><th> Education Background </th><td colspan=""></td></tr><tr><th> Family History </th><td colspan=""></td></tr><tr><th rowspan="5"> Behavioral Factors </th><td> Alcohol Comsumption </td></tr><tr><td colspan=""> Diet </td></tr><tr><td colspan=""> Smoking </td></tr><tr><td colspan=""> Stay Up </td></tr><tr><td colspan=""> Exercise </td></tr><tr><th rowspan="5"> Reproductive Factors </th><td> Times of given birth </td></tr><tr><td colspan=""> Breastfeed </td></tr><tr><td colspan=""> Pregnancy termination occurrence </td></tr><tr><td colspan=""> Menarche Time </td></tr><tr><td colspan=""> Menstrual Cycle </td></tr></tbody></table>

Table 1. The
risk factors linking to breast cancer.

Here we select the risk factors based on multiple studies.
The first column, **Risk Factors**, contains the type of
the factor. For those that cannot be measured directly, we
provide the specification for measurement in the 2nd column.

The questionnaires are handed out through digital media in the form of
online questionnaires. The initial date is 2022, February 18th, and the end
date is 2022, July 10th. The period spanned 142 days. The total number of
the collected validated questionnaire is 657. The validity of our
questionnaire is based on the respondents’ answers to an attention question.

Since our research identifies the cases before determining the factors, and
the prevalence of both the factors and the disease is determined, thus, it
can be regarded as a cross-sectional study.(*25*, *53*) Of note, although
we sought possible factors which were selected as wide and comprehensive as
possible, they only serve as possible sources of exposure rather than
controlled sources of exposure. In the following sections, we use
statistical methods to analyze the association among all potential factors
in the first place. After identifying all independent factors, we will
determine the relationship between these factors and the disease.

### Association Among Factors

Before we dive into our analysis, a few assumptions must be made for both
clarity and convenience.

*Assumption 1*. The threshold for the existence of potential strong
association measured by the phi coefficient is set at 0.7 and -0.7;

To determine the association between factors and the disease, we first
examine the associations among factors, in which the underlying relationship
may reside. Since the favored answers to the questions on our questionnaire
are designed to be binary, e.g., whether the respondent suffers from breast
cancer, then we adopt the logistic model to demonstrate the associations.
Note that not all of the questions are binary, we discuss the binary
questions and non-binary questions separately.(*55*)

We here assume the total number of the respondents to be <math><semantics><mi>N</mi></semantics></math> for generality. For the <math><semantics><mi>i</mi></semantics></math>-th respondent, we define the random variables as shown in Table 2
and two generalized random vectors <math><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub></mrow></semantics></math> and <math><semantics><mrow><msub><mi>U</mi><mi>i</mi></msub></mrow></semantics></math>.

<math display="block"><mrow><mrow><mo stretchy="true">{</mo><mrow><mtable><mtr><mtd><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>=</mo><msup><mrow><mo stretchy="false">[</mo><msub><mi>X</mi><mrow><mi>i</mi><mn>1</mn></mrow></msub><mo>,</mo><msub><mi>X</mi><mrow><mi>i</mi><mn>2</mn></mrow></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>X</mi><mrow><mi>i</mi><mn>8</mn></mrow></msub><mo stretchy="false">]</mo></mrow><mi>T</mi></msup></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mi>i</mi></msub><mo>=</mo><msup><mrow><mo stretchy="false">[</mo><msub><mi>U</mi><mrow><mi>i</mi><mn>1</mn></mrow></msub><mo>,</mo><msub><mi>U</mi><mrow><mi>i</mi><mn>2</mn></mrow></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>U</mi><mrow><mi>i</mi><mn>5</mn></mrow></msub><mo stretchy="false">]</mo></mrow><mi>T</mi></msup></mrow></mtd></mtr></mtable></mrow></mrow></mrow></math>

(1)

<table><thead><tr><th><b>Symbol</b></th><th><b>Symbol Interpretation</b></th></tr></thead><tbody><tr><th><math display="block"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub></mrow></semantics></math></th><td> 0 for not suffering from breast cancer, 1 for otherwise </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>X</mi><mrow><mi>i</mi><mn>1</mn></mrow></msub></mrow></semantics></math></th><td> 0 for male, 1 for otherwise </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>X</mi><mrow><mi>i</mi><mn>2</mn></mrow></msub></mrow></semantics></math></th><td> 0 for education background lower than college or undergraduate, 1 for otherwise </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>X</mi><mrow><mi>i</mi><mn>3</mn></mrow></msub></mrow></semantics></math></th><td> 0 for none of the family members have ever suffered from the disease, 1 for otherwise </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>X</mi><mrow><mi>i</mi><mn>4</mn></mrow></msub></mrow></semantics></math></th><td> 0 for never alcohol drinker, 1 for otherwise </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>X</mi><mrow><mi>i</mi><mn>5</mn></mrow></msub></mrow></semantics></math></th><td> 0 for never smoker, 1 for otherwise </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>X</mi><mrow><mi>i</mi><mn>6</mn></mrow></msub></mrow></semantics></math></th><td> 0 for none or seldom physical exercise, 1 for otherwise </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>X</mi><mrow><mi>i</mi><mn>7</mn></mrow></msub></mrow></semantics></math></th><td> 0 for having an unhealthy diet, 1 for otherwise </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>X</mi><mrow><mi>i</mi><mn>8</mn></mrow></msub></mrow></semantics></math></th><td> 0 for possessing the habit of staying up, 1 for otherwise </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>U</mi><mrow><mi>i</mi><mn>1</mn></mrow></msub></mrow></semantics></math></th><td> 0 for younger than 17, 1 for 18-29, 2 for 30-39, 3 for 40-49, 4 for older than 50 </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>U</mi><mrow><mi>i</mi><mn>2</mn></mrow></msub></mrow></semantics></math></th><td> 0 to 3 is equal to the time the respondent had given birth, 4 for more </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>U</mi><mrow><mi>i</mi><mn>3</mn></mrow></msub></mrow></semantics></math></th><td> 0 for doesn’t feed by breast, 1 for less than 12 months, 2 for 13 to 24 months, 3, for 25 to 36 months, 4 for more </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>U</mi><mrow><mi>i</mi><mn>4</mn></mrow></msub></mrow></semantics></math></th><td> 0 to 2 is equal to the time the respondent had terminated pregnancy, 3 for more </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>U</mi><mrow><mi>i</mi><mn>5</mn></mrow></msub></mrow></semantics></math></th><td> 0 for never had menarche, 1 for younger than 11, 2 for 11 to 14, 3 for 15-18, 4 for later than 18 </td></tr></tbody></table>

Table 2. The
table of variables.

By defining the random variables, we can introduce the
concept of probability and thus make use of the multivariate
logistic regression in later discussion.

#### Associations Among Binary Random Variables

Since the case we are studying here only involves binary random variables,
then we deal with the variables in an iterative sequence to study each
random variable pair’s association. For each pair consisting of 2 random
variables, for instance, <math><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub></mrow></semantics></math>
and <math><semantics><mrow><msub><mi>X</mi><mi>j</mi></msub></mrow></semantics></math>, there are merely 4 possible cases.

The binary variables here are symmetrical in significance, in other words,
each value of the variable is of equal weight when determining the
association. To measure the association between two binary variables, we use
the phi coefficient introduced by Udny Yule.(*56*) Phi correlation
coefficient is a metric used to determine the correlation between two binary
variables, which is a special case for the Pierson coefficient.(*57*) It’s
widely used in the field of bioinformatics. Currently, many means of
information processing are based on the phi coefficient. For instance, the
optimal classifier for imbalanced data.(*58*) The range of phi coefficient is
[-1,1], and the closer the phi coefficient is to 1, the stronger positive
correlation the random variable pair exhibits. Similarly, the closer the phi
coefficient is to -1, the stronger the negative correlation it exhibits.
When the phi coefficient is closer to 0, it indicates weak or no
correlation.

We here denote the number of respondents in each case as <math><semantics><mrow><msub><mi>n</mi><mi>j</mi></msub><mo>,</mo><mi>j</mi><mo>=</mo><mi>A</mi><mo>,</mo><mi>B</mi><mo>,</mo><mi>C</mi><mo>,</mo><mi>D</mi></mrow></semantics></math>. Naturally, the following equation stands. The contingency table is
shown in Table 3.

<math display="block"><mrow><mi>N</mi><mo>=</mo><msub><mi>n</mi><mi>A</mi></msub><mo>+</mo><msub><mi>n</mi><mi>B</mi></msub><mo>+</mo><msub><mi>n</mi><mi>C</mi></msub><mo>+</mo><msub><mi>n</mi><mi>D</mi></msub></mrow></math>

(2)

<table><thead><tr><th><math><semantics><mrow><mi>i</mi><mo>/</mo><mi>j</mi></mrow></semantics></math></th><th> 0 </th><th> 1 </th><th> Total </th></tr></thead><tbody><tr><th> 0 </th><td><math><semantics><mrow><msub><mi>n</mi><mi>A</mi></msub></mrow></semantics></math></td><td><math><semantics><mrow><msub><mi>n</mi><mi>B</mi></msub></mrow></semantics></math></td><td><math><semantics><mrow><msub><mi>n</mi><mi>0.</mi></msub></mrow></semantics></math></td></tr><tr><th> 1 </th><td><math><semantics><mrow><msub><mi>n</mi><mi>C</mi></msub></mrow></semantics></math></td><td><math><semantics><mrow><msub><mi>n</mi><mi>D</mi></msub></mrow></semantics></math></td><td><math><semantics><mrow><msub><mi>n</mi><mi>1.</mi></msub></mrow></semantics></math></td></tr><tr><th> Total </th><td><math><semantics><mrow><msub><mi>n</mi><mi>.0</mi></msub></mrow></semantics></math></td><td><math><semantics><mrow><msub><mi>n</mi><mi>.1</mi></msub></mrow></semantics></math></td><td><math><semantics><mi>N</mi></semantics></math></td></tr></tbody></table>

Table 3. Truth
table for 2 binary random variables.

The formula for phi coefficient is

<math display="block"><mrow><mi>ϕ</mi><mo>=</mo><mfrac><mrow><mi>N</mi><mo>*</mo><msub><mi>n</mi><mrow><mn>11</mn></mrow></msub><mo>−</mo><msub><mi>n</mi><mrow><mn>1.</mn></mrow></msub><mo>*</mo><msub><mi>n</mi><mrow><mn>.1</mn></mrow></msub></mrow><mrow><msqrt><mrow><msub><mi>n</mi><mrow><mn>1.</mn></mrow></msub><mo>*</mo><msub><mi>n</mi><mrow><mn>.1</mn></mrow></msub><mo>*</mo><mo stretchy="false">(</mo><mi>N</mi><mo>−</mo><msub><mi>n</mi><mrow><mn>1.</mn></mrow></msub><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">(</mo><mi>N</mi><mo>−</mo><msub><mi>n</mi><mrow><mn>.1</mn></mrow></msub><mo stretchy="false">)</mo></mrow></msqrt></mrow></mfrac></mrow></math>

(3)

Through iterative computation, we obtain the result as shown in **Appendix B**. An intuitive
illustration is shown in Figure 1.

![Figure 1. The phi coefficient among variables.](/archive/model4/Figure1.png)

Figure 1. The phi coefficient among variables.

The vertical axis represents the phi
coefficient and the horizontal label represents each random
variable.

Recalling *Assumption 1* we made, since all of the phi coefficients
are below
0.5, we can regard the binary variables as linearly irrelevant. Although
some of the random variables show weak correlation. Interestingly, the habit
of staying up and having an unhealthy diet produces the largest positive phi
coefficient, which indicates that those who possess the habit of staying up
tend to have an unhealthier diet. The second-largest phi coefficient
corresponds to smoking and drinking, which means that those who possess the
habit of drinking alcohol are also likely to smoke cigarettes. Moreover, the
random variables <math><semantics><mrow><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math> and <math><semantics><mrow><msub><mi>X</mi><mn>5</mn></msub></mrow></semantics></math> show a negative correlation with a phi coefficient equal to -0.281,
which indicates that men are more likely to have the habit of smoking
cigarettes than women. The phi coefficients of the other random variable
pairs are less than 0.2 in absolute value.

#### Association Analysis Involving Non-Binary R.V.s

To elucidate the association between binary random variables and non-binary
random variables, we first notice that some random variables are already
correlated biologically, for instance, gender (<math><semantics><mrow><msub><mi>X</mi><mn>2</mn></msub></mrow></semantics></math>) and reproductive
factors. We seek to identify those correlated random variable pairs in the
first place and label them as BC (biologically correlated). The BC pairs are
shown in Table 4.

<table><thead><tr><th><b>BC Pairs</b></th><th><b>Justification</b></th></tr></thead><tbody><tr><th><math><semantics><mrow><mo stretchy="false">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><msub><mi>U</mi><mn>2</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math></th><td> Only female has the possibility to bear children </td></tr><tr><th><math><semantics><mrow><mo stretchy="false">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><msub><mi>U</mi><mn>3</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math></th><td> Only female has the possibility to feed by breast </td></tr><tr><th><math><semantics><mrow><mo stretchy="false">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><msub><mi>U</mi><mn>4</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math></th><td> Only female has the possibility to terminate a pregnancy </td></tr><tr><th><math><semantics><mrow><mo stretchy="false">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><msub><mi>U</mi><mn>5</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math></th><td> Only female has the possibility to have menstrual </td></tr><tr><th><math><semantics><mrow><mo stretchy="false">(</mo><msub><mi>U</mi><mn>2</mn></msub><mo>,</mo><msub><mi>U</mi><mn>3</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math></th><td> Only a female given birth can she has the possibility to feed by breast </td></tr></tbody></table>

Table 4. The
biologically correlated pairs.

The mathematical tool we are going to adopt here is the <math><semantics><mrow><msub><mi>ϕ</mi><mi>K</mi></msub></mrow></semantics></math> coefficient introduced by M. Baak, R. Koopman, H. Snoek, and S.
Klous, which serves as an extended and amended measure of Pearson’s
correlation coefficient. As constructed, Pearson’s correlation coefficient
is only applicable when studying interval variables.(*59*) Moreover, along
with Pearson’s correlation coefficient, many statistical measures can only
capture linear correlation, which would produce enormous errors and false
interpretations when the association is not linear.(*54*, *60*) The variables we
are studying here are categorical. Some coefficients, for instance, Crame
́r’s V, are specifically designed to measure the correlation between
categorical variables.(*59*) However, their values are dependent on
the number of rows and columns of the contingency table.(*60*)

We assume that there are <math><semantics><mi>r</mi></semantics></math> rows and <math><semantics><mi>k</mi></semantics></math> columns in the contingency table and <math><semantics><mrow><mo stretchy="false">(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="false">)</mo></mrow></semantics></math> indicates a cell in the contingency table, we refer to the cell as
<math><semantics><mrow><msub><mi>C</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></semantics></math>. The total case number <math><semantics><mrow><mi>N</mi><mo>=</mo><mi>r</mi><mo>⋅</mo><mi>k</mi></mrow></semantics></math>. For each random variable pair, here denoted by <math><semantics><mi>x</mi></semantics></math> and <math><semantics><mi>t</mi></semantics></math>, their probability distribution function characterized by <math><semantics><mi>ρ</mi></semantics></math> is

<math display="block"><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo>,</mo><mrow><mi>y</mi><mo stretchy="true">|</mo></mrow><mover><mi>x</mi><mo stretchy="true">¯</mo></mover><mo>,</mo><mover><mi>y</mi><mo stretchy="true">¯</mo></mover><mo>,</mo><msub><mi>σ</mi><mi>x</mi></msub><mo>,</mo><msub><mi>σ</mi><mi>y</mi></msub><mo>,</mo><mi>ρ</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mi>π</mi><msub><mi>σ</mi><mi>x</mi></msub><msub><mi>σ</mi><mi>y</mi></msub><msqrt><mrow><mn>1</mn><mo>−</mo><msup><mi>ρ</mi><mn>2</mn></msup></mrow></msqrt></mrow></mfrac><mi>exp</mi><mo>{</mo><mo>−</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><msup><mi>ρ</mi><mn>2</mn></msup><mo stretchy="false">)</mo></mrow></mfrac><mo stretchy="false">[</mo><mfrac><mrow><msup><mrow><mo stretchy="false">(</mo><mi>x</mi><mo>−</mo><mover><mi>x</mi><mo stretchy="true">¯</mo></mover><mo stretchy="false">)</mo></mrow><mn>2</mn></msup></mrow><mrow><msubsup><mi>σ</mi><mi>x</mi><mn>2</mn></msubsup></mrow></mfrac><mo>+</mo><mfrac><mrow><msup><mrow><mo stretchy="false">(</mo><mi>y</mi><mo>−</mo><mover><mi>y</mi><mo stretchy="true">¯</mo></mover><mo stretchy="false">)</mo></mrow><mn>2</mn></msup></mrow><mrow><msubsup><mi>σ</mi><mi>y</mi><mn>2</mn></msubsup></mrow></mfrac><mo>−</mo><mfrac><mrow><mn>2</mn><mi>ρ</mi><mo stretchy="false">(</mo><mi>x</mi><mo>−</mo><mover><mi>x</mi><mo stretchy="true">¯</mo></mover><mo stretchy="false">)</mo><mo stretchy="false">(</mo><mi>y</mi><mo>−</mo><mover><mi>y</mi><mo stretchy="true">¯</mo></mover><mo stretchy="false">)</mo></mrow><mrow><msub><mi>σ</mi><mi>x</mi></msub><msub><mi>σ</mi><mi>y</mi></msub></mrow></mfrac><mo stretchy="false">]</mo><mo>}</mo></mrow></math>

(4)

<math><semantics><mrow><mover><mi>x</mi><mo stretchy="true">¯</mo></mover><mo>,</mo><mover><mi>y</mi><mo stretchy="true">¯</mo></mover></mrow></semantics></math> denote the average value separately, and <math><semantics><mrow><msub><mi>σ</mi><mi>x</mi></msub><mo>,</mo><msub><mi>σ</mi><mi>y</mi></msub></mrow></semantics></math> stand for the standard deviation. <math><semantics><mi>ρ</mi></semantics></math> is the Pearson correlation coefficient. We denote the observed value
and the expected value of cell <math><semantics><mrow><mo stretchy="false">(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="false">)</mo></mrow></semantics></math> by <math><semantics><mrow><msub><mi>O</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></semantics></math>, <math><semantics><mrow><msub><mi>E</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></semantics></math> respectively. The formula of Pearson’s <math><semantics><mrow><msup><mi>χ</mi><mn>2</mn></msup></mrow></semantics></math> test is

<math display="block"><mrow><msup><mi>χ</mi><mn>2</mn></msup><mo>=</mo><mstyle><munder><mo>∑</mo><mrow><mi>i</mi><mo>,</mo><mi>j</mi></mrow></munder><mrow><mfrac><mrow><msup><mrow><mo stretchy="false">(</mo><msub><mi>O</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>−</mo><msub><mi>E</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo stretchy="false">)</mo></mrow><mn>2</mn></msup></mrow><mrow><msub><mi>E</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></mfrac></mrow></mstyle></mrow></math>

(5)

Using the definition of the probability density function, the probability of
cell <math><semantics><mrow><mo stretchy="false">(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="false">)</mo></mrow></semantics></math> is

<math display="block"><mrow><msub><mi>F</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo stretchy="false">(</mo><mi>ρ</mi><mo stretchy="false">)</mo><mo>=</mo><mstyle><mrow><munder><mo>∫</mo><mrow><msub><mi>C</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></munder><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo>,</mo><mrow><mi>y</mi><mo stretchy="true">|</mo></mrow><mi>ρ</mi><mo stretchy="false">)</mo><mi>d</mi><mi>x</mi><mi>d</mi><mi>y</mi></mrow></mrow></mstyle></mrow></math>

(6)

By assigning the value

<math display="block"><mrow><mrow><mo stretchy="true">{</mo><mrow><mtable><mtr><mtd><mrow><msub><mi>O</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mi>N</mi><mo>*</mo><msub><mi>F</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo stretchy="false">(</mo><mi>ρ</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>E</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mi>N</mi><mo>*</mo><msub><mi>F</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo stretchy="false">(</mo><mn>0</mn><mo stretchy="false">)</mo></mrow></mtd></mtr></mtable></mrow></mrow></mrow></math>

(7)

Substitute to Formula 5, we obtain

<math display="block"><mrow><msup><mi>χ</mi><mn>2</mn></msup><mo stretchy="false">(</mo><mi>ρ</mi><mo>,</mo><mi>N</mi><mo>,</mo><mi>r</mi><mo>,</mo><mi>k</mi><mo stretchy="false">)</mo><mo>=</mo><mi>N</mi><mo>*</mo><mstyle><munderover><mo>∑</mo><mrow><mi>i</mi><mo>,</mo><mi>j</mi></mrow><mrow><mi>r</mi><mo>,</mo><mi>k</mi></mrow></munderover><mrow><mfrac><mrow><msup><mrow><mo stretchy="false">(</mo><msub><mi>F</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo stretchy="false">(</mo><mi>ρ</mi><mo stretchy="false">)</mo><mo>−</mo><msub><mi>F</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo stretchy="false">(</mo><mn>0</mn><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><mn>2</mn></msup></mrow><mrow><msub><mi>F</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo stretchy="false">(</mo><mn>0</mn><mo stretchy="false">)</mo></mrow></mfrac></mrow></mstyle></mrow></math>

(8)

Notice the observed value <math><semantics><mrow><msub><mi>O</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></semantics></math>
is constructed independent of the true observed value, we then
introduce the effective number of freedom <math><semantics><mrow><msub><mi>n</mi><mi>f</mi></msub></mrow></semantics></math>
and the number of empty observe cells <math><semantics><mrow><msub><mi>n</mi><mi>e</mi></msub></mrow></semantics></math>
to reflect the statistical noise.

<math display="block"><mrow><msub><mi>n</mi><mi>f</mi></msub><mo>=</mo><mo stretchy="false">(</mo><mi>r</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo><mo>−</mo><msub><mi>n</mi><mi>e</mi></msub></mrow></math>

(9)

We define the pedestal statistics <math><semantics><mrow><msubsup><mi>χ</mi><mi>p</mi><mn>2</mn></msubsup></mrow></semantics></math> and <math><semantics><mrow><msubsup><mi>χ</mi><mrow><mi>max</mi></mrow><mn>2</mn></msubsup></mrow></semantics></math> as follows.(*59*)

<math display="block"><mrow><msubsup><mi>χ</mi><mi>p</mi><mn>2</mn></msubsup><mo>=</mo><msub><mi>n</mi><mi>f</mi></msub><mo>+</mo><mi>c</mi><mo>*</mo><msqrt><mrow><mn>2</mn><msub><mi>n</mi><mi>f</mi></msub></mrow></msqrt></mrow></math>

(10)

<math display="block"><mrow><msubsup><mi>χ</mi><mrow><mi>max</mi></mrow><mn>2</mn></msubsup><mo stretchy="false">(</mo><mi>N</mi><mo>,</mo><mi>r</mi><mo>,</mo><mi>k</mi><mo stretchy="false">)</mo><mo>=</mo><mi>N</mi><mo>*</mo><mi>min</mi><mo stretchy="false">(</mo><mi>r</mi><mo>−</mo><mn>1</mn><mo>,</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></math>

(11)

Where <math><semantics><mi>c</mi></semantics></math>
is added to exclude the outliers. To amend Formula (8) by
extending for case <math><semantics><mrow><mi>ρ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>
and case <math><semantics><mrow><mi>ρ</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>, we get

<math display="block"><mrow><msup><mi>χ</mi><mn>2</mn></msup><mo stretchy="false">(</mo><mi>ρ</mi><mo>,</mo><mi>N</mi><mo>,</mo><mi>r</mi><mo>,</mo><mi>k</mi><mo stretchy="false">)</mo><mo>=</mo><msubsup><mi>χ</mi><mi>p</mi><mn>2</mn></msubsup><mo>+</mo><mo>{</mo><mfrac><mrow><msubsup><mi>χ</mi><mrow><mi>max</mi></mrow><mn>2</mn></msubsup><mo stretchy="false">(</mo><mi>N</mi><mo>,</mo><mi>r</mi><mo>,</mo><mi>k</mi><mo stretchy="false">)</mo><mo>−</mo><msubsup><mi>χ</mi><mi>p</mi><mn>2</mn></msubsup></mrow><mrow><msup><mi>χ</mi><mn>2</mn></msup><mo stretchy="false">(</mo><mi>ρ</mi><mo>,</mo><mi>N</mi><mo>,</mo><mi>r</mi><mo>,</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></mfrac><mo>}</mo><mo>*</mo><msup><mi>χ</mi><mn>2</mn></msup><mo stretchy="false">(</mo><mi>ρ</mi><mo>,</mo><mi>N</mi><mo>,</mo><mi>r</mi><mo>,</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></math>

(12)

The correlation coefficient <math><semantics><mrow><msub><mi>ϕ</mi><mi>K</mi></msub></mrow></semantics></math>
can be calculated as follow

<math display="block"><mrow><msub><mi>ϕ</mi><mi>K</mi></msub><mo>=</mo><mrow><mo stretchy="true">{</mo><mrow><mtable><mtr><mtd><mrow><mn>0</mn><mo>,</mo><mtext></mtext><msup><mi>χ</mi><mn>2</mn></msup><mo>&lt;</mo><msubsup><mi>χ</mi><mi>p</mi><mn>2</mn></msubsup></mrow></mtd></mtr><mtr><mtd><mrow><msup><mi>ρ</mi><mo>'</mo></msup><mo>,</mo><mtext></mtext><msup><mi>χ</mi><mn>2</mn></msup><mo>≥</mo><msubsup><mi>χ</mi><mi>p</mi><mn>2</mn></msubsup></mrow></mtd></mtr></mtable></mrow></mrow></mrow></math>

(13)

Where <math><semantics><mrow><msup><mi>ρ</mi><mo>'</mo></msup></mrow></semantics></math> is the solution to Equation (12), which can be
obtained using Brent’s method.(*14*) Note that <math><semantics><mrow><msubsup><mi>χ</mi><mi>p</mi><mn>2</mn></msubsup></mrow></semantics></math> and <math><semantics><mrow><msubsup><mi>χ</mi><mrow><mi>max</mi></mrow><mn>2</mn></msubsup><mo stretchy="false">(</mo><mi>N</mi><mo>,</mo><mi>r</mi><mo>,</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></semantics></math> are real values depending on <math><semantics><mrow><mi>N</mi><mo>,</mo><mi>r</mi><mo>,</mo><mi>k</mi></mrow></semantics></math>. After calculation with SPSS and Python, we obtain the result shown
in Figure 2. The code we used can be found in the citation
here.(*61*)

![Figure 2. The correlation among random variables.](/archive/model4/Figure2.png)

Figure 2. The correlation among random variables.

This figure is drawn using Matplotlib.
The number in each cell indicates the <math><semantics><mrow><msub><mi>ϕ</mi><mi>K</mi></msub></mrow></semantics></math>
coefficient of the
corresponding random variable pair. The closer <math><semantics><mrow><msub><mi>ϕ</mi><mi>K</mi></msub></mrow></semantics></math>
is to 1,
the tighter correlation the random variable pair exhibits.
On the contrary, the closer <math><semantics><mrow><msub><mi>ϕ</mi><mi>K</mi></msub></mrow></semantics></math>
is to 0, the more
independence the random variable pair exhibits. Some data
are adjusted to obtain a valid correlation coefficient since
some factors are biologically associated. For instance,
gender(<math><semantics><mrow><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>) and the times given birth(<math><semantics><mrow><msub><mi>U</mi><mn>2</mn></msub></mrow></semantics></math>).

From Figure 2, we can see that the random variable pairs
that exhibit strong
correlation are (<math><semantics><mrow><msub><mi>X</mi><mn>7</mn></msub></mrow></semantics></math>,<math><semantics><mrow><msub><mi>X</mi><mn>8</mn></msub></mrow></semantics></math>), (<math><semantics><mrow><msub><mi>U</mi><mn>1</mn></msub></mrow></semantics></math>,<math><semantics><mrow><msub><mi>U</mi><mn>3</mn></msub></mrow></semantics></math>), (<math><semantics><mrow><msub><mi>U</mi><mn>1</mn></msub></mrow></semantics></math>,<math><semantics><mrow><msub><mi>U</mi><mn>2</mn></msub></mrow></semantics></math>), excluding the biologically
correlated factors. Recalling the conclusions we made in the last section,
the
first random variable pair indicates that those who possess the habit of
staying up tend to have an unhealthy diet. The increased value may imply
that the relationship between the two factors may not be linear so the phi
coefficient captured less correlation. The 2nd pair indicates that the
breastfeeding period of time is correlated with the age of the respondent
with <math><semantics><mrow><msub><mi>ϕ</mi><mi>K</mi></msub></mrow></semantics></math>
=0.53. The 3rd pair indicates that the time of giving birth is
correlated with the age of the respondent with <math><semantics><mrow><msub><mi>ϕ</mi><mi>K</mi></msub></mrow></semantics></math>
=0.81, which shows a
strong correlation.

Here we note that all the correlated factors are categorized into the
reproductive factor, we consider constructing a combined random variable
representing their overall effect to satisfy the linear independence
requirement of the logistic regression we are going to apply in the next
section. The method we are going to apply to integrate the associated random
variables is the principal component analysis. The principal component
analysis is commonly used in exploratory data analysis and is able to
conduct dimensionality reduction by vector projection.(*62*) The principal
components are exactly the eigenvectors of the data’s covariance matrix,
which is obtained in former procedures. The covariance matrix of <math><semantics><mrow><msub><mi>U</mi><mn>1</mn></msub></mrow></semantics></math>, <math><semantics><mrow><msub><mi>U</mi><mn>2</mn></msub></mrow></semantics></math>, <math><semantics><mrow><msub><mi>U</mi><mn>3</mn></msub></mrow></semantics></math> is shown below.

<math display="block"><mrow><msub><mi>C</mi><mn>0</mn></msub><mo>=</mo><mrow><mo stretchy="true">[</mo><mrow><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mrow><mn>0.264</mn></mrow></mtd><mtd><mrow><mn>0.170</mn></mrow></mtd></mtr><mtr><mtd><mrow><mn>0.264</mn></mrow></mtd><mtd><mn>1</mn></mtd><mtd><mrow><mn>0.293</mn></mrow></mtd></mtr><mtr><mtd><mrow><mn>0.170</mn></mrow></mtd><mtd><mrow><mn>0.293</mn></mrow></mtd><mtd><mn>1</mn></mtd></mtr></mtable></mrow><mo stretchy="true">]</mo></mrow></mrow></math>

(14)

By calculating the eigenvalues and corresponding eigenvectors using the SVD
decomposition of <math><semantics><mrow><msub><mi>C</mi><mn>0</mn></msub></mrow></semantics></math>, we obtain the adjusted coordinate system.(*63*) Now that the
greatest variance by a scalar projection of the data lies on the first
principal component, the second greatest variance on the second principal
component and so on. The scree diagram is depicted in Figure
3.

![Figure 3. The scree diagram of SVD decomposition.](/archive/model4/Figure3.png)

Figure 3. The scree diagram of SVD decomposition.

The scree diagram shows each random
variable’s eigenvalue at the same time. The eigenvalues in a
decreasing sequence are 1.489, 0.831, 0.680.

Since the last two variables’ eigenvalues are less than 1, we perform the
dimensionality reduction by decorrelating <math><semantics><mrow><msub><mi>U</mi><mn>2</mn></msub></mrow></semantics></math>, <math><semantics><mrow><msub><mi>U</mi><mn>3</mn></msub></mrow></semantics></math>.(*64*) The feature vector is denoted by
<math><semantics><mi>v</mi></semantics></math>. The transformed dataset of the combined random variable can be
found in Appendix B.

<math display="block"><mrow><mi>v</mi><mo>=</mo><mrow><mo stretchy="true">[</mo><mrow><mtable><mtr><mtd><mrow><mn>0.766</mn></mrow></mtd></mtr><mtr><mtd><mrow><mn>0.688</mn></mrow></mtd></mtr><mtr><mtd><mrow><mn>0.654</mn></mrow></mtd></mtr></mtable></mrow><mo stretchy="true">]</mo></mrow></mrow></math>

(15)

To summarize the analysis above, we have identified the association among
all possible factors selected and decomposed the associated factors using
PCA. We will discuss each factor’s association with the disease in the next
section.

### Association Between Factors and the Disease

Through the analysis above, the independent factors are identified.
Considering the interaction between the correlated factors, we combine their
effect into an effect-equivalent combined random variable to represent the
reproductive factors’ effect. We define a new set of variables in Table 5.

<table><thead><tr><th><b>Symbol</b></th><th><b>Symbol Interpretation</b></th></tr></thead><tbody><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>1</mn></mrow></msub></mrow></semantics></math></th><td> 0 for male, 1 for otherwise </td></tr><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>2</mn></mrow></msub></mrow></semantics></math></th><td> 0 for education background lower than college or undergraduate, 1 for otherwise </td></tr><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>3</mn></mrow></msub></mrow></semantics></math></th><td> 0 for none of the family members have ever suffered from the disease, 1 for otherwise </td></tr><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>4</mn></mrow></msub></mrow></semantics></math></th><td> 0 for never alcohol drinker, 1 for otherwise </td></tr><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>5</mn></mrow></msub></mrow></semantics></math></th><td> 0 for never smoker, 1 for otherwise </td></tr><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>6</mn></mrow></msub></mrow></semantics></math></th><td> 0 for none or seldom physical exercise, 1 for otherwise </td></tr><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>7</mn></mrow></msub></mrow></semantics></math></th><td> 0 for having an unhealthy diet, 1 for otherwise </td></tr><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>8</mn></mrow></msub></mrow></semantics></math></th><td> 0 for possessing the habit of staying up, 1 for otherwise </td></tr><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>9</mn></mrow></msub></mrow></semantics></math></th><td> The integrated random variable of <math><semantics><mrow><msub><mi>U</mi><mrow><mi>i</mi><mn>1</mn></mrow></msub><mo>,</mo><msub><mi>U</mi><mrow><mi>i</mi><mn>2</mn></mrow></msub><mo>,</mo><msub><mi>U</mi><mrow><mi>i</mi><mn>3</mn></mrow></msub></mrow></semantics></math></td></tr><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>10</mn></mrow></msub></mrow></semantics></math></th><td> 0 to 2 is equal to the time the respondent had terminated pregnancy, 3 for more </td></tr><tr><th><math><semantics><mrow><msub><mi>V</mi><mrow><mi>i</mi><mn>11</mn></mrow></msub></mrow></semantics></math></th><td> 0 for never had menarche, 1 for younger than 11, 2 for 11 to 14, 3 for 15-18, 4 for later than 18 </td></tr></tbody></table>

Table 5. The
redefined variable table.

Logistic regression is a common approach to determining the probability of
the correlation between the occurrence of two events, especially for
problems touching upon discrete cases. In this study, we use the logistic
regression formula to model the relationship between breast cancer status
and the linear combination of the potential factors we established.

We define <math><semantics><mrow><mi>D</mi><mo>=</mo><mo>{</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>M</mi><mo>}</mo><mo>,</mo><mtext></mtext><mi>E</mi><mo>=</mo><mo>{</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>M</mi><mo>}</mo></mrow></semantics></math>, then

<math display="block"><mrow><mi>p</mi><mo>:</mo><mo>=</mo><mi>p</mi><mo stretchy="false">(</mo><msub><mi>V</mi><mi>k</mi></msub><mo>,</mo><msub><mi>β</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mo stretchy="false">(</mo><msub><mi>β</mi><mn>0</mn></msub><mo>+</mo><mstyle><msubsup><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>m</mi></msubsup><mrow><msub><mi>β</mi><mi>k</mi></msub><mo>*</mo><msub><mi>V</mi><mi>k</mi></msub></mrow></mstyle><mo stretchy="false">)</mo></mrow></msup></mrow></mfrac><mo>,</mo><mi>k</mi><mo>∈</mo><mi>D</mi><mo>,</mo><mi>i</mi><mo>∈</mo><mi>E</mi></mrow></math>

(16)

Where <math><semantics><mi>p</mi></semantics></math>
is the probability for an individual to have breast cancer and <math><semantics><mrow><mo>{</mo><msub><mi>V</mi><mi>k</mi></msub><mo>}</mo></mrow></semantics></math>
is the set of potential factors,and <math><semantics><mrow><msub><mi>β</mi><mi>k</mi></msub></mrow></semantics></math>
is the weight for the k-th potential
factor respectively. Using logit transformation, we convert the non-linear
relationship between <math><semantics><mi>p</mi></semantics></math> and <math><semantics><mrow><msub><mi>V</mi><mi>k</mi></msub></mrow></semantics></math>
into a linear relationship between logit(<math><semantics><mi>p</mi></semantics></math>)
and <math><semantics><mrow><msub><mi>V</mi><mi>k</mi></msub></mrow></semantics></math>, which is

<math display="block"><semantics><mrow><mtext>logit</mtext><mo stretchy="false">(</mo><mi>p</mi><mo stretchy="false">)</mo><mo>=</mo><mi>ln</mi><mfrac><mi>p</mi><mrow><mn>1</mn><mo>−</mo><mi>p</mi></mrow></mfrac><mo>=</mo><msub><mi>β</mi><mn>0</mn></msub><mo>+</mo><mstyle><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>M</mi></munderover><mrow><msub><mi>β</mi><mi>k</mi></msub><mo>*</mo><msub><mi>V</mi><mi>k</mi></msub></mrow></mstyle></mrow></semantics></math>

(17)

To obtain the most likely value of <math><semantics><mrow><msub><mi>β</mi><mi>i</mi></msub></mrow></semantics></math>, we use the maximum likelihood method
by

<math display="block"><semantics><mrow><mi>L</mi><mo stretchy="false">(</mo><msub><mi>β</mi><mi>i</mi></msub><mo>,</mo><msub><mi>y</mi><mi>k</mi></msub><mo stretchy="false">)</mo><mo>=</mo><mstyle><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>M</mi></munderover><mrow><msub><mi>y</mi><mi>k</mi></msub><mo>*</mo><mi>ln</mi><mo stretchy="false">(</mo><mi>p</mi><mo stretchy="false">(</mo><msub><mi>V</mi><mi>k</mi></msub><mo stretchy="false">)</mo><mo stretchy="false">)</mo><mo>*</mo><mstyle><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>M</mi></munderover><mrow><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><msub><mi>y</mi><mi>k</mi></msub><mo stretchy="false">)</mo><mi>ln</mi><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy="false">(</mo><msub><mi>V</mi><mi>k</mi></msub><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow></mstyle></mrow></mstyle></mrow></semantics></math>

(18)

Where <math><semantics><mrow><msub><mi>y</mi><mi>k</mi></msub></mrow></semantics></math>
is the observed breast cancer status variable for the <math><semantics><mi>k</mi></semantics></math>
-th
individual. Taking the partial derivative for each <math><semantics><mrow><msub><mi>β</mi><mi>i</mi></msub></mrow></semantics></math>
and assigning them to
0, we obtain the following set of equations. <math><semantics><mrow><msub><mi>V</mi><mrow><mi>n</mi><mi>k</mi></mrow></msub></mrow></semantics></math>
is the value of <math><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub></mrow></semantics></math>
of
<math><semantics><mi>k</mi></semantics></math>-th individual.

<math display="block"><semantics><mrow><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><msub><mi>β</mi><mi>k</mi></msub></mrow></mfrac><mo>=</mo><mstyle><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>M</mi></munderover><mrow><msub><mi>y</mi><mi>k</mi></msub><mo>*</mo><msub><mi>V</mi><mrow><mi>n</mi><mi>k</mi></mrow></msub><mo>−</mo><mstyle><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>M</mi></munderover><mrow><mi>p</mi><mo stretchy="false">(</mo><msub><mi>V</mi><mi>k</mi></msub><mo stretchy="false">)</mo><mo>*</mo><msub><mi>V</mi><mrow><mi>n</mi><mi>k</mi></mrow></msub><mo>=</mo><mn>0</mn></mrow></mstyle></mrow></mstyle></mrow></semantics></math>

(19)

The result of <math><semantics><mrow><mo>{</mo><msub><mi>β</mi><mi>k</mi></msub><mo>}</mo></mrow></semantics></math>
is shown in Table 7. We then study each independent
factor’s association with breast cancer. Bradford Hill criteria are brought
up in the study of association and causality between environmental factors
and the disease.(*65*) It’s widely accepted in determining
the causal relationship between factors and the disease and is adopted by
multiple studies. (*66*) The sequence is based on each factor’s
weight as in Formula (16), when <math><semantics><mi>β</mi></semantics></math>
increases, the
probability of having
breast cancer <math><semantics><mi>p</mi></semantics></math>
increases.

<table><thead><tr><th><b>Coefficient</b></th><th><math><semantics><mrow><msub><mi>β</mi><mi>0</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>1</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>2</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>3</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>4</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>5</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>6</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>7</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>8</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>9</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>10</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>β</mi><mi>11</mi></msub></mrow></semantics></math></th></tr></thead><tbody><tr><th><b>Value</b></th><td> 0.000 </td><td> -3.179 </td><td> 0.361 </td><td> -10.016 </td><td> 2.340 </td><td> 19.945 </td><td> -1.100 </td><td> 19.945 </td><td> 22.893 </td><td> 15.781 </td><td> 1.999 </td><td> -2.233 </td></tr><tr><th><b>Sequence</b></th><td> NA </td><td> 10 </td><td> 7 </td><td> 11 </td><td> 5 </td><td> 2 </td><td> 8 </td><td> 3 </td><td> 1 </td><td> 4 </td><td> 6 </td><td> 9 </td></tr></tbody></table>

Table 6. The
coefficients of the logistic function and their sequence in
quantity.

We firstly analyze the factors with relatively small coefficients for they
exhibit less correlation with the disease. Any factors with a coefficient
value less than 1 are discussed here. Firstly, the education background
(<math><semantics><mrow><msub><mi>V</mi><mrow><mi>2</mi></mrow></msub></mrow></semantics></math>) has a coefficient equal to 0.361, which means somehow the higher
the
education background is, the higher an individual is more likely to have
breast cancer. However, the majority of our sample has an education
background of undergraduate, increasing the probability that a respondent
has a high education background. Thus, we cannot deduce that the educational
background is associated with the disease. Secondly, the habit of suitable
physical exercise.

The coefficient for gender (<math><semantics><mrow><msub><mi>V</mi><mrow><mi>1</mi></mrow></msub></mrow></semantics></math>) is -3.179, less than 0, which means that males are more likely to
have breast cancer. This result is obviously biased according to multiple
studies conducted.(*25*, *49*) The reason for our false result is
that female takes up the majority of the respondent group, thus, the effect
of gender has been diminished. As mentioned, the majority of our respondents
are healthy undergraduate students, and the effect of menarche time (<math><semantics><mrow><msub><mi>V</mi><mrow><mi>11</mi></mrow></msub></mrow></semantics></math>)
is reduced. Lastly, in our data, we discovered that the respondents who have
breast cancer don’t have any family members suffering from breast cancer.
Although the significance of family history is recognized, we cannot draw a
solid conclusion from our data.(*24*)

Through our analysis above, we have recognized the downsides of our data.
However, due to the particularity of our sample, some effects are diminished
yet some are amplified. We discuss the amplified effects further by
categorizing them into behavioral factors and reproductive factors.

#### Behavioral Factors

**1. Staying up(<math><semantics><mrow><msub><mi>V</mi><mrow><mi>8</mi></mrow></msub></mrow></semantics></math>)**

Staying up causes hormone imbalance in humans. By suppressing the
proliferation of breast cancer cells, melatonin reduces the risk of
tumorigenesis.(*67*) However, staying up late reduces the
production of melatonin, which increases the risk of breast cancer. This
effect is amplified especially in the group consisting of those who are
deprived of sleep such as night shift workers.(*68*, *69*) Being exposed to
light causes the downregulating of melatonin. Although the relationship
between the secretion of melatonin and sleep time is yet to be explored,
generally, as sleep time increases, so does the probability of not having
breast cancer.(*70*) Thus, we should try to avoid staying
up
and arrange our sleep time rationally.

**2. Unhealthy Diet(<math><semantics><mrow><msub><mi>V</mi><mrow><mi>7</mi></mrow></msub></mrow></semantics></math>)**

Consuming food containing high content of sugar, fat, and salt chronically
is considered as having an unhealthy diet.(*71*) An unhealthy diet
is a major reason
causing obesity. Obesity is tightly correlated to breast cancer, for women
who pass their menopause, the obese group has a higher risk of having breast
cancer. (*72*)
However, obesity during childhood and adolescence somehow drops this risk,
but the underlying principle remains unknown.(*73*) By having a
healthy
diet, especially by including more vegetables and fruits in the diet, the
possibility of being diagnosed with breast cancer in middle age is lowered.
(*74*)
Besides
this, having a healthy diet contributes to an overall benefit for health.

**3. Smoking(<math><semantics><mrow><msub><mi>V</mi><mrow><mi>5</mi></mrow></msub></mrow></semantics></math>)**

As is suggested by multiple breast cancer epidemiology surveys, the risk of
having breast cancer is apparently higher in the smoking group.(*75*) Those
who have a
family history of smoking have a higher relative risk.(*76*) Of all the
chemicals
in the cigarette, nicotine is significantly correlated with lung metastases
of breast cancer. The carcinogens contained in the cigarette are founded in
breast tissues.(*77*)

**4. Alcohol(<math><semantics><mrow><msub><mi>V</mi><mrow><mi>4</mi></mrow></msub></mrow></semantics></math>)**

Drinking alcohol is an indirect cause of multiple malignant tumors, namely,
it affects hormone levels prominently.(*78*) By reducing alcohol intake, a variety
of
diseases can be avoided, including oropharyngeal cancer, throat cancer, and
esophageal cancer. According to relevant research, the intake of alcohol is
monotonously positively correlated with the risk of having breast cancer.(*79*) By
limiting
alcohol intake to an extent, we can significantly reduce our risk of having
breast cancer.

#### Reproductive Factors

**1. Combined(<math><semantics><mrow><msub><mi>V</mi><mrow><mi>9</mi></mrow></msub></mrow></semantics></math>)**

The combined factor is consisted of age, times of given birth, and
breastfeeding time period. The underlying core of the reproductive factors
is the change in hormone levels they arouse. The menarche time, times of
giving birth, breastfeeding, and menopause are the main causes of hormone
level shifts in females.(*80*) Additionally, the hormone level is
affected by age. The lag of 2 years of menarche corresponds to a 10% lower
risk of having breast cancer.(*72*) The difference in menopause time
correspond to a 17% difference in breast cancer risk.(*72*, *81*) Moreover,
lifelong
infertility and late pregnancy increase the risk of having breast cancer.(*81*)Thus,
taking
personal factors into account is of vital importance when considering the
risk of having breast cancer.

**2. Pregnancy Termination(<math><semantics><mrow><msub><mi>V</mi><mrow><mi>10</mi></mrow></msub></mrow></semantics></math>)**

Full pregnancy reduces the risk of having breast cancer, in comparison, the
effect of incomplete pregnancy on breast cancer is yet to be elucidated.(*82*) In
some
epidemiology research, neither the times of termination of pregnancy nor the
pregnancy period of time shows a significant correlation with breast cancer,
which is contrary to our result.(*82*, *83*) More relevant research is required to
draw a conclusion.

### Robustness Analysis

For the PCA process in former sections, we use the Kaiser-Meyer-Olkin test
to test the sample adequacy and Bartlett’s test to test the null
hypothesis.(*84*, *85*) Applying Formula
(20) below, we
obtain
the sample’s KMO index <math><semantics><mrow><mi>K</mi><mi>M</mi><mi>O</mi></mrow></semantics></math>
=0.587. In the formula, <math><semantics><mrow><msub><mi>r</mi><mrow><mi>j</mi><mi>k</mi></mrow></msub></mrow></semantics></math>
is the correlation
between the desired variable pair and <math><semantics><mrow><msub><mi>p</mi><mrow><mi>j</mi><mi>k</mi></mrow></msub></mrow></semantics></math>
is the partial correlation. Since
our KMO index falls in the interval [0.5,0.6], thus our data is acceptable.
(*86*) In Formula
(21), <math><semantics><mrow><mi>N</mi><mo>=</mo><mstyle><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>k</mi></munderover><mrow><msub><mi>n</mi><mi>i</mi></msub></mrow></mstyle></mrow></semantics></math>
and <math><semantics><mrow><msubsup><mi>S</mi><mi>p</mi><mn>2</mn></msubsup><mo>=</mo><mfrac><mn>1</mn><mrow><mi>N</mi><mo>−</mo><mi>k</mi></mrow></mfrac><mstyle><munder><mo>∑</mo><mi>i</mi></munder><mrow><mo stretchy="false">(</mo><msub><mi>n</mi><mi>i</mi></msub><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></mstyle><msubsup><mi>S</mi><mi>i</mi><mn>2</mn></msubsup></mrow></semantics></math>, which
is the
pooled estimate for the variance. The approximate <math><semantics><mrow><msup><mi>χ</mi><mn>2</mn></msup></mrow></semantics></math>
of our sample is
42.262, the significance level is 0.000, thus our conclusions hold.

<math display="block"><semantics><mrow><mi>K</mi><mi>M</mi><mi>O</mi><mo>=</mo><mfrac><mrow><mstyle><munder><mo>∑</mo><mrow><mi>j</mi><mo>≠</mo><mi>k</mi></mrow></munder><mrow><mstyle><munder><mo>∑</mo><mrow><mi>j</mi><mi>k</mi></mrow></munder><mrow><msubsup><mi>r</mi><mrow><mi>j</mi><mi>k</mi></mrow><mn>2</mn></msubsup></mrow></mstyle></mrow></mstyle></mrow><mrow><mstyle><munder><mo>∑</mo><mrow><mi>j</mi><mo>≠</mo><mi>k</mi></mrow></munder><mrow><mstyle><munder><mo>∑</mo><mrow><mi>j</mi><mi>k</mi></mrow></munder><mrow><msubsup><mi>r</mi><mrow><mi>j</mi><mi>k</mi></mrow><mn>2</mn></msubsup></mrow></mstyle></mrow></mstyle><mo>+</mo><mstyle><munder><mo>∑</mo><mrow><mi>j</mi><mo>≠</mo><mi>k</mi></mrow></munder><mrow><mstyle><munder><mo>∑</mo><mrow><mi>j</mi><mi>k</mi></mrow></munder><mrow><msubsup><mi>p</mi><mrow><mi>j</mi><mi>k</mi></mrow><mn>2</mn></msubsup></mrow></mstyle></mrow></mstyle></mrow></mfrac></mrow></semantics></math>

(20)

<math display="block"><semantics><mrow><msup><mi>χ</mi><mn>2</mn></msup><mo>=</mo><mfrac><mrow><mo stretchy="false">(</mo><mi>N</mi><mo>−</mo><mi>k</mi><mo stretchy="false">)</mo><mi>ln</mi><mo stretchy="false">(</mo><msubsup><mi>S</mi><mi>p</mi><mn>2</mn></msubsup><mo stretchy="false">)</mo><mo>−</mo><mstyle><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>k</mi></msubsup><mrow><mo stretchy="false">(</mo><msub><mi>n</mi><mi>i</mi></msub><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></mstyle><mi>ln</mi><mo stretchy="false">(</mo><msubsup><mi>S</mi><mi>i</mi><mn>2</mn></msubsup><mo stretchy="false">)</mo></mrow><mrow><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mrow><mn>3</mn><mo stretchy="false">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></mfrac><mo stretchy="false">[</mo><mstyle><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>k</mi></munderover><mrow><mo stretchy="false">(</mo><mfrac><mn>1</mn><mrow><msub><mi>n</mi><mi>i</mi></msub><mo>−</mo><mn>1</mn></mrow></mfrac><mo stretchy="false">)</mo></mrow></mstyle><mo>−</mo><mfrac><mn>1</mn><mrow><mi>N</mi><mo>−</mo><mi>k</mi></mrow></mfrac><mo stretchy="false">]</mo></mrow></mfrac></mrow></semantics></math>

(21)

Moreover, we applied the log-likelihood test, and the degree of freedom
test, to obtain the significance of our data. The detail of the test result
can be found in Appendix B. Finally
we obtain the estimation accuracy of our
model, which is listed in Table 7. Although in some cases
our model exhibits
low estimation accuracy, the overall accuracy is 93.50%.

<table><thead><tr><th><b>Real Value</b></th><th colspan="3"><b>Evaluation</b></th></tr></thead><tbody><tr><th></th><td> 0 </td><td> 1 </td><td> Accuracy </td></tr><tr><th> 0 </th><td> 397 </td><td> 9 </td><td> 97.80% </td></tr><tr><th> 1 </th><td> 21 </td><td> 32 </td><td> 60.40% </td></tr><tr><th> Accuracy </th><td> 91.10% </td><td> 8.90% </td><td> 93.50% </td></tr></tbody></table>

Table 7. The
accuracy of each case.

## Future Prospects in Accordance

### Symptoms Emerging

Using the same methods applied in the last section, we analyze the
association between the arise of symptoms and the occurrence of the disease.
The symptoms we surveyed are listed in Table 8.

<table><thead><tr><th><b>Number</b></th><th><b>Symptom</b></th></tr></thead><tbody><tr><th> 1 </th><td> A Lump or Thickening In/Near the Breast or in the Underarm Area </td></tr><tr><th> 2 </th><td> Nipple Discharge </td></tr><tr><th> 3 </th><td> Irregular Menstruation, Anxious or Depressed </td></tr><tr><th> 4 </th><td> Local Skin Hyperthermia, Redness, Skin Abscess </td></tr><tr><th> 5 </th><td> Swollen Lymph Nodes </td></tr><tr><th> 6 </th><td> Dimpling of The Breast Tissue, Orange Peel Alike </td></tr><tr><th> 7 </th><td> Inverted Nipples </td></tr></tbody></table>

Table 8. The
symptoms surveyed.

Those symptoms are selected because they are distinctive and common for
breast cancer patients.(*8*-*10*) As Figure 4 shows
below, most of the
patients have a lump or thickening in/near the breast or in the underarm
area. The second largest group has irregular menstruation, anxious or
depressed feelings. Other symptoms are nipple discharge, inverted nipples,
and local skin hyperthermia, redness, skin abscess.

![Figure 4. The distribution of symptoms](/archive/model4/Figure4.png)

Figure 4. The distribution of symptoms

### Therapeutics Development

#### Inspection Method

Question 18 on our questionnaire
surveyed the inspection technique patients
took during the diagnosis process while Question 19 on our questionnaire
surveyed the treatment methods patients adapted. According to the data
obtained from the questionnaire, which is summarized here in a pie chart, as
shown in Figure 5, the majority of our respondents
selected general breast
inspection (38%), followed by breast mammogram (22%), molybdenum target
mammogram (14%), tissue biopsy inspection (10%), and blood test (6%). Each
of the rest inspection methods is selected by less than 5% of the crowd. Due
to our limited sample size, we only regard those higher than 5% as
frequently chosen methods.

![Figure 5. Pie Chart of Inspection Methods](/archive/model4/Figure5.png)

Figure 5. Pie Chart of Inspection Methods

Many respondents took more than one
type of inspection, here we count the times each inspection
method was taken. The crowd here only consists of those who
are suffering from or have suffered from breast cancer.
Other respondents are not taken into account for
irrelevance.

#### Treatment Method

We describe the effectiveness of the treatment method by both absolute
measurements and relative measurements to avoid unintended intuition from
data, i.e., we take the selection count and phi coefficient both into
account. For the i-th respondent, we label them as shown in Table 9.

<table><thead><tr><th><b>Number</b></th><th><b>Treatment</b></th><th><b>Notation</b></th></tr></thead><tbody><tr><th> 1 </th><td> Drugs </td><td><math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>i</mi><mn>1</mn></mrow></msub></mrow></semantics></math></td></tr><tr><th> 2 </th><td> Resection Operation </td><td><math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>i</mi><mn>2</mn></mrow></msub></mrow></semantics></math></td></tr><tr><th> 3 </th><td> Laser Therapy </td><td><math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>i</mi><mn>3</mn></mrow></msub></mrow></semantics></math></td></tr><tr><th> 4 </th><td> Chemotherapy </td><td><math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>i</mi><mn>4</mn></mrow></msub></mrow></semantics></math></td></tr><tr><th> 5 </th><td> Radiotherapy </td><td><math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>i</mi><mn>5</mn></mrow></msub></mrow></semantics></math></td></tr><tr><th> 6 </th><td> Endocrine Therapy </td><td><math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>i</mi><mn>6</mn></mrow></msub></mrow></semantics></math></td></tr><tr><th> 7 </th><td> Targeted Therapy </td><td><math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>i</mi><mn>7</mn></mrow></msub></mrow></semantics></math></td></tr><tr><th> 8 </th><td> Self-healing </td><td><math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>i</mi><mn>8</mn></mrow></msub></mrow></semantics></math></td></tr></tbody></table>

Table 9. The
treatment methods surveyed.

<math><semantics><mrow><msub><mi>T</mi><mrow><mi>i</mi><mn>9</mn></mrow></msub></mrow></semantics></math>
for other treatment methods, which are surveyed in
our questionnaire in the form of blank-filling.

Since there are multiple choices of treatment methods, we simplify the cases
by dividing each respondent’s choice into multiple binary choices, which is
whether a respondent selected a certain treatment method. Using the similar
approach we proposed in Section 2, we regard the
selection of each treatment
method independently. We use <math><semantics><mrow><msub><mi>C</mi><mi>i</mi></msub></mrow></semantics></math>
to represent the cure status of the i-th
respondent, 1 for cured, 0 for still suffering from the disease. We measure
the association between cure status and the treatment measures selected
using the phi coefficient. The result is depicted in Table
10. For the whole
data content, please see Appendix B.

<table><thead><tr><th><b>Treatment</b></th><th><math><semantics><mrow><msub><mi>T</mi><mi>1</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>T</mi><mi>2</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>T</mi><mi>3</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>T</mi><mi>4</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>T</mi><mi>5</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>T</mi><mi>6</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>T</mi><mi>7</mi></msub></mrow></semantics></math></th><th><math><semantics><mrow><msub><mi>T</mi><mi>8</mi></msub></mrow></semantics></math></th></tr></thead><tbody><tr><th> Select Count </th><td> 26 </td><td> 11 </td><td> 0 </td><td> 1 </td><td> 1 </td><td> 2 </td><td> 0 </td><td> 18 </td></tr><tr><th> Phi Coefficient </th><td> 0.138 </td><td> 0.506 </td><td> None </td><td> -0.078 </td><td> 0.137 </td><td> 0.000 </td><td> None </td><td> -0.236 </td></tr></tbody></table>

Table 10. Phi
Coefficient Table for Treatment Methods and Cure Status.

We notice that the 3rd and 7th treatment methods are selected by none, their
phi coefficients are labeled as none, thus we discard them in the later
discussion. Also, we eliminate chemotherapy (4th), radiotherapy (5th), and
endocrine therapy (6th) because their selection count is less than 5. If
they are included, the result would be biased. Of all the other 3 treatment
methods we surveyed, the drug is selected by the majority and the following
are self-healing, then resection operation. Of note, in drug selection,
Chinese traditional medicine is under debate because though it exhibits
medical effect, its mechanism is still unclear and requires further
investigation.(*87*) When we focus on the correlation
between treatment method selection and cure status, we can see that even
though the drug is selected by the most, it is less related to cure status
than resection operation. Self-healing’s phi coefficient is -0.236, which
indicates a weak negative correlation. By further observation of data, the
cured respondents usually use combined treatment methods, such as resection
operation combined with medication.

### Guideline for Breast cancer

Summarizing the factors verified in Section 2, we give
some suggestions that
if followed, one can definitely benefit in daily life in column A. The
results collected from our questionnaire regarding the symptoms are listed
in column B. Based on literature reviews and our data, we provide inspection
methods and treatment methods in columns C and D. We hope this guideline can
raise more awareness and provide an epidemiological perspective at the same
time to those who are willing to know more about breast cancer. The whole
guideline can be found in Appendix C.

## Resources

### Resources for Cancer Epidemiology

During our literature review and analysis, we find several databases that
are of significant use. We here list them in Table 11.

<table><thead><tr><th><b>Institute</b></th></tr></thead><tbody><tr><th><a href="https://www.hsls.pitt.edu/obrc/">Health Sciences Library System</a></th></tr><tr><th><a href="https://gco.iarc.fr/projects#datavisualization">International Agency for Research on Cancer</a></th></tr><tr><th><a href="https://www.cancer.org/">American Cancer Society</a></th></tr><tr><th><a href="https://www.cdc.gov/cancer/breast/statistics/index.htm">CDC</a></th></tr><tr><th><a href="https://ghdx.healthdata.org/series/china-national-central-cancer-registry">China National Central Cancer Registry</a></th></tr><tr><th><a href="https://www.wcrf.org/cancer-trends/breast-cancer-statistics/">World Cancer Research Fund International</a></th></tr><tr><th>Cancer Incidence in Five Continents (IARC)</th></tr><tr><th><a href="https://www.cancer.gov/publications/pdq">Physician Data Query</a></th></tr></tbody></table>

Table 11. The
Websites Related to Cancer Epidemiology.

The databases we mentioned here are mostly related to epidemiological
research, while biomedical data are insufficient. To obtain more biomedical
or biological data on breast cancer, please refer to the citations here.(*88*, *89*)

Moreover, respecting epidemiological statistics, we highly recommend the
software named Epi info developed by CDC, which can be found on the website
we cite here.(*90*) *Jointpoint Trend Analysis
Software* for trend analysis is also worth exploring.(*91*)

### Resources for Patients

For those who are unfortunately suffering from breast cancer, we summarized
the sites and associations from our questionnaire and the internet where one
can apply for aid and reach out for help. The detailed information is listed
in Table 12 below.

<table><thead><tr><th><b>Institute</b></th></tr></thead><tbody><tr><th><a href="https://www.nationalbreastcancer.org/">National Breast Cancer Foundation</a></th></tr><tr><th><a href="https://www.bcf.org.sg/">Breast Cancer Foundation</a></th></tr><tr><th><a href="https://www.cancersupportcommunity.org/breast-cancer">Cancer Support Community</a></th></tr><tr><th><a href="https://www.cancercare.org/diagnosis/breast_cancer">Cancer Care</a></th></tr><tr><th><a href="https://tnbcfoundation.org/">TNBC Foundation</a></th></tr><tr><th><a href="https://breastcancernow.org/">Breast Cancer Now</a></th></tr><tr><th><a href="https://www.cdc.gov/cancer/nbccedp/">NBCCEDP</a></th></tr><tr><th><a href="https://www.nationalbreastcancer.org/national-mammography-program">National Mammography Program</a></th></tr></tbody></table>

Table 12. The
Websites Related to Cancer.

To reach out for local support, please consult local professionals.

## Conclusions

In this study, we conducted an epidemiology survey of breast cancer using
online questionnaires. From the data collected, we established two major
risk factors in correlation with breast cancer: behavioral factors and
reproductive factors. Behavioral factors include the habit of staying up,
smoking, unhealthy diet, alcohol drinking, while reproductive factors
include age, times of giving labor, the period of time for breastfeeding,
and times of pregnancy termination. During our analysis of the association
among factors with the <math><semantics><mi>ϕ</mi></semantics></math>
coefficient and amended Pearson coefficient <math><semantics><mrow><msub><mi>ϕ</mi><mi>K</mi></msub></mrow></semantics></math>, we
find that the habit of staying up is moderately correlated with having an
unhealthy diet with <math><semantics><mi>ϕ</mi></semantics></math>
=0.398, and the habit of smoking is weakly correlated
with drinking alcohol with <math><semantics><mi>ϕ</mi></semantics></math>
=0.293, and smoking is weakly correlated with
the male gender with <math><semantics><mi>ϕ</mi></semantics></math>
=-0.281. Using principal component analysis, we
combined several associated variables. Finally, using logistic regression,
the estimated accuracy of our model reached 93.50%. By Kaiser-Meyer-Olkin
test and Bartlett test, we justified our result.

The most frequently reported symptoms of breast cancer are a lump or
thickening in/near the breast or in the underarm area and irregular
menstruation, anxious or depressed feeling. The majority of our respondents
selected general breast inspection and breast mammogram for inspection,
respectively, resection operation, and drugs for treatment. According to the
results obtained, we give a guideline including life habit recommendation,
symptoms for self-examine, inspection method recommendation, and treatment
method recommendation. Along the research process, we documented our data
and resources, which can be found in Appendix 2 and Section 4.

## Acknowledgments

**Submit:** The manuscript is prepared for iGEM2022, in which our team is
disqualified.

**Author contributions:** Conceptualization, Ruotao Yu,
Shengqi Liu, Yichen Wang; draft preparation, Ruotao Yu, Shengqi Liu, Qianhui
Li, Jiarui
Chen; writing, review, and editing, Ruotao Yu, Shengqi Liu, Qianhui Li,
Jiarui Chen; code and Figure: Shengqi Liu, Ruotao Yu; Guideline,
Jiarui Chen.

**Competing interests:** no competing
interests.

**Data and materials availability:** All data
needed to evaluate the conclusions in the paper are present in the
paper
and/or the Supplementary Materials.

## References

1. Britannica, T. E. of E. (2022). https://www.britannica.com/science/breast-cancer . Encyclopedia Britannica.
2. Weinberg, R. A., & Hanahan, D. (2000). The hallmarks of cancer. Cell , 100 (1), 57–70.
3. Campbell, J. B. (2002). Breast cancer-race, ethnicity, and survival: A literature review. Breast Cancer Research and Treatment , 74 (2), 187–192. https://doi.org/10.1023/A:1016178415129
4. McPherson, K., Steel, C. M., & Dixon, J. M. (2000). ABC of breast diseases: Breast cancer - Epidemiology, risk factors, and genetics. In British Medical Journal (Vol. 321, Issue 7261, pp. 624–628). https://doi.org/10.1136/bmj.321.7261.624
5. Kukasiewicz, S., Czeczelewski, M., Forma, A., Baj, J., Sitarz, R., & Stanisławek, A. (2021). Breast cancer—epidemiology, risk factors, classification, prognostic markers, and current treatment strategies—An updated review. In Cancers (Vol. 13, Issue 17, pp. 1–30). https://doi.org/10.3390/cancers13174287
6. Verma, R., Bowen, R. L., Slater, S. E., Mihaimeed, F., & Jones, J. L. (2012). Pathological and epidemiological factors associated with advanced stage at diagnosis of breast cancer. In British Medical Bulletin (Vol. 103, Issue 1, pp. 129–145). https://doi.org/10.1093/bmb/lds018
7. Mandell, J. B. (2005). Bathsheba’s breast Women, cancer & history. In Journal of Clinical Investigation (Vol. 115, Issue 6, p. 1397). https://doi.org/10.1172/JCI25456
8. Teunissen, S. C. C. M., Wesker, W., Kruitwagen, C., de Haes, H. C. J. M., Voest, E. E., & de Graeff, A. (2007). Symptom Prevalence in Patients with Incurable Cancer: A Systematic Review. Journal of Pain and Symptom Management , 34 (1), 94–104. https://doi.org/10.1016/j.jpainsymman.2006.10.015
9. Shah, R., Rosso, K., & David Nathanson, S. (2014). Pathogenesis, prevention, diagnosis and treatment of breast cancer. World Journal of Clinical Oncology , 5 (3), 283–298. https://doi.org/10.5306/wjco.v5.i3.283
10. American Cancer Society. (2021). cancer . https://www.cancer.org/cancer/breast-cancer/screening-tests-and-early-detection/breast-cancer-signs-and-symptoms.html#references
11. Singer, A. E., Meeker, D., Teno, J. M., Lunney, J. R., Lorenz, K. a, Monica, S., Geffen, D., Angeles, L., Monica, S., Island, R., Illness, A., Nurses, P., & Angeles, L. (2015). Symptom trends in the last year of life. Annals of Internal Medicine , 162 (3), 175–183. https://doi.org/10.7326/M13-1609.Symptom
12. Forsyth, A. W., Barzilay, R., Hughes, K. S., Lui, D., Lorenz, K. A., Enzinger, A., Tulsky, J. A., & Lindvall, C. (2018). Machine Learning Methods to Extract Documentation of Breast Cancer Symptoms From Electronic Health Records. Journal of Pain and Symptom Management , 55 (6), 1492–1499. https://doi.org/10.1016/j.jpainsymman.2018.02.016
13. Szlosek, D. A., & Ferretti, J. M. (2016). Using Machine Learning and Natural Language Processing Algorithms to Automate the Evaluation of Clinical Decision Support in Electronic Medical Record Systems. EGEMs (Generating Evidence & Methods to Improve Patient Outcomes) , 4 (3), 5. https://doi.org/10.13063/2327-9214.1222
14. Brent, R. P. (1973). Powell’s Algorithm. In Algorithms for minimization without derivatives .
15. Carrell, D. S., Halgrim, S., Tran, D. T., Buist, D. S. M., Chubak, J., Chapman, W. W., & Savova, G. (2014). Using natural language processing to improve efficiency of manual chart abstraction in research: The case of breast cancer recurrence. American Journal of Epidemiology , 179 (6), 749–758. https://doi.org/10.1093/aje/kwt441
16. Rajkomar, A., Dean, J., & Kohane, I. (2019). Machine Learning in Medicine. New England Journal of Medicine , 380 (14), 1347–1358. https://doi.org/10.1056/nejmra1814259
17. Greaves, M., & Hughes, W. (2018). Cancer cell transmission via the placenta. Evolution, Medicine, and Public Health , 2018 (1), 106–115. https://doi.org/10.1093/emph/eoy011
18. Schiffman, M., Castle, P. E., Jeronimo, J., Rodriguez, A. C., & Wacholder, S. (2007). Human papillomavirus and cervical cancer. The Lancet , 370 (9590), 890–907. https://doi.org/10.1016/S0140-6736(07)61416-0
19. DeVita , Lawrence, Theodore S., Rosenberg, Steven A., V. T. (2008). DeVita, Hellman, and Rosenberg’s cancer : principles & practice of oncology . Wolters Kluwer/Lippincott Williams & Wilkins.
20. Greig, J. M., & Ellis, C. J. (2008). Biological Agents. Occupational Hygiene, Third Edition , 100 , 344–359. https://doi.org/10.1002/9780470755075.ch23
21. Shiovitz, S., & Korde, L. A. (2015). Genetics of breast cancer: A topic in evolution. Annals of Oncology , 26 (7), 1291–1299. https://doi.org/10.1093/annonc/mdv022
22. Hoskins, L. M., Roy, K., Peters, J. A., Loud, J. T., & Greene, M. H. (2008). Disclosure of Positive BRCA1/2-Mutation Status in Young Couples: The Journey From Uncertainty to Bonding Through Partner Support. Families, Systems & Health : The Journal of Collaborative Family Healthcare , 26 (3), 296–316. https://doi.org/10.1037/a0012914
23. Thompson, D., Easton, D. F., & Consortium, the B. C. L. (2002). Cancer Incidence in BRCA1 Mutation Carriers. JNCI: Journal of the National Cancer Institute , 94 (18), 1358–1365. https://doi.org/10.1093/jnci/94.18.1358
24. Jonker, M. A., Jacobi, C. E., Hoogendoorn, W. E., Nagelkerke, N. J. D., de Bock, G. H., & van Houwelingen, J. C. (2003). Modeling Familial Clustered Breast Cancer Using Published Data. Cancer Epidemiology, Biomarkers & Prevention , 12 (12), 1479–1485.
25. Mcpherson, K., Steel, C. M., & Dixon, J. M. (2000). Breast cancer — epidemiology , risk factors , and genetics Risk factors for breast cancer. Mortality , 321 (September).
26. Smetherman, D. H. (2013). Screening, Imaging, and Image-Guided Biopsy Techniques for Breast Cancer. Surgical Clinics of North America , 93 (2), 309–327. https://doi.org/10.1016/j.suc.2013.01.004
27. Anupama, P., Rakesh, G., Jithin, S., Lekshmi, G., Manju, B. K., & Basheer, B. (2019). Design of a highly accurate data acquisition device for thermal imaging based early detection of breast cancer. IEEE Region 10 Annual International Conference, Proceedings/TENCON , 2019-Octob , 2439–2443. https://doi.org/10.1109/TENCON.2019.8929300
28. Zhao, Q., Zhang, J., Wang, R., & Cong, W. (2008). Use of a thermocouple for malignant tumor detection. IEEE Engineering in Medicine and Biology Magazine , 27 (1), 64–66. https://doi.org/10.1109/MEMB.2007.913292
29. Arcarisi, L., di Pietro, L., Carbonaro, N., Tognetti, A., Ahluwalia, A., & de Maria, C. (2019). Palpreast-A new wearable device for breast self-examination. Applied Sciences (Switzerland) , 9 (3). https://doi.org/10.3390/app9030381
30. Pardo, A., Streeter, S. S., Maloney, B. W., Gutierrez-Gutierrez, J. A., McClatchy, D. M., Wells, W. A., Paulsen, K. D., Lopez-Higuera, J. M., Pogue, B. W., & Conde, O. M. (2021). Modeling and Synthesis of Breast Cancer Optical Property Signatures with Generative Models. IEEE Transactions on Medical Imaging , 40 (6), 1687–1701. https://doi.org/10.1109/TMI.2021.3064464
31. Yun, X., Johnston, R. H., & Fear, E. C. (2004). Radar-based microwave Imaging for breast cancer detection: Tumor sensing with cross-polarized reflections. IEEE Antennas and Propagation Society, AP-S International Symposium (Digest) , 3 , 2432–2435. https://doi.org/10.1109/aps.2004.1331864
32. Mashekova, A., Zhao, Y., Ng, E. Y. K., Zarikas, V., Fok, S. C., & Mukhmetov, O. (2022). Early detection of the breast cancer using infrared technology – A comprehensive review. Thermal Science and Engineering Progress , 27 , 101142. https://doi.org/10.1016/j.tsep.2021.101142
33. Cherepenin, V., Cherepenin, V., Karpov, a, Karpov, a, Korjenevsky, a, Korjenevsky, a, Kornienko, V., Kornienko, V., Mazaletskaya, a, Mazaletskaya, a, Mazourov, D., Mazourov, D., Meister, D., & Meister, D. (2001). A 3D electrical impedance tomography (EIT) system for breast cancer detection. Physiological Measurement , 22 (1), 9–18. http://www.ncbi.nlm.nih.gov/pubmed/11236894
34. Ng, E. Y. K., Vinitha Sree, S., Ng, K. H., & Kaw, G. (2008). The use of tissue electrical characteristics for breast cancer detection: A perspective review. Technology in Cancer Research and Treatment , 7 (4), 295–308. https://doi.org/10.1177/153303460800700404
35. Rao, A. P., Bokde, N., & Sinha, S. (2020). Photoacoustic imaging for management of breast cancer: A literature review and future perspectives. Applied Sciences (Switzerland) , 10 (3). https://doi.org/10.3390/app10030767
36. Nyayapathi, N., & Xia, J. (2019). Photoacoustic imaging of breast cancer: a mini review of system design and image features. Journal of Biomedical Optics , 24 (12), 1. https://doi.org/10.1117/1.jbo.24.12.121911
37. Mallidi, S., Luke, G. P., & Emelianov, S. (2011). Photoacoustic imaging in cancer detection, diagnosis, and treatment guidance. Trends in Biotechnology , 29 (5), 213–221. https://doi.org/https://doi.org/10.1016/j.tibtech.2011.01.006
38. Benichou, J., Gail, M. H., & Mulvihill, J. J. (1996). Graphs to estimate an individualized risk of breast cancer. Journal of Clinical Oncology : Official Journal of the American Society of Clinical Oncology , 14 (1), 103–110. https://doi.org/10.1200/JCO.1996.14.1.103
39. Gail, M. H., Brinton, L. A., Byar, D. P., Corle, D. K., Green, S. B., Schairer, C., & Mulvihill, J. J. (1989). Projecting individualized probabilities of developing breast cancer for white females who are being examined annually. Journal of the National Cancer Institute , 81 (24), 1879–1886. https://doi.org/10.1093/jnci/81.24.1879
40. Yang, Q., Chen, J., Li, H.-J., Yu, M., Tian, C.-X., & Lü, Q. (2011). [Clinical features and prognosis analysis of different breast cancer molecular subtypes]. Zhonghua zhong liu za zhi [Chinese journal of oncology] , 33 (1), 42–46.
41. Sørlie, T., Perou, C. M., Tibshirani, R., Aas, T., Geisler, S., Johnsen, H., Hastie, T., Eisen, M. B., van de Rijn, M., Jeffrey, S. S., Thorsen, T., Quist, H., Matese, J. C., Brown, P. O., Botstein, D., Lønning, P. E., & Børresen-Dale, A. L. (2001). Gene expression patterns of breast carcinomas distinguish tumor subclasses with clinical implications. Proceedings of the National Academy of Sciences of the United States of America , 98 (19), 10869–10874. https://doi.org/10.1073/pnas.191367098
42. Alizadeh, A. A., Elsen, M. B., Davis, R. E., Ma, C. L., Lossos, I. S., Rosenwald, A., Boldrick, J. C., Sabet, H., Tran, T., Yu, X., Powell, J. I., Yang, L., Marü, G. E., Moore, T., Hudson, J., Lu, L., Lewis, D. B., Tibshirani, R., Sherlock, G., … Staudt, L. M. (2000). Distinct types of diffuse large B-cell lymphoma identified by gene expression profiling. Nature , 403 (6769), 503–511. https://doi.org/10.1038/35000501
43. Waks, A. G., & Winer, E. P. (2019). Breast Cancer Treatment: A Review. JAMA - Journal of the American Medical Association , 321 (3), 288–300. https://doi.org/10.1001/jama.2018.19323
44. Dawood, S., Hu, R., Homes, M. D., Collins, L. C., Schnitt, S. J., Connolly, J., Colditz, G. A., & Tamimi, R. M. (2011). Defining breast cancer prognosis based on molecular phenotypes: results from a large cohort study. Breast Cancer Research and Treatment , 126 (1), 185–192. https://doi.org/10.1007/s10549-010-1113-7
45. Weigel, M. T., & Dowsett, M. (2010). Current and emerging biomarkers in breast cancer: prognosis and prediction. Endocrine-Related Cancer , 17 (4), R245–R262. https://doi.org/10.1677/ERC-10-0136
46. Wang, D.-Y., Jiang, Z., Ben-David, Y., Woodgett, J. R., & Zacksenhaus, E. (2019). Molecular stratification within triple-negative breast cancer subtypes. Scientific Reports , 9 (1), 19107. https://doi.org/10.1038/s41598-019-55710-w
47. Russnes, H. G., Lingjærde, O. C., Børresen-Dale, A.-L., & Caldas, C. (2017). Breast Cancer Molecular Stratification: From Intrinsic Subtypes to Integrative Clusters. The American Journal of Pathology , 187 (10), 2152–2162. https://doi.org/https://doi.org/10.1016/j.ajpath.2017.04.022
48. Kelsey, J. L. (1993). Breast cancer epidemiology: Summary and future directions. Epidemiologic Reviews , 15 (1), 256–263. https://doi.org/10.1093/oxfordjournals.epirev.a036112
49. Block, W. D., & Muradali, D. (2013). Breast cancer in men. Cmaj , 185 (14), 1247. https://doi.org/10.1503/cmaj.122056
50. Lin, F. R., Niparko, J. K., & Ferrucci, and L. (2013). Social networks, social support and burden in relationships, and mortality after breast cancer diagnosis in the Life After Breast Cancer Epidemiology (LACE) Study. Breast Cancer Res Treat , 23 (1), 1–7. https://doi.org/10.1007/s10549-012-2253-8
51. Scott, J., & Huskisson, E. C. (1979). Accuracy of subjective measurements made with or without previous scores: an important source of error in serial measurement of subjective states. Annals of the Rheumatic Diseases , 38 (6), 558–559. https://doi.org/10.1136/ard.38.6.558
52. Bertrand, M., & Mullainathan, S. (2001). Do People Mean What They Say? Implications for Subjective Survey Data. The American Economic Review , 91 (2), 67–72. http://www.jstor.org/stable/2677735
53. Services, H., Control, D., & Cdc, P. (2012). Principles of Epidemiology in Public Health Practice (Issue May).
54. Schober, P., & Schwarte, L. A. (2018). Correlation coefficients: Appropriate use and interpretation. Anesthesia and Analgesia , 126 (5), 1763–1768. https://doi.org/10.1213/ANE.0000000000002864
55. Janse, R. J., Hoekstra, T., Jager, K. J., Zoccali, C., Tripepi, G., Dekker, F. W., & van Diepen, M. (2021). Conducting correlation analysis: important limitations and pitfalls. Clinical Kidney Journal , 14 (11), 2332–2337. https://doi.org/10.1093/ckj/sfab085
56. Yule, G. U. (1912). On the Methods of Measuring Association Between Two Attributes. Society , 75 (6), 579–652.
57. Pearson, K. (1900). On the criterion that a given system of deviations from the probable in the case of a correlated system of variables. In Philosophical Magazine (Vol. 50, Issue 302, pp. 157–175). https://sci-hub.tw/10.1080/14786440009463897
58. Boughorbel, S., Jarray, F., & El-anbari, M. (2017). Optimal classifier for imbalanced data using Matthews Correlation Coefficient metric . 1–17.
59. David, F. N., & Cramer, H. (1947). Mathematical Methods of Statistics. Biometrika , 34 (3/4), 374. https://doi.org/10.2307/2332454
60. Baak, M., Koopman, R., Snoek, H., & Klous, S. (2020). A new correlation coefficient between categorical, ordinal and interval variables with Pearson characteristics. Computational Statistics and Data Analysis , 152 . https://doi.org/10.1016/j.csda.2020.107043
61. https://github.com/KaveIO/PhiK/blob/master/phik/notebooks/phik_tutorial_spark.ipynb . (n.d.).
62. Pearson, K. (1901). On lines and planes of closest fit to systems of points in space. The London, Edinburgh, and Dublin Philosophical Magazine and Journal of Science , 2 (11), 559–572. https://doi.org/10.1080/14786440109462720
63. Jolliffe, I. (2005). Principal Component Analysis. In Encyclopedia of Statistics in Behavioral Science . https://doi.org/https://doi.org/10.1002/0470013192.bsa501
64. Ledesma, R. D., Valero-Mora, P., & Macbeth, G. (2015). The Scree Test and the Number of Factors: a Dynamic Graphics Approach. The Spanish Journal of Psychology , 18 , E11. https://doi.org/DOI: 10.1017/sjp.2015.13
65. Hill, A. (1965). President’ s Address The Environment and Disease: Association or causation? Proc R Soc Med , 58 , 295–300.
66. Fredricks, D. N., & Relman, D. A. (1996). Sequence-based identification of microbial pathogens: A reconsideration of Koch’s postulates. Clinical Microbiology Reviews , 9 (1), 18–33. https://doi.org/10.1128/cmr.9.1.18-33.1996
67. Cos, S., & Sánchez-Barceló, E. J. (2000). Melatonin and Mammary Pathological Growth. Frontiers in Neuroendocrinology , 21 (2), 133–170. https://doi.org/https://doi.org/10.1006/frne.1999.0194
68. Megdal, S. P., Kroenke, C. H., Laden, F., Pukkala, E., & Schernhammer, E. S. (2005). Night work and breast cancer risk: A systematic review and meta-analysis. European Journal of Cancer , 41 (13), 2023–2032. https://doi.org/https://doi.org/10.1016/j.ejca.2005.05.010
69. Viswanathan, A. N., & Schernhammer, E. S. (2009). Circulating melatonin and the risk of breast and endometrial cancer in women. Cancer Letters , 281 (1), 1–7. https://doi.org/https://doi.org/10.1016/j.canlet.2008.11.002
70. Wu, A. H., Stanczyk, F. Z., Wang, R., Koh, W.-P., Yuan, J.-M., & Yu, M. C. (2013). Sleep duration, spot urinary 6-sulfatoxymelatonin levels and risk of breast cancer among Chinese women in Singapore. International Journal of Cancer , 132 (4), 891–896. https://doi.org/https://doi.org/10.1002/ijc.27653
71. Tremellen, K. (2019). Chapter 3.5 - Treatment of Sperm Oxidative Stress: A Collaborative Approach Between Clinician and Embryologist (R. Henkel, L. Samanta, & A. B. T.-O. Agarwal Antioxidants and Impact of the Oxidative Status in Male Reproduction, Eds.; pp. 225–235). Academic Press. https://doi.org/https://doi.org/10.1016/B978-0-12-812501-4.00021-3
72. Hsieh, C.-C., Trichopoulos, D., Katsouyanni, K., & Yuasa, S. (1990). Age at menarche, age at menopause, height and obesity as risk factors for breast cancer: Associations and interactions in an international case-control study. International Journal of Cancer , 46 (5), 796–800. https://doi.org/https://doi.org/10.1002/ijc.2910460508
73. Farvid, M. S., Chen, W. Y., Michels, K. B., Cho, E., Willett, W. C., & Eliassen, A. H. (2016). Fruit and vegetable consumption in adolescence and early adulthood and risk of breast cancer: population based cohort study. BMJ , 353 , i2343. https://doi.org/10.1136/bmj.i2343
74. Baer, H. J., Tworoger, S. S., Hankinson, S. E., & Willett, W. C. (2010). Body Fatness at Young Ages and Risk of Breast Cancer Throughout Life. American Journal of Epidemiology , 171 (11), 1183–1194. https://doi.org/10.1093/aje/kwq045
75. Park, H. A., Neumeyer, S., Michailidou, K., Bolla, M. K., Wang, Q., Dennis, J., Ahearn, T. U., Andrulis, I. L., Anton-Culver, H., Antonenkova, N. N., Arndt, V., Aronson, K. J., Augustinsson, A., Baten, A., Beane Freeman, L. E., Becher, H., Beckmann, M. W., Behrens, S., Benitez, J., … Investigators, kConFab. (2021). Mendelian randomisation study of smoking exposure in relation to breast cancer risk. British Journal of Cancer , 125 (8), 1135–1145. https://doi.org/10.1038/s41416-021-01432-8
76. Jones, M. E., Schoemaker, M. J., Wright, L. B., Ashworth, A., & Swerdlow, A. J. (2017). Smoking and risk of breast cancer in the Generations Study cohort. Breast Cancer Research , 19 (1), 118. https://doi.org/10.1186/s13058-017-0908-4
77. Tyagi, A., Sharma, S., Wu, K., Wu, S.-Y., Xing, F., Liu, Y., Zhao, D., Deshpande, R. P., D’Agostino, R. B., & Watabe, K. (2021). Nicotine promotes breast cancer metastasis by stimulating N2 neutrophils and generating pre-metastatic niche in lung. Nature Communications , 12 (1), 474. https://doi.org/10.1038/s41467-020-20733-9
78. LoConte, N. K., Brewster, A. M., Kaur, J. S., Merrill, J. K., & Alberg, A. J. (2017). Alcohol and Cancer: A Statement of the American Society of Clinical Oncology. Journal of Clinical Oncology , 36 (1), 83–93. https://doi.org/10.1200/JCO.2017.76.1155
79. Key, J., Hodgson, S., Omar, R. Z., Jensen, T. K., Thompson, S. G., Boobis, A. R., Davies, D. S., & Elliott, P. (2006). Meta-analysis of Studies of Alcohol and Breast Cancer with Consideration of the Methodological Issues. Cancer Causes & Control , 17 (6), 759–770. https://doi.org/10.1007/s10552-006-0011-0
80. Łukasiewicz, S., Czeczelewski, M., Forma, A., Baj, J., Sitarz, R., & Stanisławek, A. (2021). Breast Cancer—Epidemiology, Risk Factors, Classification, Prognostic Markers, and Current Treatment Strategies—An Updated Review. Cancers , 13 (17), 4287.
81. Kelsey, J. L., Gammon, M. D., & John, E. M. (1993). Reproductive factors and breast cancer. Epidemiologic Reviews , 15 (1), 36–47. https://doi.org/10.1093/oxfordjournals.epirev.a036115
82. Lash, T. L., & Fink, A. K. (2004). Null association between pregnancy termination and breast cancer in a registry-based study of parous women. International Journal of Cancer , 110 (3), 443–448. https://doi.org/https://doi.org/10.1002/ijc.20136
83. Breast cancer and abortion: collaborative reanalysis of data from 53 epidemiological studies, including 83 000 women with breast cancer from 16 countries. (2004). The Lancet , 363 (9414), 1007–1016. https://doi.org/https://doi.org/10.1016/S0140-6736(04)15835-2
84. Bartlett, M. S. (1937). Properties of Sufficiency and Statistical Tests. Proceedings of the Royal Society of London. Series A, Mathematical and Physical Sciences , 160 (901), 268–282. http://www.jstor.org/stable/96803
85. Kaiser, H. F., & Rice, J. (1974). Little Jiffy, Mark Iv. Educational and Psychological Measurement , 34 (1), 111–117. https://doi.org/10.1177/001316447403400115
86. Dziuban, C. D., & Shirkey, E. C. (1974). When is a correlation matrix appropriate for factor analysis? Some decision rules. Psychological Bulletin , 81 (6), 358–361. https://doi.org/10.1037/h0036316
87. Cui, Y., Shu, X. O., Gao, Y., Wen, W., Ruan, Z. X., Jin, F., & Zheng, W. (2004). Use of complementary and alternative medicine by Chinese women with breast cancer. Breast Cancer Research and Treatment , 85 (3), 263–270. https://doi.org/10.1023/B:BREA.0000025422.26148.8d
88. Chowdhury, S., & Chakraborty, P. pratim. (2017). Universal health coverage ‑ There is more to it than meets the eye. Journal of Family Medicine and Primary Care , 6 (2), 169–170. https://doi.org/10.4103/jfmpc.jfmpc
89. Clare, S. E., & Shaw, P. L. (2016). “Big data” for breast cancer: Where to look and what you will find. Npj Breast Cancer , 2 (1), 1–5. https://doi.org/10.1038/npjbcancer.2016.31
90. CDC. (n.d.). https://www.cdc.gov/epiinfo/index.html .
91. Regression, J. (n.d.). https://surveillance.cancer.gov/joinpoint/ .
