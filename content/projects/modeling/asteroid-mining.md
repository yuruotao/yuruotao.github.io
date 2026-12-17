---
title: UNSRO and Global Equity in Asteroid Mining
category: COMAP
order: 2
summary: How could resource governance and sustainability measures guide the distribution of benefits from asteroid mining?
zh:
  title: 小行星采矿与全球公平
year: 2022
---

## Downloads

- [Certificate · PDF](/archive/model2/2022comap.pdf)
- [Code and data · RAR](/archive/model2/COMAP2022F.rar)

## Abstract

Along with the rapid growth both in world population and STEM fields,
the invisible pressure that the earth withstands escalates. The conflict
between demanding more resources and damaging the ecosystem can no
longer be neglected. However, collecting mineral resources from
extraterrestrial objects, particularly asteroids, is a promising vision.

Different from the diverse mining industry regulations and structures in
each country, not a single nation can claim ownership of any celestial
bodies in outer space. Hence, like other commonpool resources, the
global equity problem in resource distribution of asteroid mining
remains unsolved. The metrics to assess the global equity level and
concomitant policy formation methods are of substantial importance.

At first, we establish a set of global equity metrics, assess global
equity through two dimensions: Resource Governance (RG) and
Sustainability Impact (ST). For each dimension, there are multiple
indicators. DT, PI, FM, AO for Resource Governance dimension and EI, SI,
PP for Sustainability Impact dimension.

Furthermore, we selected seven representative nations in Africa to
conduct a regional analysis, including the Democratic Republic of Congo,
Ghana. Nigeria, Senegal, Tanzania, Tunisia, and Uganda. Based on their
data sets matching our indicators, we applied Bayesian Estimation
combining the Best-Worst method to determine each indicator's weight. In
the RG dimension, DT weights the most, the three other indicators have
no significant difference. In the ST dimension, PP, SI, EI are in a
decreasing sequence.

Concomitantly, we make policy suggestions in response to each
indicator's weight: in the RG dimension, the data transparency should
have no disclosure, effective risk management should be conducted. In
the ST dimension, the rule of procedure should be enforced, labor
forces' well-being should be fully considered, and possible space
pollution should be prevented.

Finally, we discuss some possible fields where our model may be
applicable, such as satellite orbit shells' allocation and deep-sea
resource distribution.

**Keywords: Game Theory, Common-pool Resource, Bayesian Estimation,
Best-Worst Method, Equity Theory**

## Introduction

### Problem Background

The development of human society requires a steady input of resources, which
brought the mining industry into existence. However, excessive mining
activities have impinged negative impacts on our environment. Major
environmental impacts include water accessibility and quality,air quality,
land disturbance, waste generation, biodiversity loss, nuisance and
disturbance according to the conducted CSIR-Central Institute of Mining and
Fuel Research.(*1*) A reasonable thought is to find
alternative resources, which introduced the possibility of asteroid mining,
for Near-Earth Asteroids (NEA) may contain enough volatile and high-value
minerals to make the mining process economically feasible and worthy.(*2*) Even
though this idea is inspiring, we still have many problems ahead, and global
equity is among them as a major political
problem.

Of note, while we are still on earth, global equity has been debated in
many different contexts. In mining, rare resources, such as rare earth,
sometimes become political tools, when countries restrict access to them
to get their way.(*3*) Even though asteroid mining may
bring abundance in mineral resources, it's still dispensable to address
the global equity problem, to avoid problems unforeseen.

In modern ages, the ranking of a university is no longer the only
criterion
for assessment. The outbreak of the covid-19 pandemic has exposed the
inequity and deficits greatly emphasizing the need for a healthier and
more
sustainable pattern for the assessment of the whole education system.
Especially, in this context, the higher education system.

### Literature Review

Equity is a thoroughly studied topic in social science, which covers a wide
range including gender equity, education equity, financial equity et
cetera.(*4*)
In this essay, we mainly focus on global equity at the allocation of natural
resources, i.e., the governance of common-pool resources.

Equity, as defined by Oxford Language,(*5*) is the quality of being fair and
impartial. Equity focuses on allocating those resources and opportunities in
a way that supports a goal of similar outcomes. Given its central
importance, a lot of research has been done in this area. In the 1960s, the
equity theory was first developed by J. Stacy Adams, which provided a
structure and basic assumptions for further analysis.(*6*) Arun Agrawal made a
critical assessment of the field of common properties and suggested two
strategies.(*7*) Anthony C. Fisher studied the role
discount plays in
resource governance.(*8*) Francis N. Okpaleke studied the dynamics
of resource governance
specifically in Nigeria and Norway.(*9*) Many models have been established to
measure the influence
of policies, such as the ERC model put forward by Gary E Bolton (*10*)

In the unique content of asteroid mining, it's natural to introduce the
relevant laws and regulations established by the UN, more specifically, the
United Nations
Office for Outer Space Affairs, The Property Rights in Outer Space, Treaty
on Principles Governing
the Activities of States in the Exploration and Use of Outer Space,
including the Moon and Other
Celestial Bodies, and Property Rights without Sovereignty, all of which are
the basis of our
model.(*11*-*13*)

### Problem Restatement

Firstly, we need to assign a definition to global equity in this specific
area for further deduction.
Due to the high cost of asteroid mining, we cannot consider the allocation
of resources only in terms of needs. We have to consider the cost to build a
more solid and practical definition of global equity.

Concomitantly, we need to make general assumptions to estimate the possible
structure of
future asteroid mining, including its costs, profits, revenue flow, and
regulations. Based on the
influences exerted by the asteroid mining industry, we need to analyze some
representative nations'
changes, to determine the industry's effect on global equity.

Then, we need to make horizontal comparisons to determine whether the
governance of
common-pool resources is in coordination with our definition of global
equity, and vertical
comparisons to justify our vision for the future of asteroid mining.

Lastly, we need to use the result of the comparison to determine what
policies should be
implemented to not only encourage the asteroid mining industry but also
promote the advancement
of global equity.

## Assumptions and Justifications

*Assumption 1*: Asteroid mining is feasible and the safety issue is
resolved and at a cost that is
financially worth the investment;

*Assumption 2*: Asteroid mining has limitations, both in mining time
and in mining rewards;

*Assumption 3*: The wars and economic sanctions are opt-out in our
model, the international disputes
are resolved by relatively mild approaches;

*Assumption 4*: An administration entity exists to allocate natural
resources and relevant issues
concerning asteroid mining

*Assumption 5*: All countries expect a fair return or more for what
they invest in asteroid mining;

*Assumption 6*: All countries make comparisons with other countries
to determine what their
equitable return should be;

*Assumption 7*: All countries who perceive themselves as being in an
inequitable situation will seek
to reduce the inequity either by distorting their investment and/or return
in their
minds, by directly altering investments and/or returns, or by negotiating
with the
administration entity we presumed to exist;

*Assumption 8*: Asteroid mining has a similar code of practice and
business structure to the traditional
mining industry;

*Assumption 9*: The motive function is continuous and second-order
differentiable on the game payoff
- relative share of the payoff plane;

## Notations

<table><thead><tr><th><b>Symbol</b></th><th colspan="4"><b>Definition</b></th></tr></thead><tbody><tr><th><math display="block"><semantics><mrow><msubsup><mtext>A</mtext><mi>B</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msubsup></mrow></semantics></math></th><td colspan="4"> The set of all vectors of K decision-makers. </td></tr><tr><th><math display="block"><semantics><mrow><msup><mi>w</mi><mi>O</mi></msup></mrow></semantics></math></th><td colspan="4"> The overall optimal weight. </td></tr><tr><th><math display="block"><semantics><mrow><msup><mi>W</mi><mi>k</mi></msup></mrow></semantics></math></th><td colspan="4"> The weight vector of the kth decision-maker. </td></tr><tr><th><math display="block"><semantics><mi>α</mi></semantics></math></th><td colspan="4"> The parameter determining the Dirichlet distribution. </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>α</mi><mi>p</mi></msub></mrow></semantics></math></th><td colspan="4"> The posterior parameter of the posterior distribution. </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>g</mi><mi>i</mi></msub></mrow></semantics></math></th><td colspan="4"> The gain of the game for player 𝑖. </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>m</mi><mi>i</mi></msub></mrow></semantics></math></th><td colspan="4"> The motivation function of player 𝑖. </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>s</mi><mi>i</mi></msub></mrow></semantics></math></th><td colspan="4"> The relative share of the payoff. </td></tr><tr><th><math display="block"><semantics><mi>c</mi></semantics></math></th><td colspan="4"> The total pecuniary payout. </td></tr><tr><th><math display="block"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>c</mi><mo>,</mo><msub><mi>s</mi><mi>p</mi></msub><mo stretchy="false">)</mo></mrow></semantics></math></th><td colspan="4"> The probability that a random responder will reject the offer by P. </td></tr><tr><th><math display="block"><semantics><mi>k</mi></semantics></math></th><td colspan="4"> The size of the cake. </td></tr><tr><th><math display="block"><semantics><mrow><mover><mi>k</mi><mo stretchy="true">¯ </mo></mover></mrow></semantics></math></th><td colspan="4"> The upper limit of the size of the cake. </td></tr><tr><th><math display="block"><semantics><mrow><munder><mi>k</mi><mo stretchy="true">¯</mo></munder></mrow></semantics></math></th><td colspan="4"> The lower limit of the size of the cake. </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>p</mi><mi>u</mi></msub><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">)</mo></mrow></semantics></math></th><td colspan="4"> The probability that 𝑔 will be rejected by a random responder. </td></tr></tbody></table>

Table 1.
The
notation table.

Here contains the notations to be used afterwards.

## Global Equity Metrics

### Global Equity Definition

To interpret the concept of global equity, we start by determining the
properties of asteroid mining. According to *Assumption 2*, asteroid
mining will not lead to unlimited resources' supply.
We can thus identify the asteroid mining governance as a governance of the
common-pool resources,
such as deep-water resources, orbital shells, and atmosphere carbon
emission.

The global in the “global equity” represents that the asteroid resources are
owned and shared
by all humankind. Moreover, the consequences also fall on all humankind,
hence the crucial
importance of regulation in multiple common-pool resources' exploitation.
However, global equity
is a general concept, it mainly indicates the fairness of resource
distribution among countries. Yet
there is no direct measurement of equity in preceding research. We decide to
find the aspects that
demonstrate a direct correlation with fairness to quantify the equity.

### Global Equity Indicators

According to previous research, global equity is subject to the synergistic
effect of both the
functional ability and the development tendency of a social organization.(*7*, *9*) Thus, we
use two
main aspects to portray the global equity characteristic of a social
organization: Resource
Governance (RG) and Sustainability Impact (ST). Based on the results of
several research and the criterion determined by the National Resource
Govern Institute, (*9*, *14*) we can determine the
indicators, which are shown in Figure 1.

![Figure 1. Indicators of Two Aspects](/archive/model2/graph1.png)

Figure 1. Indicators of Two Aspects

The 2 aspects are resource
governance(RG) and sustainability impact(ST). RG
includes 4 indicators: data transparency(DT), policy
implementation efficiency(PI), fund management
level(FM), and accountability and operating status(AO).
Respectively, ST is represented by 3 indicators:
environmental impact(EI), social impact(SI), and
proportionality(PP).

### Global Equity Measured in The Traditional Mining Industry

Consider *Assumption 8*, we select the traditional mining industry as
our historical analysis
object.

In the traditional mining industry, value realization, revenue management,
and enabling
environment are put forward as the main aspects influencing global
equity.(*15*) Accordingly, we
selected the measurements that best represent those aspects and reformed
them into our model. The
indicators' interpretations and measurements for the traditional mining
industry are shown in Table 2.

<table><thead><tr><th><b>Aspect</b></th><th><b>Indicator</b></th><th><b>Definition</b></th><th><b>Measurement</b></th></tr></thead><tbody><tr><th rowspan="4"> Resource Governance(RG) </th><td colspan=""> Data Transparency(DT) </td><td colspan=""> The transparency of a social organization in its data. </td><td colspan=""> Exposure rate of original data; Integrity of the published data; </td></tr><tr><td colspan=""> Policy Implementation Efficiency(PI) </td><td colspan=""> The transformation gap between a policy and its implementation. </td><td colspan=""> Gap duration time; Implementation intensity; </td></tr><tr><td colspan=""> Fund Management Level(FM) </td><td colspan=""> How well can a social organization manage its revenue. </td><td colspan=""> Fund flow index; Asset management performance; </td></tr><tr><td colspan=""> Accountability and Operating Status(AO) </td><td colspan=""> How reliable and energetic a social organization is. </td><td colspan=""> Expected growth tendency; Key performance indicators; </td></tr><tr><th rowspan="3"> Sustainability Impact(ST) </th><td colspan=""> Environmental Impact(EI) </td><td colspan=""> The environmental impact a social organization exerts in function. </td><td colspan=""> Pollution amount; Production waste treatment assessment; </td></tr><tr><td colspan=""> Social Impact(SI) </td><td colspan=""> The impact a social organization exerts on society. </td><td colspan=""> Negative reviews; Social responsibility taken index; Propaganda intensity; </td></tr><tr><td colspan=""> Proportionality(PP) </td><td colspan=""> The occurrence of monopoly or dominance. </td><td colspan=""> Market occupancy rate </td></tr></tbody></table>

Table 2.
The interpretation of the selected indicators.

This table contains the meaning of each indicator as well as
the means to measure them, which will be further addressed
in later sections.

Even though we cannot directly know the measurements of the future asteroid
mining industry,
we can still use the same indicators according to *Assumption 2*. Of
note, the
measurements of
sustainability impact indicators may not be the same depending on the social
organization we created
in Assumption 4 and the unique content of space. Specifically, we use the
amount of space waste per
unit cube of asteroid mining to measure the EI indicator, rate of mortality
in asteroid mining per
year measures the SI indicator. PP indicator is measured by the
concentration ratio of the asteroid
mining industry.

Thus, we have established the basis of the global equity metrics. More
elaborated analyses
using this metric are presented in the following models.

## Current Global Government of Common-Pool Resources

### Weight Calculation

When considering the government of common-pool resources, satellite orbital
shells'
regulation garners the most attention. The frequency orbit resource is a
limited, non-renewable
common-pool resource, however, national regulators such as the FCC are
assigning orbital shells to
mega-constellations on a “finders-keepers” rule, which is a “variant of
complete lawlessness”,
concomitantly leading to disastrous consequences including maldistribution,
rent-seeking, and
inefficiency.(*16*) This socially dysfunctional phenomenon
is even more severe considering its
content. The crowded orbit would and have led to unwanted collisions,
producing fragments that
are of a great security risk.(*17*) Hence the importance of a more strict
and responsible organization
in asteroid mining.

### Establishment of UNSRO Model

UNSRO is the short for United Nations Space Resources Organization, the
administration entity
we presumed in Assumption 4. Before we start to build the structure of
UNSRO, we firstly determine
the necessity for its existence. After we justified the necessity for the
existence of UNSRO, we
determine its purpose and principles, build its inner structure, and draw up
its working procedure.

#### Justification of The Necessity of UNSRO's Existence

We made the existence of UNSRO an assumption at first, now we justify the
necessity of its
existence.

Let's put *Assumption 4* aside for the time being. Based on
*Assumption 5*, *Assumption 6*,
Assumption 7, all countries move forward in a non-zero-sum game. As is
analyzed in the game
theory, due to the differences in initial conditions, the gap among
countries widens over time. When
asteroid mining becomes possible, the situation becomes more like a dictator
game.(*18*)
Those who
have the relevant technology can gain much more than the rest. The countries
that don't possess the
technology tolerate more according to *Assumption 7*. When the
dispute constantly exists and widens,
Assumption 3 no longer holds, which leads to a contradiction. Thus, the
necessity of the existence
of UNSRO is justified.

#### Purpose and Principles of UNSRO

UNSRO is dedicated to promoting space resources' exploitation and utility
while meeting the
global equity metrics.

The three key principles are based on the regulations and laws revised by
the United Nations
Office for Outer Space Affairs. First and foremost, equity. Each country's
gain is modulated to be
in coordinate with its contribution; Secondly, efficiency. Minimize the
bureaucracy and devote more
resources to the actual work; Lastly, equality. Exert modulation so that the
gap among countries
won't drastically increase.

#### Structure of UNSRO

The member nations or organizations are categorized into two groups by the
threshold of
possessing the technology and equipment to perform asteroid mining. Those
who meet the threshold
are labeled A, and the rest are labeled B. (A-nations and B-nations for
short) If due to special
circumstances, some A-nations no longer possess the relevant technology
or/and the equipment to
perform asteroid mining, then they degrade to B-nations by the periodical
assessment from the
UNSRO qualification assessment department.

Except for the qualification assessment department, UNSRO has four else
departments, which
are the finance department, resource assessment department, human resource
department, law and
legislation department. The finance department is in charge of the revenue
and expenditure of the
whole asteroid mining process as well as the expenditure of maintaining the
organization. The
resource assessment department takes the responsibility to assess the
availability and economically
worth of a program. The human resource department supportsthe sound
functionality of the UNSRO.
The law and legislation department formulate the relevant procedures and
draft legal documents.

Moreover, a general secretary is elected at first to manage each
departments' work from a global
perspective. The inner structure of UNSRO is depicted in Figure 2.

![Figure 2. UNSRO Inner Structure](/archive/model2/graph2.png)

Figure 2. UNSRO Inner Structure

This Figure illustrates the inner
structure of UNSRO. In congruence to other United Nation
organizations, UNSRO has a general secretary responsible for
task assessment and distributing. Under the oversee of
general secretary, there are 5 separate departments
responsible for diverse errands, which would be specified in
later sections.

#### Working Procedure of UNSRO

The A-nations have the right to determine when to start an asteroid mining
program. When at
least one A-nation file a motion to start a mining program, the UNSRO would
schedule a special
session. The special session is composed of two parts:

Part 1: Firstly, the A-nations vote for the mining program. The session's
procedure and the
effectiveness of the voting result are based on the United Nations rules of
procedure.(*19*) This voting
is to determine whether to conduct this program. All representatives present
come to an agreement
on resource distribution among A-nations. If after the formal debate, the
voting for agreement fails,
the process goes back to the beginning. If the agreement passes, then we
proceed to part 2.

Part 2: The B-nations bid for the rest of the resources at an initial price
till none left. If there're
left resources, then they are automatically divided by the top five
countries with the most poverty validated by the World Monetary
Organization.

Private organizations willing to contract asteroid mining program can file
applications to the
UNSRO. UNSRO has the responsibility to assess, revise, and determine the
applications. The costs
are on the private organizations and taxes are mandatory.

The flow chart of the above procedure is depicted in Figure
3.

![Figure 3. UNSRO Work Flow](/archive/model2/graph3.png)

Figure 3. UNSRO Work Flow

This Figure depicts the workflow of the
organization UNSRO we proposed. In the first stage, planning
and voting, when a motion from an A-nation is proposed and
voted, the program initiates. After the representatives come
to an agreement of gain allowcation, the left resources are
put to bid. When bidding is completed, what remain are to
be distributed to the poorest countries.

#### UNSRO's Relationship with Other Entities

Through the procedure and structure discussed above, we can establish the
relationships
between other entities and UNSRO. The other international organizations are
the collaborators of
UNSRO. The nations and some private organizations are members as well as
investors of UNSRO.
Humankind is the service object of UNSRO. The exploration, object
assessment, decision-making
in asteroid mining is done as an interdepartmental achievement. The actual
mining part, however, is
done by the A-nations. The relationship is depicted in Figure
4.

![Figure 4. Asteroid Mining Panorama](/archive/model2/graph4.png)

Figure 4. Asteroid Mining Panorama

This Figure is obtained bt combining
the last 2 figures. From the left to right is the time
evolvement of an ansteroid mining operation. Each country
and department of UNSRO's duty is specified along.

## Equity, Reciprocity, and Competition

### Equity, Reciprocity, and Competition Model Establishment

The equity, reciprocity, and competition model aims to describe the
different outcomes for
different settings at the same initial state. The different settings are
interpreted as the difference of
in-game rules, based on the assumptions as of the initial state. The game
theory is the model's major
basis.(*10*)

We concern ourselves with n-player games. In this game setting, all players
are randomly
selected, and anonymously matched. All game payoffs are monetary and
nonnegative. Based on *Assumption 9*, we can therefore consider each
game as a one-shot.

Each player acts to maximize the expected value of his or her motivation
function

<math display="block"><mrow><msub><mi>m</mi><mi>i</mi></msub><mo>=</mo><msub><mi>m</mi><mi>i</mi></msub><mo stretchy="false">(</mo><msub><mi>g</mi><mi>i</mi></msub><mo>+</mo><msub><mi>s</mi><mi>i</mi></msub><mo stretchy="false">)</mo></mrow></math>

(1)

in which(*23*)

<math display="block"><mrow><msub><mi>s</mi><mi>i</mi></msub><mo>=</mo><msub><mi>s</mi><mi>i</mi></msub><mo stretchy="false">(</mo><msub><mi>g</mi><mi>i</mi></msub><mo>,</mo><mi>c</mi><mo>,</mo><mi>n</mi><mo stretchy="false">)</mo><mo>=</mo><mrow><mo stretchy="true">{</mo><mrow><mtable><mtr><mtd><mrow><mfrac><mrow><msub><mi>g</mi><mi>i</mi></msub></mrow><mi>c</mi></mfrac><mtext></mtext><mi>i</mi><mi>f</mi><mtext></mtext><mi>c</mi><mo>&gt;</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mn>1</mn><mo>/</mo><mi>n</mi><mtext></mtext><mi>i</mi><mi>f</mi><mtext></mtext><mi>c</mi><mo>=</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow></mrow></mrow></math>

(2)

<math display="block"><mrow><mi>c</mi><mo>=</mo><mstyle><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mrow><msub><mi>g</mi><mi>j</mi></msub></mrow></mstyle></mrow></math>

(3)

We notice that

<math display="block"><mrow><msub><mi>g</mi><mi>i</mi></msub><mo>≡</mo><mi>c</mi><mo>⋅</mo><msub><mi>s</mi><mi>i</mi></msub><mo stretchy="false">(</mo><msub><mi>g</mi><mi>i</mi></msub><mo>,</mo><mi>c</mi><mo>,</mo><mi>n</mi><mo stretchy="false">)</mo></mrow></math>

(4)

Based on *Assumption 7*, we can deduce that

<math display="block"><mrow><mtable><mtr><mtd><mrow><msubsup><mi>m</mi><mi>i</mi><mrow><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></msubsup><mo stretchy="false">(</mo><msub><mi>g</mi><mi>i</mi></msub><mo>,</mo><msub><mi>s</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo>≥</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><msubsup><mi>m</mi><mi>i</mi><mrow><mo stretchy="false">(</mo><mn>2</mn><mo stretchy="false">)</mo></mrow></msubsup><mo stretchy="false">(</mo><msub><mi>g</mi><mi>i</mi></msub><mo>,</mo><msub><mi>s</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo>≤</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow></math>

(5)

Considering *Assumption 6*, when the pecuniary argument is held
fixed, then the motivation
function concaves in the relative argument, with a maximum around the
allocation at which one's
share is equal to the average share.

<math display="block"><mrow><mtable><mtr><mtd><mrow><msub><mi>m</mi><mi>i</mi></msub><mo stretchy="false">(</mo><msub><mi>g</mi><mi>i</mi></msub><mo>,</mo><msub><mi>s</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo>=</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mtext>for</mtext><mtext></mtext><msub><mi>s</mi><mi>i</mi></msub><mo stretchy="false">(</mo><msub><mi>g</mi><mi>i</mi></msub><mo>,</mo><mi>c</mi><mo>,</mo><mi>n</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><mo>,</mo><mtext></mtext><msubsup><mi>m</mi><mi>i</mi><mrow><mo stretchy="false">(</mo><mn>2</mn><mo stretchy="false">)</mo></mrow></msubsup><mo stretchy="false">(</mo><msub><mi>g</mi><mi>i</mi></msub><mo>,</mo><msub><mi>s</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo>&lt;</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow></math>

(6)

To precisely describe the tension, we introduce two thresholds

<math display="block"><mrow><msub><mi>r</mi><mi>i</mi></msub><mo stretchy="false">(</mo><mi>c</mi><mo stretchy="false">)</mo><mo>=</mo><munder><mrow><mi>arg</mi><mi>max</mi></mrow><mrow><msub><mi>σ</mi><mi>i</mi></msub></mrow></munder><msub><mi>m</mi><mi>i</mi></msub><mo stretchy="false">(</mo><mi>c</mi><mo>⋅</mo><msub><mi>s</mi><mi>i</mi></msub><mo>,</mo><msub><mi>s</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo>,</mo><mtext></mtext><mi>c</mi><mo>&gt;</mo><mn>0</mn></mrow></math>

(7)

<math display="block"><mrow><msub><mi>m</mi><mi>i</mi></msub><mo stretchy="false">(</mo><mi>c</mi><mo>⋅</mo><msub><mi>s</mi><mi>i</mi></msub><mo>,</mo><msub><mi>s</mi><mi>i</mi></msub><mo stretchy="false">)</mo><mo>=</mo><msub><mi>m</mi><mi>i</mi></msub><mo stretchy="false">(</mo><mfrac><mrow><mn>0.1</mn></mrow><mi>n</mi></mfrac><mo stretchy="false">)</mo><mo>,</mo><mtext></mtext><mi>c</mi><mo>&gt;</mo><mn>0</mn><mo>,</mo><mtext></mtext><msub><mi>t</mi><mi>i</mi></msub><mo>≤</mo><mfrac><mn>1</mn><mi>n</mi></mfrac></mrow></math>

(8)

By analyzing the upper formulas, we find that for each <math><semantics><mi>c</mi></semantics></math>, there is a unique <math><semantics><mrow><msub><mi>t</mi><mi>i</mi></msub><mo>∈</mo><mo stretchy="false">(</mo><mn>0</mn><mo>,</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><mo stretchy="false">]</mo></mrow></semantics></math> and a <math><semantics><mrow><msub><mi>r</mi><mi>i</mi></msub><mo>∈</mo><mo stretchy="false">[</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><mo>,</mo><mn>1</mn><mo stretchy="false">]</mo></mrow></semantics></math>. We will also suppose that <math><semantics><mrow><msub><mi>r</mi><mi>i</mi></msub></mrow></semantics></math> is unique for each <math><semantics><mi>c</mi></semantics></math>.

We also make the following assumption to guarantee the heterogeneity: the
inequality

<math display="block"><mrow><mtable><mtr><mtd><mrow><msup><mi>f</mi><mi>r</mi></msup><mo stretchy="false">(</mo><mi>r</mi><mo>|</mo><mi>c</mi><mo stretchy="false">)</mo><mo>&gt;</mo><mn>0</mn><mo>,</mo><mtext></mtext><mi>r</mi><mo>∈</mo><mo stretchy="false">[</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><mo>,</mo><mn>1</mn><mo stretchy="false">]</mo></mrow></mtd></mtr><mtr><mtd><mrow><msup><mi>f</mi><mi>t</mi></msup><mo stretchy="false">(</mo><mi>t</mi><mo>|</mo><mi>c</mi><mo stretchy="false">)</mo><mo>&gt;</mo><mn>0</mn><mo>,</mo><mtext></mtext><mi>r</mi><mo>∈</mo><mo stretchy="false">(</mo><mn>0</mn><mo>,</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><mo stretchy="false">]</mo></mrow></mtd></mtr></mtable></mrow></math>

(9)

holds for all <math><semantics><mrow><mi>c</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>

Now, we have established the Equity, Reciprocity, and Competition Model.
Further analysis
abides by these approximations and assumptions.

### ERC in Asteroid Mining Industry without UNSRO Regulation

The circumstances of the traditional mining industry are similar to a
dictator game in the
following setting: the dictator (D) distributes a cake of maximum size
<math><semantics><mrow><mi>k</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> between himself and
a recipient. We represent the dictator's division as the pair <math><semantics><mrow><mo stretchy="false">(</mo><mi>c</mi><mo>,</mo><msub><mi>s</mi><mi>D</mi></msub><mo stretchy="false">)</mo></mrow></semantics></math> with <math><semantics><mrow><mi>c</mi><mo>⋅</mo><msub><mi>s</mi><mi>i</mi></msub></mrow></semantics></math>. In this
representation, the dictator's payoff is <math><semantics><mrow><mi>c</mi><mo>⋅</mo><msub><mi>s</mi><mi>i</mi></msub></mrow></semantics></math>, and the recipient's payoff is <math><semantics><mrow><mi>c</mi><mo>−</mo><mi>c</mi><mo>⋅</mo><msub><mi>s</mi><mi>i</mi></msub></mrow></semantics></math>.

Through mathematical analysis, we can come up with the following statement:

*Statement 1*: For all dictator's allocation, <math><semantics><mrow><mi>c</mi><mo>=</mo><mi>k</mi><mo>,</mo><msub><mi>s</mi><mi>D</mi></msub><mo>=</mo><msub><mi>r</mi><mi>D</mi></msub><mo stretchy="false">(</mo><mi>c</mi><mo stretchy="false">)</mo><mo>∈</mo><mo stretchy="false">[</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>,</mo><mn>1</mn><mo stretchy="false">]</mo></mrow></semantics></math>. Averagely, <math><semantics><mrow><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>&lt;</mo><mover><mrow><msub><mi>s</mi><mi>D</mi></msub><mo stretchy="false">(</mo><mi>c</mi><mo stretchy="false">)</mo></mrow><mo stretchy="true">¯</mo></mover><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>.

### ERC in Asteroid Mining Industry with UNSRO Regulation

The most significant difference between asteroid mining and the traditional
mining industry is
that asteroid mining is regulated by only one entity from a macroscopic
level yet traditional mining
is regulated mostly by multiple separate entities like nations, companies,
and international
organizations. This largely simplifies our discussion. The members of UNSRO
can be simplified as
players in an ultimatum game described below.

Consider an ultimate between a proposer (P) and a responder (R). For the
time being, we
assume that the cake size, <math><semantics><mrow><mi>k</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> always holds. We represent the proposal as <math><semantics><mrow><mo stretchy="false">(</mo><mi>c</mi><mo>,</mo><msub><mi>s</mi><mi>p</mi></msub><mo stretchy="false">)</mo></mrow></semantics></math>, interpreted
analogously to the dictator notation. To simplify the situation, we assume:
if a responder is
indifferent between accepting and rejecting, i.e., if <math><semantics><mrow><mn>1</mn><mo>−</mo><msub><mi>s</mi><mi>p</mi></msub><mo>=</mo><msub><mi>t</mi><mi>R</mi></msub><mo stretchy="false">(</mo><mi>c</mi><mo stretchy="false">)</mo></mrow></semantics></math>, the responder always accepts
the proposal. We can establish the following statements:

*Statement 2*: For <math><semantics><mrow><mi>c</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>c</mi><mo>,</mo><msub><mi>s</mi><mi>p</mi></msub><mo stretchy="false">)</mo></mrow></semantics></math>
<math><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>c</mi><mo>,</mo><msub><mi>s</mi><mi>p</mi></msub><mo stretchy="false">)</mo></mrow></semantics></math> satisfies: <math><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mi>c</mi><mo>,</mo><mn>0.5</mn><mo stretchy="false">)</mo><mo>=</mo><mn>0</mn><mo>,</mo><mi>p</mi><mo stretchy="false">(</mo><mi>c</mi><mo>,</mo><mn>1</mn><mo stretchy="false">)</mo><mo>=</mo><mn>1</mn></mrow></semantics></math>, <math><semantics><mi>p</mi></semantics></math> strictly increases in <math><semantics><mrow><msub><mi>s</mi><mi>p</mi></msub><mo>∈</mo><mo stretchy="false">(</mo><mn>0.5</mn><mo>,</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></semantics></math>;

*Statement 3*: For all ultimatum proposals, <math><semantics><mrow><mi>c</mi><mo>=</mo><mi>k</mi><mo>,</mo><mn>0.5</mn><mo>≤</mo><msub><mi>s</mi><mi>p</mi></msub><mo>≤</mo><mn>1</mn></mrow></semantics></math>

*Statement 4*: On average, offers in the ultimatum game will be
higher than offers in the dictator
game, i.e., <math><semantics><mrow><mover><mrow><msub><mi>s</mi><mi>D</mi></msub></mrow><mo stretchy="true">¯</mo></mover><mo>&gt;</mo><mover><mrow><msub><mi>s</mi><mi>p</mi></msub></mrow><mo stretchy="true">¯</mo></mover></mrow></semantics></math>;

From the statements, we can directly see that UNSRO regulation increases the
distribution of
gain, which also effectively inhibits the occurrence monopoly. Besides this,
we can also conclude
that the UNSRO regulation makes the asteroid mining industry more
sustainable

## Bayesian Best-Worst Model

Now that we have established the detailed structure of the future asteroid
mining industry. To
further analyze and determine its impact on global equity, we select a
weight calculation method
called the Bayesian best-worst method to calculate the weight of the global
equity metrics we
defined. This method is developed based on a Bayesian hierarchical model and
the best-worst
method. The results obtained by the Bayesian BWM yield much more information
in comparison to
that of the original BWM according to current research.(*20*) We divide the
model into two parts:
data normalization and weight calculation.

### Data Normalization

We use two vectors to represent the two aspects: <math><semantics><mrow><msup><mi>A</mi><mn>1</mn></msup></mrow></semantics></math> for Resource Governance and <math><semantics><mrow><msup><mi>A</mi><mn>2</mn></msup></mrow></semantics></math> for
Sustainability Impact. The indicators are considered as the component of the
vector. We label their
indicators in numerical order as shown in Table 3. These
indicators are the decision criteria.

<table><thead><tr><th><b>Indicator</b></th><th><b>DI</b></th><th><b>PI</b></th><th><b>FM</b></th><th><b>AO</b></th><th><b>EI</b></th><th><b>SI</b></th><th><b>PP</b></th></tr></thead><tbody><tr><th> Notation </th><td><math><semantics><mrow><msubsup><mi>a</mi><mn>1</mn><mn>1</mn></msubsup></mrow></semantics></math></td><td><math><semantics><mrow><msubsup><mi>a</mi><mn>2</mn><mn>1</mn></msubsup></mrow></semantics></math></td><td><math><semantics><mrow><msubsup><mi>a</mi><mn>3</mn><mn>1</mn></msubsup></mrow></semantics></math></td><td><math><semantics><mrow><msubsup><mi>a</mi><mn>4</mn><mn>1</mn></msubsup></mrow></semantics></math></td><td><math><semantics><mrow><msubsup><mi>a</mi><mn>1</mn><mn>2</mn></msubsup></mrow></semantics></math></td><td><math><semantics><mrow><msubsup><mi>a</mi><mn>2</mn><mn>2</mn></msubsup></mrow></semantics></math></td><td><math><semantics><mrow><msubsup><mi>a</mi><mn>3</mn><mn>2</mn></msubsup></mrow></semantics></math></td></tr></tbody></table>

Table 3. The
variable table for indicators.

Here the indicators are given corresponding notations
for later convenience.

Now we select the best and the worst criteria from each vector, <math><semantics><mrow><msubsup><mi>a</mi><mi>B</mi><mn>1</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mi>W</mi><mn>1</mn></msubsup><mtext></mtext><mtext>and</mtext><mtext></mtext><msubsup><mi>a</mi><mi>B</mi><mn>2</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mi>W</mi><mn>2</mn></msubsup></mrow></semantics></math>. Based on
the decision makers' preference, the best criterion is the most important
while the worst criterion is
the least important among others.

After the best and the worst criteria are determined, we make a pairwise
comparison between
the best and other criteria from each vector to calibrate the preferences of
all criteria. The calibration
is based on ranking in the range from 1 to 9, increase in number represents
the increase in importance.
We obtain the “Partial Best” vectors:
<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msubsup><mi>A</mi><mi>B</mi><mn>1</mn></msubsup><mo>=</mo><mo stretchy="false">[</mo><msubsup><mi>a</mi><mrow><mi>B</mi><mn>1</mn></mrow><mn>1</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mrow><mi>B</mi><mn>2</mn></mrow><mn>1</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mrow><mi>B</mi><mn>3</mn></mrow><mn>1</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mrow><mi>B</mi><mn>4</mn></mrow><mn>1</mn></msubsup><mo stretchy="false">]</mo></mrow></mtd></mtr><mtr><mtd><mrow><msubsup><mi>A</mi><mi>B</mi><mn>2</mn></msubsup><mo>=</mo><mo stretchy="false">[</mo><msubsup><mi>a</mi><mrow><mi>B</mi><mn>1</mn></mrow><mn>2</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mrow><mi>B</mi><mn>2</mn></mrow><mn>2</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mrow><mi>B</mi><mn>3</mn></mrow><mn>2</mn></msubsup><mo stretchy="false">]</mo></mrow></mtd></mtr></mtable></mrow></semantics></math>

Where <math><semantics><mrow><msub><mi>a</mi><mrow><mi>B</mi><mi>j</mi></mrow></msub></mrow></semantics></math> represents the preference of the best to the criterion <math><semantics><mrow><msub><mi>a</mi><mi>j</mi></msub></mrow></semantics></math>.

Similarly, we can obtain the “Partial Worst” vectors. After the worst
criterion is
established, the comparisons are made to calibrate the criteria over the
worst criterion by a number
in the ranging from one to nine. The result is denoted as
<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msubsup><mi>A</mi><mi>W</mi><mn>1</mn></msubsup><mo>=</mo><mo stretchy="false">[</mo><msubsup><mi>a</mi><mrow><mn>1</mn><mi>W</mi></mrow><mn>1</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mrow><mn>2</mn><mi>W</mi></mrow><mn>1</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mrow><mn>3</mn><mi>W</mi></mrow><mn>1</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mrow><mn>4</mn><mi>W</mi></mrow><mn>1</mn></msubsup><mo stretchy="false">]</mo></mrow></mtd></mtr><mtr><mtd><mrow><msubsup><mi>A</mi><mi>W</mi><mn>2</mn></msubsup><mo>=</mo><mo stretchy="false">[</mo><msubsup><mi>a</mi><mrow><mn>1</mn><mi>W</mi></mrow><mn>2</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mrow><mn>2</mn><mi>W</mi></mrow><mn>2</mn></msubsup><mo>,</mo><msubsup><mi>a</mi><mrow><mn>3</mn><mi>W</mi></mrow><mn>2</mn></msubsup><mo stretchy="false">]</mo></mrow></mtd></mtr></mtable></mrow></semantics></math>

The following are the procedures in the mediocre best-worst method. We show
the steps to
make a comparison between the Bayesian best-worst method and the ordinary
best-worst method.

Now we compute the optimal weight vector using the “Partial Best” and
“Partial Worst”
vectors.(*21*)

<math display="block"><mrow><mtable><mtr><mtd><mrow><munder><mrow><mi>min</mi></mrow><mrow><mi>α</mi><mo>,</mo><mi>w</mi></mrow></munder><mi>α</mi></mrow></mtd></mtr><mtr><mtd><mrow><mi>s</mi><mo>.</mo><mi>t</mi><mo>.</mo><mtext></mtext><mrow><mo stretchy="true">|</mo><mrow><mfrac><mrow><msub><mi>w</mi><mi>B</mi></msub></mrow><mrow><msub><mi>w</mi><mi>j</mi></msub></mrow></mfrac><mo>−</mo><msubsup><mi>a</mi><mrow><mi>B</mi><mi>j</mi></mrow><mi>k</mi></msubsup></mrow><mo stretchy="true">|</mo></mrow><mo>≤</mo><mi>α</mi><mtext></mtext><mo>∀</mo><mi>j</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>n</mi><mtext></mtext><mi>k</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn></mrow></mtd></mtr><mtr><mtd><mrow><mrow><mo stretchy="true">|</mo><mrow><mfrac><mrow><msub><mi>w</mi><mi>j</mi></msub></mrow><mrow><msub><mi>w</mi><mi>W</mi></msub></mrow></mfrac><mo>−</mo><msubsup><mi>a</mi><mrow><mi>B</mi><mi>W</mi></mrow><mi>k</mi></msubsup></mrow><mo stretchy="true">|</mo></mrow><mo>≤</mo><mi>α</mi><mtext></mtext><mo>∀</mo><mi>j</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>n</mi><mtext></mtext><mi>k</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn></mrow></mtd></mtr><mtr><mtd><mrow><mstyle><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mrow><msub><mi>w</mi><mi>j</mi></msub><mo>=</mo><mn>1</mn><mo>,</mo><msub><mi>w</mi><mi>j</mi></msub><mo>&gt;</mo><mn>0</mn></mrow></mstyle><mtext></mtext><mo>∀</mo><mi>j</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>n</mi><mtext></mtext><mi>k</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn></mrow></mtd></mtr></mtable></mrow></math>

(10)

To verify that the calculated weights are reliable, we introduce the
consistency ratio <math><semantics><mi>β</mi></semantics></math>
and the
consistency index <math><semantics><mi>κ</mi></semantics></math>
to measure the veracity.(*21*)

<math display="block"><mrow><mi>β</mi><mo>=</mo><mfrac><mi>α</mi><mi>κ</mi></mfrac></mrow></math>

(11)

where the consistency index is a fixed value per <math><semantics><mrow><msub><mi>a</mi><mrow><mi>B</mi><mi>W</mi></mrow></msub></mrow></semantics></math>. The lower <math><semantics><mi>β</mi></semantics></math> is, the more consistent the
comparison system possesses

According to relevant research, the criteria can be interpreted as random
events, and their
weights are thus their occurrence probabilities.(*20*) Moreover, the
multinomial distribution can
meaningfully model the inputs to the BWM, which leads to the analysis using
the Bayesian
estimation method in the next section.

### Bayesian Estimation

To meet the demands that the weights satisfy the non-negative property and
sum-to-one
property, we find an appropriate distribution: the Dirichlet distribution.
Given a parameter <math><semantics><mrow><mi>α</mi><mo>∈</mo><msup><mi>R</mi><mi>n</mi></msup></mrow></semantics></math>, the Dirichlet distribution of the weights <math><semantics><mi>w</mi></semantics></math> is defined as(*22*)

<math display="block"><mrow><mi>D</mi><mi>i</mi><mi>r</mi><mo stretchy="false">(</mo><mrow><mi>w</mi><mo stretchy="true">|</mo></mrow><mi>α</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mi>B</mi><mo stretchy="false">(</mo><mi>α</mi><mo stretchy="false">)</mo></mrow></mfrac><mstyle><munderover><mo>∏</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mrow><msubsup><mi>w</mi><mi>j</mi><mrow><msub><mi>α</mi><mi>j</mi></msub><mo>−</mo><mn>1</mn></mrow></msubsup></mrow></mstyle></mrow></math>

(12)

Instead of using the maximum likelihood estimation, we consider the Bayesian
idea of analysis,
in which the Dirichlet distribution is prior to the multinomial
distribution. The posterior distribution
would also be Dirichlet with the posterior parameter. are a result, the
values of <math><semantics><mi>w</mi></semantics></math>
are shown in a
Dirichlet distribution. We now verify that the mode of the posterior
distribution can provide the exact maximum likelihood distribution by only
considering the effect exerted by <math><semantics><mrow><msubsup><mi>A</mi><mi>W</mi><mi>k</mi></msubsup></mrow></semantics></math>

The mode of the posterior distribution <math><semantics><mrow><mi>μ</mi><mo>∈</mo><msup><mi>R</mi><mi>n</mi></msup></mrow></semantics></math> with the parameter <math><semantics><mrow><msub><mi>α</mi><mi>p</mi></msub></mrow></semantics></math>

<math display="block"><mrow><msub><mi>μ</mi><mi>j</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>α</mi><mi>p</mi></msub><mo>−</mo><mn>1</mn></mrow><mrow><mstyle><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mrow><msub><mi>α</mi><mrow><mi>p</mi><mi>i</mi></mrow></msub><mo>−</mo><mi>n</mi></mrow></mstyle></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><msub><mi>α</mi><mrow><mi>j</mi><mi>W</mi></mrow></msub><mo>−</mo><mn>1</mn></mrow><mrow><mstyle><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mrow><mo stretchy="false">(</mo><mn>1</mn><mo>+</mo><msub><mi>α</mi><mrow><mi>i</mi><mi>W</mi></mrow></msub><mo stretchy="false">)</mo><mo>−</mo><mi>n</mi></mrow></mstyle></mrow></mfrac><mo>=</mo><mfrac><mrow><msub><mi>α</mi><mrow><mi>j</mi><mi>W</mi></mrow></msub></mrow><mrow><mstyle><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mrow><msub><mi>α</mi><mrow><mi>i</mi><mi>W</mi></mrow></msub></mrow></mstyle></mrow></mfrac><mo>,</mo><mtext></mtext><mo>∀</mo><mi>j</mi><mo>=</mo><mn>1</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>n</mi></mrow></math>

(13)

### Weight Calculation by BWM

The optimal weights of a set of criteria are found within the best-worst
framework. To apply
the Bayesian estimation, we firstly identify the dependence among variables.
From our calculation,
we can identify that the <math><semantics><mrow><msubsup><mi>A</mi><mi>B</mi><mi>k</mi></msubsup></mrow></semantics></math> and <math><semantics><mrow><msubsup><mi>A</mi><mi>W</mi><mi>k</mi></msubsup></mrow></semantics></math> are independent. The value of <math><semantics><mrow><msup><mi>W</mi><mi>k</mi></msup></mrow></semantics></math> is dependent of <math><semantics><mrow><msubsup><mi>A</mi><mi>B</mi><mi>k</mi></msubsup></mrow></semantics></math> and <math><semantics><mrow><msubsup><mi>A</mi><mi>W</mi><mi>k</mi></msubsup></mrow></semantics></math>, and the value of <math><semantics><mrow><msup><mi>w</mi><mi>O</mi></msup></mrow></semantics></math> is dependent on the value of <math><semantics><mrow><msup><mi>W</mi><mi>k</mi></msup></mrow></semantics></math>.As depicted in Figure 5.

![Figure 5. The Relationship Among Variables](/archive/model2/graph5.png)

Figure 5. The Relationship Among Variables

This Figure illustrate the
relationship among variables, where the dependence is
depicted by arrows and the circle indicates the
variable.

The joint probability distribution of all random variables is present below:

<math display="block"><mrow><mi>P</mi><mo stretchy="false">(</mo><msup><mi>w</mi><mi>O</mi></msup><mo>,</mo><mrow><mrow><msup><mi>W</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msup></mrow><mo stretchy="true">|</mo></mrow><msubsup><mi>A</mi><mi>B</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msubsup><mo>,</mo><msubsup><mi>A</mi><mi>W</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msubsup><mo stretchy="false">)</mo></mrow></math>

(14)

After this probability is calculated, the probability of any individual
variable can be computed
using the probability rule

<math display="block"><mrow><mi>P</mi><mo stretchy="false">(</mo><mi>α</mi><mo stretchy="false">)</mo><mo>=</mo><mstyle><munder><mo>∑</mo><mi>b</mi></munder><mrow><mi>P</mi><mo stretchy="false">(</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo stretchy="false">)</mo></mrow></mstyle></mrow></math>

(15)

In which the letters represent two arbitrary random variables.

Considering the relationship among variables, combing the chain rule, we
obtain

<math display="block"><mrow><mi>P</mi><mo stretchy="false">(</mo><msup><mi>w</mi><mi>O</mi></msup><mo>,</mo><mrow><mrow><msup><mi>W</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msup></mrow><mo stretchy="true">|</mo></mrow><msubsup><mi>A</mi><mi>B</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msubsup><mo>,</mo><msubsup><mi>A</mi><mi>W</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msubsup><mo stretchy="false">)</mo><mo>∝</mo><mi>P</mi><mo stretchy="false">(</mo><msubsup><mi>A</mi><mi>B</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msubsup><mo>,</mo><mrow><mrow><msubsup><mi>A</mi><mi>W</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msubsup></mrow><mo stretchy="true">|</mo></mrow><msup><mi>w</mi><mi>O</mi></msup><mo>,</mo><msup><mi>W</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msup><mo stretchy="false">)</mo><mo>*</mo><mi>P</mi><mo stretchy="false">(</mo><msup><mi>w</mi><mi>O</mi></msup><mo>,</mo><msup><mi>W</mi><mrow><mn>1</mn><mo>:</mo><mi>K</mi></mrow></msup><mo stretchy="false">)</mo><mo>=</mo><mi>P</mi><mo stretchy="false">(</mo><msup><mi>w</mi><mi>O</mi></msup><mo stretchy="false">)</mo><mo>*</mo><mstyle><munderover><mo>∏</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>K</mi></munderover><mrow><mi>P</mi><mo stretchy="false">(</mo><mrow><mrow><msubsup><mi>A</mi><mi>W</mi><mi>K</mi></msubsup></mrow><mo stretchy="true">|</mo></mrow><msup><mi>W</mi><mi>K</mi></msup><mo stretchy="false">)</mo><mo>*</mo><mi>P</mi><mo stretchy="false">(</mo><mrow><mrow><msubsup><mi>A</mi><mi>B</mi><mi>K</mi></msubsup></mrow><mo stretchy="true">|</mo></mrow><msup><mi>W</mi><mi>K</mi></msup><mo stretchy="false">)</mo><mo>*</mo><mi>P</mi><mo stretchy="false">(</mo><mrow><mrow><msup><mi>W</mi><mi>K</mi></msup></mrow><mo stretchy="true">|</mo></mrow><msup><mi>w</mi><mi>O</mi></msup><mo stretchy="false">)</mo></mrow></mstyle></mrow></math>

(16)

We now specify the distributions of each component in the upper equation.
Since <math><semantics><mrow><msubsup><mi>A</mi><mi>B</mi><mi>K</mi></msubsup></mrow></semantics></math> and <math><semantics><mrow><msubsup><mi>A</mi><mi>W</mi><mi>K</mi></msubsup></mrow></semantics></math> can be perfectly modeled using the multinomial distribution,(*20*) then
we model them as

<math display="block"><mrow><mrow><mrow><msubsup><mi>A</mi><mi>B</mi><mi>K</mi></msubsup></mrow><mo stretchy="true">|</mo></mrow><msup><mi>W</mi><mi>k</mi></msup><mo>∼</mo><mtext>multinomial</mtext><mo stretchy="false">(</mo><mfrac><mn>1</mn><mrow><msup><mi>W</mi><mi>k</mi></msup></mrow></mfrac><mo stretchy="false">)</mo><mo>,</mo><mtext></mtext><mo>∀</mo><mi>k</mi><mo>=</mo><mn>1</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>K</mi></mrow></math>

(17)

<math display="block"><mrow><mrow><mrow><msubsup><mi>A</mi><mi>W</mi><mi>K</mi></msubsup></mrow><mo stretchy="true">|</mo></mrow><msup><mi>W</mi><mi>k</mi></msup><mo>∼</mo><mtext>multinomial</mtext><mo stretchy="false">(</mo><msup><mi>W</mi><mi>k</mi></msup><mo stretchy="false">)</mo><mo>,</mo><mtext></mtext><mo>∀</mo><mi>k</mi><mo>=</mo><mn>1</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>K</mi></mrow></math>

(18)

We change the Dirichlet distribution's parameters with its mean and a
parameter that reflects
the concentration. Given <math><semantics><mrow><msup><mi>w</mi><mi>O</mi></msup></mrow></semantics></math> as the mean of the distribution and <math><semantics><mi>δ</mi></semantics></math> as the concentration
parameter,(*20*) we can establish that

<math display="block"><mrow><mrow><mrow><msup><mi>W</mi><mi>k</mi></msup></mrow><mo stretchy="true">|</mo></mrow><msup><mi>w</mi><mi>O</mi></msup><mo>∼</mo><mtext>Dir</mtext><mo stretchy="false">(</mo><mi>γ</mi><mo>⋅</mo><msup><mi>w</mi><mi>O</mi></msup><mo stretchy="false">)</mo><mo>,</mo><mtext></mtext><mo>∀</mo><mi>k</mi><mo>=</mo><mn>1</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>K</mi></mrow></math>

(19)

<math display="block"><mrow><mi>δ</mi><mo>∼</mo><mtext>gamma</mtext><mo stretchy="false">(</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo stretchy="false">)</mo></mrow></math>

(20)

In which a and b form the shape of the gamma distribution. Now we supply the
prior
distribution over within a uniform Dirichlet distribution with <math><semantics><mrow><mi>α</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>. Thus, we obtain

<math display="block"><mrow><msup><mi>w</mi><mi>O</mi></msup><mo>∼</mo><mtext>Dir</mtext><mo stretchy="false">(</mo><mi>α</mi><mo stretchy="false">)</mo></mrow></math>

(21)

## Policies in Favor

Based on the Bayesian best-worst method we have put up, we can now quantify
the factors that
affect global equity. We then proceed to analyze the traditional mining
industry and the asteroid
mining industry we presumed. The two industries are intimately linked.

### Traditional Mining Industry Assessment

Since we cannot presume the specific data in the asteroid mining industry,
doing which would
be extremely inaccurate, we consider that the analysis of the traditional
mining industry could lend
deep insight into the study of the asteroid mining industry based on
*Assumption 8*.

We choose Africa as our analysis object, for Africa is a major producer of
many key mineral
commodities and has the mining industry as one of the pillar industries.(*24*) A lot
of research has
been conducted and many policies, regulations are taking effect, which
offers us a broad view of the
whole industry.

We selected seven representative countries including the Democratic Republic
of Congo,
Ghana. Nigeria, Senegal, Tanzania, Tunisia, and Uganda. We apply the
Bayesian best-worst method
on the collected relevant data(*14*) to see how well do these countries
perform in terms of our global
equity metrics and how the weights distribute among indicators. The result
we obtain is shown in
Table 4.

<table><thead><tr><th><b>Aspect</b></th><th colspan="4"><b>RG</b></th><th colspan="3"><b>ST</b></th></tr></thead><tbody><tr><th> Indicator </th><td> DT </td><td> PI </td><td> FM </td><td> AO </td><td> EI </td><td> SI </td><td> PP </td></tr><tr><th> Weight </th><td> 0.375423 </td><td> 0.201438 </td><td> 0.238611 </td><td> 0.184529 </td><td> 0.212172 </td><td> 0.326608 </td><td> 0.461220 </td></tr></tbody></table>

Table 4. The
calculated weight of indicators.

Based on the methods described above, we practiced on the
databases we found and concluded the value of weight for
each indicator.

From Figure 6-1, we can intuitively see that in the
Resource
Governance aspect, the DT
indicator takes up the most weight, about 38%. The rest three indicators
take up approximate weights,
FM, PI, AO are arranged in a decreasing order. The result makes sense, for
the transparency and
integrety of data provided is the foundation of three other indicators. The
lack of data or data fraud
would otherwise lead to false estimation. Thus, data transparency should be
guaranteed in the first
place.

![Figure 6-1. Weight of Each Indicator in Resource Governance](/archive/model2/graph6-1.png)

Figure 6-1. Weight of Each Indicator in Resource Governance

From Figure 6-2, in the ST aspect, the PP indicator
takes up the most weight, roughly 46%. The SI indicator
takes up the second position. The EI indicator takes the least weight, about
21%, which can explain
the reason why even though the environmental impact is crucial in industry
sustainability, the
relevant measurements are still neglected. Moreover, proportionality, as we
have discussed,
accounts for global equity as a major factor, which should be considered in
the first place regarding
policy establishment and implementation.

![Figure 6-2. Weight of Each Indicator in Sustainability Impact](/archive/model2/graph6-2.png)

Figure 6-2. Weight of Each Indicator in Sustainability Impact

### Asteroid Mining Policies in Favor

Based on the weight ranking obtained above, we make policies on the asteroid
mining industry
accordingly following the principle of higher weight priority, meanwhile
considering the low weight
indicators for comprehensiveness. The policies we suggest to be implemented
to encourage the
asteroid mining industry advancement in a way that promotes more global
equity are as follow. Of
note, the sequence here implies the degree of importance.

#### Policies in Resource Governance Aspect

**1. Forced data disclosure in all entities involved;**

As discussed above, the reliability and integrity of data are the pillar
stone of the assessment
model. Forcing data disclosure in all entities can contribute to UNSRO
governance on outer space
resources including asteroid resources. A more integrated and transparent
industry prospect is
formed.

**2. UNSRO should conduct effective risk management to minimize the effect
of
uncertainty;**

Effective risk management is a key element of fund management and will
provide reasonable
assurances on the risks. Significant risks should be identified and
monitored, enabling more
efficacious measurements. Moreover, risk management should be integrated
into many mining
program planning, and decision making, as is suggested in many guidelines
and regulations.(*25*-*27*)

**3. The policy should be implemented after the assessment of Monitoring
and Evaluation
systems;**

Policy implementation efficiency is obvious to all, failure of which can
cause financial waste,
political frustration, and disruption. In real world politics, policy
coordination and the
implementation of Monitoring and Evaluation systems are two practical
ways.(*28*)
The
establishment of a Monitoring and Evaluation system should take place at the
same pace as the
establishment of UNSRO.

#### Policies in Sustainability Impact Aspect

**1. The working procedure of UNSRO is strictly followed and each
resolution is
documented and reviewed to protect proportionality;**

We have established a standard working procedure of UNSRO under the
principle of
safeguarding global equity across the asteroid mining industry. To protect
proportionality, each
resolution and working document should be documented and reviewed. In this
way, we can spare
no effort to avoid the occurrence of hegemonism as well as a monopoly, which
could lead to
devastating consequences.

**2. The labor forces' safety, as well as mental health, should be fully
considered and
minimum treatment standards should be established and followed;**

Due to the hazardous working conditions in outer space, the involved labor
forces' safety and
treatment should be taken into account. The treatment standards should be
established under the
relevant conventions, such as ILO Forced Labor Convention.(*29*) Eliminating the
risk by
formulating standard working procedures is of vital importance in the social
impact of the asteroid
mining industry.

**3. All asteroid mining activities are conducted after the permission by
authorities in
UNSRO and reviewed to avoid pollution;**

Although the environmental impact indicator takes up the least weight, it's
still worthwhile to
be addressed in policies. There may have certain means of asteroid mining
that gains efficiency at
the cost of pollution in outer space. Since all asteroid mining activities
are arranged by UNSRO
authorities, we consider that it would be more appropriate for UNSRO
authorities to determine the mining plan and monitor the process. When the
pollution level is beyound the acceptable range, the
related mining unit would receive punishment.

## Sensitivity Analysis

The sensitivity we analyze here is focused on the ERC model. From previous
discussions, we
know that the core idea of the ERC model is deducing statements using the
assumptions we
presumed under the given game setting that fits. The initial states are
equal, the different game
settings would lead to different statements. In section
7, we analyzed the
difference of global equity
in the asteroid mining industry with/without UNSRO regulation, concluded
that UNSRO regulation
increases the distribution of gain and the sustainability of the asteroid
mining industry. To conduct
the sensitivity analysis, we are dedicated to finding the difference in
results under different game
settings.

From the global equity metrics we established, we can choose one indicator
to analyze its effect
on the game setting. We make an assumption that the data transparency
indicator of UNSRO shows
low transparency. In terms of the game setting, the responder has to decide
whether to accept or
reject an offer of <math><semantics><mi>g</mi></semantics></math> monetary units without knowing the size <math><semantics><mi>k</mi></semantics></math> of the cake, however, knowing that
the distribution of the cake satisfies a certain type of distribution, which
we denote as <math><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></semantics></math>, for it
depends on the size of cake.

Within the domain <math><semantics><mrow><mi>k</mi><mo>∈</mo><mo stretchy="false">[</mo><munder><mi>k</mi><mo stretchy="true">¯</mo></munder><mo>,</mo><mover><mi>k</mi><mo stretchy="true">¯</mo></mover><mo stretchy="false">]</mo></mrow></semantics></math>, we suppose that <math><semantics><mrow><mi>g</mi><mo>&lt;</mo><mn>0.5</mn><munder><mi>k</mi><mo stretchy="true">¯</mo></munder></mrow></semantics></math>. From previous research,(*30*) we can
confirm that the responders tend to reject <math><semantics><mi>g</mi></semantics></math> than if they know for sure that <math><semantics><mrow><mi>k</mi><mo>=</mo><munder><mi>k</mi><mo stretchy="true">¯</mo></munder></mrow></semantics></math>, and less likely
to reject than if they know for sure that <math><semantics><mrow><mi>k</mi><mo>=</mo><mover><mi>k</mi><mo stretchy="true">¯</mo></mover></mrow></semantics></math>. We can make the following statement:

*Statement 5*: For all <math><semantics><mrow><mi>g</mi><mo>&lt;</mo><munder><mi>k</mi><mo stretchy="true">¯</mo></munder><mo>,</mo><mi>p</mi><mo stretchy="false">(</mo><munder><mi>k</mi><mo stretchy="true">¯</mo></munder><mo>,</mo><mfrac><mrow><munder><mi>k</mi><mo stretchy="true">¯</mo></munder><mo>−</mo><mi>g</mi></mrow><mrow><munder><mi>k</mi><mo stretchy="true">¯</mo></munder></mrow></mfrac><mo stretchy="false">)</mo><mo>&lt;</mo><msub><mi>p</mi><mi>u</mi></msub><mo stretchy="false">(</mo><mi>g</mi><mo stretchy="false">)</mo><mo>&lt;</mo><mi>p</mi><mo stretchy="false">(</mo><mover><mi>k</mi><mo stretchy="true">¯</mo></mover><mo>,</mo><mfrac><mrow><mover><mi>k</mi><mo stretchy="true">¯</mo></mover><mo>−</mo><mi>g</mi></mrow><mrow><mover><mi>k</mi><mo stretchy="true">¯</mo></mover></mrow></mfrac><mo stretchy="false">)</mo></mrow></semantics></math>;

*Statement 5* indicates that if data transparency is poor, the
responders are more acceptable to
inequitable distributions, which proves from another angle that data
transparency is vital for global
equity.

Of note, the model we use can only roughly determine the differences among
settings. Under
the circumstance that there is no actual data, the sensitivity can only be
measured by this means.
The stability can only be reflected by rough estimations.

## Model Evaluation

### Strengths

**1. High Flexibility and Portability**

The aspects and indicators are chosen dependent on the content of the mining
industry.
Moreover, the Bayesian best-worst model we established can determine
indicators' weights in
different situations. Indeed, we can apply this model to the interested
study object and determine the
weights of its indicators given the study object is influenced by multiple
factors and data available.
Namely, once the model is applied, the importance among different factors
will be presented.

**2. Precise Interpretability**

The result from the ERC model reveals that our model performs well since it
is consistent with
phenomena in the real world. With the reasonable assumptions guaranteeing,
the statements
established by the ERC model can vindicate the positive effects on global
equity exerted by UNSRO
regulation.

**3. Innovative Combination**

Our Bayesian best-worst model built a connection between probability theory
and group
decision-making problems. The introduced Bayesian estimation innovatively
offsets the inability of
the best-worst method in preferences' amalgamation.

**4. Validated Scientific Knowledge**

The work we have finished is dependent on countless former researchers'
contributions. Many
of the assumptions made for the existence of UNSRO and the asteroid mining
industry are based on
validated scientific knowledge. Moreover, the inner structure and working
procedure of UNSRO are
established based on the United Nations and its departments.

### Weaknesses

**1. Accuracy Relies on Statistics**

The analysis of the traditional mining industry applied the Bayesian
best-worst model, in which
most of the statistics reflecting the traditional mining industry are
acquired from international
organizations and companies. The accuracy of each indicator's weight using
our model is dependent
on the data.

**2. Lack of Accuracy**

We made assumptions to further simplify and normalize the problem. However,
the
assumptions we made may not reflect reality well, thus leading to a lack of
accuracy. For instance,
*Assumption 3* cannot even hold in current international status. When
applying the models we
established, this shortcoming has to be taken into consideration.

**3. Lack of physical factor analysis**

Considering the particularity of asteroid mining, many physical factors
cannot be foreseen. And
due to the lack of description of physical factors in the indicators, the
model cannot effectively
analyze these factors.

### Generalizations

As we have discussed above, the management of the asteroid mining industry
is essentially a
common-pool resource distribution problem. Considering the growth in
population and the decrease
of disposable resources, our model can be adapted to many different
application scenarios. For
example, the distribution of satellite orbital shells and communication
frequencies. Though ITU is
involved in the allocation of frequencies to communications satellites,
under whose binding instruments all countries must treat frequencies as
limited resources, there's still massive perversion
from private companies.(*24*) Likewise, the administration of
deep-sea resources.

## Conclusion

We analyzed the problems and identified the area the problems are related
to. By reviewing
previous works, we use the divide-and-conquer strategy to tackle each
problem. We firstly
established global equity metrics for clearer categorization and
conciseness. Then, we selected seven
factors as indicators for two main aspects of global equity based on former
research. The resource
governance aspect includes data transparency, policy implementation
efficiency, fund management
level, accountability, and operating status, the sustainability impact
aspect includes environmental
impact, social impact, proportionality. Accordingly, we selected indexes for
measurement.

As for the possible scope of asteroid mining, we presumed the existence of
an organization
named the United Nations Space Resources Organization. Besides the
justification of its existence,
we established the purpose and principles of UNSRO, its inner hierarchy
structure, working
procedure, and relationships with other entities. Through the description
and study of UNSRO, we
reflected the regulations and development of the asteroid mining industry.
The other international
organizations are the collaborators of UNSRO, nations and some private
organizations are members
as well as investors of UNSRO. Humankind is the service object of UNSRO. The
exploration, object
assessment, decision-making in asteroid mining is done as an
interdepartmental achievement. The
actual mining part, however, is done by the A-nations according to our
definition.

To determine the impact of asteroid mining on global equity, we developed
the equity,
reciprocity, and competition model using the established global equity
metrics as indicators. By
making reasonable assumptions and idealizing the real world restrains into
mathematical
expressions, we analyzed the difference between the asteroid mining industry
with UNSRO
regulation and the asteroid mining industry without UNSRO regulation and
concluded that UNSRO
regulation not only increases the distribution of gain but also conclude
that the UNSRO regulation
makes the asteroid mining industry more sustainable

By analyzing the results concluded by changing the indicators, i.e., the
sensitivity analysis of
our equity, reciprocity, and competition model, we can see how the changes
in the conditions affect
global equity. We selected the data transparency indicator for demonstration
and concluded that if
data transparency is poor, the responders are more acceptable to inequitable
distributions, which
proves from another angle that data transparency is vital for global equity.

To determine the policies encouraging the asteroid mining industry while
promoting global
equity, we established the Bayesian best-worst model to assess the relative
importance among
indicators. Under the assumption that asteroid mining has a similar code of
practice and business
structure to the traditional mining industry, the relative importance of
each indicator, i.e., the weight
of each indicator, can be obtained by traditional mining industry
assessment. Using the Bayesian
best-worst model, we obtain the weight of each indicator. Concomitantly, we
came up with policies
with priority.

At the end of our paper, we made a sensitivity analysis, demonstrating that
our model has
stability under given assumptions and estimations. Further proved the
correctness of the global
equity metrics we established. In the following model evaluation, we
concluded the strengths as
well as weaknesses of our models and discussed some possible fields where
our model may be
applicable, such as satellite orbit shells' allocation and deep-sea resource
distribution.

## Acknowledgments

**Submit:** this article is a document of 2022 COMAP competition,
the manuscript is submitted and awarded with [**Meritous
winner**](/archive/model2/2022comap.pdf).

**Author contributions:** All authors contributed to the setup of
mathematical model with extensive literature review. Yu Ruotao prepared the
manuscript, Wang Yichen obtained and processed the data, Liu Xinrun plotted
figures.

**Competing interests:** no competing
interests.

**Data and materials availability:** All data
needed to evaluate the conclusions in the paper are present in the
paper
and/or the Supplementary Materials.

## References

1. Narayanan, S. (2016). Environmental and Social Impacts of Mining. National Seminar , February , 4–7. https://www.researchgate.net/publication/308937912_Environmental_and_social_impacts_of_mining_and_their_mitigation%0Ahttps://www.linkedin.com/pulse/environmental-social-impacts-cement-industries-narayanan
2. Sanchez, J. P., & McInnes, C. (2011). Asteroid resource map for near-Earth space. Journal of Spacecraft and Rockets , 48 (1), 153–165. https://doi.org/10.2514/1.49851
3. Klossek, P., Kullik, J., & van den Boogaart, K. G. (2016). A systemic approach to the problems of the rare earth market. Resources Policy , 50 , 131–140. https://doi.org/10.1016/j.resourpol.2016.09.005
4. Wong, K. K. . (2017). Governance Structure , Resource Allocation , and Equity Policy . 20 (1994), 257–289.
5. meaning of equity . (n.d.). Retrieved January 18, 2023, from https://languages.oup.com/google-dictionary-en/
6. Adams, J. S. (1965). Inequity In Social Exchange. Advances in Experimental Social Psychology , 2 (C), 267–299. https://doi.org/10.1016/S0065-2601(08)60108-2
7. Agrawal, A. (2003). Sustainable governance of common-pool resources: Context, methods, and politics. Annual Review of Anthropology , 32 , 243–262. https://doi.org/10.1146/annurev.anthro.32.061002.093112
8. Fisher, A. C., & Krutilla, J. v. (1975). Resource Conservation, Environmental Preservation, and the Rate of Discount. The Quarterly Journal of Economics , 89 (3), 358. https://doi.org/10.2307/1885257
9. Okpaleke, F. N., & Abraham-Dukuma, M. (2020). Dynamics of Resource Governance, Climate Change, and Security: Insights from Nigeria and Norway. Journal of Strategic Security , 13 (4), 123–140. https://doi.org/10.5038/1944-0472.13.4.1824
10. Bolton, B. G. E., & Ockenfels, A. (2016). ERC: A Theory of Equity , Reciprocity , and Competition. American Economic Review , 90 (1), 166–193.
11. Baca, K. A. (1993). Property Rights in Outer Space . 58 (4).
12. Henry, Hertzfeld, P., & Dunk, F. G. von der. (2005). Issues in Space Law: Bringing Space Law into the Commercial World: Property Rights Without Sovereignty. Chicago Journal of International Law , 6 , 81–99.
13. Tronchetti, F. (2010). Annex 2 - Treaty On Principles Governing The Activities Of States In The Exploration And Use Of Outer Space, Including The Moon And Other Celestial Bodies. The Exploitation of Natural Resources of the Moon and Other Celestial Bodies , 1962 (December 1963), 311–318. https://doi.org/10.1163/ej.9789004175358.i-382.55
14. resource data . (n.d.). Retrieved January 18, 2023, from https://www.resourcedata.org/organization/rgi
15. Sector, M., & Revenue Watch Institute. (2013). Resource Governance Index . 79 (2006), 2. http://www.resourcegovernance.org/sites/default/files/country_pdfs/qatarRGI2013.pdf
16. Collier, P. (2010). The political economy of natural resources. Social Research , 77 (4), 1105–1132.
17. Imburgia, L. C. J. S. (2011). Space Debris and Its Threat To National Security: a Proposal for a Binding International Agreement To Clean Up the Junk. Vanderbilt Journal of Transnational Law , 44 (3), 589.
18. Tammi, T. (2013). Dictator game giving and norms of redistribution: Does giving in the dictator game parallel with the supporting of income redistribution in the field? Journal of Socio-Economics , 43 , 44–48. https://doi.org/10.1016/j.socec.2013.01.002
19. Nations, U. (n.d.). UN documents . Retrieved January 18, 2023, from https://undocs.org/
20. Mohammadi, M., & Rezaei, J. (2020). Bayesian best-worst method: A probabilistic group decision making model. Omega (United Kingdom) , 96 , 102075. https://doi.org/10.1016/j.omega.2019.06.001
21. Triantaphyllou, E. (2000). Multi-Criteria Decision Making Methods . August , 5–21. https://doi.org/10.1007/978-1-4757-3157-6_2
22. Mou, Q., Xu, Z., & Liao, H. (2016). An intuitionistic fuzzy multiplicative best-worst method for multi-criteria group decision making. Information Sciences , 374 , 224–239. https://doi.org/10.1016/j.ins.2016.08.074
23. Falk, A. (2021). Bargaining and market behavior in Jerusalem, Ljubljana, Pittsburgh, and Tokyo: An experimental study (by Alvin E. Roth, Vesna Prasnikar, Masahiro Okuno-Fujiwara, and Shmuel Zamir). The Art of Experimental Economics: Twenty Top Papers Reviewed , 81 (5), 103–108. https://doi.org/10.4324/9781003019121-9
24. Izzaty, R. E., Astuti, B., & Cholimah, N. (1967). Why South Africa Matters. In Angewandte Chemie International Edition, 6(11), 951–952.
25. Policy Framework for Investment, 2015 Edition . (2015). OECD. https://doi.org/10.1787/9789264208667-en
26. Monetary Authority of Singapore. (n.d.). ​Guidelines on Outsourcing . ​Guidelines on Outsourcing. Retrieved January 18, 2023, from https://www.mas.gov.sg/regulation/guidelines/guidelines-on-outsourcing
27. The Global Fund. (2014). The Global Fund Risk Management Policy . https://www.theglobalfund.org/media/6018/core_riskmanagement_policy_en.pdf
28. Mobilising Evidence for Good Governance . (2020). OECD. https://doi.org/10.1787/3f6f736b-en
29. ILO. (1930). ILO Forced Labour Convention. C29 , 1930 (29). http://www.ilo.org/dyn/normlex/en/f?p=NORMLEXPUB:12100:0::NO::P12100_ILO_CODE:C029
30. Mitzkewitz, M., & Nagel, R. (1993). Experimental results on ultimatum games with incomplete information. International Journal of Game Theory , 22 (2), 171–198. https://doi.org/10.1007/BF01243649
