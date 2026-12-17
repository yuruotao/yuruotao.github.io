---
title: Glucose and Lactate Dynamics
category: iGEM
order: 7
summary: Model the interactions between glucose and lactate in triple-negative breast cancer.
zh:
  title: 三阴性乳腺癌中的葡萄糖与乳酸动态
year: 2022
---

## Downloads

- [Competition report · PDF](/archive/model7/lactate.pdf)
- [Supporting files · RAR](/archive/metabolism-1.rar)

## Abstract

Due to the lack of expression of ER, PR, and overexpression of HER2,
triple-negative breast cancer is lack of valid treatment method and has
an overall worse prognosis. However, the interactions among molecules as
well as cells are yet to be elucidated. In this article, we aim to
elucidate the effect of lactate and glucose on the tumor
microenvironment and the underlying molecular interaction mechanism. We
provide an overview of the TNBC microenvironment and the metabolic
pathways altered to illustrate the central importance of two key
metabolites, glucose, and lactate, plus glutamine for generality in the
first place, in which an interaction network is established. Moreover,
we provided another interaction network among cells on the basis of
molecular interactions. We look forward to using mathematical tools from
network theory to conduct more detailed analyses in the future.

**Keywords: Triple-Negative Breast Cancer, Metabolic Pathway, Network
Theory, Warburg Effect**

## Introduction

### Overview

Estrogen receptor (ER), progesterone receptor (PR), human epidermal growth
factor receptor 2 (HER2) are three vital biomarkers for breast cancer
staging and classification, owing to their predictability for prognosis.(*1*-*3*)
According to epidemiology research, young women as well as black women have
a higher risk of having TNBC.(*4*-*6*) Due to the lack of expression of ER, PR,
and overexpression of HER2, triple-negative breast cancer is lack of valid
treatment method and has an overall worse prognosis.(*7*) As hormone therapy
is
unsuitable for treatment, currently only chemotherapy is a systematic
approach for TNBC treatment.(*8*, *9*) Of note, TNBC has a higher probability
of
metastasis and is usually observed higher incidence to the brain, liver, and
lungs.(*10*-*12*)

Due to the heterogeneity of breast cancer, therapeutic targets may not be
universal to all TNBC patients. Thus, there have been multiple approaches
applied in TNBC stratification, namely, the subtyping of TNBC for more
targeted therapy. Lehmann et al. stratified TNBC into 6 subtypes based on
gene profiling: basal-like 1 (BL1), basal-like 2 (BL2), mesenchymal (M),
mesenchymal stem-like (MSL), immunomodulatory (IM), and luminal androgen
receptor (LAR).(*13*) In a follow-up study, Masuda et al.
proved the validity of such a subtyping method using prognosis analysis,
factors including distant metastasis-free survival rate, overall survival
rate (OS), and 3-year recurrence rate are considered.(*14*) Liu et al.
proposed a
TNBC subtyping based on the mRNA and lncRNA transcriptome profiles,
separating tumors into 4 main subtypes.(*15*) However, such a stratification method
rose from the information of 165 TNBC tumor samples.

Based on the established TNBC subtypes, endeavors have been made in seeking
new therapeutic targets. Poly ADP-ribose polymerase (PARP) inhibition is one
of the extensively studied molecular targets, as clinical trial outcomes
indicate, monotherapy with these agents is not sufficient and requires more
combination regimens.(*16*-*18*) Another target is the PI3K/mTOR/S6
pathway
since it has been recognized as a driver in TNBC.(*13*, *19*) Some pieces of
evidence suggest that the cytoskeleton, cell migration, and vascular system
are also potential targets for therapeutics.(*20*-*22*)

### Glucose and Lactate in Tumor Microenvironment

In the later part of this passage, we aim to elucidate the effect of lactate
and glucose on the tumor microenvironment and the underlying molecular
interaction mechanism. Here, we provide an overview of the TNBC
microenvironment and the metabolic pathways altered to illustrate the
central importance of two key metabolites, glucose, and lactate, plus
glutamine for generality.

Glucose uptake is vital for biological processes since it is the main energy
source and carbon source. Metabolic pathways in both somatic cells and
cancer cells involve glucose. In somatic cells, oxidative phosphorylation
(OXPHOS) functions as the main energy source.(*23*) In cancer cells,
as observed by Warburg, OXPHOS is usually replaced by glycolysis for
accelerated production of metabolic fuels as well as energy despite oxygen
level, which is named the Warburg effect.(*24*) The rate of ATP
production is about 100 times that of oxidative phosphorylation. For somatic
cells under oxygen deprivation conditions, they switch to anaerobic OXPHOS
to reduce the stress from hypoxia, in which lactate is one of the final
products.(*25*)

In recent years, more models describing the phenomenon that arise in cancer
cells have been established. The reverse Warburg effect proposed by
Stephanos et al. establishes the contact between glycolytic stromal cells
and oxidative tumor cells.(*26*) The inverse Warburg effect proposed by
Carla et al. focused on the obesity-triggered abnormal metabolism
pattern.(*27*)
Additionally, comprehensive models have been proposed. For instance, the
hybrid model models the metabolic state of the coexistence of glycolytic
activity and OXPHOS activity.(*28*) Among all the mentioned models,
lactate is the key that connecting various cells. Hence the significance of
lactate.

Since we are discussing breast cancer, we cannot ignore the characteristics
of the breast. During lactation, the glucose uptake level rises, and some of
the consumed glucose is transported to the Golgi apparatus to produce
lactose, which is a rich component of breast milk.(*29*, *30*)

We organize the text as follows. Firstly, we establish a mathematical model
of tumor microenvironment focusing on three key metabolites, glucose,
glutamine, and lactate in Section 2, discuss the effect
of acidic
microenvironment on various types of cells in Section
3,
and draw conclusions in Section 4.

## Glucose-lactate Model

Given the central importance of glucose and lactate, we organize the text
centered around them. As mentioned earlier, we also take glutamine into
account. The first two subsections aim to model the intake of energy, and
the following two focus on the production and shuttling of lactate. Finally,
we give a comprehensive network for summarization in Section 2.5 and discuss
the effect of acidified tumor microenvironment on various types of cells in
Section 2.6, in which a cell interaction network is established.

### Intake of Glucose

GLUT transporters are a group of transporters encoded by SLC2 genes
controlling the inflow of glucose, the process of glucose transporting
through GLUTs is categorized as facilitated diffusion.(*31*) Glucose
transportation based on sodium-dependent glucose transporters (SGLT) is
based on the <math><semantics><mrow><mi>N</mi><msup><mi>a</mi><mo>+</mo></msup></mrow></semantics></math>
electrochemical gradient provided by the <math><semantics><mrow><mi>N</mi><msup><mi>a</mi><mo>+</mo></msup><mo>−</mo><msup><mi>K</mi><mo>+</mo></msup></mrow></semantics></math>
ATPase
pump despite the concentration difference.(*32*) Among them, GLUT1
is expressed as the most common. The silencing of GLUT1 in TNBC by Sunhwa et
al. exhibits that GLUT1 promotes cell proliferation, migration, and invasion
by regulating HER and integrin signaling in TNBC cells.

Now we introduce a set of transcription factors named hypoxia-inducible
factors (HIFs). Since they emerge under the condition of hypoxia, we first
give the definition of the hypoxia state. Oxygen concentrations below 21% is
called hypoxia and is graded as: physiological hypoxia: 2–9%; mild hypoxia:
1–5%; hypoxia: 0.1%-1%, and anoxia: < 0.1%.(*33*)
Hypoxia-inducible factor 1(HIF-1) is composed of two subunits, i.e.,
HIF-1<math><semantics><mi>α</mi></semantics></math>
and HIF-1<math><semantics><mi>β</mi></semantics></math>.(*34*)
c-Myc is a transcription factor regulating multiple pathways involving
cancer metabolism and has a direct effect on GLUT1 expression, we combine
the discussion of c-Myc with HIF-1<math><semantics><mi>α</mi></semantics></math> since the similar mechanisms.(*35*)
Firstly, the rate-limiting steps in glycolysis is accelerated by HIF-1<math><semantics><mi>α</mi></semantics></math> or
c-Myc-induced hexokinase 2 and fructose-2,6-bisphosphate.(*36*) Secondly,
pyruvate dehydrogenase-mediated pyruvate mitochondrial metabolism is
suppressed with the induced pyruvate dehydrogenase kinase-1.(*37*) Thirdly, the
activity of LDHA is promoted and the activity of LDHB is suppressed, whose
functions will be discussed in later sections.(*38*)

Thioredoxin-inducing protein (TXNIP) is a protein that downregulates the
expression of GLUT1 and its induction is MondoA-dependent.(*39*) MondoA is a
transcription factor functions as a sensor that adapt cells to changes in
microenvironmental glycolytic changes, the work by Carrie et al. suggests
that MondoA likely accounts for the induction of TXNIP by glucose and the
TXNIP-dependent down-regulation of glucose uptake.(*40*, *41*) C-Myc
competitively
binds to the promotor region of TXNIP, upregulating the uptake of
glucose.(*42*, *43*)

Now we introduce two important molecules, mTOR and PKM2, whose corresponding
metabolic pathway enhances the uptake of glucose.(*44*) The mammalian
target of rapamycin (mTOR) is a kinase encoded by the MTOR gene, which
serves as a
component for the synthesis of two major protein complexes, mTORC1, and
mTORC2.(*45*) mTOR is able to control the
proliferation and growth of cells by responding to diverse environmental
signals.(*46*)
Similarly, USP6NL is a GTPase-activating protein that contributes to the
stabilization of the expression level of GLUT1 by suppressing GLUT1
endocytosis and the Akt-mediated degradation.(*47*) An illustration
of
the associations discussed above is depicted in Figure 1
below.

![Figure 1. The intake of glucose.](/archive/model7/2.1-figure.jpg)

Figure 1. The intake of glucose.

### Intake of Glutamine

Glutamine (Gln) is an <math><semantics><mi>α</mi></semantics></math>
-amino acid used in multiple biochemistry processes,
especially the synthesis of proteins. In cancer, glutamine metabolism acts
as a carbon and nitrogen source.(*48*) Increased glutamine metabolism is
recognized as a hallmark of cancer. In cancer cells, glutamine is converted
to glutamate under the mitochondrial enzyme glutaminase, which is under the
regulation of the c-Myc factor.(*49* - *51*) The product glutamate then enters the
tricarboxylate acid (TCA) cycle in the form of <math><semantics><mi>α</mi></semantics></math>-ketoglutarate as an
alternative source of carbon other than glucose and is finally converted to
malate.(*52*) The malate is then transported into
the cytoplasm to convert to pyruvate, which will be mentioned later, is a
precursor of lactate. Thus, the upregulated glutaminolysis contributes to
the production of lactate.

Of note, the glutaminolysis level is dependent on the tumor type. In our
case, the TNBC cells are glutamine dependent and the expression of
glutaminase was significantly associated with a low level of TILs and poor
disease-free survival in TNBCs presenting with lymph node metastasis and
high levels of TILs.(*53*) An illustration of the relationships
in glutaminolysis is shown in Figure 2.

![Figure 2. The intake of glutamine.](/archive/model7/Figure-2.jpg)

Figure 2. The intake of glutamine.

### Lactate Production

From the analysis earlier, we conclude that there are 3 main sources for the
production of lactate: anaerobic OXPHOS, glycolysis, and glutaminolysis. The
common product of the three processes is pyruvate. Here we discuss the
involved elements in the conversion of pyruvate to lactate.

The conversion between pyruvate and lactate is controlled by a family of
enzymes called lactate dehydrogenases (LDHs).(*54*) There are 5 major
isoforms
of LDHs, and each of them is composed of subunits, namely LDH-M and
LDH-H.(*55*)
The specified combination of each isoform is listed in Table
1. LDH-M and
LDH-H are encoded by the LDHA gene and LDHB gene, respectively. Different
isoforms express in different locations, the LDHA isoform mainly expresses
in muscles and preferentially converts pyruvate to lactate, while the LDHB
isoform mainly expresses in the heart and brain and preferentially converts
lactate to pyruvate.(*56*) The overexpression of LDHA is a
necessity for
transformations mediated by transcriptional factor c-Myc.(*57*)

<table><thead><tr><th><b>Isoform</b></th><th> LDH1 </th><th> LDH2 </th><th> LDH3 </th><th> LDH4 </th><th> LDH5 </th></tr></thead><tbody><tr><th><b>Subunits</b></th><td> H4 </td><td> H3M1 </td><td> H2M2 </td><td> H1M3 </td><td> M4 </td></tr><tr><th><b>Alternative Name</b></th><td> LDHB </td><td>—</td><td>—</td><td>—</td><td> LDHA </td></tr></tbody></table>

Table 1. The
isoforms of LDHs.

The forkhead box protein M1 (FoxM1) is a transcriptional factor ensuring the
fidelity of the cell division process and it supports the proliferation of
tumor cells by stimulating the expression of the antioxidant genes and
reducing oxidative stress.(*58*, *59*) Moreover, the increased expression
level
of FOXM1 binds to the promotor region of LDHA and thus upregulates the
activity of LDHA at mRNA level as well as protein level.(*60*)

The krüppel-like factor 4 (KLF4) is a transcription factor that inhibits
cancer EMT and metastasis via transcriptionally downregulating CAV-1
expression.(*61*)
KLF4 binds to the promoter regions of the LDHA gene, thus negatively
regulating the expression of LDHA.(*62*) An illustration of the associations
discussed above is depicted in Figure 3 below.

![Figure 3. The Production of Lactate.](/archive/model7/Figure-3.jpg)

Figure 3. The Production of Lactate.

### Lactate Shuttling

The monocarboxylate transporter family (MCT) is a family of transporters
expressed mainly on cell membranes that are encoded by solute carrier 16
(SLC16) genes and are vital for the intake and efflux of lactate.(*63*) MCTs
have various expression patterns depending on tissue type and
microenvironment, MCT1 and MCT4 are of vital importance where MCT1 is
bidirectional while MCT4 only controls the efflux of lactate.(*64*, *65*) The upregulation
of
MCT1 is directly linked to the oxidative metabolism of oxygenated tumor
cells as observed by Pierre et al.(*66*)

CD147 is a hypoxia-inducible small molecule transporter ancillary protein
that chaperones to the MCTs, which has the function of stabilizing their
expression levels.(*67*, *68*) According to Renaud et al., CD147
controls
the stability and functional plasma membrane insertion of the MCTs in many
tissues.(*69*)
Moreover, CD147 was shown to ensure the polarization of MCT1.(*70*)

The G-protein-coupled receptor 81 (GPR81), also named the hydrocarboxylic
acid receptor 1 (HCAR1), is reported to function as a receptor for lactate
and is able to mediate the anti-lipolytic effect of the lactate, the
activation of GPR81 by lactate directly leads to increased expression of
MCTs, CD147 and PGC-1.(*71*, *72*) An examination of tumors resected from
patients
with pancreatic cancer by Craig et al. indicated that 94% (148 of 158)
expressed high levels of GPR81.(*73*) A main regulator of GPR81 is the
signal
transducer and activator of transcription 3 (STAT3), which determines the
immune responses in the tumor microenvironment.(*74*) STAT3 is able to
bind to
the promotor region of GPR81, thus downregulating the expression of
GPR81.(*75*)
An illustration of the associations discussed above is depicted in Figure 4
below.

![Figure 4. The Shuttling of Lactate.](/archive/model7/Figure-4.jpg)

Figure 4. The Shuttling of Lactate.

### Tumor Microenvironment Interaction Network

Here we summarize the interlinked 4 networks. Figure 5
depicts the overall
network.

![Figure 5. The glucose-lactate network.](/archive/model7/Figure-5.jpg)

Figure 5. The glucose-lactate network.

### Cells in Tumor Microenvironment

Tumor microenvironment consists of various types of cells, including tumor
cells, myeloid-derived suppressor cells, dendritic cells, fibroblast cells,
T lymphocyte cells, et cetera. Here we simplify our discussion to the
relationship among the cells along with the interaction between cells and
the tumor microenvironment, forming an interaction network. The tumor
microenvironment interaction network established above is integrated into
this cell-environment network model.

### Normal Cells

Adipocytes are cells that store the energy as fat.(*76*) The need to
maintain a
constant supply of lipids and lipid precursors to fuel membrane production
in the highly proliferating cancer cell population is widely acknowledged,
adipocytes contribute to tumor progression as a fuel reservoir. Moreover,
adipocytes are able to secrete growth factors and hormones that facilitate
tumor growth.(*77*, *78*) According to cancer epidemiology
surveys, obesity is
estimated to contribute to up to 20% of cancer-related deaths.(*79*, *80*) Thus,
elucidating the relationship between adipocytes and cancer cells is of
significance.

Stomal cells are usually found in bone marrows and the interaction between
stromal cells and tumor cells play a critical role in cancer growth and
progression.(*81*) As the tumor progresses, stromal cells
transform into
tumor-associated fibroblasts (CAFs) or tumor-associated adipocytes and
further enhance the tumor invasiveness.(*82*) CAFs make up the bulk of cancer
stroma and affect the tumor microenvironment by promoting cancer initiation,
angiogenesis, invasion, and metastasis.(*83*)

According to the definition provided by NIH, a fibroblast is a type of cell
that contributes to the formation of connective tissue, a fibrous cellular
material that supports and connects other tissues or organs in the body.
Fibroblasts secrete collagen proteins that help maintain the structural
framework of tissues.(*84*) The transformation from normal
fibroblasts to CAFs
is a basic link in tumor invasion.(*85*) The aged fibroblasts express IL6 and
multiple suppressing signals to promote tumor invasion. IL6 limits the
maturation of dendritic cells and stimulates angiogenesis.(*86*)

Since the blood vessel functions as the transportation station for tumor
cells by delivering nutrition and providing the environment for metastasis,
we involve the blood vessel in our discussion. The cells in the tumor
microenvironment stimulate angiogenesis by secreting vascular endothelial
growth factor (VEGF) and fibroblast growth factor.(*87*)

### Tumor-related Cells

Myeloid-derived suppressor cell (MDSC) is cancer-promoting by limiting the
function and proliferation of T cells and promoting the differentiation of T
regulatory cells, thus inducing angiogenesis.(*88*) However, the
underlying
mechanism of how MDSC thrives by metabolism competition in the glycolysis
tumor microenvironment is yet to be understood.

T lymphocyte is one of the important white blood cells of the immune system
and plays a central role in the adaptive immune response.(*89*, *90*) As the tumor
progresses, metabolic competition is introduced, which damages the
activities of immune cells.(*91*)

Dendritic cells (DCs) are bone marrow-derived cells that seed all tissues,
in which they sample their environment and transmit information to adaptive
immune cells.(*92*) Tumor-derived factors can alter DC
maturation to yield cells
that indirectly help tumor growth.(*93*) The experiment by Isabelle et al.
concluded that the infiltration by pDC of primary localized breast tumor
correlates with an adverse outcome, suggesting their contribution to breast
cancer progression.(*94*) The resistance to DC proliferation and
antigen
presentation may induce resistance to T cells’ activation in the tumor
microenvironment.(*95*)

A macrophage is categorized as a white blood cell, which consumes and
digests pathogens. The two most intensively studied macrophages are M1
macrophage and M2 macrophage, they are inflammation-promoting and
inflammation-suppressing respectively.(*96*) M2 macrophages secrete immune
suppressing cell factors and suppress the toxicity of TIL cells, promoting
the differentiation of T regulatory cells.(*97*)

In summary, the effect of tumor cells on immune cells is: creating a lactate
overexpressed environment, in which the dysfunction of mitochondria and
accumulated ROS lead to the apoptosis of immune cells.(*98*) Figure 6 depicts
the relationship among cells.

![Figure 6. The Cells in Tumor Microenvironment.](/archive/model7/2.6-figure.jpg)

Figure 6. The Cells in Tumor Microenvironment.

## Conclusions

In this article, we constructed a network among gene-regulated molecules and
a cell interaction network concomitantly. We will use mathematical tools
from network theory to conduct a more detailed analysis in the future. We
hope our work can elucidate the current interaction relationships for future
researchers.

## Acknowledgments

**Submit:** The manuscript is prepared for iGEM2022, in which our team is
disqualified. Due to the lack of funding, we couldn't make a pilot device.
However, we made a software that can be used for image reconstruction, which
can be found in the Appendix.

**Author contributions:** Conceptualization, Ruotao Yu,
Shengqi Liu, Yichen Wang; draft preparation, Ruotao Yu, Shengqi Liu, Yichen
Wang, Jiarui Chen, Qianhui Li; writing, review, and editing, Ruotao Yu,
Shengqi Liu, Yichen Wang, Jiarui Chen, Qianhui Li; figure: Ruotao Yu,
Shengqi Liu, Yichen Wang.

**Competing interests:** no competing
interests.

**Data and materials availability:** All data
needed to evaluate the conclusions in the paper are present in the
paper
and/or the Supplementary Materials.

## References

1. Ensenyat-Mendez, M., Llinàs-Arias, P., Orozco, J. I. J., Íñiguez-Muñoz, S., Salomon, M. P., Sesé, B., DiNome, M. L., & Marzese, D. M. (2021). Current Triple-Negative Breast Cancer Subtypes: Dissecting the Most Aggressive Form of Breast Cancer. Frontiers in Oncology , 2311.
2. Costa, R. L. B., & Gradishar, W. J. (2017). Triple-negative breast cancer: current practice and future directions. Journal of Oncology Practice , 13 (5), 301–303.
3. Perou, C. M., Sørlie, T., Eisen, M. B., van de Rijn, M., Jeffrey, S. S., Rees, C. A., Pollack, J. R., Ross, D. T., Johnsen, H., & Akslen, L. A. (2000). Molecular portraits of human breast tumours. Nature , 406 (6797), 747–752.
4. Liu, Y., Xin, T., Huang, D., Shen, W., Li, L., Lv, Y., Jin, Y., Song, X., Teng, C., & Jiang, Q. (2014). Prognosis in very young women with triple-negative breast cancer: retrospective study of 216 cases. Medical Oncology , 31 (12), 1–4.
5. Stead, L. A., Lash, T. L., Sobieraj, J. E., Chi, D. D., Westrup, J. L., Charlot, M., Blanchard, R. A., Lee, J. C., King, T. C., & Rosenberg, C. L. (2009). Triple-negative breast cancers are increased in black women regardless of age or body mass index. Breast Cancer Research , 11 (2), 1–10.
6. Malorni, L., Shetty, P. B., de Angelis, C., Hilsenbeck, S., Rimawi, M. F., Elledge, R., Osborne, C. K., de Placido, S., & Arpino, G. (2012). Clinical and biologic features of triple-negative breast cancers in a large cohort of patients with long-term follow-up. Breast Cancer Research and Treatment , 136 (3), 795–804.
7. Tsang, J., & Tse, G. M. (2020). Molecular classification of breast cancer. Advances in Anatomic Pathology , 27 (1), 27–35.
8. Collignon, J., Lousberg, L., Schroeder, H., & Jerusalem, G. (2016). Triple-negative breast cancer: treatment challenges and solutions. Breast Cancer: Targets and Therapy , 8 , 93.
9. Yin, L., Duan, J.-J., Bian, X.-W., & Yu, S. (2020). Triple-negative breast cancer molecular subtyping and treatment progress. Breast Cancer Research , 22 (1), 1–13.
10. Al-Mahmood, S., Sapiezynski, J., Garbuzenko, O. B., & Minko, T. (2018). Metastatic and triple-negative breast cancer: challenges and treatment options. Drug Delivery and Translational Research , 8 (5), 1483–1507.
11. Malorni, L., Shetty, P. B., de Angelis, C., Hilsenbeck, S., Rimawi, M. F., Elledge, R., Osborne, C. K., de Placido, S., & Arpino, G. (2012). Clinical and biologic features of triple-negative breast cancers in a large cohort of patients with long-term follow-up. Breast Cancer Research and Treatment , 136 (3), 795–804.
12. O’Reilly, D., al Sendi, M., & Kelly, C. M. (2021). Overview of recent advances in metastatic triple negative breast cancer. World Journal of Clinical Oncology , 12 (3), 164.
13. Lehmann, B. D., Bauer, J. A., Chen, X., Sanders, M. E., Chakravarthy, A. B., Shyr, Y., & Pietenpol, J. A. (2011). Identification of human triple-negative breast cancer subtypes and preclinical models for selection of targeted therapies. The Journal of Clinical Investigation , 121 (7), 2750–2767.
14. Masuda, H., Baggerly, K. A., Wang, Y., Zhang, Y., Gonzalez-Angulo, A. M., Meric-Bernstam, F., Valero, V., Lehmann, B. D., Pietenpol, J. A., & Hortobagyi, G. N. (2013). Differential Response to Neoadjuvant Chemotherapy Among 7 Triple-Negative Breast Cancer Molecular SubtypesDifferential Response to Chemotherapy by TNBC Subtype. Clinical Cancer Research , 19 (19), 5533–5540.
15. Liu, Y.-R., Jiang, Y.-Z., Xu, X.-E., Yu, K.-D., Jin, X., Hu, X., Zuo, W.-J., Hao, S., Wu, J., & Liu, G.-Y. (2016). Comprehensive transcriptome analysis identifies novel molecular subtypes and subtype-specific RNAs of triple-negative breast cancer. Breast Cancer Research , 18 (1), 1–10.
16. Tutt, A., Robson, M., Garber, J. E., Domchek, S. M., Audeh, M. W., Weitzel, J. N., Friedlander, M., Arun, B., Loman, N., & Schmutzler, R. K. (2010). Oral poly (ADP-ribose) polymerase inhibitor olaparib in patients with BRCA1 or BRCA2 mutations and advanced breast cancer: a proof-of-concept trial. The Lancet , 376 (9737), 235–244.
17. Gelmon, K. A., Tischkowitz, M., Mackay, H., Swenerton, K., Robidoux, A., Tonkin, K., Hirte, H., Huntsman, D., Clemons, M., & Gilks, B. (2011). Olaparib in patients with recurrent high-grade serous or poorly differentiated ovarian carcinoma or triple-negative breast cancer: a phase 2, multicentre, open-label, non-randomised study. The Lancet Oncology , 12 (9), 852–861.
18. Ibrahim, Y. H., García-García, C., Serra, V., He, L., Torres-Lockhart, K., Prat, A., Anton, P., Cozar, P., Guzmán, M., & Grueso, J. (2012). PI3K Inhibition Impairs BRCA1/2 Expression and Sensitizes BRCA-Proficient Triple-Negative Breast Cancer to PARP InhibitionCombined PI3K and PARP Inhibition in TNBC. Cancer Discovery , 2 (11), 1036–1047.
19. Speers, C., Tsimelzon, A., Sexton, K., Herrick, A. M., Gutierrez, C., Culhane, A., Quackenbush, J., Hilsenbeck, S., Chang, J., & Brown, P. (2009). Identification of Novel Kinase Targets for the Treatment of Estrogen Receptor–Negative Breast CancerKinase Targets for ER-Negative Breast Cancer Treatment. Clinical Cancer Research , 15 (20), 6327–6340.
20. Tung, N. M., & Garber, J. E. (2018). BRCA1/2 testing: therapeutic implications for breast cancer management. British Journal of Cancer , 119 (2), 141–152.
21. Jeong, H., Ryu, Y., An, J., Lee, Y., & Kim, A. (2012). Epithelial–mesenchymal transition in breast cancer correlates with high histological grade and triple‐negative phenotype. Histopathology , 60 (6B), E87–E95.
22. Bissell, M. J., & Hines, W. C. (2011). Why don’t we get more cancer? A proposed role of the microenvironment in restraining cancer progression. Nature Medicine , 17 (3), 320–329.
23. Barrientos, A. (2002). In vivo and in organello assessment of OXPHOS activities. Methods , 26 (4), 307–316.
24. vander Heiden, M. G., Cantley, L. C., & Thompson, C. B. (2009). Understanding the Warburg effect: the metabolic requirements of cell proliferation. Science , 324 (5930), 1029–1033.
25. Stojan, G., & Christopher-Stine, L. (2015). 151 - Metabolic, drug-induced, and other noninflammatory myopathies. In M. C. Hochberg, A. J. Silman, J. S. Smolen, M. E. Weinblatt, & M. H. Weisman (Eds.), Rheumatology (Sixth Edition) (pp. 1255–1263). Mosby. https://doi.org/https://doi.org/10.1016/B978-0-323-09138-1.00151-0
26. Pavlides, S., Whitaker-Menezes, D., Castello-Cros, R., Flomenberg, N., Witkiewicz, A. K., Frank, P. G., Casimiro, M. C., Wang, C., Fortina, P., & Addya, S. (2009). The reverse Warburg effect: aerobic glycolysis in cancer associated fibroblasts and the tumor stroma. Cell Cycle , 8 (23), 3984–4001.
27. Luis, C., Duarte, F., Faria, I., Jarak, I., Oliveira, P. F., Alves, M. G., Soares, R., & Fernandes, R. (2019). Warburg Effect Inversion: Adiposity shifts central primary metabolism in MCF-7 breast cancer cells. Life Sciences , 223 , 38–46.
28. Jia, D., Lu, M., Jung, K. H., Park, J. H., Yu, L., Onuchic, J. N., Kaipparettu, B. A., & Levine, H. (2019). Elucidating cancer metabolic plasticity by coupling gene regulation with metabolic pathways. Proceedings of the National Academy of Sciences , 116 (9), 3909–3918.
29. Gidrewicz, D. A., & Fenton, T. R. (2014). A systematic review and meta-analysis of the nutrient content of preterm and term breast milk. BMC Pediatrics , 14 (1), 1–14.
30. Farmer, C., Trottier, N. L., & Dourmad, J. Y. (2008). Current knowledge on mammary blood flow, mammary uptake of energetic precursors and their effects on sow milk yield. Canadian Journal of Animal Science , 88 (2), 195–204.
31. Wood, I. S., & Trayhurn, P. (2003). Glucose transporters (GLUT and SGLT): expanded families of sugar transport proteins. British Journal of Nutrition , 89 (1), 3–9.
32. Mueckler, M., & Thorens, B. (2013). The SLC2 (GLUT) family of membrane transporters. Molecular Aspects of Medicine , 34 (2–3), 121–138.
33. Koh, M. Y., & Powis, G. (2012). Passing the baton: the HIF switch. Trends in Biochemical Sciences , 37 (9), 364–372.
34. Semenza, G. L. (2012). Hypoxia-inducible factors in physiology and medicine. Cell , 148 (3), 399–408.
35. Gordan, J. D., Thompson, C. B., & Simon, M. C. (2007). HIF and c-Myc: sibling rivals for control of cancer cell metabolism and proliferation. Cancer Cell , 12 (2), 108–113.
36. Clem, B., Telang, S., Clem, A., Yalcin, A., Meier, J., Simmons, A., Rasku, M. A., Arumugam, S., Dean, W. L., & Eaton, J. (2008). Small-molecule inhibition of 6-phosphofructo-2-kinase activity suppresses glycolytic flux and tumor growth. Molecular Cancer Therapeutics , 7 (1), 110–120.
37. Dang, C. v, Hamaker, M., Sun, P., Le, A., & Gao, P. (2011). Therapeutic targeting of cancer cell metabolism. Journal of Molecular Medicine , 89 (3), 205–212.
38. Feng, Y., Xiong, Y., Qiao, T., Li, X., Jia, L., & Han, Y. (2018). Lactate dehydrogenase A: A key player in carcinogenesis and potential target in cancer therapy. Cancer Medicine , 7 (12), 6124–6136.
39. Wilde, B. R., & Ayer, D. E. (2015). Interactions between Myc and MondoA transcription factors in metabolism and tumourigenesis. British Journal of Cancer , 113 (11), 1529–1533.
40. Billin, A. N., Eilers, A. L., Coulter, K. L., Logan, J. S., & Ayer, D. E. (2000). MondoA, a novel basic helix-loop-helix–leucine zipper transcriptional activator that constitutes a positive branch of a max-like network. Molecular and Cellular Biology , 20 (23), 8845–8854.
41. Stoltzman, C. A., Peterson, C. W., Breen, K. T., Muoio, D. M., Billin, A. N., & Ayer, D. E. (2008). Glucose sensing by MondoA: Mlx complexes: a role for hexokinases and direct regulation of thioredoxin-interacting protein expression. Proceedings of the National Academy of Sciences , 105 (19), 6912–6917.
42. Wu, N., Zheng, B., Shaywitz, A., Dagon, Y., Tower, C., Bellinger, G., Shen, C.-H., Wen, J., Asara, J., & McGraw, T. E. (2013). AMPK-dependent degradation of TXNIP upon energy stress leads to enhanced glucose uptake via GLUT1. Molecular Cell , 49 (6), 1167–1175.
43. Choi, J., Jung, W.-H., & Koo, J. S. (2013). Metabolism-related proteins are differentially expressed according to the molecular subtype of invasive breast cancer defined by surrogate immunohistochemistry. Pathobiology , 80 (1), 41–52.
44. Guertin, D. A., & Sabatini, D. M. (2007). Defining the role of mTOR in cancer. Cancer Cell , 12 (1), 9–22.
45. Mossmann, D., Park, S., & Hall, M. N. (2018). mTOR signalling and cellular metabolism are mutual determinants in cancer. Nature Reviews Cancer , 18 (12), 744–757.
46. Sun, Q., Chen, X., Ma, J., Peng, H., Wang, F., Zha, X., Wang, Y., Jing, Y., Yang, H., & Chen, R. (2011). Mammalian target of rapamycin up-regulation of pyruvate kinase isoenzyme type M2 is critical for aerobic glycolysis and tumor growth. Proceedings of the National Academy of Sciences , 108 (10), 4129–4134.
47. Avanzato, D., Pupo, E., Ducano, N., Isella, C., Bertalot, G., Luise, C., Pece, S., Bruna, A., Rueda, O. M., & Caldas, C. (2018). High USP6NL Levels in Breast Cancer Sustain Chronic AKT Phosphorylation and GLUT1 Stability Fueling Aerobic GlycolysisUSP6NL Fuels Aerobic Glycolysis in Breast Cancer. Cancer Research , 78 (13), 3432–3444.
48. Souba, W. W. (1993). Glutamine and cancer. Annals of Surgery , 218 (6), 715.
49. Masisi, B. K., el Ansari, R., Alfarsi, L., Rakha, E. A., Green, A. R., & Craze, M. L. (2020). The role of glutaminase in cancer. Histopathology , 76 (4), 498–508.
50. Bhutia, Y. D., Babu, E., Ramachandran, S., & Ganapathy, V. (2015). Amino acid transporters in cancer and their relevance to “glutamine addiction”: novel targets for the design of a new class of anticancer drugs. Cancer Research , 75 (9), 1782–1788.
51. Márquez, J., de la Oliva, A. R. L., Matés, J. M., Segura, J. A., & Alonso, F. J. (2006). Glutaminase: a multifaceted protein not only involved in generating glutamate. Neurochemistry International , 48 (6–7), 465–471.
52. DeBerardinis, R. J., Mancuso, A., Daikhin, E., Nissim, I., Yudkoff, M., Wehrli, S., & Thompson, C. B. (2007). Beyond aerobic glycolysis: transformed cells can engage in glutamine metabolism that exceeds the requirement for protein and nucleotide synthesis. Proceedings of the National Academy of Sciences , 104 (49), 19345–19350.
53. Kim, J. Y., Heo, S.-H., Choi, S. K., Song, I. H., Park, I. A., Kim, Y., Park, H. S., Park, S. Y., Bang, W. S., & Gong, G. (2017). Glutaminase expression is a poor prognostic factor in node-positive triple-negative breast cancer patients with a high level of tumor-infiltrating lymphocytes. Virchows Archiv , 470 (4), 381–389.
54. Markert, C. L., Shaklee, J. B., & Whitt, G. S. (1975). Evolution of a gene: multiple genes for LDH isozymes provide a model of the evolution of gene structure, function and regulation. Science , 189 (4197), 102–114.
55. Mishra, D., & Banerjee, D. (2019). Lactate dehydrogenases as metabolic links between tumor and stroma in the tumor microenvironment. Cancers , 11 (6), 750.
56. Valvona, C. J., Fillmore, H. L., Nunn, P. B., & Pilkington, G. J. (2016). The regulation and function of lactate dehydrogenase a: therapeutic potential in brain tumor. Brain Pathology , 26 (1), 3–17.
57. Shim, H., Dolde, C., Lewis, B. C., Wu, C.-S., Dang, G., Jungmann, R. A., Dalla-Favera, R., & Dang, C. v. (1997). c-Myc transactivation of LDH-A: implications for tumor metabolism and growth. Proceedings of the National Academy of Sciences , 94 (13), 6658–6663.
58. Raychaudhuri, P., & Park, H. J. (2011). FoxM1: a master regulator of tumor metastasis. Cancer Research , 71 (13), 4329–4333.
59. Laoukili, J., Stahl, M., & Medema, R. H. (2007). FoxM1: at the crossroads of ageing and cancer. Biochimica et Biophysica Acta (BBA)-Reviews on Cancer , 1775 (1), 92–102.
60. Cui, J., Shi, M., Xie, D., Wei, D., Jia, Z., Zheng, S., Gao, Y., Huang, S., & Xie, K. (2014). FOXM1 Promotes the Warburg Effect and Pancreatic Cancer Progression via Transactivation of LDHA ExpressionFOXM1 Regulates the Warburg Effect. Clinical Cancer Research , 20 (10), 2595–2606.
61. Rowland, B. D., & Peeper, D. S. (2006). KLF4, p21 and context-dependent opposing forces in cancer. Nature Reviews Cancer , 6 (1), 11–23.
62. Shi, M., Cui, J., Du, J., Wei, D., Jia, Z., Zhang, J., Zhu, Z., Gao, Y., & Xie, K. (2014). A Novel KLF4/LDHA Signaling Pathway Regulates Aerobic Glycolysis in and Progression of Pancreatic CancerRegulation of Pancreatic Cancer Metabolism by KLF4. Clinical Cancer Research , 20 (16), 4370–4380.
63. Payen, V. L., Mina, E., van Hée, V. F., Porporato, P. E., & Sonveaux, P. (2020). Monocarboxylate transporters in cancer. Molecular Metabolism , 33 , 48–66.
64. Halestrap, A. P., & Wilson, M. C. (2012). The monocarboxylate transporter family—Role and regulation. IUBMB Life , 64 (2), 109–119. https://doi.org/https://doi.org/10.1002/iub.572
65. Halestrap, A. P. (2012). The monocarboxylate transporter family—Structure and functional characterization. IUBMB Life , 64 (1), 1–9. https://doi.org/https://doi.org/10.1002/iub.573
66. Sonveaux, P., Végran, F., Schroeder, T., Wergin, M. C., Verrax, J., Rabbani, Z. N., de Saedeleer, C. J., Kennedy, K. M., Diepart, C., & Jordan, B. F. (2008). Targeting lactate-fueled respiration selectively kills hypoxic tumor cells in mice. The Journal of Clinical Investigation , 118 (12), 3930–3942.
67. Kendrick, A. A., Schafer, J., Dzieciatkowska, M., Nemkov, T., D’Alessandro, A., Neelakantan, D., Ford, H. L., Pearson, C. G., Weekes, C. D., & Hansen, K. C. (2017). CD147: a small molecule transporter ancillary protein at the crossroad of multiple hallmarks of cancer and metabolic reprogramming. Oncotarget , 8 (4), 6742.
68. Deora, A. A., Philp, N., Hu, J., Bok, D., & Rodriguez-Boulan, E. (2005). Mechanisms regulating tissue-specific polarity of monocarboxylate transporters and their chaperone CD147 in kidney and retinal epithelia. Proceedings of the National Academy of Sciences , 102 (45), 16245–16250.
69. le Floch, R., Chiche, J., Marchiq, I., Naiken, T., Ilc, K., Murray, C. M., Critchlow, S. E., Roux, D., Simon, M.-P., & Pouysségur, J. (2011). CD147 subunit of lactate/H+ symporters MCT1 and hypoxia-inducible MCT4 is critical for energetics and growth of glycolytic tumors. Proceedings of the National Academy of Sciences , 108 (40), 16663–16668.
70. Settle, P., Mynett, K., Speake, P., Champion, E., Doughty, I. M., Sibley, C. P., D’Souza, S. W., & Glazier, J. (2004). Polarized lactate transporter activity and expression in the syncytiotrophoblast of the term human placenta. Placenta , 25 (6), 496–504.
71. Cai, T.-Q., Ren, N., Jin, L., Cheng, K., Kash, S., Chen, R., Wright, S. D., Taggart, A. K. P., & Waters, M. G. (2008). Role of GPR81 in lactate-mediated reduction of adipose lipolysis. Biochemical and Biophysical Research Communications , 377 (3), 987–991.
72. Liu, C., Wu, J., Zhu, J., Kuei, C., Yu, J., Shelton, J., Sutton, S. W., Li, X., Yun, S. J., & Mirzadegan, T. (2009). Lactate inhibits lipolysis in fat cells through activation of an orphan G-protein-coupled receptor, GPR81. Journal of Biological Chemistry , 284 (5), 2811–2822.
73. Roland, C. L., Arumugam, T., Deng, D., Liu, S. H., Philip, B., Gomez, S., Burns, W. R., Ramachandran, V., Wang, H., Cruz-Monserrate, Z., & Logsdon, C. D. (2014). Cell Surface Lactate Receptor GPR81 Is Crucial for Cancer Cell Survival. Cancer Research , 74 (18), 5301–5310. https://doi.org/10.1158/0008-5472.CAN-14-0319
74. Yu, H., Pardoll, D., & Jove, R. (2009). STATs in cancer inflammation and immunity: a leading role for STAT3. Nature Reviews Cancer , 9 (11), 798–809.
75. Xie, Q., Zhu, Z., He, Y., Zhang, Z., Zhang, Y., Wang, Y., Luo, J., Peng, T., Cheng, F., & Gao, J. (2020). A lactate-induced Snail/STAT3 pathway drives GPR81 expression in lung cancer cells. Biochimica et Biophysica Acta (BBA)-Molecular Basis of Disease , 1866 (1), 165576.
76. Birbrair, A., Zhang, T., Wang, Z.-M., Messi, M. L., Enikolopov, G. N., Mintz, A., & Delbono, O. (2013). Role of pericytes in skeletal muscle regeneration and fat accumulation. Stem Cells and Development , 22 (16), 2298–2314.
77. Quail, D. F., & Dannenberg, A. J. (2019). The obese adipose tissue microenvironment in cancer development and progression. Nature Reviews Endocrinology , 15 (3), 139–154.
78. Choi, J., Cha, Y. J., & Koo, J. S. (2018). Adipocyte biology in breast cancer: From silent bystander to active facilitator. Progress in Lipid Research , 69 , 11–20.
79. Tan, J., Buache, E., Chenard, M.-P., Dali-Youcef, N., & Rio, M.-C. (2011). Adipocyte is a non-trivial, dynamic partner of breast cancer cells. International Journal of Developmental Biology , 55 (7-8–9), 851–859.
80. Santander, A. M., Lopez-Ocejo, O., Casas, O., Agostini, T., Sanchez, L., Lamas-Basulto, E., Carrio, R., Cleary, M. P., Gonzalez-Perez, R. R., & Torroella-Kouri, M. (2015). Paracrine interactions between adipocytes and tumor cells recruit and modify macrophages to the mammary tumor microenvironment: the role of obesity and inflammation in breast adipose tissue. Cancers , 7 (1), 143–178.
81. Mao, Y., Keller, E. T., Garfield, D. H., Shen, K., & Wang, J. (2013). Stromal cells in tumor microenvironment and breast cancer. Cancer and Metastasis Reviews , 32 (1), 303–315.
82. Gioiella, F., Urciuolo, F., Imparato, G., Brancato, V., & Netti, P. A. (2016). An Engineered Breast Cancer Model on a Chip to Replicate ECM‐Activation In Vitro during Tumor Progression. Advanced Healthcare Materials , 5 (23), 3074–3084.
83. Wiseman, B. S., & Werb, Z. (2002). Stromal effects on mammary gland development and breast cancer. Science , 296 (5570), 1046–1049.
84. NIH. (n.d.). https://www.genome.gov/genetics-glossary/Fibroblast#:~:text=%E2%80%8BFibroblast&text=A%20fibroblast%20is%20a%20type,the%20structural%20framework%20of%20tissues.
85. Ruhland, M. K., Loza, A. J., Capietto, A.-H., Luo, X., Knolhoff, B. L., Flanagan, K. C., Belt, B. A., Alspach, E., Leahy, K., & Luo, J. (2016). Stromal senescence establishes an immunosuppressive microenvironment that drives tumorigenesis. Nature Communications , 7 (1), 1–18.
86. Guo, X., Oshima, H., Kitmura, T., Taketo, M. M., & Oshima, M. (2008). Stromal fibroblasts activated by tumor cells promote angiogenesis in mouse gastric cancer. Journal of Biological Chemistry , 283 (28), 19864–19871.
87. Jain, R. K. (2005). Normalization of tumor vasculature: an emerging concept in antiangiogenic therapy. Science , 307 (5706), 58–62.
88. Fleming, V., Hu, X., Weber, R., Nagibin, V., Groth, C., Altevogt, P., Utikal, J., & Umansky, V. (2018). Targeting myeloid-derived suppressor cells to bypass tumor-induced immunosuppression. Frontiers in Immunology , 398.
89. Frauwirth, K. A., & Thompson, C. B. (2004). Regulation of T lymphocyte metabolism. The Journal of Immunology , 172 (8), 4661–4665.
90. Carvalho, M. I., Pires, I., Prada, J., & Queiroga, F. L. (2014). A role for T-lymphocytes in human breast cancer and in canine mammary tumors. BioMed Research International , 2014 .
91. Chang, C.-H., Qiu, J., O’Sullivan, D., Buck, M. D., Noguchi, T., Curtis, J. D., Chen, Q., Gindin, M., Gubin, M. M., & van der Windt, G. J. W. (2015). Metabolic competition in the tumor microenvironment is a driver of cancer progression. Cell , 162 (6), 1229–1241.
92. Banchereau, J., & Steinman, R. M. (1998). Dendritic cells and the control of immunity. Nature , 392 (6673), 245–252.
93. Palucka, K., Coussens, L. M., & O’Shaughnessy, J. (2013). Dendritic cells, inflammation and breast cancer. Cancer Journal (Sudbury, Mass.) , 19 (6).
94. Treilleux, I., Blay, J.-Y., Bendriss-Vermare, N., Ray-Coquard, I., Bachelot, T., Guastalla, J.-P., Bremond, A., Goddard, S., Pin, J.-J., & Barthelemy-Dubois, C. (2004). Dendritic cell infiltration and prognosis of early stage breast cancer. Clinical Cancer Research , 10 (22), 7466–7474.
95. Gottfried, E., Kunz-Schughart, L. A., Ebner, S., Mueller-Klieser, W., Hoves, S., Andreesen, R., Mackensen, A., & Kreutz, M. (2006). Tumor-derived lactic acid modulates dendritic cell activation and antigen expression. Blood , 107 (5), 2013–2021.
96. Choi, J., Gyamfi, J., Jang, H., & Koo, J. S. (2018). The role of tumor-associated macrophage in breast cancer biology .
97. Santoni, M., Romagnoli, E., Saladino, T., Foghini, L., Guarino, S., Capponi, M., Giannini, M., Cognigni, P. D., Ferrara, G., & Battelli, N. (2018). Triple negative breast cancer: Key role of Tumor-Associated Macrophages in regulating the activity of anti-PD-1/PD-L1 agents. Biochimica et Biophysica Acta (BBA)-Reviews on Cancer , 1869 (1), 78–84.
98. Brand, A., Singer, K., Koehl, G. E., Kolitzus, M., Schoenhammer, G., Thiel, A., Matos, C., Bruss, C., Klobuch, S., & Peter, K. (2016). LDHA-associated lactic acid production blunts tumor immunosurveillance by T and NK cells. Cell Metabolism , 24 (5), 657–671.
