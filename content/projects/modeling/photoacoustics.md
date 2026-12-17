---
title: Photoacoustic Imaging System Design
category: iGEM
order: 6
summary: Study the mathematical principles that connect optical absorption and acoustic measurements.
zh:
  title: 光声成像系统设计原理
year: 2022
---

## Downloads

- [Competition report · PDF](/archive/model6/iGEM2022device.pdf)
- [Supporting files · RAR](/archive/photoacoustics-1.rar)

## Abstract

Photoacoustic effect is under the spotlight in medical imaging in recent
years for its capability to produce images with higher resolution while
minimizing the side effects. Many pieces of research are dedicated to
transforming the principle into practice. Currently, low-cost portable
devices based on the photoacoustic effect are being developed. Here we
present a low-cost portable breast cancer imaging system prototype with
a light emitting diode as the light source. In this passage, we
summarized the mathematical layout of photoacoustic effect-based imaging
system design and concluded subsequent codes to follow. Respectively,
the key parameters to heed for the light source are the wavelength,
pulse duration, the single pulse energy, and the repetition rate. The
spatial distribution and the sensitivity distribution function should be
considered when selecting transducers. Finally, we designed a prototype
device in the workflow we proposed. We hope our work can demonstrate a
systematic approach toward photoacoustic effect-based imaging system
design.

**Keywords: Breast Cancer, Photoacoustic Imaging, Light Emitting
Diode, Photoacoustic Tomography**

## Introduction

### Overview

Being discovered in the 1880s, the significance of the photoacoustic effect
wasn't recognized until the past few decades.(*1*) The photoacoustic
effect describes the phenomenon that acoustic waves form from thermal
expansion when the material absorbs intensity-varying light, and the
intensity of the acoustic waves is dependent on the intensity of the
light.(*2*, *3*) Based on
this principle, photoacoustic imaging obtains deeper imaging depth than
light-based imaging methods for it utilizes acoustic waves, evading the
pitfall of light scattering.(*4*) Moreover, using light enables
photoacoustic imaging to distinguish diverse soft tissue structures, which
is the dominant source of error in ultrasonic-based imaging.(*5*) Although
mammography accompanied by ultrasound and MRI are the mainstream methods of
cancer screening and inspection, MRI is expensive and brings side effects
including radiation and a certain degree of discomfort.(*6*, *7*) Besides, mammogram
shows inadequacy in women with dense breast tissue, and MRI is criticized
for requiring Gadolinium as a contrast agent, which shows a pernicious
effect on the human.(*8*-*10*)

To reduce or eliminate the defects mentioned above, many pieces of research
are centered around photoacoustic imaging. By the scales of measurement,
photoacoustic imaging can be categorized into macroscopic imaging,
mesoscopic imaging, and microscopic imaging, ranging from organelles to
organs.(*3*,
*11*) We
here only focus on macroscopic imaging because our purpose is to develop a
system for breast cancer inspection.

Currently, some prototypes of photoacoustic imaging systems have been
developed. Of all the imaging systems, a single-breath-hold PACT system
shows promise in clinical use, for it reached a penetration depth of 40mm
while limiting the scanning time within a single breath hold time,
eliminating the disturbance of heartbeat and body movement.(*12*) A 3D
photoacoustic
breast imaging system developed by Kruger et al. reached 53mm penetration
depth and is approved by the FDA. LOUISA-3D developed by Alexander et al.
reached 0.3mm resolution.(*13*) The multiple measurements combined
systems
are also under investigation. For instance, the combination of ultrasound
tomography, photoacoustic tomography, and thermoacoustic tomography may be
applicable for sentinel lymph node imaging and small animal imaging.(*14*, *15*)

However, all the above systems use lasers with different wavelengths as the
light source, which corresponds to huge expenditure and lack of mobility.
More than that, the use of lasers induces safety problems. When designing
the device, the safety of laser use should be considered and must abide by
the safety code formulated by IEEE.(*12*) Some shreds of evidence suggest that
alternative sources of light may be possible. The two main alternative light
sources are light emitting diodes and pulsed laser diodes. Li et al.
developed a photoacoustic imaging system based on a blue-ray DVD, reaching 1
<math><semantics><mrow><mi>μ</mi><mi>m</mi></mrow></semantics></math>
in lateral resolution and 225 <math><semantics><mrow><mi>μ</mi><mi>m</mi></mrow></semantics></math>
in penetration depth.(*16*) The imaging
system
developed by Zeng et al. using LED reached a lateral resolution of 0.95 µm
and an SNR of 38 dB.(*17*) Elaboration of the system setup can be
found in the citation here.(*18*-*21*) Of note, due to the limitation in
pulse
energy, the penetration depth using the alternative light sources is
compromised.

From the above introduction, we can conclude that the photoacoustic effect
plays a promising role in the biomedical field. Set the applications around
breast cancer aside, photoacoustic-based system prototypes are of
significant use in vascular imaging, joint inflammation detection, and
lesion tooth scanning.(*21*-*23*) Besides its biomedical applications,
the
photoacoustic effect casts light on other disciplines. For instance,
photoacoustic imaging is applied to recognize the hidden patterns or
sketches in oil paintings as well as sculptures.(*24*, *25*) By recognizing
the ability that the photoacoustic effect possesses, we may apply this
technology to other circumstances requiring high resolution and deep
penetration depth at the same time.

### Physical Process

We here explain the physical process of the photoacoustic effect and the
imaging process briefly and the details will be discussed in later sections.
The physical process of the photoacoustic effect includes the absorption of
light, the concomitantly rise in temperature, and finally the thermoelastic
expansion, resulting in the emission of acoustic waves.(*26*, *27*) The eventual
purpose
is to form images with high resolution as well as contrast. To achieve this,
we have to analyze the process with a more rigorous mathematical model.
Currently, many mathematical models have been proposed to reflect the
physical process as accurately as possible. Peter et al. provided a
mathematical overview perspective on photoacoustic tomography.(*28*)
Poudel et al.
summarized a computational framework for photoacoustic imaging.(*29*) Xu et
al. proposed
the universal back projection method, which serves as the framework of many
following models.(*30*)

Thanks to the dedicated researchers, some algorithms are made open source,
which can be found online. For instance, SIMPA is a toolkit for simulation
and image processing for photonics and acoustics.(*31*) MSOT provides a
tool
for initial pressure image reconstruction.(*32*) SIGOAT introduced
a "Style Network" to
reduce the domain gap between simulated and experimental optoacoustic
data.(*33*)
A
review of sampling and signal processing summarized current approaches to
increasing the contrast and resolution of the images.(*34*)

In the following sections, we are going to break down the physical process
of the photoacoustic effect in Section 2, to provide a
design framework for
our device. Then we make a simulation accordingly in Section 3. Finally, we
present our design and experiment results in Section 4, Section 5
respectively.

## Principles Toward Design

We break down photoacoustic imaging into 3 major processes, (1). the
emitting of the light source and thermoelastic expansion, (2). acoustic wave
propagation, (3). sampling and image processing. Table 1
contains the notations used below and their interpretations.

<table><thead><tr><th><b>Notation</b></th><th><b>Interpretation</b></th></tr></thead><tbody><tr><th><math><semantics><mrow><mover><mi>r</mi><mo stretchy="true">→ </mo></mover></mrow></semantics></math></th><td> The position vector </td></tr><tr><th><math><semantics><mrow><msub><mi>ε</mi><mi>A</mi></msub></mrow></semantics></math></th><td> The molar extinction coefficient of the chemical A </td></tr><tr><th><math><semantics><mrow><msub><mi>μ</mi><mi>a</mi></msub></mrow></semantics></math></th><td> The absorption coefficient </td></tr><tr><th><math><semantics><mi>λ</mi></semantics></math></th><td> The wavelength </td></tr><tr><th><math><semantics><mrow><mrow><mo stretchy="true">[</mo><mi>A</mi><mo stretchy="true">]</mo></mrow></mrow></semantics></math></th><td> The molar concentration of the chemical A </td></tr><tr><th><math><semantics><mrow><msub><mi>d</mi><mi>c</mi></msub></mrow></semantics></math></th><td> The desired spatial resolution of the image </td></tr><tr><th><math><semantics><mrow><msub><mi>D</mi><mi>T</mi></msub></mrow></semantics></math></th><td> The thermal diffusivity of the illuminated tissue </td></tr><tr><th><math><semantics><mrow><msub><mi>v</mi><mi>s</mi></msub></mrow></semantics></math></th><td> The speed of sound </td></tr><tr><th><math><semantics><mi>τ</mi></semantics></math></th><td> The pulse duration of the light source </td></tr><tr><th><math><semantics><mi>κ</mi></semantics></math></th><td> The isothermal compressibility of the illuminated tissue </td></tr><tr><th><math><semantics><mi>β</mi></semantics></math></th><td> The thermal coefficient of volume expansion </td></tr><tr><th><math><semantics><mi>T</mi></semantics></math></th><td> The local change in temperature </td></tr><tr><th><math><semantics><mi>p</mi></semantics></math></th><td> The local change in pressure </td></tr><tr><th><math><semantics><mi>ρ</mi></semantics></math></th><td> The local mass density of the illuminated tissue </td></tr><tr><th><math><semantics><mrow><msub><mi>C</mi><mi>V</mi></msub></mrow></semantics></math></th><td> The specific heat capacity at constant volume </td></tr><tr><th><math><semantics><mrow><msub><mi>A</mi><mi>e</mi></msub></mrow></semantics></math></th><td> The absorbed energy density </td></tr><tr><th><math><semantics><mi>F</mi></semantics></math></th><td> The local optical influence (laser fluency) </td></tr><tr><th><math><semantics><mi>Γ</mi></semantics></math></th><td> The local Grueneisen parameter </td></tr><tr><th><math><semantics><mi>E</mi></semantics></math></th><td> The single pulse energy of the light source </td></tr><tr><th><math><semantics><mrow><msub><mi>f</mi><mi>P</mi></msub></mrow></semantics></math></th><td> The repetition rate of the light source </td></tr><tr><th><math><semantics><mrow><msub><mi>d</mi><mrow><mi>i</mi><mi>l</mi></mrow></msub></mrow></semantics></math></th><td> The diameter of the illumination region </td></tr><tr><th><math><semantics><mi>N</mi></semantics></math></th><td> The number of pulses at each illuminating spot </td></tr><tr><th><math><semantics><mi>Δ</mi></semantics></math></th><td> The scanning step size </td></tr><tr><th><math><semantics><mi>k</mi></semantics></math></th><td> The interested chromophore number </td></tr><tr><th><math><semantics><mi>K</mi></semantics></math></th><td> The total number of the interested chromophores </td></tr><tr><th><math><semantics><mrow><msub><mi>μ</mi><mrow><mi>a</mi><mo>−</mo><mi>k</mi></mrow></msub></mrow></semantics></math></th><td> The molar absorption coefficient spectra of an interested chromophore </td></tr><tr><th><math><semantics><mrow><msub><mi>μ</mi><mi>s</mi></msub></mrow></semantics></math></th><td> The optical scattering coefficient </td></tr><tr><th><math><semantics><mrow><msub><mi>C</mi><mi>P</mi></msub></mrow></semantics></math></th><td> The isobaric specific heat </td></tr><tr><th><math><semantics><mi>A</mi></semantics></math></th><td> The local heat energy density </td></tr><tr><th><math><semantics><mi>h</mi></semantics></math></th><td> The impulse response of the transducer </td></tr><tr><th><math><semantics><mi>S</mi></semantics></math></th><td> The sensitivity distribution of the transducer </td></tr><tr><th><math><semantics><mrow><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→ </mo></mover></mrow></semantics></math></th><td> The position vector of the n-th transducer </td></tr><tr><th><math><semantics><mi>N</mi></semantics></math></th><td> The total number of the transducers </td></tr><tr><th><math><semantics><mi>ϕ</mi></semantics></math></th><td> The local light radiance </td></tr><tr><th><math><semantics><mrow><mover><mi>s</mi><mo stretchy="true">^ </mo></mover></mrow></semantics></math></th><td> A directional vector in <math><semantics><mrow><msup><mi>R</mi><mn>3</mn></msup></mrow></semantics></math></td></tr><tr><th><math><semantics><mi>g</mi></semantics></math></th><td> The local anisotropy factor </td></tr><tr><th><math><semantics><mrow><msub><mi>ω</mi><mn>3</mn></msub></mrow></semantics></math></th><td> The cutoff frequency </td></tr></tbody></table>

Table 1. The
notation table.

### Light Source Emitting and Thermoelastic Expansion

We recognize the photoacoustic effect takes place only when the light source
provides the pulsed light.(*1*) The key to obtaining a higher contrast
on the image, is to amplify the differences among tissues. As is depicted in
Figure 1, different wavelengths correspond to different
absorption values of chromophores.(*35*) By selecting distinctive wavelengths
for the light source, we are able to reach a higher level of contrast.
What's more, the use of contrast agents can improve the image contrast
significantly according to several pilot experiments.(*36*, *37*) In addition, the
result posted online shows that the absorption rate of blood satisfies the
following equation.(*35*)

<math display="block"><semantics><mrow><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>λ</mi><mo stretchy="false">)</mo><mo>=</mo><mn>2.303</mn><mo>*</mo><mo>{</mo><msub><mi>ε</mi><mrow><mi>H</mi><mi>b</mi></mrow></msub><mo stretchy="false">(</mo><mi>λ</mi><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">[</mo><mi>H</mi><mi>b</mi><mo stretchy="false">]</mo><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>+</mo><msub><mi>ε</mi><mrow><mi>H</mi><mi>b</mi><msub><mi>O</mi><mn>2</mn></msub></mrow></msub><mo stretchy="false">(</mo><mi>λ</mi><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">[</mo><mi>H</mi><mi>b</mi><msub><mi>O</mi><mn>2</mn></msub><mo stretchy="false">]</mo><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>}</mo></mrow></semantics></math>

(1)

![Figure 1. The spectrum of the absorption coefficient of typical endogenous chromophores.](/archive/model6/Figure1.jpg)

Figure 1. The spectrum of the absorption coefficient of typical endogenous chromophores.

This figure includes melanin (pink),
oxy-hemoglobin (black), deoxy-hemoglobin (red), water
(green), and lipid (blue). This figure is retrieved from the
citation here(*2*) and the data is
double-checked from its
original website.(*35*)

Before we proceed, there are certain constraints to consider, the thermal
confinement threshold and the stress confinement threshold.(*27*, *38*) Respectively,
they represent the thermal diffusion effect and the volume expansion effect
while illuminated by the light, as shown below.

<math display="block"><semantics><mrow><mi>τ</mi><mo>&lt;</mo><mfrac><mrow><msubsup><mi>d</mi><mi>c</mi><mn>2</mn></msubsup></mrow><mrow><mn>4</mn><msub><mi>D</mi><mi>T</mi></msub></mrow></mfrac></mrow></semantics></math>

(2)

<math display="block"><semantics><mrow><mi>τ</mi><mo>&lt;</mo><mfrac><mrow><msub><mi>d</mi><mi>c</mi></msub></mrow><mrow><msub><mi>v</mi><mi>s</mi></msub></mrow></mfrac></mrow></semantics></math>

(3)

When the pulse duration of the light satisfies the above equations, we can
ignore the effect introduced by thermal diffusion and volume expansion, i.e.
in Formula 4, the left-hand side terms can be set to 0
with confidence. As the pulse duration decreases, the resolution of the
image is enhanced.

<math display="block"><semantics><mrow><mfrac><mrow><mi>d</mi><mi>V</mi></mrow><mi>V</mi></mfrac><mo>=</mo><mo>−</mo><mi>κ</mi><mo>*</mo><mi>p</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>+</mo><mi>β</mi><mo>*</mo><mi>T</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>

(4)

Refactoring Formula 4, we get

<math display="block"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mfrac><mi>β</mi><mi>κ</mi></mfrac><mi>T</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>

(5)

Using the optical absorption to simplify Formula 5, we
have

<math display="block"><semantics><mrow><mi>T</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><msub><mi>A</mi><mi>e</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow><mrow><mi>ρ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><msub><mi>C</mi><mi>V</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></mfrac></mrow></semantics></math>

(6)

Also,

<math display="block"><semantics><mrow><msub><mi>A</mi><mi>e</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>

(7)

Combining the 3 formulas above, and using the definition of the Grueneisen
parameter.(*39*) Here its physical interpretation is
the efficiency of energy conversion.

<math display="block"><semantics><mrow><mi>Γ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mfrac><mi>β</mi><mrow><mi>κ</mi><mo>*</mo><msub><mi>C</mi><mi>V</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>ρ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></mfrac></mrow></semantics></math>

(8)

We obtain

<math display="block"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>Γ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>

(9)

To get the physical information about the tissue, we are seeking the initial
change in local pressure, which we denote by 0 in the subscript. Note that
the above formulas are applied to the illuminated tissue, i.e., the acoustic
wave source, then

<math display="block"><semantics><mrow><msub><mi>p</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mi>p</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>Γ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>

(10)

Although the light source we selected is light emitting diodes, for
generality, we discuss the case of safety issues, especially regarding the
regulations made by the IEEE as well as ANSI.(*12*, *40*) The parameters of
the light source must satisfy

<math display="block"><semantics><mrow><mi>E</mi><mo>&lt;</mo><mn>20</mn><mi>m</mi><mi>J</mi></mrow></semantics></math>

(11)

<math display="block"><semantics><mrow><mfrac><mi>E</mi><mrow><msub><mi>f</mi><mi>P</mi></msub></mrow></mfrac><mo>&lt;</mo><mn>200</mn><mi>m</mi><mi>W</mi></mrow></semantics></math>

(12)

Also, according to a review, for raster scanning photoacoustic microscopy in
400-700 nm spectrum, the parameters should satisfy(*27*)

<math display="block"><semantics><mrow><mi>E</mi><mo>*</mo><mroot><mrow><msub><mi>f</mi><mi>P</mi></msub></mrow><mn>4</mn></mroot><mo>≤</mo><mn>2.75</mn><mo>*</mo><msup><mrow><mn>10</mn></mrow><mn>2</mn></msup><mo>*</mo><mi>π</mi><mo>*</mo><msubsup><mi>d</mi><mrow><mi>i</mi><mi>l</mi></mrow><mrow><mn>1.25</mn></mrow></msubsup><mo>*</mo><msup><mrow><mo stretchy="false">(</mo><mfrac><mi>Δ</mi><mi>N</mi></mfrac><mo stretchy="false">)</mo></mrow><mrow><mn>0.75</mn></mrow></msup></mrow></semantics></math>

(13)

Later in Section 2.3, we will illustrate that as the pulse repetition rate
increases, the time required for scanning decreases. To achieve real-time
scanning, the pulse repetition rate must be frequent enough.

In summary, for light source selection, certain parameters must be taken
into full consideration, including the wavelength (<math><semantics><mi>λ</mi></semantics></math>), pulse duration
(<math><semantics><mi>τ</mi></semantics></math>),
the single pulse energy of the light source (<math><semantics><mi>E</mi></semantics></math>), and the repetition rate
(<math><semantics><mrow><msub><mi>f</mi><mi>P</mi></msub></mrow></semantics></math>).

### Light Wave Travelling and Acoustic Wave Propagation

Two problems will be addressed in this section. (1) How does the excitation
light propagate within the tissue, i.e., the optical inverse problem, and
(2) How does the acoustic wave propagate and interact with the transducers,
i.e., the acoustic inverse problem. We discuss them separately because their
principles are different. We address them along with the flow of signal. The
two problems are interconnected by Equation (10), where
<math><semantics><mrow><msub><mi>p</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>
and <math><semantics><mrow><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>
are respectively the desired result of the two problems.

#### Acoustic Inverse Problem

As concluded earlier, our purpose is to find the initial local pressure
change distribution <math><semantics><mrow><msub><mi>p</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>). However, due to the transmitting time of the
signal and limited sampling positions, we can only sample the propagated
acoustic wave <math><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>. The following procedure is to find <math><semantics><mrow><msub><mi>p</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>
using
<math><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>
in inverse order, thus the problem of image reconstruction is
categorized as an inverse acoustic problem.(*30*) Along the
process, we will discuss the transducers used to collect the propagated wave
and the method of scanning.

Firstly, we make a few assumptions for simplicity.

*Assumption 1*. The tissue is acoustically homogeneous, which can be
represented as

<math display="block"><semantics><mrow><mi>Γ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mfrac><mi>β</mi><mrow><mi>κ</mi><mo>*</mo><msub><mi>C</mi><mi>V</mi></msub><mo>*</mo><mi>ρ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></mfrac><mo>=</mo><mfrac><mi>β</mi><mrow><mi>κ</mi><mo>*</mo><msub><mi>C</mi><mi>V</mi></msub><mo>*</mo><mi>ρ</mi></mrow></mfrac><mo>=</mo><mi>Γ</mi></mrow></semantics></math>

(14)

In Formula (10), by substituting Formula
(14), we get

<math display="block"><semantics><mrow><msub><mi>p</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mi>Γ</mi><mo>*</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>

(15)

Using Newton's 2nd law, we have the acoustic wave equation(*41*)

<math display="block"><semantics><mrow><mo>□</mo><mi>p</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mi>β</mi><mrow><msub><mi>C</mi><mi>P</mi></msub></mrow></mfrac><mo>*</mo><mfrac><mo>∂</mo><mrow><mo>∂</mo><mi>t</mi></mrow></mfrac><mo stretchy="false">[</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow></semantics></math>

(16)

Where □ is the d'Alembert operator, which can be expanded as

<math display="block"><semantics><mrow><mo>□</mo><mo>=</mo><mfrac><mn>1</mn><mrow><msubsup><mi>v</mi><mi>s</mi><mn>2</mn></msubsup></mrow></mfrac><mfrac><mrow><msup><mo>∂</mo><mn>2</mn></msup></mrow><mrow><mo>∂</mo><msup><mi>t</mi><mn>2</mn></msup></mrow></mfrac><mo>−</mo><msup><mo>∇</mo><mn>2</mn></msup></mrow></semantics></math>

(17)

Noting that in thermodynamics, the relationship between specific heat
capacity at constant volume and isobaric specific heat abides by the
equation(*41*)

<math display="block"><semantics><mrow><mi>κ</mi><mo>=</mo><mfrac><mrow><msub><mi>C</mi><mi>P</mi></msub></mrow><mrow><msub><mi>C</mi><mi>V</mi></msub></mrow></mfrac></mrow></semantics></math>

(18)

Since all the operators involved in the differential equation are integrated
into a d'Alembert operator, satisfying the linearity requirement. Using
Green's function, the solution to Equation (16) is shown
below.(*42*)

<math display="block"><semantics><mrow><msub><mi>p</mi><mi>δ</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><mi>δ</mi><mo stretchy="false">(</mo><mrow><mo stretchy="true">|</mo><mrow><mover><mi>r</mi><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow><mo>−</mo><msub><mi>v</mi><mi>s</mi></msub><mo>*</mo><mi>t</mi><mo stretchy="false">)</mo></mrow><mrow><mn>4</mn><mi>π</mi><mo>*</mo><mrow><mo stretchy="true">|</mo><mrow><mover><mi>r</mi><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow></mrow></mfrac></mrow></semantics></math>

(19)

Since the differential equation is linear, the superposition principle
holds. By superposing all possible locations of the tissue, we get

<math display="block"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mi>Γ</mi><mrow><mn>4</mn><mi>π</mi></mrow></mfrac><mstyle><mrow><mo>∫</mo><mrow><mfrac><mrow><mi>δ</mi><mo stretchy="false">(</mo><mrow><mo stretchy="true">|</mo><mrow><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msup><mi>r</mi><mo>'</mo></msup></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow><mo>−</mo><msub><mi>v</mi><mi>s</mi></msub><mo>*</mo><mo stretchy="false">(</mo><mi>t</mi><mo>−</mo><msup><mi>t</mi><mo>'</mo></msup><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><mrow><mrow><mo stretchy="true">|</mo><mrow><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msup><mi>r</mi><mo>'</mo></msup></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow></mrow></mfrac></mrow></mrow></mstyle><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mi>d</mi><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mi>d</mi><msup><mi>t</mi><mo>'</mo></msup></mrow></semantics></math>

(20)

As we mentioned in the former section, the pulse duration of the light
source satisfies the thermal confinement threshold and the stress
confinement threshold. It's proven that by satisfying both confinements, the
term <math><semantics><mrow><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>
can be approximated.

<math display="block"><semantics><mrow><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>≈</mo><mi>A</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>δ</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>

(21)

Thus, by substituting Formula (21) into Formula (15) and Formula (20), we get

<math display="block"><semantics><mrow><msub><mi>p</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mi>Γ</mi><mo>*</mo><mi>A</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>

(22)

<math display="block"><semantics><mrow><mi>p</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mi>Γ</mi><mrow><mn>4</mn><mi>π</mi><mo>*</mo><msub><mi>v</mi><mi>s</mi></msub></mrow></mfrac><mfrac><mo>∂</mo><mrow><mo>∂</mo><mi>t</mi></mrow></mfrac><mstyle><mrow><munder><mo>∫</mo><mrow><mrow><mo stretchy="true">|</mo><mrow><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msup><mi>r</mi><mo>'</mo></msup></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow><mo>=</mo><msub><mi>v</mi><mi>s</mi></msub><mo>*</mo><mi>t</mi></mrow></munder><mrow><mfrac><mrow><mi>A</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow><mrow><mrow><mo stretchy="true">|</mo><mrow><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msup><mi>r</mi><mo>'</mo></msup></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow></mrow></mfrac></mrow></mrow></mstyle><mi>d</mi><mover><mrow><msup><mi>r</mi><mo>'</mo></msup></mrow><mo stretchy="true">→</mo></mover></mrow></semantics></math>

(23)

Now the pressure distribution over the spatial domain and time domain can be
solved theoretically. From now on, there are multiple ways to obtain the
initial pressure distribution <math><semantics><mrow><msub><mi>p</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>. Here we adopt the categorization
proposed by Amir et al. that the acoustic inversion problem can be solved by
4 approaches, namely time-domain algorithms, frequency-domain algorithms,
time-reversal algorithms, and model-based algorithms.(*43*) We discuss the
back-projection algorithm in detail for its wide application and excellent
reconstruction quality.(*44*)

To measure the acoustic wave, a sensor named transducer is introduced. Based
on the piezoelectric effect, the transducer is able to convert the acoustic
signal into an electrical signal.(*45*) However, the transducer has a limited
bandwidth as well as limited resolution, we must take the properties of the
transducer into account.(*46*) We use the subscript trn to indicate
the
transducer. The acoustic signal detected by the transducer satisfies the
formula below.(*47*, *48*)

<math display="block"><semantics><mrow><msub><mi>p</mi><mrow><mi>t</mi><mi>r</mi><mi>n</mi></mrow></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mrow><mi>t</mi><mi>r</mi><mi>n</mi></mrow></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>h</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>*</mo><mstyle><mrow><munder><mo>∫</mo><mrow><msub><mi>S</mi><mrow><mi>t</mi><mi>r</mi><mi>n</mi></mrow></msub></mrow></munder><mrow><mi>p</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mrow></mstyle><mo>*</mo><mi>S</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mi>d</mi><mi>S</mi></mrow></semantics></math>

(24)

Assume at a specific time <math><semantics><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow></semantics></math>, the collected data form a set <math><semantics><mrow><mo>{</mo><msub><mi>p</mi><mi>n</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mrow><mo stretchy="true">|</mo><mrow><mi>n</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>N</mi></mrow></mrow><mo>}</mo></mrow></semantics></math>. Recalling *Assumption 1*, since <math><semantics><mrow><msub><mi>v</mi><mi>s</mi></msub></mrow></semantics></math>
is homogeneous, the possible
wave source of the collected wave signal is on a spherical shell with a
radius equal to <math><semantics><mrow><msub><mi>v</mi><mi>s</mi></msub><mo>*</mo><msub><mi>t</mi><mn>0</mn></msub></mrow></semantics></math>. The sphere shell corresponding to the n-th
transducer is denoted as <math><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub></mrow></semantics></math>. For all transducers, we project the signal
onto the corresponding sphere shell, the intersection among sphere shells is
the wave source. As is the most common case, we make an assumption that

*Assumption 2*. The distance between the tissue and the transducer is
significantly larger than the size of the tissue. (far-field)(*49*, *50*)

Mathematically speaking, we have

<math display="block"><semantics><mrow><mrow><mo stretchy="true">|</mo><mrow><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow><mo>≅</mo><mrow><mo stretchy="true">|</mo><mrow><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow></mrow></semantics></math>

(25)

Then

<math display="block"><semantics><mrow><msub><mi>p</mi><mrow><mn>0</mn><mi>n</mi></mrow></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mn>2</mn><mstyle><mrow><munder><mo>∫</mo><mrow><msub><mi>S</mi><mi>n</mi></msub></mrow></munder><mrow><mo stretchy="false">[</mo><msub><mi>p</mi><mi>n</mi></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>−</mo><mi>t</mi><mo>*</mo><mfrac><mo>∂</mo><mrow><mo>∂</mo><mi>t</mi></mrow></mfrac><msub><mi>p</mi><mi>n</mi></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><msub><mrow><mrow><mo stretchy="false">]</mo><mo stretchy="true">|</mo></mrow></mrow><mrow><mrow><mo stretchy="true">|</mo><mrow><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msup><mi>r</mi><mo>'</mo></msup></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow><mo>=</mo><mi>t</mi><mo>*</mo><msub><mi>v</mi><mi>s</mi></msub></mrow></msub><mfrac><mi>d</mi><mrow><msub><mi>Ω</mi><mn>0</mn></msub></mrow></mfrac><msub><mi>Ω</mi><mi>r</mi></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></mrow></mstyle></mrow></semantics></math>

(26)

<math display="block"><semantics><mrow><mi>d</mi><msub><mi>Ω</mi><mi>r</mi></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>≅</mo><mo stretchy="false">[</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">^</mo></mover><mo>⋅</mo><mover><mi>n</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mfrac><mrow><mi>d</mi><mi>S</mi></mrow><mrow><msup><mrow><mrow><mo stretchy="true">|</mo><mrow><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow></mrow><mn>2</mn></msup></mrow></mfrac></mrow></semantics></math>

(27)

Where <math><semantics><mi>S</mi></semantics></math>
denotes the detection surface, <math><semantics><mrow><mover><mi>n</mi><mo stretchy="true">→</mo></mover></mrow></semantics></math>
denotes the normal vector
pointing out the surface, and <math><semantics><mi>Ω</mi></semantics></math>
denotes the solid angle. For different
detection surfaces, the corresponding solid angle varies. For instance, when
the detection surface is spherical or cylindrical, the solid angle is <math><semantics><mrow><mn>4</mn><mi>π</mi></mrow></semantics></math>.
Finally, the solution to the inverse acoustic problem is the superposition
of each transducer's projection.

Moreover, the related problem in image processing is termed the
deconvolution problem.(*51*) In regard to this particular problem,
a
lot of algorithms have been implemented, a comprehensive review on
photoacoustic imaging can be found in the citation here.(*52*)

In summary, the projection surface and transducer should be examined when
designing a photoacoustic imaging system. More specifically, the spatial
distribution <math><semantics><mrow><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>
and the sensitivity distribution function of the
transducers (<math><semantics><mi>S</mi></semantics></math>). For certain imaging algorithms, the far-field condition
should be satisfied.

#### Optical Inverse Problem

Since the absorption coefficient is a function of wavelength as shown
earlier, we explicitly include wavelength in future discussions. The local
absorption coefficient of tissue can be expressed as the linear combination
of the absorption coefficient of the interested chromophores weighted by
their concentration.

<math display="block"><semantics><mrow><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>λ</mi><mo stretchy="false">)</mo><mo>=</mo><mstyle><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>K</mi></munderover><mrow><msub><mi>μ</mi><mrow><mi>a</mi><mo>−</mo><mi>k</mi></mrow></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">[</mo><mi>k</mi><mo stretchy="false">]</mo></mrow></mstyle><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>

(28)

Considering the scattering effects and decay effects taking place within the
tissue, we conclude that the local optical influence is affected by the
absorption coefficient and scattering coefficient.

<math display="block"><semantics><mrow><mi>F</mi><mo>=</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>λ</mi><mo>;</mo><msub><mi>μ</mi><mi>a</mi></msub><mo>,</mo><msub><mi>μ</mi><mi>s</mi></msub><mo stretchy="false">)</mo></mrow></semantics></math>

(29)

According to a review, two major methods are adopted in solving the optical
inverse problem, namely the radiative transfer equation method and the
diffusion approximation method.(*53*) We address them below.

Since the computation of Maxwell's equations is expensive, we start based on
recognizing light as beams composed of photons instead of a wave. Using the
radiative transfer equation, we have

<math display="block"><semantics><mrow><mfrac><mn>1</mn><mrow><msub><mi>v</mi><mi>s</mi></msub></mrow></mfrac><mfrac><mo>∂</mo><mrow><mo>∂</mo><mi>t</mi></mrow></mfrac><mi>Φ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>q</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>−</mo><mo stretchy="false">[</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>⋅</mo><mo>∇</mo><mo>+</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>+</mo><msub><mi>μ</mi><mi>s</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mi>Φ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>+</mo><msub><mi>μ</mi><mi>s</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mstyle><mrow><mo>∫</mo><mrow><mi>Θ</mi><mo stretchy="false">(</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>,</mo><mover><mrow><msup><mi>s</mi><mo>'</mo></msup></mrow><mo stretchy="true">^</mo></mover><mo stretchy="false">)</mo></mrow></mrow></mstyle><mo>*</mo><mi>Φ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mi>d</mi><mover><mrow><msup><mi>s</mi><mo>'</mo></msup></mrow><mo stretchy="true">^</mo></mover></mrow></semantics></math>

(30)

The upper formula is a representation of the law of conservation. It studies
how the rate of change of the light radiance changes with respect to spatial
position, direction, and time. In the equation, the term (a) represents the
total change in the number of photons. Term (b) represents the net flux of
the photons as <math><semantics><mrow><mi>q</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>
is defined as the exogenous change in photon
quantity. Term (c) composes of three items, <math><semantics><mrow><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>⋅</mo><mo>∇</mo></mrow></semantics></math>
represents the photons
flowing out due to the gradient, <math><semantics><mrow><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>
represents the photons absorbed
by the tissue, and <math><semantics><mrow><msub><mi>μ</mi><mi>s</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>
represents the photons scattered to other
directions. The <math><semantics><mrow><mi>Θ</mi><mo stretchy="false">(</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>,</mo><mover><mrow><msup><mi>s</mi><mo>'</mo></msup></mrow><mo stretchy="true">^</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>
in term (d) is called the scattering phase
function. It models the probability of a scattered photon switching
traveling direction from <math><semantics><mrow><mover><mi>s</mi><mo stretchy="true">^</mo></mover></mrow></semantics></math> to <math><semantics><mrow><mover><mrow><msup><mi>s</mi><mo>'</mo></msup></mrow><mo stretchy="true">^</mo></mover></mrow></semantics></math>.(*54*) This
term can be interpreted as the
scattered photons switching back to the original traveling direction, which
contributes to the increase of radiance.

By replacing the time-dependent terms on both sides in Formula (30) with the
corresponding time-independent terms, we obtain the time-independent
radiative transfer equation. The left-hand term is erased since
photoacoustic imaging utilizes pulsed light sources, and certain constraints
are required to be satisfied, resulting in the compressed pulse duration of
the light source, thus for most of the time, <math><semantics><mrow><mfrac><mo>∂</mo><mrow><mo>∂</mo><mi>t</mi></mrow></mfrac><mi>Φ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mn>0</mn></mrow></semantics></math>
0. We get

<math display="block"><semantics><mrow><mi>q</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mo stretchy="false">[</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>⋅</mo><mo>∇</mo><mo>+</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>+</mo><msub><mi>μ</mi><mi>s</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mi>Φ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo stretchy="false">)</mo><mo>−</mo><msub><mi>μ</mi><mi>s</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mstyle><mrow><mo>∫</mo><mrow><mi>Θ</mi><mo stretchy="false">(</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>,</mo><mover><mrow><msup><mi>s</mi><mo>'</mo></msup></mrow><mo stretchy="true">^</mo></mover><mo stretchy="false">)</mo></mrow></mrow></mstyle><mo>*</mo><mi>Φ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mi>d</mi><mover><mrow><msup><mi>s</mi><mo>'</mo></msup></mrow><mo stretchy="true">^</mo></mover></mrow></semantics></math>

(31)

Also, light illumination is the composing effect of the radiance in all
directions.

<math display="block"><semantics><mrow><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mstyle><mrow><mo>∫</mo><mrow><mi>Φ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mi>s</mi><mo stretchy="true">^</mo></mover><mo stretchy="false">)</mo><mi>d</mi><mover><mrow><msup><mi>s</mi><mo>'</mo></msup></mrow><mo stretchy="true">^</mo></mover></mrow></mrow></mstyle></mrow></semantics></math>

(32)

By solving Equation (31), we can obtain the local light illumination.(*55*, *56*) Since
it's difficult to solve most of the time, we introduce the <math><semantics><mrow><msub><mi>P</mi><mi>N</mi></msub></mrow></semantics></math>
approximation
method to obtain the approximation to the radiative transfer function.(*57*) The
definition of the reduced scattering coefficient <math><semantics><mrow><mover><mrow><msubsup><mi>μ</mi><mi>s</mi><mo>'</mo></msubsup></mrow><mo stretchy="true">^</mo></mover></mrow></semantics></math>
and optical
diffusion coefficient (D) are shown below.

<math display="block"><semantics><mrow><msubsup><mi>μ</mi><mi>s</mi><mo>'</mo></msubsup><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>:</mo><mo>=</mo><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><mi>g</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo stretchy="false">)</mo><mo>*</mo><msub><mi>μ</mi><mi>s</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>

(33)

<math display="block"><semantics><mrow><mi>D</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mn>3</mn><mo stretchy="false">[</mo><msubsup><mi>μ</mi><mi>s</mi><mo>'</mo></msubsup><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>+</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow></mfrac></mrow></semantics></math>

(34)

When <math><semantics><mrow><msubsup><mi>μ</mi><mi>s</mi><mo>'</mo></msubsup><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>≫</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>, the final analytical expression of <math><semantics><mrow><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>
using this approximation approach is

<math display="block"><semantics><mrow><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mstyle><mrow><mo>∫</mo><mrow><mfrac><mrow><msup><mi>e</mi><mrow><mo>−</mo><msub><mi>μ</mi><mrow><mi>e</mi><mi>f</mi><mi>f</mi></mrow></msub><mrow><mo stretchy="true">|</mo><mrow><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msup><mi>r</mi><mo>'</mo></msup></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow></mrow></msup></mrow><mrow><mn>4</mn><mi>π</mi><mi>D</mi><mrow><mo stretchy="true">|</mo><mrow><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mrow><msup><mi>r</mi><mo>'</mo></msup></mrow><mo stretchy="true">→</mo></mover></mrow><mo stretchy="true">|</mo></mrow></mrow></mfrac></mrow></mrow></mstyle><mo stretchy="false">(</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mi>F</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>+</mo><mo>∇</mo><mo>⋅</mo><mstyle><mrow><mo>∫</mo><mrow><mover><mrow><msup><mi>s</mi><mo>'</mo></msup></mrow><mo stretchy="true">^</mo></mover><mo>⋅</mo><mi>Φ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mover><mrow><msup><mi>s</mi><mo>'</mo></msup></mrow><mo stretchy="true">^</mo></mover><mo stretchy="false">)</mo><mi>d</mi><mover><mrow><msup><mi>s</mi><mo>'</mo></msup></mrow><mo stretchy="true">^</mo></mover><mo stretchy="false">)</mo></mrow></mrow></mstyle></mrow></semantics></math>

(35)

In which the effective attenuation coefficient

<math display="block"><semantics><mrow><msub><mi>μ</mi><mrow><mi>e</mi><mi>f</mi><mi>f</mi></mrow></msub><mo>=</mo><msqrt><mrow><mn>3</mn><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>*</mo><mo stretchy="false">[</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>+</mo><msubsup><mi>μ</mi><mi>s</mi><mo>'</mo></msubsup><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow></msqrt></mrow></semantics></math>

(36)

Thus, the absorption coefficient of tissue can be calculated. To obtain the
concentration of each interested chromophore, there are multiple ways. Here
we discuss the least-square minimization method for its well development.
The core of least-square minimization is to locate the errors and try to
minimize them. The error function in this context is defined as <math><semantics><mi>ε</mi></semantics></math>, and the
method is shown below.

<math display="block"><semantics><mrow><munder><mrow><mi>arg</mi><mi>min</mi><mi>ε</mi></mrow><mrow><mo stretchy="false">[</mo><mi>k</mi><mo stretchy="false">]</mo></mrow></munder><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msup><mrow><mrow><mo stretchy="true">‖</mo><mrow><mstyle><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>K</mi></munderover><mrow><msub><mi>μ</mi><mrow><mi>a</mi><mo>−</mo><mi>k</mi></mrow></msub><mo stretchy="false">(</mo><mi>λ</mi><mo stretchy="false">)</mo><mo>⋅</mo><msub><mrow><mo stretchy="false">[</mo><mi>k</mi><mo stretchy="false">]</mo></mrow><mrow><mi>o</mi><mi>p</mi><mi>t</mi></mrow></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>−</mo><msub><mi>μ</mi><mi>a</mi></msub><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo>,</mo><mi>λ</mi><mo stretchy="false">)</mo></mrow></mstyle></mrow><mo stretchy="true">‖</mo></mrow></mrow><mn>2</mn></msup><mo>+</mo><mi>P</mi><mo stretchy="false">(</mo><mo stretchy="false">[</mo><mi>k</mi><mo stretchy="false">]</mo><mo stretchy="false">)</mo></mrow></semantics></math>

(37)

The subscript for <math><semantics><mrow><mo stretchy="false">[</mo><mi>k</mi><mo stretchy="false">]</mo></mrow></semantics></math>
stands for optimization. <math><semantics><mrow><mi>P</mi><mo stretchy="false">(</mo><mo stretchy="false">[</mo><mi>k</mi><mo stretchy="false">]</mo><mo stretchy="false">)</mo></mrow></semantics></math>
term on the right-hand
side represents the penalty function, which is added for special cases.
Thus, we obtain the calculated values of <math><semantics><mrow><mo stretchy="false">[</mo><mi>k</mi><mo stretchy="false">]</mo></mrow></semantics></math>. Of note, there are many
applicable solutions to this problem besides lease-square.(*58*)

### Signal Processing

After the transducers collected the acoustic signals, the collected signals
termed raw data are transported to the data acquisition unit for further
processing. One thing should be noted, recalling Assumption 1 we made, which
states that the tissue is acoustically homogeneous for calculation
simplicity. However, the acoustical properties of the tissue vary with the
speed of sound, tissue density distribution, et cetera, which induces
acoustic aberration.(*59*) This generates sharp edges and reduces
resolution in the reconstructed images.(*60*, *61*) We address the current solutions in
later discussions.

The raw data are the combination of photoacoustic signals and noise. By
removing the noise and enhancing the interested signals, we are able to
reconstruct the images. The reconstructed images are low in contrast and
signal-to-noise ratio, hence the significance of image post-processing.(*62*, *63*) We
separate our discussions into pre-processing and post-processing since their
methodologies are distinct. Here we only discuss the pre-processing step
since the post-processing is integrated into the back-projection algorithm.

#### Pre-processing

The most commonly applied method in pre-processing is averaging.(*64*) Under
the consumption that the ambient noise is uncorrelated random noise, larger
averaging times correspond to better convergence. However, there's a
tradeoff between accuracy and averaging time, which should be considered
when designing real-time photoacoustic imaging systems.(*27*) By selecting data
acquisition units with higher sampling frequency, could this rabbit hole be
avoided. The principles are shown below.

Due to the existence of noise, the measured data of the n-th transducer
<math><semantics><mrow><msub><mi>p</mi><mrow><mi>n</mi><mo>−</mo><mi>m</mi><mi>e</mi></mrow></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>
at time t satisfies

<math display="block"><semantics><mrow><msub><mi>p</mi><mrow><mi>n</mi><mo>−</mo><mi>m</mi><mi>e</mi></mrow></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><msub><mi>p</mi><mi>n</mi></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>+</mo><mi>z</mi><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>

(38)

Adopting the assumptions we made above, we illustrate the significance of
signal averaging.

*Assumption 3*. <math><semantics><mrow><msub><mi>p</mi><mi>n</mi></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>) and <math><semantics><mrow><mi>z</mi><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>,
and <math><semantics><mrow><mi>z</mi><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>
are uncorrelated.

*Assumption 4*. The noise is random.(*65*)

Mathematically, they can be expressed as

<math display="block"><semantics><mrow><mi>E</mi><mo stretchy="false">[</mo><msub><mi>p</mi><mi>n</mi></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>*</mo><mi>z</mi><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo>−</mo><mi>τ</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>=</mo><mn>0</mn><mtext></mtext><mi>f</mi><mi>o</mi><mi>r</mi><mtext></mtext><mi>a</mi><mi>n</mi><mi>y</mi><mtext></mtext><mi>τ</mi><mo>∈</mo><mi>R</mi></mrow></semantics></math>

(39)

<math display="block"><semantics><mrow><mi>E</mi><mo stretchy="false">[</mo><mi>z</mi><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>=</mo><mn>0</mn></mrow></semantics></math>

(40)

<math display="block"><semantics><mrow><mi>D</mi><mo stretchy="false">[</mo><mi>z</mi><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>

(41)

The variance of the environmental noise can be expanded as

<math display="block"><semantics><mrow><mi>D</mi><mo stretchy="false">[</mo><mi>z</mi><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>=</mo><mi>E</mi><mo stretchy="false">[</mo><msup><mi>z</mi><mn>2</mn></msup><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>−</mo><msup><mi>E</mi><mn>2</mn></msup><mo stretchy="false">[</mo><mi>z</mi><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>

(42)

For total sampling times <math><semantics><mi>J</mi></semantics></math>, we have

<math display="block"><semantics><mrow><mfrac><mn>1</mn><mi>J</mi></mfrac><mstyle><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>J</mi></munderover><mrow><msub><mi>p</mi><mrow><mi>n</mi><mo>−</mo><mi>m</mi><mi>e</mi><mo>−</mo><mi>j</mi></mrow></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mstyle><mo>=</mo><mfrac><mn>1</mn><mi>J</mi></mfrac><mstyle><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>J</mi></munderover><mrow><msub><mi>p</mi><mrow><mi>n</mi><mo>−</mo><mi>j</mi></mrow></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mstyle><mo>+</mo><mfrac><mn>1</mn><mi>J</mi></mfrac><mstyle><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>J</mi></munderover><mrow><msub><mi>z</mi><mi>j</mi></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mstyle></mrow></semantics></math>

(43)

By combining the above equations, we obtain the expectation and variance of
the averaged signal, which are

<math display="block"><semantics><mrow><mi>E</mi><mo stretchy="false">[</mo><msub><mrow><mover><mi>p</mi><mo stretchy="true">¯</mo></mover></mrow><mrow><mi>n</mi><mo>−</mo><mi>m</mi><mi>e</mi></mrow></msub><mo stretchy="false">]</mo><mo>=</mo><mi>E</mi><mo stretchy="false">[</mo><msub><mrow><mover><mi>p</mi><mo stretchy="true">¯</mo></mover></mrow><mrow><mi>n</mi><mo>−</mo><mi>j</mi></mrow></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow></semantics></math>

(44)

<math display="block"><semantics><mrow><mi>D</mi><mo stretchy="false">[</mo><msub><mrow><mover><mi>p</mi><mo stretchy="true">¯</mo></mover></mrow><mrow><mi>n</mi><mo>−</mo><mi>m</mi><mi>e</mi></mrow></msub><mo stretchy="false">]</mo><mo>=</mo><mi>D</mi><mo stretchy="false">[</mo><msub><mrow><mover><mi>p</mi><mo stretchy="true">¯</mo></mover></mrow><mrow><mi>n</mi><mo>−</mo><mi>j</mi></mrow></msub><mo stretchy="false">(</mo><mover><mrow><msub><mi>r</mi><mi>n</mi></msub></mrow><mo stretchy="true">→</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>+</mo><mfrac><mrow><msup><mi>σ</mi><mn>2</mn></msup></mrow><mi>J</mi></mfrac></mrow></semantics></math>

(45)

As <math><semantics><mi>J</mi></semantics></math> approaches infinity, the last term in Equation
(45)

approaches 0, the noise is reduced, which is the result we desire.(*66*)

When considering the conversion of the analog signals to digital signals,
the accuracy and time step length should also be taken into consideration.
This step is essential because the collected signals are submerged with the
background noise on a large scale.(*59*)

Another approach is from the frequency perspective, the signal-filtering
technique. Using Fourier transformation, the time-domain signals are
converted into frequency-domain signals. By selecting cutoff frequencies,
the signals whose frequency falls out of the domain can be eliminated. The
commonly used filters for signal processing have the problem that the
unwanted frequencies are incompletely rejected and the sensitivities for
different wavelengths are uneven. Thus, we adopt the Butterworth filter to
reach the maximum approximation of uniform sensitivity.(*67*) The transfer
function of an nth-order Butterworth filter is

<math display="block"><semantics><mrow><msup><mi>G</mi><mn>2</mn></msup><mo stretchy="false">(</mo><mi>ω</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><msubsup><mi>G</mi><mn>0</mn><mn>2</mn></msubsup></mrow><mrow><mn>1</mn><mo>+</mo><msup><mrow><mo stretchy="false">(</mo><mfrac><mi>ω</mi><mrow><msub><mi>ω</mi><mi>C</mi></msub></mrow></mfrac><mo stretchy="false">)</mo></mrow><mrow><mn>2</mn><mi>n</mi></mrow></msup></mrow></mfrac></mrow></semantics></math>

(46)

A depiction of a 3-order Butterworth filter is shown in Figure
2.

![Figure 2. A depiction of Butterworth filter.](/archive/model6/Figure2.png)

Figure 2. A depiction of Butterworth filter.

This figure is retrieved from
Wikipedia.(*68*)

Of note, there are multiple sources of noise besides environmental noise, in
the form of electronic noise and system thermal noise.(*50*, *62*) Different
components
of the system generate noise of different frequencies. We implemented a
virtual Butterworth filter in our algorithm. In summary, the key parameters
of the data acquisition unit are sampling frequency, sampling accuracy, and
time step length.

## Acknowledgments

**Submit:** The manuscript is prepared for iGEM2022, in which our team is
disqualified. Due to the lack of funding, we couldn't make a pilot device.
However, we made a software that can be used for image reconstruction, which
can be found in the Appendix.

**Author contributions:** Conceptualization, Ruotao Yu,
Shengqi Liu; draft preparation, Ruotao Yu, Shengqi Liu Yichen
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

1. Graham, B. A. (1881). The Production of Sound by Radiant Energy. Science , os-2 (48), 242–253. https://doi.org/10.1126/science.os-2.48.242
2. Xia, J., Yao, J., & Wang, L. v. (2014). Photoacoustic tomography: principles and advances. Electromagnetic Waves (Cambridge, Mass.) , 147 , 1–22. https://doi.org/10.2528/pier14032303
3. Wang, L. v, & Hu, S. (2012). Photoacoustic tomography: in vivo imaging from organelles to organs. Science (New York, N.Y.) , 335 (6075), 1458–1462. https://doi.org/10.1126/science.1216210
4. Wang, L., Wu, H.-I., & Masters, B. (2008). Biomedical Optics: Principles and Imaging. Journal of Biomedical Optics , 13 , 49902. https://doi.org/10.1117/1.2976007
5. Ntziachristos, V. (2010). Going deeper than microscopy: the optical imaging frontier in biology. Nature Methods , 7 (8), 603–614. https://doi.org/10.1038/nmeth.1483
6. Lin, E. C. (2010). Radiation Risk From Medical Imaging. Mayo Clinic Proceedings , 85 (12), 1142–1146. https://doi.org/https://doi.org/10.4065/mcp.2010.0260
7. Svahn, T. M., Houssami, N., Sechopoulos, I., & Mattsson, S. (2015). Review of radiation dose estimates in digital breast tomosynthesis relative to those in two-view full-field digital mammography. Breast (Edinburgh, Scotland) , 24 (2), 93–99. https://doi.org/10.1016/j.breast.2014.12.002
8. Ibrahim, D., Froberg, B., Wolf, A., & Rusyniak, D. E. (2006). Heavy metal poisoning: clinical presentations and pathophysiology. Clinics in Laboratory Medicine , 26 (1), 67–97, viii. https://doi.org/10.1016/j.cll.2006.02.003
9. Murphy, K. J., Brunberg, J. A., & Cohan, R. H. (1996). Adverse reactions to gadolinium contrast media: a review of 36 cases. AJR. American Journal of Roentgenology , 167 (4), 847–849. https://doi.org/10.2214/ajr.167.4.8819369
10. Pinsky, R. W., & Helvie, M. A. (2010). Mammographic breast density: effect on imaging and breast cancer risk. Journal of the National Comprehensive Cancer Network : JNCCN , 8 (10), 1157–1164; quiz 1165. https://doi.org/10.6004/jnccn.2010.0085
11. Schellenberg, M. W., & Hunt, H. K. (2018). Hand-held optoacoustic imaging: A review. Photoacoustics , 11 , 14–27. https://doi.org/https://doi.org/10.1016/j.pacs.2018.07.001
12. IEEE Standard for Safety Levels with Respect to Human Exposure to Radio Frequency Electromagnetic Fields, 3 kHz to 300 GHz. (1992). In IEEE Std C95.1-1991 (pp. 1–76). https://doi.org/10.1109/IEEESTD.1992.101091
13. Kruger, R. A., Kuzmiak, C. M., Lam, R. B., Reinecke, D. R., del Rio, S. P., & Steed, D. (2013). Dedicated 3D photoacoustic breast imaging. Medical Physics , 40 (11), 113301. https://doi.org/https://doi.org/10.1118/1.4824317
14. Ke, H., Liu, C., Wang, L. v, Erpelding, T. N., & Jankovic, L. (2012). Performance characterization of an integrated ultrasound, photoacoustic, and thermoacoustic imaging system. Journal of Biomedical Optics , 17 (5), 1–7. https://doi.org/10.1117/1.JBO.17.5.056010
15. Reinecke, D. R., Kruger, R. A., Lam, R. B., & DelRio, S. P. (2010). Co-registered photoacoustic, thermoacoustic, and ultrasound mouse imaging. Proc.SPIE , 7564 . https://doi.org/10.1117/12.841147
16. Li, M.-L., & Wang, P.-H. (2014). Optical resolution photoacoustic microscopy using a Blu-ray DVD pickup head. Proc.SPIE , 8943 . https://doi.org/10.1117/12.2037146
17. Zeng, L., Piao, Z., Huang, S., Jia, W., & Chen, Z. (2015). Label-free optical-resolution photoacoustic microscopy of superficial microvasculature using a compact visible laser diode excitation. Opt. Express , 23 (24), 31026–31033. https://doi.org/10.1364/OE.23.031026
18. Erfanzadeh, M., & Zhu, Q. (2019). Photoacoustic imaging with low-cost sources; A review. Photoacoustics , 14 , 1–11. https://doi.org/https://doi.org/10.1016/j.pacs.2019.01.004
19. Rao, A. P., Bokde, N., & Sinha, S. (2020). Photoacoustic Imaging for Management of Breast Cancer: A Literature Review and Future Perspectives. In Applied Sciences (Vol. 10, Issue 3). https://doi.org/10.3390/app10030767
20. Zhu, Y., Xu, G., Yuan, J., Jo, J., Gandikota, G., Demirci, H., Agano, T., Sato, N., Shigeta, Y., & Wang, X. (2018). Light Emitting Diodes based Photoacoustic Imaging and Potential Clinical Applications. Scientific Reports , 8 (1), 9885. https://doi.org/10.1038/s41598-018-28131-4
21. Valluru, K. S., & Willmann, J. K. (2016). Clinical photoacoustic imaging of cancer. Ultrasonography (Seoul, Korea) , 35 (4), 267–280. https://doi.org/10.14366/usg.16035
22. Jo, J., Xu, G., Zhu, Y., Burton, M., Sarazin, J., Schiopu, E., Gandikota, G., & Wang, X. (2018). Detecting joint inflammation by an LED-based photoacoustic imaging system: a feasibility study. Journal of Biomedical Optics , 23 (11), 1–4. https://doi.org/10.1117/1.JBO.23.11.110501
23. Pramanik, M. (2014). Improving tangential resolution with a modified delay-and-sum reconstruction algorithm in photoacoustic and thermoacoustic tomography. Journal of the Optical Society of America A , 31 (3), 621–627. https://doi.org/10.1364/JOSAA.31.000621
24. Tserevelakis, G. J., Vrouvaki, I., Siozos, P., Melessanaki, K., Hatzigiannakis, K., Fotakis, C., & Zacharakis, G. (2017). Photoacoustic imaging reveals hidden underdrawings in paintings. Scientific Reports , 7 (1), 747. https://doi.org/10.1038/s41598-017-00873-7
25. Tserevelakis, G. J., Chaban, A., Klironomou, E., Melessanaki, K., Striova, J., & Zacharakis, G. (2021). Revealing Hidden Features in Multilayered Artworks by Means of an Epi-Illumination Photoacoustic Imaging System. Journal of Imaging , 7 (9). https://doi.org/10.3390/jimaging7090183
26. Neprokin, A., Broadway, C., Myllylä, T., Bykov, A., & Meglinski, I. (2022). Photoacoustic Imaging in Biomedicine and Life Sciences. Life , 12 (4). https://doi.org/10.3390/life12040588
27. Li, C., & Wang, L. v. (2009). Photoacoustic tomography and sensing in biomedicine. Physics in Medicine and Biology , 54 (19), R59–R97. https://doi.org/10.1088/0031-9155/54/19/r01
28. KUCHMENT, P., & KUNYANSKY, L. (2008). Mathematics of thermoacoustic tomography. European Journal of Applied Mathematics , 19 (2), 191–224. https://doi.org/DOI: 10.1017/S0956792508007353
29. Poudel, J., Lou, Y., & Anastasio, M. A. (2019). A survey of computational frameworks for solving the acoustic inverse problem in three-dimensional photoacoustic computed tomography. Physics in Medicine &amp; Biology , 64 (14), 14TR01. https://doi.org/10.1088/1361-6560/ab2017
30. Xu, M., & Wang, L. v. (2005). Universal back-projection algorithm for photoacoustic computed tomography. Physical Review E , 71 (1), 16706. https://doi.org/10.1103/PhysRevE.71.016706
31. Gröhl, J., Dreher, K. K., Schellenberg, M., Rix, T., Holzwarth, N., Vieten, P., Ayala, L., Bohndiek, S. E., Seitel, A., & Maier-Hein, L. (2022). SIMPA: an open-source toolkit for simulation and image processing for photonics and acoustics. Journal of Biomedical Optics , 27 (8), 1–21. https://doi.org/10.1117/1.JBO.27.8.083010
32. https://github.com/juestellab/mb-rec-msot . (n.d.).
33. Susmelj, A. K., Lafci, B., Ozdemir, F., Davoudi, N., Luís Deán-Ben, X., Perez-Cruz, F., & Razansky, D. (2022). Signal Domain Learning Approach for Optoacoustic Image Reconstruction from Limited View Data. In Proceedings of Machine Learning Research-Under Review (pp. 1–19).
34. Manwar, R., Zafar, M., & Xu, Q. (2021). Signal and Image Processing in Biomedical Photoacoustic Imaging: A Review. In Optics (Vol. 2, Issue 1). https://doi.org/10.3390/opt2010001
35. https://omlc.org/index.html . (n.d.).
36. Zhou, Y., Wang, D., Zhang, Y., Chitgupi, U., Geng, J., Wang, Y., Zhang, Y., Cook, T. R., Xia, J., & Lovell, J. F. (2016). A Phosphorus Phthalocyanine Formulation with Intense Absorbance at 1000 nm for Deep Optical Imaging. Theranostics , 6 (5), 688–697. https://doi.org/10.7150/thno.14555
37. Kim, C., Favazza, C., & Wang, L. v. (2010). In Vivo Photoacoustic Tomography of Chemicals: High-Resolution Functional and Molecular Optical Imaging at New Depths. Chemical Reviews , 110 (5), 2756–2782. https://doi.org/10.1021/cr900266s
38. Wang, L. v. (2008). Tutorial on Photoacoustic Microscopy and Computed Tomography. IEEE Journal of Selected Topics in Quantum Electronics , 14 (1), 171–179. https://doi.org/10.1109/JSTQE.2007.913398
39. Grüneisen, E. (1912). Theorie des festen Zustandes einatomiger Elemente. Annalen Der Physik , 344 (12), 257–306. https://doi.org/https://doi.org/10.1002/andp.19123441202
40. Institute, A. N. S. (2007). American national standard for safe use of lasers . Laser Institute of America.
41. Bschorr, O., & Raida, H.-J. (2021). Spherical One-Way Wave Equation. In Acoustics (Vol. 3, Issue 2). https://doi.org/10.3390/acoustics3020021
42. Sheppard, C. J. R., Kou, S. S., & Lin, J. (2014). The Green-function transform and wave propagation . In Frontiers in Physics (Vol. 2). https://www.frontiersin.org/articles/10.3389/fphy.2014.00067
43. A., R., V., N., & D., R. (2013). Acoustic inversion in optoacoustic tomography: A review. In Current Medical Imaging Reviews (Vol. 9, Issue 4, pp. 318–336). http://www.embase.com/search/results?subaction=viewrecord&from=export&id=L372295098%0Ahttp://dx.doi.org/10.2174/15734056113096660006
44. Rosenthal, A., Ntziachristos, V., & Razansky, D. (2013). Acoustic inversion in optoacoustic tomography: A review. Current Medical Imaging , 9 (4), 318–336.
45. Haq, M. (2018). Application of piezo transducers in biomedical science for health monitoring and energy harvesting problems. Materials Research Express , 6 (2), 22002. https://doi.org/10.1088/2053-1591/aaefb8
46. Manbachi, A., & Cobbold, R. S. C. (2011). Development and Application of Piezoelectric Materials for Ultrasound Generation and Detection. Ultrasound , 19 (4), 187–196. https://doi.org/10.1258/ult.2011.011027
47. Haltmeier, M., & Zangerl, G. (2010). Spatial resolution in photoacoustic tomography: effects of detector size and detector bandwidth. Inverse Problems , 26 (12), 125002.
48. Wang, K., Ermilov, S. A., Su, R., Brecht, H., Oraevsky, A. A., & Anastasio, M. A. (2011). An Imaging Model Incorporating Ultrasonic Transducer Properties for Three-Dimensional Optoacoustic Tomography. IEEE Transactions on Medical Imaging , 30 (2), 203–214. https://doi.org/10.1109/TMI.2010.2072514
49. Kruger, R. A., Reinecke, D. R., & Kruger, G. A. (1999). Thermoacoustic computed tomography–technical considerations. Medical Physics , 26 (9), 1832–1837. https://doi.org/https://doi.org/10.1118/1.598688
50. Xu, M., Xu, Y., & Wang, L. v. (2003). Time-domain reconstruction algorithms and numerical simulations for thermoacoustic tomography in various geometries. IEEE Transactions on Biomedical Engineering , 50 (9), 1086–1099. https://doi.org/10.1109/TBME.2003.816081
51. Makarkin, M., & Bratashov, D. (2021). State-of-the-Art Approaches for Image Deconvolution Problems, including Modern Deep Learning Architectures. Micromachines , 12 (12), 1558.
52. Manwar, R., Zafar, M., & Xu, Q. (2021). Signal and Image Processing in Biomedical Photoacoustic Imaging: A Review. In Optics (Vol. 2, Issue 1). https://doi.org/10.3390/opt2010001
53. Cox, B. T., Laufer, J. G., Beard, P. C., & Arridge, S. R. (2012). Quantitative spectroscopic photoacoustic imaging: a review. Journal of Biomedical Optics , 17 (6), 61202.
54. Bulgarelli, B., & D’Alimonte, D. (2014). Chapter 4.1 - Simulation of In Situ Visible Radiometric Measurements. In G. Zibordi, C. J. Donlon, & A. C. B. T.-E. M. in the P. S. Parr (Eds.), Optical Radiometry for Ocean Climate Measurements (Vol. 47, pp. 407–449). Academic Press. https://doi.org/https://doi.org/10.1016/B978-0-12-417011-7.00013-1
55. Tarvainen, T. (2006). Computational Methods for Light Transport in Optical Tomography (Laskennalliset menetelmät valon etenemisen mallittamiseen optisessa tomografiassa) . Kuopion yliopisto.
56. Tarvainen, T., Vauhkonen, M., Kolehmainen, V., & Kaipio, J. P. (2006). Finite element model for the coupled radiative transfer equation and diffusion approximation. International Journal for Numerical Methods in Engineering , 65 (3), 383–405.
57. Arridge, S. R. (1999). Optical tomography in medical imaging. Inverse Problems , 15 (2), R41–R93. https://doi.org/10.1088/0266-5611/15/2/022
58. Schweiger, M., Arridge, S. R., & Nissilä, I. (2005). Gauss–Newton method for image reconstruction in diffuse optical tomography. Physics in Medicine & Biology , 50 (10), 2365.
59. Schoonover, R. W., & Anastasio, M. A. (2011). Image reconstruction in photoacoustic tomography involving layered acoustic media. Journal of the Optical Society of America A , 28 (6), 1114–1120. https://doi.org/10.1364/JOSAA.28.001114
60. Ammari, H., Bretin, E., Jugnon, V., & Wahab, A. (2012). Photoacoustic imaging for attenuating acoustic media. In Mathematical modeling in biomedical imaging II (pp. 57–84). Springer.
61. Xu, Y., & Wang, L. v. (2003). Effects of acoustic heterogeneity in breast thermoacoustic tomography. IEEE Transactions on Ultrasonics, Ferroelectrics, and Frequency Control , 50 (9), 1134–1146.
62. Telenkov, S., & Mandelis, A. (2010). Signal-to-noise analysis of biomedical photoacoustic measurements in time and frequency domains. Review of Scientific Instruments , 81 (12), 124901.
63. Zhou, M., Xia, H., Zhong, H., Zhang, J., & Gao, F. (2019). A noise reduction method for photoacoustic imaging in vivo based on EMD and conditional mutual information. IEEE Photonics Journal , 11 (1), 1–10.
64. You, K., & Choi, H. (2020). Inter-stage output voltage amplitude improvement circuit integrated with class-b transmit voltage amplifier for mobile ultrasound machines. Sensors , 20 (21), 6244.
65. Stephanian, B., Graham, M. T., Hou, H., & Bell, M. A. L. (2018). Additive noise models for photoacoustic spatial coherence theory. Biomedical Optics Express , 9 (11), 5566–5582.
66. Aunon, J. I., McGillem, C. D., & Childers, D. G. (1981). Signal processing in evoked potential research: averaging and modeling. Critical Reviews in Bioengineering , 5 (4), 323–367. http://europepmc.org/abstract/MED/7023830
67. Butterworth, S. (1930). On the Theory of Filter Amplifiers. In Experimental Wireless and the Wireless Engineer (Vol. 7, pp. 536–541).
68. https://en.m.wikipedia.org/wiki/Higher_education . (n.d.).
