---
title: Network Models for Breast Cancer Stratification
category: iGEM
order: 5
summary: Explore how network propagation can group patients by patterns of somatic mutations.
zh:
  title: 基于体细胞突变网络传播的乳腺癌分层
year: 2022
---

## Downloads

- [Competition report · PDF](/archive/model5/iGEM2022survival.pdf)
- [Supporting files · RAR](/archive/stratification-1.rar)

## Abstract

Based on a meta-analysis of multiple databases, the global 1-, 3-, 5-,
10-year pooled survival rates in women with breast cancer were 0.92,
0.75, 0.73, and 0.61, and the 10-year recurrence rate ranges from 3% to
15. Because cancer is heterogeneous, the treatment selection is highly
customized and based on stratification. Thus, breast cancer
stratification is of critical clinical utility. As pointed out in the
previous research, certain inherited “high penetrance” gene mutations
greatly increase breast cancer risk. In this passage, we set a
mathematical framework for somatic mutation-based network propagation
breast cancer stratification. In Section 1, we give an overview of the
previous research around the data extraction of breast cancer, i.e.,
assay methods, and former mathematical approaches to data clustering. In
Section 2, we describe the network propagation model from a random walk
process. Finally, we discuss the current prognosis analysis framework in
Section 3.

**Keywords: Breast Cancer, Somatic Mutation, Gene-Protein Network,
Network Propagation, Cox Regression, Random Walk**

## Breast Cancer Stratification

### Overview

Breast cancer stratification has been developed for a prolonged period and
is still a topic under debate due to the heterogeneous nature of cancer.(*1*, *2*) The
stratification of breast cancer is vital for treatment method selection as
it provides a reference for treatment selection. For instance, adjuvant
chemotherapy is only effective for roughly 15% of the patient population
having early-stage breast cancer, this ratio could be alleviated by
introducing a more specified stratification.(*3*) The hormonal
treatment for metastasis risk reduction is dependent on the expression
level.(*4*)
Moreover, a more specified stratification method is able to contribute to a
better understanding of cancer diagnosis and treatment.(*5*, *6*)

Breast cancer stratification is based on the morphology in the first place,
including patient age, axillary lymph node status, tumor size, histological
features, hormone receptor status, and HER-2 status.(*7*) As the detection
methods advance, more information can be derived on a molecular level. Based
on the molecule subtypes, breast cancer can be further classified by the
expression of three key receptors, i.e., estrogen receptor, progesterone
receptors, and HER-2.(*8*) However, patients with similar clinical
and pathological features vary greatly in therapy outcomes.(*9*) In the first decade
of the 21st century, a lot of attention had gathered around microarray
profiling because of the emergence of DNA microarray technology.(*10*, *11*) The
two
main types are cDNA microarrays and oligonucleotide microarrays.(*12*, *13*) From
then
on, much progrhavehasn made. Currently, there are multiple commercial
microarray tests for different clinical decision-making such as Oncotype DX,
MammaPrint, PAM50-risk of recurrence score, Breast Cancer Index, and
EndoPredict.From then on, much progrhavehasn made. Currently, there are
multiple commercial microarray tests for different clinical decision-making
such as Oncotype DX, MammaPrint, PAM50-risk of recurrence score, Breast
Cancer Index, and EndoPredict.(*14*, *18*) A thorough review of the statistical
methods and current developments of the microarray can be found in the
citation here.(*19*)
However, the drawback of gene profiling based on
microarrays is the instability of the stratification result.(*1*, *20*, *21*) Relatively
speaking,
the stratification based on somatic mutation is more stable and is becoming
widely recognized nowadays.(*22*)

### Stratification Approaches

Currently, a huge number of clinical guidelines are based on single gene
mutation.(*23*) As
reported by a lot of research, somatic mutations in the PIK3CA gene are
strongly correlated with the expression of the estrogen receptor.(*24*-*26*) By
integrating the
breast cancer somatic mutation data with the gene-protein network, a more
detailed stratification of breast cancer can be derived. We give a glimpse
of the current methods applied in breast cancer stratification in the next
section, i.e., clustering methods, and provide a mathematical framework
specifically for breast cancer stratification using somatic mutation-based
network propagation.

### Stratification Approaches

An enormous amount of effort has been made searching for a one-size-fits-all
stratification method for breast cancer. However, there is no such thing as
a perfect stratification method, as is pointed out by Jane et al.(*27*) By
categorizing gene-related data into different strata, this problem can be
treated as a data clustering problem. We introduce the core ideas of the
commonly used clustering methods along with the introduction of some
state-of-the-art methods to provide the readers with a broader view of gene
profiling.

Multiple summary articles have given detailed categorization of clustering
methods, however, none of them are specifically designed for gene
profiling.(*28*-*33*) In gene
profiling, there are approximately 5 major classical clustering methods, and
we discuss them respectively, including (a). Hierarchical
clustering/clustering based on connection, (b). Partitional clustering, (c).
Clustering based on density, (d). Clustering based on finite elements, (e).
Clustering based on distribution.

Hierarchical clustering is the earliest applied method in gene profiling. In
2000, Alzadeh et al. discovered three subtypes of diffuse large B-cell
lymphoma using hierarchical clustering.(*28*) Therese et al. classified breast
carcinomas based on the variations in gene expressions using hierarchical
clustering in 2001.(*34*) It can be done either through an
agglomerative process or a divisive process.30 The drawback of hierarchical
clustering includes the rejection of missing data, difficulty in finding the
cluster quantity, and the inability to handle a massive amount of data.

Partitional clustering can be divided into two steps: selecting the initial
clusters and using an iterative algorithm to update the clusters. Of which
k-means and k-medoid are applied the most. Inderjit et al. derived the
weighted kernel k-means and spectral clustering to overcome the subjective
shortcoming of the partitional clustering methods.(*35*) In 2021, Sehhati
et
al. applied the combination method of k-means and random forest to predict
recurrence in biological networks made from gene expression data.(*36*)

Clustering based on density is able to perform clustering on massive
datasets through a two-step process. By constructing a map of the relevant
portion of the data space, the calculation for density function is promoted.
(*28*) Of
all the
density-based clustering methods, DBSCAN, DENCLUE, and OPTIC are favored for
their low algorithm complexity.(*37*-*39*) Joshua et al. designed the PSCAN
system,
which is a parallel implementation of DBSCAN, for robust protein clustering.
(*40*) Edla
et al.
combined k-means with DBSCAN to cluster the gene expression data.(*41*)

Clustering based on finite elements owns the advantage of fast calculation.
In regards to computational complexity, STING and OptiGrid are the optimal
choices.(*42*, *43*) However,
adopting these methods requires the initial setting of the threshold value
of the size of the grid. To overcome this shortcoming, adaptive grids are
recommended for optimization.

Clustering based on distribution requires prerequisites, i.e., the
distribution of each variable. In practice, the distributions are usually
yet to be elucidated. Thus, this clustering method has a relatively narrow
application in gene profiling.

In recent years, more novel clustering methods are coming into sight due to
the upgrade in computing ability. For instance, the minimum spanning tree,
subspace clustering, mutual information clustering, and multi-clustering.
Liu et al. proposed a multiple graph spectral clustering method integrated
with graph association to contribute to the discovery of functional
molecules, which in turn determine their association among cancer diseases.
(*43*)
Yongfu et
al. proposed a deep embedded refined clustering method for breast cancer
differentiation based on DNA methylation to study the differentiation of
breast cancer.(*44*) This method is based on the
dimensionality
reduction of the methylation data and the clustering algorithm based on the
soft assignment of the latent space provided by the autoencoder. Zhaopeng et
al. proposed a single-cell self-paced clustering based on nonnegative matrix
factorization using the F norm.(*45*) An illustration of the relationship
among
the clustering methods we discussed is shown in Figure 1.

![Figure 1. The classification of clustering methods.](/archive/model5/Figure-1.png)

Figure 1. The classification of clustering methods.

The columns in blue indicate the
traditional clustering methods and the columns in red
indicate the novel clustering methods.

## Stratification Based on Somatic Mutation

In the following subsections, we first give some available data sources in
Section 2.1. In Section 2.2, we give the mathematical layout of the
network-based stratification in a logical order. In Section 2.3, we discuss
the applicability of machine learning techniques in network propagation.

### Data Sources

There are multiple relevant research focusing on breast cancer
stratification based on somatic mutation profiles. The major data sources
are The Cancer Genome Atlas (TCGA) project, the COSMIC database, the STRING
database, KEGG database, the Genecards, and the GEO database.(*46*-*51*) The Cancer Genome
Atlas was brought up by the National Human Genome Research Institute in
2006, more than 20000 types of primary cancers are molecularly characterized
with corresponding normal samples.(*46*) The Catalogue Of Somatic Mutations In
Cancer provides the largest and widest database for somatic mutation
influence on human cancer.(*48*) STRING is a database providing the
interactions among proteins.(*49*) Gene Expression Omnibus is a public
functional genomics database that provides users with curated gene
expression profiles and corresponding experiments.(*47*) KEGG is a
knowledge
database for systematic analysis of gene functions, linking genomic
information with higher-order functional information.(*51*) GeneCards is a
database of human genomes, transcriptomes, and proteomes.(*50*)

Of note, one should consider eliminating the effect of other irrelevant
factors such as cigarette smoking, drinking, race, and ethnicity based on
breast cancer epidemiology surveys.(*52*-*54*)

### Network-Based Stratification

#### Gene-Protein Network

The gene-protein network is composed of the protein-protein network and the
gene-gene network. Their relationship is hierarchical since the translation
of protein is dependent on the genes’ expression status. The interactions
among proteins constitute a vital part of cell physiological activities.
Proteins are the main structural elements of biological tissues as well as
the carriers for most of the cellular biochemical reactions, for instance,
large protein complexes contribute to the fundamental processes in cell
mechanisms including DNA transcription, DNA replication, and so on.(*55*) The
introduction of the protein-protein network is to illustrate the
interactions among key molecules and provide guidelines for the design of
the targeted therapeutic agents accordingly.(*56*-*58*) By complementing
the
gene-gene network, more valuable biomarkers could be identified.(*59*)

Currently, one of the most difficult challenges in the past genome era is
the identification of the protein function, and a widely recognized solution
is through the network.(*60*) By recognizing the protein types as
nodes
and relationships as edges, one can use the graph theory for further
analysis, which is indicated by <math><semantics><mrow><mi>G</mi><mo>=</mo><mo>&lt;</mo><mi>V</mi><mo>,</mo><mi>E</mi><mo>&gt;</mo></mrow></semantics></math> in the next section. Many biological features can be represented
intuitively by the graphs. Jeong et al. found that the network topological
structure is merely affected by random mutations in their research on
Saccharomyces cerevisiae. Han et al. proved the distorting effect of
sampling on the apparent topology of scale-free networks by yeast two-hybrid
technique.(*61*)

There are multiple ways to visualize the network, one way is the integrated
circuit with signaling molecules affecting cancer cells as nodes and
metabolic pathways as edges, and according to Douglas et al., the circuit
can be segmented into subcircuits responsible for diverse functions of the
cell.(*62*)
After
a thorough review of breast cancer metabolic pathways, we give a visualized
demonstration of triple-negative breast cancer metabolic pathways shown in
Figure 2. Besides, we retrieved a figure of the gene-gene
interaction
network from the Genecards, which is shown in Figure 3.

![Figure 2. The major metabolic pathways of TNBC.](/archive/model5/Figure-2.jpg)

Figure 2. The major metabolic pathways of TNBC.

This figure demonstrates the major
metabolic pathways of triple-negative breast cancer.

![Figure 3. The network of genes.](/archive/model5/Figure-3.png)

Figure 3. The network of genes.

This
figure is retrieved from the Genecards.(*50*)
This
figure provides a network view of gene-gene interaction in
breast cancer.

#### Network Propagation

Since each gene only corresponds to a few biomolecules, the data we obtained
are sparse, which is not applicable for machine learning techniques.(*48*) Here
we
introduce the supervised random walk method to amplify the gene mutation
effect on breast cancer. To avoid the erosion of pathway signals and the
complication of cancer subtype identification, we adapt the mathematical
framework established by Zhang et al., who augmented a cost function term in
the original supervised random walk model applied in social network
analyzing.(*63*,
*64*)

<table><thead><tr><th><b>Notation</b></th><th><b>Interpretation</b></th></tr></thead><tbody><tr><th><math><semantics><mi>V</mi></semantics></math></th><td> The set containing genes as nodes </td></tr><tr><th><math><semantics><mi>E</mi></semantics></math></th><td> The set containing the molecular interactions as edges </td></tr><tr><th><math><semantics><mi>G</mi></semantics></math></th><td> The graph composed of nodes and edges </td></tr><tr><th><math><semantics><mrow><msup><mi>P</mi><mi>b</mi></msup></mrow></semantics></math></th><td> The tumor-by-gene binary matrix (b=0 for wild-type and 1 for mutated type) </td></tr><tr><th><math><semantics><mi>Q</mi></semantics></math></th><td> The degree normalized adjacency matrix of a graph </td></tr><tr><th><math><semantics><mi>α</mi></semantics></math></th><td> The probability for a mutated gene to mutate back to the wild-type gene </td></tr><tr><th><math><semantics><mrow><msup><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></msup></mrow></semantics></math></th><td> The random walk score matrix at time t </td></tr><tr><th><math><semantics><mi>P</mi></semantics></math></th><td> The stable random walk score matrix </td></tr><tr><th><math><semantics><mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></semantics></math></th><td> The activation score for a molecular interaction </td></tr><tr><th><math><semantics><mrow><mover><mrow><msub><mi>x</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mo stretchy="true">→ </mo></mover></mrow></semantics></math></th><td> The feature vector corresponding to the vertices <math><semantics><mrow><mo stretchy="false">(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="false">)</mo></mrow></semantics></math></td></tr><tr><th><math><semantics><mrow><mover><mi>w</mi><mo stretchy="true">→ </mo></mover></mrow></semantics></math></th><td> The feature weight vector containing weights for each feature </td></tr><tr><th><math><semantics><mi>M</mi></semantics></math></th><td> The total number of the tumors </td></tr><tr><th><math display="block"><semantics><mrow><mover><mrow><msub><mi>p</mi><mi>u</mi></msub></mrow><mo stretchy="true">→ </mo></mover></mrow></semantics></math></th><td> The u-th row of the matrix P, indicates the mutation profile of tumor u </td></tr><tr><th><math display="block"><semantics><mrow><mover><mrow><msub><mi>c</mi><mi>A</mi></msub></mrow><mo stretchy="true">→ </mo></mover></mrow></semantics></math></th><td> The centroid vector of the true subtype A of u </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>M</mi><mi>A</mi></msub></mrow></semantics></math></th><td> The number of tumors in subtype A </td></tr><tr><th><math display="block"><semantics><mi>λ</mi></semantics></math></th><td> The hyperparameter used for parameters’ sparsity control </td></tr><tr><th><math display="block"><semantics><mi>β</mi></semantics></math></th><td> The hyperparameter used for model nonlinearity control </td></tr><tr><th><math display="block"><semantics><mi>S</mi></semantics></math></th><td> The set of all subtypes </td></tr><tr><th><math display="block"><semantics><mrow><mi>F</mi><mo stretchy="false">(</mo><mo>⋅</mo><mo stretchy="false">)</mo></mrow></semantics></math></th><td> The edge strength function takes feature vectors as input and outputs the corresponding strength </td></tr><tr><th><math display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mo>⋅</mo><mo stretchy="false">)</mo></mrow></semantics></math></th><td> The encoder function takes feature vectors as input for future processing </td></tr><tr><th><math display="block"><semantics><mrow><mi>g</mi><mo stretchy="false">(</mo><mo>⋅</mo><mo stretchy="false">)</mo></mrow></semantics></math></th><td> The decoder function takes the processed feature vectors as input and outputs centroids and latent features </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>ω</mi><mi>i</mi></msub></mrow></semantics></math></th><td> The i-th layer weight for stacked auto encoder </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>b</mi><mi>i</mi></msub></mrow></semantics></math></th><td> The ith layer bias for stacked auto encoder </td></tr><tr><th><math display="block"><semantics><mrow><mover><mi>P</mi><mo stretchy="true">¯ </mo></mover></mrow></semantics></math></th><td> The auxiliary distribution matrix </td></tr><tr><th><math display="block"><semantics><mrow><mover><mrow><msub><mi>p</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mo stretchy="true">˜ </mo></mover></mrow></semantics></math></th><td> The <math><semantics><mrow><mo stretchy="false">(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="false">)</mo></mrow></semantics></math> component of the matrix <math><semantics><mrow><mover><mi>P</mi><mo stretchy="true">˜ </mo></mover></mrow></semantics></math></td></tr><tr><th><math display="block"><semantics><mrow><mover><mi>Q</mi><mo stretchy="true">¯ </mo></mover></mrow></semantics></math></th><td> The transformation matrix </td></tr><tr><th><math display="block"><semantics><mrow><mover><mrow><msub><mi>q</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mo stretchy="true">˜ </mo></mover></mrow></semantics></math></th><td> The <math display="block"><semantics><mrow><mo stretchy="false">(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="false">)</mo></mrow></semantics></math></td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>z</mi><mi>i</mi></msub></mrow></semantics></math></th><td> The ith component of latent feature </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>f</mi><mi>i</mi></msub></mrow></semantics></math></th><td> The frequency of the j-th soft cluster </td></tr><tr><th><math display="block"><semantics><mrow><msub><mi>μ</mi><mi>j</mi></msub></mrow></semantics></math></th><td> The centroid of the j-th column </td></tr><tr><th><math display="block"><semantics><mrow><mover><mi>u</mi><mo stretchy="true">→ </mo></mover></mrow></semantics></math></th><td> The output vector of the decoder </td></tr></tbody></table>

Table 1. The
notation table.

The interaction among genes can be viewed as a network with each gene as a
node and their relationships as edges. Now that the layout of the graph
<math><semantics><mrow><mi>G</mi><mo>=</mo><mo>&lt;</mo><mi>V</mi><mo>,</mo><mi>E</mi><mo>&gt;</mo></mrow></semantics></math>
is given. Since both the network of the graph and the relationship
among nodes contain partial information, we take them into account. As
the network propagates with time, the random walk process can be
represented as

<math display="block"><semantics><mrow><msup><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></msup><mo>=</mo><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><mi>α</mi><mo stretchy="false">)</mo><mo>*</mo><msup><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>t</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></msup><mo>*</mo><mi>Q</mi><mo>+</mo><mi>α</mi><mo>*</mo><msup><mi>P</mi><mn>0</mn></msup></mrow></semantics></math>

(1)

The <math><semantics><mrow><msup><mi>P</mi><mi>b</mi></msup></mrow></semantics></math> term represents the mutation profile of each tumor. As the
convergence criterion is met, i.e.,

<math display="block"><semantics><mrow><msup><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></msup><mo>≈</mo><msup><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>t</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></msup></mrow></semantics></math>

(2)

The obtained stationary random walk score matrix <math><semantics><mrow><msup><mi>P</mi><mrow><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></msup></mrow></semantics></math> becomes a smoothed tumor-by-gene matrix, which is referred to as the
propagated mutation profiles.(*63*) The matrix Q is updated in each
iteration by

<math display="block"><semantics><mrow><msub><mi>q</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mrow><mi>I</mi><mo stretchy="false">(</mo><mo stretchy="false">(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="false">)</mo><mo>∈</mo><mi>E</mi><mo stretchy="false">)</mo><mo>*</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mrow><mstyle><munder><mo>∑</mo><mi>k</mi></munder><mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>k</mi></mrow></msub></mrow></mstyle></mrow></mfrac></mrow></semantics></math>

(3)

Where

<math display="block"><semantics><mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover><mo>⋅</mo><mover><mrow><msub><mi>x</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mo stretchy="true">→</mo></mover></mrow></msup></mrow></mfrac></mrow></semantics></math>

(4)

The feature weight vector <math><semantics><mrow><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></semantics></math> is obtained as the process iterates. The centroid vector of the
breast cancer subtype a is defined as the average of all profiles in subtype
A besides u, in order to prevent the leak of information during the
iteration.

<math display="block"><semantics><mrow><mover><mrow><msub><mi>c</mi><mi>A</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>:</mo><mo>=</mo><mfrac><mn>1</mn><mrow><msub><mi>M</mi><mi>A</mi></msub><mo>−</mo><mn>1</mn></mrow></mfrac><mstyle><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>A</mi><mo>,</mo><mi>v</mi><mo>∉</mo><mi>u</mi></mrow></munder><mrow><mover><mrow><msub><mi>p</mi><mi>v</mi></msub></mrow><mo stretchy="true">⇀</mo></mover></mrow></mstyle></mrow></semantics></math>

(5)

The optimization problem can be stated as below.

<math display="block"><semantics><mrow><munder><mrow><mi>min</mi></mrow><mrow><mover><mi>w</mi><mo stretchy="true">→</mo></mover></mrow></munder><mi>F</mi><mo stretchy="false">(</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mi>λ</mi><mo>*</mo><msub><mrow><mrow><mo stretchy="true">‖</mo><mrow><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow><mo stretchy="true">‖</mo></mrow></mrow><mn>1</mn></msub><mo>+</mo><mstyle><munderover><mo>∑</mo><mrow><mi>m</mi><mo>=</mo><mn>1</mn></mrow><mi>M</mi></munderover><mrow><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>β</mi><mo>*</mo><msub><mi>D</mi><mi>u</mi></msub></mrow></msup></mrow></mfrac><mo>=</mo></mrow></mstyle><mi>λ</mi><mo>*</mo><msub><mrow><mrow><mo stretchy="true">‖</mo><mrow><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow><mo stretchy="true">‖</mo></mrow></mrow><mn>1</mn></msub><mo>+</mo><mi>f</mi><mo stretchy="false">(</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>

(6)

<math display="block"><semantics><mrow><msub><mi>D</mi><mi>u</mi></msub><mo>=</mo><msubsup><mrow><mrow><mo stretchy="true">‖</mo><mrow><mover><mrow><msub><mi>p</mi><mi>u</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msub><mi>c</mi><mi>A</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">‖</mo></mrow></mrow><mn>2</mn><mn>2</mn></msubsup><mo>−</mo><munder><mrow><mi>min</mi></mrow><mrow><mi>B</mi><mo>≠</mo><mi>A</mi></mrow></munder><msubsup><mrow><mrow><mo stretchy="true">‖</mo><mrow><mover><mrow><msub><mi>p</mi><mi>u</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msub><mi>c</mi><mi>B</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">‖</mo></mrow></mrow><mn>2</mn><mn>2</mn></msubsup></mrow></semantics></math>

(7)

The first equation indicates that the edge strength is optimized when for
any node, the random walk process is more likely to establish a connection
with those who are known connected to the node. The second term introduces
the effect of classification error, which has a great sensitivity due to the
property of the sigmoid function.(*65*) The second equation exhibits the
quantity
difference of the distance between tumor u and its corresponding centroid
and the distance to the nearest centroid.

The edge strength function can be obtained using the gradient descent
method.(*66*) By taking the partial derivative of
the above two equations with respect to the weight vector, we have

<math display="block"><semantics><mrow><mfrac><mrow><mo>∂</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover><mo stretchy="false">)</mo></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo>=</mo><mi>sgn</mi><mo stretchy="false">(</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>λ</mi><mo>+</mo><mstyle><munderover><mo>∑</mo><mrow><mi>m</mi><mo>=</mo><mn>1</mn></mrow><mi>M</mi></munderover><mrow><mi>β</mi><mo>*</mo><mi>f</mi><mo stretchy="false">(</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><mi>f</mi><mo stretchy="false">(</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow></mstyle><mo>*</mo><mfrac><mrow><mo>∂</mo><msub><mi>D</mi><mi>m</mi></msub></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac></mrow></semantics></math>

(8)

<math display="block"><semantics><mrow><mfrac><mrow><mo>∂</mo><msub><mi>D</mi><mi>m</mi></msub></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo>=</mo><mn>2</mn><mo stretchy="false">(</mo><mover><mrow><msub><mi>p</mi><mi>u</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msub><mi>c</mi><mi>A</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">(</mo><mfrac><mrow><mo>∂</mo><mover><mrow><msub><mi>p</mi><mi>u</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo>−</mo><mfrac><mrow><mo>∂</mo><mover><mrow><msub><mi>c</mi><mi>A</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo stretchy="false">)</mo><mo>−</mo><mn>2</mn><mo stretchy="false">(</mo><mover><mrow><msub><mi>p</mi><mi>u</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msub><mi>c</mi><mi>B</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">(</mo><mfrac><mrow><mo>∂</mo><mover><mrow><msub><mi>p</mi><mi>u</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo>−</mo><mfrac><mrow><mo>∂</mo><mover><mrow><msub><mi>c</mi><mi>B</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo stretchy="false">)</mo></mrow></semantics></math>

(9)

Calculating the above two formulas requires the partial derivative of <math><semantics><mrow><mover><mrow><msub><mi>p</mi><mi>u</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow></semantics></math>
with respect to the weight vector, then we take the partial derivatives of
the matrix P,Q.

<math display="block"><semantics><mrow><mfrac><mrow><mo>∂</mo><mi>P</mi></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo>=</mo><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><mi>α</mi><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">(</mo><mfrac><mrow><mo>∂</mo><mi>P</mi></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo>*</mo><mi>Q</mi><mo>+</mo><mfrac><mrow><mo>∂</mo><mi>Q</mi></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo>*</mo><mi>P</mi><mo stretchy="false">)</mo></mrow></semantics></math>

(10)

<math display="block"><semantics><mrow><mfrac><mrow><mo>∂</mo><msub><mi>q</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>I</mi><mo stretchy="false">(</mo><mo stretchy="false">(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="false">)</mo><mo>∈</mo><mi>E</mi><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">(</mo><mfrac><mrow><mo>∂</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo>*</mo><mstyle><munder><mo>∑</mo><mi>k</mi></munder><mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>k</mi></mrow></msub></mrow></mstyle><mo>+</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>*</mo><mstyle><munder><mo>∑</mo><mi>k</mi></munder><mrow><mfrac><mrow><mo>∂</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>k</mi></mrow></msub></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac></mrow></mstyle><mo stretchy="false">)</mo></mrow><mrow><msup><mrow><mo stretchy="false">(</mo><mstyle><munder><mo>∑</mo><mi>k</mi></munder><mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>k</mi></mrow></msub></mrow></mstyle><mo stretchy="false">)</mo></mrow><mn>2</mn></msup></mrow></mfrac></mrow></semantics></math>

(11)

Where

<math display="block"><semantics><mrow><mfrac><mrow><mo>∂</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mrow><mo>∂</mo><mover><mi>w</mi><mo stretchy="true">⇀</mo></mover></mrow></mfrac><mo>=</mo><msub><mi>x</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>*</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>*</mo><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo stretchy="false">)</mo></mrow></semantics></math>

(12)

Thus, we have obtained all the mathematical framework for the random
walk-based network propagation. Based on the network established, the
categorization of a tumor <math><semantics><mi>x</mi></semantics></math>
by its profile <math><semantics><mrow><msubsup><mi>P</mi><mi>x</mi><mn>0</mn></msubsup></mrow></semantics></math> can be expressed as

<math display="block"><semantics><mrow><mi>X</mi><mo>=</mo><munder><mrow><mi>arg</mi><mi>min</mi></mrow><mrow><mi>X</mi><mo>∈</mo><mi>S</mi></mrow></munder><msubsup><mrow><mrow><mo stretchy="true">‖</mo><mrow><mover><mrow><msub><mi>p</mi><mi>x</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msub><mi>c</mi><mi>x</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">‖</mo></mrow></mrow><mn>2</mn><mn>2</mn></msubsup></mrow></semantics></math>

(13)

<math><semantics><mi>X</mi></semantics></math> is the type that tumor <math><semantics><mi>x</mi></semantics></math> belongs to. The propagated mutation profile is obtained by
iteration.

### Machine Learning Techniques

Several studies have validated machine learning as an adjuvant strategy for
cancer stratification. Machine learning can aid in the construction of
gene-protein networks, data clustering, and prognosis under the network
propagation paradigm outlined. We discuss them separately.

Machine learning aided prognosis emerged in recent years. Mark et al.
suggested a unique method for identifying somatic mutation-based prognostic
signatures using a neural network. They divided the data at random into two
sets, one for training and one for validation. They identified the mutant
genes related to patient survival by utilizing single variate Cox
regression. The multivariate Cox regression is then subjected to
bidirectional stepwise model selection to yield the final predictive somatic
mutation gene signature. The final signature is used to compute risk scores
for each patient in the dataset.(*67*) The flow chart is shown as Figure 4.

![Figure 4. The machine learning techniques used in breast cancer classification.](/archive/model5/Figure-4.png)

Figure 4. The machine learning techniques used in breast cancer classification.

Machine learning techniques are used in cancer subtype clustering to improve
model accuracy and clustering convergence speed. Suleyman et al.
investigated the robustness and accuracy of five major techniques: random
forest, support vector machine, C4.5, naïve Bayesian, and k-nearest
neighbor. They discovered that when dealing with sparse data, such as
somatic mutation, the random forest works well.(*68*) Narjes et al.
used deep embedded clustering to classify breast cancer into four
categories.(*69*) We include DEC in our discussion since
it shows potential for future research utilizing the methodology proposed by
Narjes et al.

DEC is an iterative method combining clustering and feature embedment. There
are two major procedures in each cycle. The data in Euclidean space are
transformed into a parametric space using a stack automatic encoder, where
the similarity of the original sparse data is increased. To cluster the data
in the parametric space, k-means is used. The centroids are refreshed in
each iteration using Kullback-Leibler divergence minimization and gradually
approach the defined underlying real subtype.

The construction of the gene-protein network was supported by machine
learning. Zhang et al. used a random walk within the context of a machine
learning-based gene-protein network to classify cancers based on somatic
mutations.(*70*) Their model NBS2 is designed as a
supervised model, where a minimization target function is designed towards
the Euclidean distance-based tumor classification error.

## Prognosis

The purpose of this section is to verify the validity of the obtained
stratification of breast cancer. For completeness, we give the mathematical
framework of the prognosis model in Section 3.1 and a pilot result
interpretation in Section 3.2.

### Proportional Hazards Model

To verify the stratification of breast cancer subtypes obtained in Section
2, we perform the prognosis analysis in this section. First and foremost, we
list the mathematical symbols in Table 2 for later
convenience.

<table><thead><tr><th><b>Notation</b></th><th><b>Interpretation</b></th></tr></thead><tbody><tr><th><math><semantics><mi>t</mi></semantics></math></th><td> The interested time (t&gt;0 is assumed) </td></tr><tr><th><math><semantics><mrow><msub><mi>t</mi><mrow><mi>j</mi><mi>i</mi></mrow></msub></mrow></semantics></math></th><td> The survey time of the j-th individual </td></tr><tr><th><math><semantics><mrow><msub><mi>d</mi><mi>i</mi></msub></mrow></semantics></math></th><td> The reported number of death occurred at <math><semantics><mrow><msub><mi>t</mi><mi>i</mi></msub></mrow></semantics></math></td></tr><tr><th><math><semantics><mrow><msub><mi>n</mi><mi>i</mi></msub></mrow></semantics></math></th><td> The number of individuals known to have survived at <math><semantics><mrow><msub><mi>t</mi><mi>i</mi></msub></mrow></semantics></math></td></tr><tr><th><math><semantics><mi>T</mi></semantics></math></th><td> The continuous random variable indicating the time </td></tr><tr><th><math><semantics><mrow><msub><mi>X</mi><mrow><mi>j</mi><mi>k</mi></mrow></msub></mrow></semantics></math></th><td> The random variable indicating the expression level of the k-th gene on the j-th individual </td></tr><tr><th><math><semantics><mrow><mover><mrow><msub><mi>X</mi><mi>j</mi></msub></mrow><mo stretchy="true">→ </mo></mover></mrow></semantics></math></th><td> The gene expression vector of the j-th individual </td></tr><tr><th><math><semantics><mrow><msub><mi>β</mi><mrow><mi>m</mi><mi>k</mi></mrow></msub></mrow></semantics></math></th><td> The weight for the k-th gene belonging to the m-th cluster </td></tr><tr><th><math><semantics><mrow><mover><mrow><msub><mi>β</mi><mi>m</mi></msub></mrow><mo stretchy="true">→ </mo></mover></mrow></semantics></math></th><td> The synthesized weight factor for the selected genes </td></tr><tr><th><math><semantics><mi>J</mi></semantics></math></th><td> The total number of data samples/individuals </td></tr><tr><th><math><semantics><mi>M</mi></semantics></math></th><td> The total number of clusters obtained </td></tr><tr><th><math><semantics><mi>N</mi></semantics></math></th><td> The total number of the genes we selected </td></tr><tr><th><math><semantics><mrow><mi>S</mi><mo stretchy="false">(</mo><mo>⋅</mo><mo stretchy="false">)</mo></mrow></semantics></math></th><td> The total number of the genes we selected </td></tr><tr><th><math><semantics><mrow><mi>λ</mi><mo stretchy="false">(</mo><mo>⋅</mo><mo stretchy="false">)</mo></mrow></semantics></math></th><td> The survival function </td></tr><tr><th><math><semantics><mrow><mi>P</mi><mo stretchy="false">(</mo><mo>⋅</mo><mo stretchy="false">)</mo></mrow> The hazard function </semantics></math></th><td> The probability function </td></tr><tr><th><math><semantics><mrow><msub><mi>c</mi><mi>j</mi></msub></mrow></semantics></math></th><td> The censoring time of the j-th individual </td></tr></tbody></table>

Table 2. The
notation table.

The survival function <math><semantics><mrow><mi>S</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math> indicates the probability that a patient of interest will survive at
time t.(*71*) Since the survival function cannot be
derived directly, we apply the Kaplan-Meier estimator of <math><semantics><mrow><mi>S</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math> for approximation, which is represented with a hat.(*72*)

<math display="block"><semantics><mrow><mover><mi>S</mi><mo stretchy="true">^</mo></mover><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mstyle><munder><mo>∏</mo><mrow><mi>i</mi><mo>:</mo><msub><mi>t</mi><mi>i</mi></msub><mo>&lt;</mo><mi>t</mi></mrow></munder><mrow><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><mfrac><mrow><msub><mi>d</mi><mi>i</mi></msub></mrow><mrow><msub><mi>n</mi><mi>i</mi></msub></mrow></mfrac><mo stretchy="false">)</mo></mrow></mstyle></mrow></semantics></math>

(14)

However, since the Kaplan-Meier estimator doesn’t take covariates into
account, we introduce the Breslow estimator to derive the estimator for the
survival function.(*27*) Since the survival function can also
be expressed as

<math display="block"><semantics><mrow><mi>S</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>P</mi><mo>{</mo><mi>T</mi><mo>&gt;</mo><mi>t</mi><mo>}</mo><mo>=</mo><mn>1</mn><mo>−</mo><mi>F</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>

(15)

Where <math><semantics><mrow><mi>F</mi><mo stretchy="false">(</mo><mo>⋅</mo><mo stretchy="false">)</mo></mrow></semantics></math> indicates the cumulative distribution function. Thus, we can apply
the quantities defined in the probability theory to elucidate the effect
brought by genes. The probability density function <math><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mo>⋅</mo><mo stretchy="false">)</mo></mrow></semantics></math> satisfies

<math display="block"><semantics><mrow><mi>f</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mo>−</mo><mfrac><mi>d</mi><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mi>S</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>

(16)

The hazard function is introduced to measure the event rate at the
interested time, by definition(*73*)

<math display="block"><semantics><mrow><mi>λ</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><munder><mrow><mi>lim</mi></mrow><mrow><mi>d</mi><mi>t</mi><mo>→</mo><mi>∞</mi></mrow></munder><mfrac><mrow><mi>P</mi><mo stretchy="false">(</mo><mi>t</mi><mo>≤</mo><mi>T</mi><mo>≤</mo><mi>t</mi><mo>+</mo><mi>d</mi><mi>t</mi><mo stretchy="false">)</mo></mrow><mrow><mi>S</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>*</mo><mi>d</mi><mi>t</mi></mrow></mfrac></mrow></semantics></math>

(17)

Which is tightly linked to the survival function. Combining the above two
formulas, their relationship satisfies

<math display="block"><semantics><mrow><mi>λ</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mo>−</mo><mfrac><mi>d</mi><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mi>lg</mi><mo stretchy="false">(</mo><mi>S</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow></semantics></math>

(18)

By integrating Formula (18) over time, we get the
cumulative hazard function, indicating the hazard accumulated over time.

<math display="block"><semantics><mrow><mi>Λ</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mstyle><mrow><munderover><mo>∫</mo><mn>0</mn><mi>t</mi></munderover><mrow><mi>λ</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mi>d</mi><mi>x</mi></mrow></mrow></mstyle></mrow></semantics></math>

(19)

Considering the censoring time, we make the following definitions for later
convenience.

<math display="block"><semantics><mrow><mover><mrow><msub><mi>t</mi><mrow><mi>j</mi><mi>i</mi></mrow></msub></mrow><mo stretchy="true">˜</mo></mover><mo>:</mo><mo>=</mo><mi>min</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mrow><mi>j</mi><mi>i</mi></mrow></msub><mo>,</mo><msub><mi>c</mi><mi>j</mi></msub><mo stretchy="false">)</mo></mrow></semantics></math>

(20)

<math display="block"><semantics><mrow><msub><mi>Δ</mi><mi>j</mi></msub><mo>:</mo><mo>=</mo><mi>I</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mrow><mi>j</mi><mi>i</mi></mrow></msub><mo>&lt;</mo><msub><mi>c</mi><mi>j</mi></msub><mo stretchy="false">)</mo></mrow></semantics></math>

(21)

<math display="block"><semantics><mrow><msub><mi>R</mi><mi>k</mi></msub><mo>:</mo><mo>=</mo><mo>{</mo><mi>k</mi><mo>:</mo><mover><mrow><msub><mi>t</mi><mrow><mi>k</mi><mi>i</mi></mrow></msub></mrow><mo stretchy="true">˜</mo></mover><mo>≥</mo><mover><mrow><msub><mi>t</mi><mrow><mi>j</mi><mi>i</mi></mrow></msub></mrow><mo stretchy="true">˜</mo></mover><mo>}</mo></mrow></semantics></math>

(22)

<math><semantics><mrow><mover><mrow><msub><mi>t</mi><mrow><mi>j</mi><mi>i</mi></mrow></msub></mrow><mo stretchy="true">˜</mo></mover></mrow></semantics></math> indicates the latest time for valid information. <math><semantics><mrow><msub><mi>Δ</mi><mi>j</mi></msub></mrow></semantics></math> indicates the validity of information at the interested time. We now
introduce the proportional hazards model to verify the utility of the
stratification of breast cancer subtypes we obtained.

*Assumption 1*. The covariates (<math><semantics><mrow><msub><mi>X</mi><mrow><mi>j</mi><mi>k</mi></mrow></msub></mrow></semantics></math>) are multiplicatively related to the hazard according to the
condition of the proportional hazard.(*73*)

*Assumption 2*. The covariates are constant with respect to time.

Following the above assumption, we have

<math display="block"><semantics><mrow><msub><mi>λ</mi><mi>j</mi></msub><mo stretchy="false">(</mo><mrow><mi>t</mi><mo stretchy="true">|</mo></mrow><mover><mrow><msub><mi>X</mi><mi>j</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><msub><mi>λ</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>*</mo><msup><mi>e</mi><mrow><mover><mrow><msub><mi>X</mi><mi>j</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>⋅</mo><mover><mrow><msub><mi>β</mi><mi>m</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow></msup></mrow></semantics></math>

(23)

Where <math><semantics><mrow><msub><mi>λ</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math> indicates the baseline hazard function obtained using Breslow’s
estimation, whose core idea is the maximum likelihood.(*74*-*77*)

The estimator for the accumulative baseline hazard function <math><semantics><mrow><msub><mi>Λ</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mo>⋅</mo><mo stretchy="false">)</mo></mrow></semantics></math> and the synthesized weight vector <math><semantics><mrow><mover><mrow><msub><mi>β</mi><mi>m</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow></semantics></math> can be expressed as(*75*)

<math display="block"><semantics><mrow><mover><mrow><msub><mi>Λ</mi><mn>0</mn></msub></mrow><mo stretchy="true">^</mo></mover><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mstyle><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>J</mi></munderover><mrow><mfrac><mrow><msub><mi>Δ</mi><mi>j</mi></msub><mo>*</mo><mi>I</mi><mo stretchy="false">(</mo><mover><mrow><msub><mi>t</mi><mrow><mi>j</mi><mi>i</mi></mrow></msub></mrow><mo stretchy="true">˜</mo></mover><mo>≤</mo><mi>t</mi><mo stretchy="false">)</mo></mrow><mrow><mstyle><munder><mo>∑</mo><mrow><mi>k</mi><mo>∈</mo><msub><mi>R</mi><mi>k</mi></msub></mrow></munder><mrow><msup><mi>e</mi><mrow><mover><mrow><msub><mi>X</mi><mi>j</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>⋅</mo><mover><mrow><msub><mi>β</mi><mi>m</mi></msub></mrow><mo stretchy="true">^</mo></mover></mrow></msup></mrow></mstyle></mrow></mfrac></mrow></mstyle></mrow></semantics></math>

(24)

<math display="block"><semantics><mrow><mover><mrow><msub><mi>β</mi><mi>m</mi></msub></mrow><mo stretchy="true">^</mo></mover><mo>=</mo><mstyle><munderover><mo>∏</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>J</mi></munderover><mrow><msup><mrow><mo stretchy="false">(</mo><mfrac><mrow><msup><mi>e</mi><mrow><mover><mrow><msub><mi>X</mi><mi>j</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>⋅</mo><mover><mrow><msub><mi>β</mi><mi>m</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow></msup></mrow><mrow><mstyle><munder><mo>∑</mo><mrow><mi>k</mi><mo>∈</mo><msub><mi>R</mi><mi>k</mi></msub></mrow></munder><mrow><msup><mi>e</mi><mrow><mover><mrow><msub><mi>X</mi><mi>j</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>⋅</mo><mover><mrow><msub><mi>β</mi><mi>m</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow></msup></mrow></mstyle></mrow></mfrac><mo stretchy="false">)</mo></mrow><mrow><msub><mi>Δ</mi><mi>j</mi></msub></mrow></msup></mrow></mstyle></mrow></semantics></math>

(25)

Thus, we have the estimator for the survival function

<math display="block"><semantics><mrow><mover><mi>S</mi><mo stretchy="true">^</mo></mover><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>exp</mi><mo stretchy="false">(</mo><mo>−</mo><mstyle><mrow><munderover><mo>∫</mo><mn>0</mn><mi>t</mi></munderover><mrow><msup><mi>e</mi><mrow><mover><mrow><msub><mi>X</mi><mi>j</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>⋅</mo><mover><mrow><msub><mi>β</mi><mi>m</mi></msub></mrow><mo stretchy="true">^</mo></mover></mrow></msup></mrow></mrow></mstyle><mi>d</mi><mover><mrow><msub><mi>Λ</mi><mn>0</mn></msub></mrow><mo stretchy="true">^</mo></mover><mo stretchy="false">(</mo><mi>u</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow></semantics></math>

(26)

### Result

Using the data obtained from the TCGA project, we select the non-Hispanic,
non-Latin Caucasian females to eliminate the effect of irrelevant factors.
Of the total 560 cases, the overall survival Kaplan-Meier plot is shown in
Figure 5.

![Figure 5. the overall survival rate with respect to time.](/archive/model5/Figure-5.png)

Figure 5. the overall survival rate with respect to time.

By comparing the genes with normal mutations, we obtain the relevant mutated
genes. A bar chart is drawn to illustrate the mutation frequency of genes.
We can directly see in Figure 5 that the most frequently
mutated gene is
PIK3CA, which affects more than 30% of the total cases. PIK3CA genes are
known as the regulators of cellular growth and proliferation.(*78*) Followed by the
TP53 gene, whose corresponding protein is a multifunctional transcription
factor involved in cell cycle progression, DNA maintenance, and DNA damage
repair.(*79*, *80*) Other genes affecting more than 10%
and less than 20% of the total cases are CDH1, MUC16, and GATA3. CDH1 is
presumed as a tumor suppressor controlling the expression of a cell-cell
adhesion molecule.(*81*) MUC16 mutation may be associated with
superior response to ICIs in patients with solid tumors, thus could be used
to stratify patients into prognostically distinct groups.(*82*, *83*) GATA3 is an
essential transcription factor relevant to immune responses.(*84*) However, it seems
that only in ER-positive patients does GATA3 mutation status matter.(*85*) Jiang
et al. defined a unique subtype based on the GATA3 mutation status.(*86*)

![Figure 6. The top 20 most frequently mutated genes in breast cancer.](/archive/model5/Figure-6.png)

Figure 6. The top 20 most frequently mutated genes in breast cancer.

The horizontal axis displays the names
of the genes while the vertical axis displays the percentage
of the affected cases.

And the effect of each mutated gene can be directly observed in the
Kaplan-Meier plot. For instance, the PIK3CA H1047R mutated cases have a
similar drop curve in the survival rate in initial 10 years but a relatively
higher survival rate after 20 years. As is reported in prior studies, PIK3CA
gene mutations has a positive prognostic significance and are vital for
PI3K-targeted therapy.(*87*)

![Figure 7. The overall survival plot with respect to the PIK3CA H1047R gene mutation status.](/archive/model5/Figure-7.png)

Figure 7. The overall survival plot with respect to the PIK3CA H1047R gene mutation status.

The orange line S2 indicates the
mutated cases and the blue line S1 indicates the not mutated
cases.

However, no valid conclusions can be drawn since breast cancer-induced death
is affected by the whole gene-protein network. To give a more detailed
illustration, we plot Figure 8.

![Figure 8. 200 most mutated cases and top 50 most mutated genes by somatic mutation.](/archive/model5/Figure-8.png)

Figure 8. 200 most mutated cases and top 50 most mutated genes by somatic mutation.

The horizontal rows indicate the genes in an order of mutation frequency,
the vertical columns indicate patient groups that have similar gene
expression statuses. The horizontal rows are arranged by the affected cases
and the vertical rows are arranged by the age at diagnosis. In the clinical
columns, we can see that the crowd corresponds to the white race and all the
cases are female. Moreover, all of our data have the corresponding
biospecimen data, sequencing reads, simple nucleotide variation data, copy
number data, and transcriptome profiling data. An illustration of the
stratified data is shown in Figure 9.

![Figure 9. The rearranged heat map.](/archive/model5/Figure-9.png)

Figure 9. The rearranged heat map.

## Conclusions

In this summary, we discuss the current mathematical breast cancer
stratification methods for its significance in breast cancer treatment
method selection. Firstly, we discussed the previous clustering methods and
novel algorithms. Due to the nature of somatic mutation and its analogous
relationship with network, network propagation methods along with the random
walk process are discussed. In the last section, we give a mathematical
framework for prognosis. Using the data retrieved from the TCGA project, we
illustrate the effect induced by somatic gene mutation.

## Acknowledgments

**Submit:** The manuscript is prepared for iGEM2022, in which our team is
disqualified.

**Author contributions:** Conceptualization, Ruotao Yu,
Shengqi Liu, Qianhui Li; draft preparation, Ruotao Yu, Shengqi Liu Yichen
Wang, Jiarui
Chen, Qianhui Li; writing, review, and editing, Ruotao Yu, Shengqi Liu,
Jiarui Chen, Qianhui Li; code and Figure: Ruotao Yu, Yichen Wang, Shengqi
Liu.

**Competing interests:** no competing
interests.

**Data and materials availability:** All data
needed to evaluate the conclusions in the paper are present in the
paper
and/or the Supplementary Materials.

## References

1. Pusztai, L., Mazouni, C., Anderson, K., Wu, Y., & Symmans, W. F. (2006). Molecular classification of breast cancer: limitations and potential. The Oncologist , 11 (8), 868–877.
2. Perou, C. M., Sørlie, T., Eisen, M. B., van de Rijn, M., Jeffrey, S. S., Rees, C. A., Pollack, J. R., Ross, D. T., Johnsen, H., & Akslen, L. A. (2000). Molecular portraits of human breast tumours. Nature , 406 (6797), 747–752.
3. Group, E. B. C. T. C. (2005). Effects of chemotherapy and hormonal therapy for early breast cancer on recurrence and 15-year survival: an overview of the randomised trials. The Lancet , 365 (9472), 1687–1717.
4. Güler, E. N. (2017). Gene expression profiling in breast cancer and its effect on therapy selection in early-stage breast cancer. European Journal of Breast Health , 13 (4), 168.
5. Vandergrift, J. L., Niland, J. C., Theriault, R. L., Edge, S. B., Wong, Y.-N., Loftus, L. S., Breslin, T. M., Hudis, C. A., Javid, S. H., & Rugo, H. S. (2013). Time to adjuvant chemotherapy for breast cancer in National Comprehensive Cancer Network institutions. Journal of the National Cancer Institute , 105 (2), 104–112.
6. Macgregor, P. F., & Squire, J. A. (2002). Application of microarrays to the analysis of gene expression in cancer. Clinical Chemistry , 48 (8), 1170–1177.
7. Schnitt, S. J. (2010). Classification and prognosis of invasive breast cancer: from morphology to molecular taxonomy. Modern Pathology , 23 (2), S60–S64.
8. Bast Jr, R. C., Ravdin, P., Hayes, D. F., Bates, S., Fritsche Jr, H., Jessup, J. M., Kemeny, N., Locker, G. Y., Mennel, R. G., & Somerfield, M. R. (2001). 2000 update of recommendations for the use of tumor markers in breast and colorectal cancer: clinical practice guidelines of the American Society of Clinical Oncology. Journal of Clinical Oncology , 19 (6), 1865–1878.
9. Alizadeh, A. A., Ross, D. T., Perou, C. M., & van de Rijn, M. (2001). Towards a novel classification of human malignancies based on gene expression patterns. The Journal of Pathology , 195 (1), 41–52.
10. Schena, M., Shalon, D., Davis, R. W., & Brown, P. O. (1995). Quantitative monitoring of gene expression patterns with a complementary DNA microarray. Science , 270 (5235), 467–470.
11. Shalon, D., Smith, S. J., & Brown, P. O. (1996). A DNA microarray system for analyzing complex DNA samples using two-color fluorescent probe hybridization. Genome Research , 6 (7), 639–645.
12. Pease, A. C., Solas, D., Sullivan, E. J., Cronin, M. T., Holmes, C. P., & Fodor, S. P. (1994). Light-generated oligonucleotide arrays for rapid DNA sequence analysis. Proceedings of the National Academy of Sciences , 91 (11), 5022–5026.
13. DeRisi, J., Penland, L., Bittner, M. L., Meltzer, P. S., Ray, M., Chen, Y., Su, Y. A., & Trent, J. M. (1996). Use of a cDNA microarray to analyse gene expression. Nat. Genet , 14 , 457–460.
14. Dubsky, P., Brase, J. C., Jakesz, R., Rudas, M., Singer, C. F., Greil, R., Dietze, O., Luisser, I., Klug, E., & Sedivy, R. (2013). The EndoPredict score provides prognostic information on late distant metastases in ER+/HER2− breast cancer patients. British Journal of Cancer , 109 (12), 2959–2964.
15. Zhang, Y., Schnabel, C. A., Schroeder, B. E., Jerevall, P.-L., Jankowitz, R. C., Fornander, T., Stål, O., Brufsky, A. M., Sgroi, D., & Erlander, M. G. (2013). Breast Cancer Index Identifies Early-Stage Estrogen Receptor–Positive Breast Cancer Patients at Risk for Early-and Late-Distant RecurrencePrediction of Early-and Late-Breast Cancer Recurrence. Clinical Cancer Research , 19 (15), 4196–4205.
16. Gnant, M., Filipits, M., Greil, R., Stoeger, H., Rudas, M., Bago-Horvath, Z., Mlineritsch, B., Kwasny, W., Knauer, M., & Singer, C. (2014). Predicting distant recurrence in receptor-positive breast cancer patients with limited clinicopathological risk: using the PAM50 Risk of Recurrence score in 1478 postmenopausal patients of the ABCSG-8 trial treated with adjuvant endocrine therapy alone. Annals of Oncology , 25 (2), 339–345.
17. Slodkowska, E. A., & Ross, J. S. (2009). MammaPrint TM 70-gene signature: another milestone in personalized medical care for breast cancer patients. Expert Review of Molecular Diagnostics , 9 (5), 417–422.
18. McVeigh, T. P., & Kerin, M. J. (2017). Clinical use of the Oncotype DX genomic test to guide treatment decisions for patients with invasive breast cancer. Breast Cancer: Targets and Therapy , 9 , 393.
19. Cheang, M. C. U., van de Rijn, M., & Nielsen, T. O. (2008). Gene expression profiling of breast cancer. Annu. Rev. Pathol. Mech. Dis. , 3 , 67–97.
20. Gusterson, B. (2009). Do’basal-like’breast cancers really exist? Nature Reviews Cancer , 9 (2), 128–134.
21. Weigelt, B., Baehner, F. L., & Reis‐Filho, J. S. (2010). The contribution of gene expression profiling to breast cancer classification, prognostication and prediction: a retrospective of the last decade. The Journal of Pathology: A Journal of the Pathological Society of Great Britain and Ireland , 220 (2), 263–280.
22. Pereira, B., Chin, S.-F., Rueda, O. M., Vollan, H.-K. M., Provenzano, E., Bardwell, H. A., Pugh, M., Jones, L., Russell, R., & Sammut, S.-J. (2016). The somatic mutation profiles of 2,433 breast cancers refine their genomic and transcriptomic landscapes. Nature Communications , 7 (1), 1–16.
23. Kuijjer, M. L., Paulson, J. N., Salzman, P., Ding, W., & Quackenbush, J. (2018). Cancer subtype identification using somatic mutation data. British Journal of Cancer , 118 (11), 1492–1501.
24. Maruyama, N., Miyoshi, Y., Taguchi, T., Tamaki, Y., Monden, M., & Noguchi, S. (2007). Clinicopathologic analysis of breast cancers with PIK3CA mutations in Japanese women. Clinical Cancer Research , 13 (2), 408–414.
25. Mangone, F. R., Bobrovnitchaia, I. G., Salaorni, S., Manuli, E., & Nagai, M. A. (2012). PIK3CA exon 20 mutations are associated with poor prognosis in breast cancer patients. Clinics , 67 (11), 1285–1290.
26. Tavtigian, S. v, Deffenbaugh, A. M., Yin, L., Judkins, T., Scholl, T., Samollow, P. B., de Silva, D., Zharkikh, A., & Thomas, A. (2006). Comprehensive statistical study of 452 BRCA1 missense substitutions with classification of eight recurrent substitutions as neutral. Journal of Medical Genetics , 43 (4), 295–305.
27. Jain, A. K., & Dubes, R. C. (1998). Algorithms for Clustering Data .
28. Oyelade, J., Isewon, I., Oladipupo, F., Aromolaran, O., Uwoghiren, E., Ameh, F., Achas, M., & Adebiyi, E. (2016). Clustering algorithms: their application to gene expression data. Bioinformatics and Biology Insights , 10 , BBI-S38316.
29. Fa, R., Nandi, A. K., & Gong, L.-Y. (2012). Clustering analysis for gene expression data: A methodological review. 2012 5th International Symposium on Communications, Control and Signal Processing , 1–6.
30. Belacel, N., Wang, Q., & Cuperlovic-Culf, M. (2006). Clustering methods for microarray gene expression data. Omics: A Journal of Integrative Biology , 10 (4), 507–531.
31. D’haeseleer, P. (2005). How does gene expression clustering work? Nature Biotechnology , 23 (12), 1499–1501.
32. Kerr, G., Ruskin, H. J., Crane, M., & Doolan, P. (2008). Techniques for clustering gene expression data. Computers in Biology and Medicine , 38 (3), 283–293.
33. Bailey, J. (2018). Alternative clustering analysis: A review. Data Clustering , 535–550.
34. Alizadeh, A. A., Eisen, M. B., Davis, R. E., Ma, C., Lossos, I. S., Rosenwald, A., Boldrick, J. C., Sabet, H., Tran, T., & Yu, X. (2000). Distinct types of diffuse large B-cell lymphoma identified by gene expression profiling. Nature , 403 (6769), 503–511.
35. Dhillon, I. S., Guan, Y., & Kulis, B. (2004). Kernel k-means: spectral clustering and normalized cuts. Proceedings of the Tenth ACM SIGKDD International Conference on Knowledge Discovery and Data Mining , 551–556.
36. Sehhati, M., Tabatabaiefar, M. A., Gholami, A. H., & Sattari, M. (2022). Using classification and K-means methods to predict breast cancer recurrence in gene expression data. Journal of Medical Signals and Sensors , 12 (2), 122–126.
37. Ester, M., Kriegel, H.-P., Sander, J., & Xu, X. (1996). A density-based algorithm for discovering clusters in large spatial databases with noise. Kdd , 96 (34), 226–231.
38. Ankerst, M., Breunig, M. M., Kriegel, H.-P., & Sander, J. (1999). OPTICS: Ordering points to identify the clustering structure. ACM Sigmod Record , 28 (2), 49–60.
39. Berkhin, P. (2006). A survey of clustering data mining techniques. In Grouping multidimensional data (pp. 25–71). Springer.
40. Brulé, J. (2015). PSCAN: parallel, density based clustering of protein sequences. Intell Data Anal , 1 (1), 48–57.
41. Edla, D. R., Jana, P. K., & Member, I. S. (2012). A prototype-based modified DBSCAN for gene clustering. Procedia Technology , 6 , 485–492.
42. Wang, W., Yang, J., & Muntz, R. (1997). STING: A statistical information grid approach to spatial data mining. Vldb , 97 , 186–195.
43. Hinneburg, A., & Keim, D. A. (1999). Optimal grid-clustering: Towards breaking the curse of dimensionality in high-dimensional clustering .
44. Amor, R. del, Colomer, A., Monteagudo, C., & Naranjo, V. (2022). A deep embedded refined clustering approach for breast cancer distinction based on DNA methylation. Neural Computing and Applications , 34 (13), 10243–10255.
45. Zhao, P., Xu, Z., Chen, J., Ren, Y., & King, I. (2022). Single Cell Self-Paced Clustering with Transcriptome Sequencing Data. International Journal of Molecular Sciences , 23 (7), 3900.
46. Weinstein, J. N., Collisson, E. A., Mills, G. B., Shaw, K. R., Ozenberger, B. A., Ellrott, K., Shmulevich, I., Sander, C., & Stuart, J. M. (2013). The cancer genome atlas pan-cancer analysis project. Nature Genetics , 45 (10), 1113–1120.
47. Barrett, T., Suzek, T. O., Troup, D. B., Wilhite, S. E., Ngau, W.-C., Ledoux, P., Rudnev, D., Lash, A. E., Fujibuchi, W., & Edgar, R. (2005). NCBI GEO: mining millions of expression profiles—database and tools. Nucleic Acids Research , 33 (suppl_1), D562–D566.
48. Bamford, S., Dawson, E., Forbes, S., Clements, J., Pettett, R., Dogan, A., Flanagan, A., Teague, J., Futreal, P. A., & Stratton, M. R. (2004). The COSMIC (Catalogue of Somatic Mutations in Cancer) database and website. British Journal of Cancer , 91 (2), 355–358.
49. Mering, C. von, Huynen, M., Jaeggi, D., Schmidt, S., Bork, P., & Snel, B. (2003). STRING: a database of predicted functional associations between proteins. Nucleic Acids Research , 31 (1), 258–261.
50. Safran, M., Dalah, I., Alexander, J., Rosen, N., Iny Stein, T., Shmoish, M., Nativ, N., Bahir, I., Doniger, T., & Krug, H. (2010). GeneCards Version 3: the human gene integrator. Database , 2010 .
51. Kanehisa, M. (2002). The KEGG database. Novartis Foundation Symposium , 91–100.
52. Mcpherson, K., Steel, C. M., & Dixon, J. M. (2000). Breast cancer — epidemiology , risk factors , and genetics Risk factors for breast cancer. Mortality , 321 (September).
53. Kukasiewicz, S., Czeczelewski, M., Forma, A., Baj, J., Sitarz, R., & Stanisławek, A. (2021). Breast cancer—epidemiology, risk factors, classification, prognostic markers, and current treatment strategies—An updated review. In Cancers (Vol. 13, Issue 17, pp. 1–30). https://doi.org/10.3390/cancers13174287
54. Verma, R., Bowen, R. L., Slater, S. E., Mihaimeed, F., & Jones, J. L. (2012). Pathological and epidemiological factors associated with advanced stage at diagnosis of breast cancer. In British Medical Bulletin (Vol. 103, Issue 1, pp. 129–145). https://doi.org/10.1093/bmb/lds018
55. Eisenberg, D., Marcotte, E. M., Xenarios, I., & Yeates, T. O. (2000). Protein function in the post-genomic era. Nature , 405 (6788), 823–826.
56. Ratkaj, I., Stajduhar, E., Vucinic, S., Spaventi, S., Bosnjak, H., Pavelic, K., & Kraljevic Pavelic, S. (2010). Integrated gene networks in breast cancer development. Functional & Integrative Genomics , 10 (1), 11–19.
57. Raman, K. (2010). Construction and analysis of protein–protein interaction networks. Automated Experimentation , 2 (1), 1–11.
58. Hozhabri, H., Ghasemi Dehkohneh, R. S., Razavi, S. M., Razavi, S. M., Salarian, F., Rasouli, A., Azami, J., Ghasemi Shiran, M., Kardan, Z., & Farrokhzad, N. (2022). Comparative analysis of protein-protein interaction networks in metastatic breast cancer. PloS One , 17 (1), e0260584.
59. van den Akker, E., Verbruggen, B., Heijmans, B., Beekman, M., Kok, J., Slagboom, E., & Reinders, M. (2011). Integrating protein-protein interaction networks with gene-gene co-expression networks improves gene signatures for classifying breast cancer metastasis. Journal of Integrative Bioinformatics , 8 (2), 222–238.
60. Brohee, S., & van Helden, J. (2006). Evaluation of clustering algorithms for protein-protein interaction networks. BMC Bioinformatics , 7 (1), 1–19.
61. Jeong, H., Mason, S. P., Barabási, A.-L., & Oltvai, Z. N. (2001). Lethality and centrality in protein networks. Nature , 411 (6833), 41–42.
62. Hanahan, D., & Weinberg, R. A. (2000). The Hallmarks of Cancer. Cell , 100 (1), 57–70. https://doi.org/10.1016/S0092-8674(00)81683-9
63. Backstrom, L., & Leskovec, J. (2011). Supervised random walks: predicting and recommending links in social networks. Proceedings of the Fourth ACM International Conference on Web Search and Data Mining , 635–644.
64. Hofree, M., Shen, J. P., Carter, H., Gross, A., & Ideker, T. (2013). Network-based stratification of tumor mutations. Nature Methods , 10 (11), 1108–1115.
65. Yan, L., Dodier, R. H., Mozer, M., & Wolniewicz, R. H. (2003). Optimizing classifier performance via an approximation to the Wilcoxon-Mann-Whitney statistic. Proceedings of the 20th International Conference on Machine Learning (Icml-03) , 848–855.
66. Kingma, D. P., & Ba, J. (2014). Adam: A method for stochastic optimization. ArXiv Preprint ArXiv:1412.6980 .
67. Menor, M., Zhu, Y., Wang, Y., Zhang, J., Jiang, B., & Deng, Y. (2019). Development of somatic mutation signatures for risk stratification and prognosis in lung and colorectal adenocarcinomas. BMC Medical Genomics , 12 (1), 63–79.
68. Vural, S., Wang, X., & Guda, C. (2016). Classification of breast cancer patients using somatic mutation profiles and machine learning approaches. BMC Systems Biology , 10 (3), 263–276.
69. Rohani, N., & Eslahchi, C. (2020). Classifying breast cancer molecular subtypes by using deep clustering approach. Frontiers in Genetics , 1108.
70. Zhang, W., Ma, J., & Ideker, T. (2018). Classifying tumors by supervised network propagation. Bioinformatics , 34 (13), i484–i493.
71. Kleinbaum, D. G., & Klein, M. (2012). Survival analysis: a self-learning text (Vol. 3). Springer.
72. Kaplan, E. L., & Meier, P. (1958). Nonparametric estimation from incomplete observations. Journal of the American Statistical Association , 53 (282), 457–481.
73. Finkelstein, M. (2008). Failure rate modelling for reliability and risk . Springer Science & Business Media.
74. Breslow, N. E. (1975). Analysis of survival data under the proportional hazards model. International Statistical Review/Revue Internationale de Statistique , 45–57.
75. Kumar, D., & Klefsjö, B. (1994). Proportional hazards model: a review. Reliability Engineering & System Safety , 44 (2), 177–188. https://doi.org/https://doi.org/10.1016/0951-8320(94)90010-8
76. Crowley, J., & Breslow, N. (1984). Statistical analysis of survival data. Annual Review of Public Health , 5 (1), 385–411.
77. Lin, D. Y. (2007). On the Breslow estimator. Lifetime Data Analysis , 13 (4), 471–480. https://doi.org/10.1007/s10985-007-9048-y
78. Bachman, K. E., Argani, P., Samuels, Y., Silliman, N., Ptak, J., Szabo, S., Konishi, H., Karakas, B., Blair, B. G., & Lin, C. (2004). The PIK3CA gene is mutated with high frequency in human breast cancers. Cancer Biology & Therapy , 3 (8), 772–775.
79. Varna, M., Bousquet, G., Plassa, L.-F., Bertheau, P., & Janin, A. (2011). TP53 status and response to treatment in breast cancers. Journal of Biomedicine and Biotechnology , 2011 .
80. Børresen‐Dale, A. (2003). TP53 and breast cancer. Human Mutation , 21 (3), 292–300.
81. Berx, G., Becker, K., Höfler, H., & van Roy, F. (1998). Mutations of the human E‐cadherin (CDH1) gene. Human Mutation , 12 (4), 226–237.
82. Zhang, L., Han, X., & Shi, Y. (2020). Association of MUC16 mutation with response to immune checkpoint inhibitors in solid tumors. JAMA Network Open , 3 (8), e2013201–e2013201.
83. Li, X., Pasche, B., Zhang, W., & Chen, K. (2018). Association of MUC16 mutation with tumor mutation load and outcomes in patients with gastric cancer. JAMA Oncology , 4 (12), 1691–1698.
84. Usary, J., Llaca, V., Karaca, G., Presswala, S., Karaca, M., He, X., Langerød, A., Kåresen, R., Oh, D. S., & Dressler, L. G. (2004). Mutation of GATA3 in human breast tumors. Oncogene , 23 (46), 7669–7678.
85. Afzaljavan, F., Sadr, A. S., Savas, S., & Pasdar, A. (2021). GATA3 somatic mutations are associated with clinicopathological features and expression profile in TCGA breast cancer patients. Scientific Reports , 11 (1), 1–13.
86. Jiang, Y., Yu, K., Zuo, W., Peng, W., & Shao, Z. (2014). GATA3 mutations define a unique subtype of luminal‐like breast cancer with improved survival. Cancer , 120 (9), 1329–1337.
87. Kalinsky, K., Jacks, L. M., Heguy, A., Patil, S., Drobnjak, M., Bhanot, U. K., Hedvat, C. v, Traina, T. A., Solit, D., & Gerald, W. (2009). PIK3CA Mutation Associates with Improved Outcome in Breast CancerPIK3CA Mutation and Improved Outcome in Breast Cancer. Clinical Cancer Research , 15 (16), 5049–5059.
