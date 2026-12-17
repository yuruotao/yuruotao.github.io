---
title: Power Electronics
category: Electrical engineering
order: 9
summary: Compare power devices, rectifiers, inverters and switching strategies.
zh:
  title: 电力电子技术
---

## Abstract

Power electronics is a field of study that deals with the conversion and
control of electrical power from one form to another. It allows for
efficient electricity delivery through the use of advanced switching and
power component design. By learning power electronics, one can gain a
better understanding of how electricity works and learn to make more
efficient electric components.

Power electronics has become essential in today's digital world in order
to provide efficient and effective energy utilisation. It has also
enabled the development of hybrid and electric car technologies as well.
Power electronics has a wide range of applications, including
controlling the output of an AC/DC converter, operating a high voltage
DC motor, or temperature control of the power line in a building. Power
electronics also provides higher precision control over electrical
power, thus enabling multiple applications such as controlling the speed
of a motor, controlling the current in a circuit, or providing power for
sensitive sensors. Power electronics can also be used for energy storage
and renewable energy applications.

**Keywords: Power Electronics, IGBT, Converter, Inverter, PWM**

## Study guide

1. **Devices.** Compare conduction, blocking and switching losses. Distinguish diodes, thyristors and fully controlled devices by which transitions can be commanded.
2. **Converters.** Read each schematic alongside the conduction interval and average output. Compare single-phase and three-phase rectification, voltage and current source inverters, and buck and boost converters.
3. **Waveforms.** Track how firing angle and commutation overlap affect rectification. Compare harmonics, power factor and modulation strategies.
4. **Switching.** Review pulse-width modulation, zero-voltage and zero-current switching, and protection against voltage transients.

## Power semiconductor devices · 电力电子器件

**功率损耗**:

 1.通态损耗；

 2.断态损耗；

 3.开关损耗；

**电力电子器件分类**：

 半控型：可控导通，不可控关断；（晶闸管）

 全控型：可控导通、关断；（电力MOS，IGBT）

 不可控：不能用控制信号控制（电力二极管）

**电导调制效应**：PN结正向电流较大时，为维持半导体电中性，半导体电阻率明显下降的现象；

 

**电力二极管能够承受高电压、大电流的原因**：

 1.电力二极管采用垂直导电结构，硅片通过电流的有效面积增大，提高通流能力；

 2.低掺杂N区掺杂浓度低，可承受较高反向电压；

 3.电导调制效应使电力二极管在正向电流较大时压降较低；

 

**GTO与普通晶闸管的不同**：

 1.<math><semantics><mrow><msub><mi>α</mi><mn>2</mn></msub></mrow></semantics></math>较大，晶体管<math><semantics><mrow><msub><mi>V</mi><mn>2</mn></msub></mrow></semantics></math>控制灵敏，GTO易于关断；

 2.导通时<math><semantics><mrow><msub><mi>α</mi><mn>1</mn></msub><mo>+</mo><msub><mi>α</mi><mn>2</mn></msub></mrow></semantics></math>更接近于1，GTO导通时饱和程度不深，接近于临界饱和；

 3.多元集成结构使每个GTO元阴极面积很小，门极和阴极间距离缩短，横向电阻减小；

## Rectifiers · 整流电路

**触发延迟角<math><semantics><mi>α</mi></semantics></math>**：晶闸管开始承受正向阳极电压起，到施加触发脉冲止的电角度；

**导通角<math><semantics><mi>θ</mi></semantics></math>**：晶闸管在一个电源周期中处于通态的电角度；

**停止导电角<math><semantics><mi>δ</mi></semantics></math>**：带反电动势负载中，晶闸管提前停止导电的电角度；

 

**单相可控整流电路**：

<table><thead><tr><th><b>电路</b></th><th><b>图例</b></th><th><b>最大电压</b></th><th><b>平均输出电压</b></th></tr></thead><tbody><tr><th> 单相半波可控 </th><td><figure><img alt="single_phase_half_wave" src="/archive/learn3/single_phase_half_wave.png"/></figure></td><td> R: <br/><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>F </mi><mi>M </mi></mrow></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>R </mi><mi>M </mi></mrow></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr></mtable></mrow></semantics></math> RL: <br/><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>F </mi><mi>M </mi></mrow></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>R </mi><mi>M </mi></mrow></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr></mtable></mrow></semantics></math></td><td><math display="block"><semantics><mrow><msub><mrow><mover><mi>U</mi><mo stretchy="true"> ¯</mo></mover></mrow><mrow><mi>d</mi><mo>−</mo><mi>R</mi></mrow></msub><mo>=</mo><mn>0.45</mn><msub><mi>U</mi><mn>2</mn></msub><mfrac><mrow><mn>1</mn><mo>+</mo><mi>cos</mi><mi>α</mi></mrow><mn>2</mn></mfrac></mrow></semantics></math></td></tr><tr><th> 单相桥式全控 </th><td><figure><img alt="single_phase_bridge" src="/archive/learn3/single_phase_bridge.png"/></figure></td><td> R: <br/><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>F </mi><mi>M </mi></mrow></msub><mo>=</mo><mfrac><mrow><msqrt><mn>2 </mn></msqrt></mrow><mn>2</mn></mfrac><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>R </mi><mi>M </mi></mrow></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr></mtable></mrow></semantics></math> RL: <br/><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>F </mi><mi>M </mi></mrow></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>R </mi><mi>M </mi></mrow></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr></mtable></mrow></semantics></math></td><td><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mrow><mover><mi>U </mi><mo stretchy="true"> ¯ </mo></mover></mrow><mrow><mi>d </mi><mo>− </mo><mi>R </mi></mrow></msub><mo>=</mo><mn>0.9</mn><msub><mi>U</mi><mn>2</mn></msub><mfrac><mrow><mn>1 </mn><mo>+ </mo><mi>cos </mi><mi>α </mi></mrow><mn>2</mn></mfrac></mrow></mtd></mtr><mtr><mtd><mrow><msub><mrow><mover><mi>U </mi><mo stretchy="true"> ¯ </mo></mover></mrow><mrow><mi>d </mi><mo>− </mo><mi>R </mi><mi>L </mi></mrow></msub><mo>=</mo><mn>0.9</mn><msub><mi>U</mi><mn>2</mn></msub><mi>cos</mi><mi>α </mi></mrow></mtd></mtr></mtable></mrow></semantics></math></td></tr><tr><th> 单相全波可控 </th><td><figure><img alt="single_phase_full_wave" src="/archive/learn3/single_phase_full_wave.png"/></figure></td><td> R: <br/><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>F </mi><mi>M </mi></mrow></msub><mo>=</mo><mn>2</mn><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>R </mi><mi>M </mi></mrow></msub><mo>=</mo><mn>2</mn><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr></mtable></mrow></semantics></math> RL: <br/><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>F </mi><mi>M </mi></mrow></msub><mo>=</mo><mn>2</mn><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>R </mi><mi>M </mi></mrow></msub><mo>=</mo><mn>2</mn><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr></mtable></mrow></semantics></math></td><td><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mrow><mover><mi>U </mi><mo stretchy="true"> ¯ </mo></mover></mrow><mrow><mi>d </mi><mo>− </mo><mi>R </mi></mrow></msub><mo>=</mo><mn>0.9</mn><msub><mi>U</mi><mn>2</mn></msub><mfrac><mrow><mn>1 </mn><mo>+ </mo><mi>cos </mi><mi>α </mi></mrow><mn>2</mn></mfrac></mrow></mtd></mtr><mtr><mtd><mrow><msub><mrow><mover><mi>U </mi><mo stretchy="true"> ¯ </mo></mover></mrow><mrow><mi>d </mi><mo>− </mo><mi>R </mi><mi>L </mi></mrow></msub><mo>=</mo><mn>0.9</mn><msub><mi>U</mi><mn>2</mn></msub><mi>cos</mi><mi>α </mi></mrow></mtd></mtr></mtable></mrow></semantics></math></td></tr><tr><th> 单相桥式半控 </th><td><figure><img alt="single_phase_bridge_half_control" src="/archive/learn3/single_phase_bridge_half_control.png"/></figure></td><td> R: <br/><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>F </mi><mi>M </mi></mrow></msub><mo>=</mo><mfrac><mrow><msqrt><mn>2 </mn></msqrt></mrow><mn>2</mn></mfrac><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>R </mi><mi>M </mi></mrow></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr></mtable></mrow></semantics></math> RL: <br/><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>F </mi><mi>M </mi></mrow></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>R </mi><mi>M </mi></mrow></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub></mrow></mtd></mtr></mtable></mrow></semantics></math></td><td><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mrow><mover><mi>U </mi><mo stretchy="true"> ¯ </mo></mover></mrow><mrow><mi>d </mi><mo>− </mo><mi>R </mi></mrow></msub><mo>=</mo><mn>0.9</mn><msub><mi>U</mi><mn>2</mn></msub><mfrac><mrow><mn>1 </mn><mo>+ </mo><mi>cos </mi><mi>α </mi></mrow><mn>2</mn></mfrac></mrow></mtd></mtr><mtr><mtd><mrow><msub><mrow><mover><mi>U </mi><mo stretchy="true"> ¯ </mo></mover></mrow><mrow><mi>d </mi><mo>− </mo><mi>R </mi><mi>L </mi></mrow></msub><mo>=</mo><mn>0.9</mn><msub><mi>U</mi><mn>2</mn></msub><mi>cos</mi><mi>α </mi></mrow></mtd></mtr></mtable></mrow></semantics></math></td></tr></tbody></table>

Table 1.
单相整流电路.

**三相可控整流电路**：

<table><thead><tr><th><b>电路</b></th><th><b>图例</b></th><th><b>最大电压</b></th><th><b>平均输出电压</b></th></tr></thead><tbody><tr><th> 三相半波可控 </th><td><img alt="3phase_half_wave" src="/archive/learn3/3phase_half_wave.png"/></td><td><math display="block"><semantics><mrow><mi>R</mi><mo>:</mo><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><msub><mi>U </mi><mrow><mi>p </mi><mo>− </mo><mi>max </mi></mrow></msub><mo>= </mo><msqrt><mn>2 </mn></msqrt><msub><mi>U </mi><mn>2 </mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U </mi><mrow><mi>n </mi><mo>− </mo><mi>max </mi></mrow></msub><mo>= </mo><mn>2.45 </mn><msub><mi>U </mi><mn>2 </mn></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mi>R</mi><mi>L</mi><mo>:</mo><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><msub><mi>U </mi><mrow><mi>p </mi><mo>− </mo><mi>max </mi></mrow></msub><mo>= </mo><msqrt><mn>2 </mn></msqrt><msub><mi>U </mi><mn>2 </mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U </mi><mrow><mi>n </mi><mo>− </mo><mi>max </mi></mrow></msub><mo>= </mo><msqrt><mn>2 </mn></msqrt><msub><mi>U </mi><mn>2 </mn></msub></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math></td><td><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mrow><mover><mi>U </mi><mo stretchy="true"> ¯ </mo></mover></mrow><mrow><mi>d </mi><mo>− </mo><mi>R </mi></mrow></msub><mo>=</mo><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><mn>1.17 </mn><msub><mi>U </mi><mn>2 </mn></msub><mi>cos </mi><mi>α </mi><mo>, </mo><mtext></mtext><mi>α </mi><mo>≤ </mo><msup><mrow><mn>30 </mn></mrow><mo>∘ </mo></msup></mrow></mtd></mtr><mtr><mtd><mrow><mn>1.17 </mn><msub><mi>U </mi><mn>2 </mn></msub><mfrac><mrow><mn>1 </mn><mo>+ </mo><mi>cos </mi><mo stretchy="false"> ( </mo><mi>α </mi><mo>+ </mo><msup><mrow><mn>30 </mn></mrow><mo>∘ </mo></msup><mo stretchy="false"> ) </mo></mrow><mn>2 </mn></mfrac><mo>, </mo><mtext></mtext><mi>α </mi><mo>&gt; </mo><msup><mrow><mn>30 </mn></mrow><mo>∘ </mo></msup></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></mtd></mtr><mtr><mtd><mrow><msub><mrow><mover><mi>U </mi><mo stretchy="true"> ¯ </mo></mover></mrow><mrow><mi>d </mi><mo>− </mo><mi>R </mi><mi>L </mi></mrow></msub><mo>=</mo><mn>1.17</mn><msub><mi>U</mi><mn>2</mn></msub><mi>cos</mi><mi>α </mi></mrow></mtd></mtr></mtable></mrow></semantics></math></td></tr><tr><th> 三相桥式全控 </th><td><figure><img alt="3phase_full_wave" src="/archive/learn3/3phase_full_wave.png"/></figure></td><td><math display="block"><semantics><mrow><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><msub><mi>U </mi><mrow><mi>p </mi><mo>− </mo><mi>max </mi></mrow></msub><mo>= </mo><mn>2.45 </mn><msub><mi>U </mi><mn>2 </mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U </mi><mrow><mi>n </mi><mo>− </mo><mi>max </mi></mrow></msub><mo>= </mo><mn>2.45 </mn><msub><mi>U </mi><mn>2 </mn></msub></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math></td><td><math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mrow><mover><mi>U </mi><mo stretchy="true"> ¯ </mo></mover></mrow><mrow><mi>d </mi><mo>− </mo><mi>R </mi></mrow></msub><mo>=</mo><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><mn>2.34 </mn><msub><mi>U </mi><mn>2 </mn></msub><mi>cos </mi><mi>α </mi><mo>, </mo><mtext></mtext><mi>α </mi><mo>≤ </mo><msup><mrow><mn>60 </mn></mrow><mo>∘ </mo></msup></mrow></mtd></mtr><mtr><mtd><mrow><mn>1.17 </mn><msub><mi>U </mi><mn>2 </mn></msub><mfrac><mrow><mn>1 </mn><mo>+ </mo><mi>cos </mi><mo stretchy="false"> ( </mo><mi>α </mi><mo>+ </mo><msup><mrow><mn>60 </mn></mrow><mo>∘ </mo></msup><mo stretchy="false"> ) </mo></mrow><mn>2 </mn></mfrac><mo>, </mo><mtext></mtext><mi>α </mi><mo>&gt; </mo><msup><mrow><mn>60 </mn></mrow><mo>∘ </mo></msup></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></mtd></mtr><mtr><mtd><mrow><msub><mrow><mover><mi>U </mi><mo stretchy="true"> ¯ </mo></mover></mrow><mrow><mi>d </mi><mo>− </mo><mi>R </mi><mi>L </mi></mrow></msub><mo>=</mo><mn>2.34</mn><msub><mi>U</mi><mn>2</mn></msub><mi>cos</mi><mi>α </mi></mrow></mtd></mtr></mtable></mrow></semantics></math></td></tr></tbody></table>

Table 2.
三相整流电路

hello

**自然换相点**：电流从一个二极管向另一个二极管转移的点，各晶闸管能触发导通的最早时刻；

**换相重叠角<math><semantics><mi>γ</mi></semantics></math>**：换相过程持续时间的电角度；

 **m脉波**：
<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mi>Δ</mi><msub><mi>U</mi><mi>d</mi></msub><mo>=</mo><mfrac><mrow><mi>m</mi><mo>·</mo><msub><mi>X</mi><mi>B</mi></msub><mo>·</mo><msub><mi>I</mi><mi>d</mi></msub></mrow><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mrow></mtd></mtr><mtr><mtd><mrow><mi>cos</mi><mi>α</mi><mo>−</mo><mi>cos</mi><mo stretchy="false">(</mo><mi>α</mi><mo>+</mo><mi>γ</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><msub><mi>X</mi><mi>B</mi></msub><mo>·</mo><msub><mi>I</mi><mi>d</mi></msub></mrow><mrow><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub><mi>sin</mi><mfrac><mi>π</mi><mi>m</mi></mfrac></mrow></mfrac></mrow></mtd></mtr></mtable></mrow></semantics></math>

<table><thead><tr><th><b>电路</b></th><th><b><math display="block"><semantics><mrow><mi>Δ</mi><msub><mi>U</mi><mi>d</mi></msub></mrow></semantics></math></b></th><th><b><math display="block"><semantics><mrow><mi>cos</mi><mi>α</mi><mo>−</mo><mi>cos</mi><mo stretchy="false">(</mo><mi>α</mi><mo>+</mo><mi>γ</mi><mo stretchy="false">)</mo></mrow></semantics></math></b></th></tr></thead><tbody><tr><th> 单相半波可控 </th><td><math display="block"><semantics><mrow><mn>2</mn><mfrac><mrow><msub><mi>X</mi><mi>B</mi></msub><mo>·</mo><msub><mi>I</mi><mi>d</mi></msub></mrow><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mrow></semantics></math></td><td><math display="block"><semantics><mrow><mfrac><mrow><msub><mi>X</mi><mi>B</mi></msub><mo>·</mo><msub><mi>I</mi><mi>d</mi></msub></mrow><mrow><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub><mi>sin</mi><mfrac><mi>π</mi><mn>2</mn></mfrac></mrow></mfrac></mrow></semantics></math></td></tr><tr><th> 单相桥式全控 </th><td><math display="block"><semantics><mrow><mn>4</mn><mfrac><mrow><msub><mi>X</mi><mi>B</mi></msub><mo>·</mo><msub><mi>I</mi><mi>d</mi></msub></mrow><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mrow></semantics></math></td><td><math display="block"><semantics><mrow><mfrac><mrow><msub><mi>X</mi><mi>B</mi></msub><mo>·</mo><msub><mi>I</mi><mi>d</mi></msub></mrow><mrow><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub><mi>sin</mi><mfrac><mi>π</mi><mn>3</mn></mfrac></mrow></mfrac></mrow></semantics></math></td></tr><tr><th> 三相半波可控 </th><td><math display="block"><semantics><mrow><mn>3</mn><mfrac><mrow><msub><mi>X</mi><mi>B</mi></msub><mo>·</mo><msub><mi>I</mi><mi>d</mi></msub></mrow><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mrow></semantics></math></td><td><math display="block"><semantics><mrow><mfrac><mrow><msub><mi>X</mi><mi>B</mi></msub><mo>·</mo><msub><mi>I</mi><mi>d</mi></msub></mrow><mrow><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub><mi>sin</mi><mfrac><mi>π</mi><mn>6</mn></mfrac></mrow></mfrac></mrow></semantics></math></td></tr><tr><th> 三相桥式全控 </th><td><math display="block"><semantics><mrow><mn>6</mn><mfrac><mrow><msub><mi>X</mi><mi>B</mi></msub><mo>·</mo><msub><mi>I</mi><mi>d</mi></msub></mrow><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mrow></semantics></math></td><td><math display="block"><semantics><mrow><mfrac><mrow><msub><mi>X</mi><mi>B</mi></msub><mo>·</mo><msub><mi>I</mi><mi>d</mi></msub></mrow><mrow><msqrt><mn>2</mn></msqrt><msub><mi>U</mi><mn>2</mn></msub><mi>sin</mi><mfrac><mi>π</mi><mn>6</mn></mfrac></mrow></mfrac></mrow></semantics></math></td></tr></tbody></table>

Table .
各整流电路换相压降与换相重叠角

**电容滤波三相不可控整流电路临界条件**：<math><semantics><mrow><mi>R</mi><mi>C</mi><mi>ω</mi><mo>=</mo><msqrt><mn>3</mn></msqrt></mrow></semantics></math>

**基波**：频率与工频相同的分量；

**谐波**：频率为基波频率整数倍的分量；

**谐波危害**：

 1.电网中元件产生附加谐波损耗，降低发电、输电、用电设备效率，大量三次谐波流过中性线会使线路过热，甚至引发火灾；

 2.影响各种电气设备正常工作，使电机发生振动、噪声、过热，变压器局部过热，电容器、电缆等过热，绝缘老化；

 3.引起电网中局部的串联、并联谐振，放大谐波；

 4.导致继电保护和自动装置误操作，电气测量仪表计量不准；

 5.对临近通信系统产生干扰；

 

**电流含有率**：<math><semantics><mrow><mi>H</mi><mi>R</mi><msub><mi>I</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>I</mi><mi>n</mi></msub></mrow><mrow><msub><mi>I</mi><mn>1</mn></msub></mrow></mfrac></mrow></semantics></math>（有效值）

**电流谐波总畸变率**：<math><semantics><mrow><mi>T</mi><mi>H</mi><msub><mi>D</mi><mi>i</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>I</mi><mi>h</mi></msub></mrow><mrow><msub><mi>I</mi><mn>1</mn></msub></mrow></mfrac></mrow></semantics></math>，<math><semantics><mrow><msub><mi>I</mi><mi>h</mi></msub></mrow></semantics></math>为总谐波电流有效值；

**视在功率**：<math><semantics><mrow><mi>S</mi><mo>=</mo><mi>U</mi><mi>I</mi></mrow></semantics></math>

**有功功率**：<math><semantics><mrow><mi>P</mi><mo>=</mo><mi>U</mi><mi>I</mi><mi>cos</mi><mi>φ</mi></mrow></semantics></math>，<math><semantics><mi>φ</mi></semantics></math>为电流滞后电压相位差；

**无功功率**：<math><semantics><mrow><mi>Q</mi><mo>=</mo><mi>U</mi><mi>I</mi><mi>sin</mi><mi>φ</mi></mrow></semantics></math>

**无功功率危害**：

 1.导致电流增大，视在功率增加，设备容量增大；

 2.总电流增加，设备、线路损耗增加；

 3.线路压降增加，冲击性无功负载会使电压剧烈波动；

 

**功率因数**：有功功率与视在功率的比值；
<math display="block"><semantics><mrow><mi>λ</mi><mo>=</mo><mfrac><mi>P</mi><mi>S</mi></mfrac></mrow></semantics></math>
**基波因数**：<math><semantics><mrow><mi>ν</mi><mo>=</mo><mfrac><mrow><msub><mi>I</mi><mn>1</mn></msub></mrow><mi>I</mi></mfrac></mrow></semantics></math>

**基波功率因数**：<math><semantics><mrow><mi>cos</mi><msub><mi>φ</mi><mn>1</mn></msub><mo>=</mo><mfrac><mi>λ</mi><mi>ν</mi></mfrac></mrow></semantics></math>

 

**单相桥式全控阻感负载**：<math><semantics><mrow><mi>ν</mi><mo>=</mo><mn>0.9</mn></mrow></semantics></math>

**三相桥式全控阻感负载**：<math><semantics><mrow><mi>ν</mi><mo>=</mo><mn>0.955</mn></mrow></semantics></math>

 

**双反星形电路**：变压器二次侧两绕组极性相反，消除铁芯直流磁化；
<math display="block"><semantics><mrow><msub><mi>U</mi><mi>d</mi></msub><mo>=</mo><mn>1.17</mn><msub><mi>U</mi><mn>2</mn></msub><mi>cos</mi><mi>α</mi></mrow></semantics></math>
 **平衡电抗器**：两直流电源并联运行时，当两电源电压平均值、瞬时值相等时，负载电流平均分配；

 **双反星形电路与三相桥式电路**：

   1.三相桥式为两组三相半波串联，双反星形为两组三相半波并联，且需平衡电抗器；

   2.变压器二次电压有效值相等时，双反星形电路电压平均值为三相桥式0.5倍，整流电流平均值为2倍；

   3.二者晶闸管导通与触发脉冲分配关系相同，负载电压、电流波形相同；

 

**多重化整流电路**：减少交流测输入电流谐波；

 **12脉波**：谐波次数<math><semantics><mrow><mn>12</mn><mi>k</mi><mo>±</mo><mn>1</mn></mrow></semantics></math>；

 **24脉波**：谐波次数<math><semantics><mrow><mn>24</mn><mi>k</mi><mo>±</mo><mn>1</mn></mrow></semantics></math>；

## Inverters · 逆变电路

**逆变**：把直流电转变为交流电的过程；

**换流方式**：

 1.器件换流：利用全控型器件；

 2.电网换流：电网提供换流电压；

 3.负载换流：负载电流相位超前于负载电压；

 4.强迫换流：给欲关断的晶闸管强制施加反向电压/电流；

 

**电网换流条件**：

 1.有直流电动势，极性与晶闸管导通方向一致，值大于变流器直流侧平均电压；

 2.晶闸管控制角<math><semantics><mrow><mi>α</mi><mo>&gt;</mo><mfrac><mi>π</mi><mn>2</mn></mfrac><mo>,</mo><msub><mi>U</mi><mi>d</mi></msub><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>；

**三相桥逆变**：
<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mi>d</mi></msub><mo>=</mo><mo>−</mo><mn>2.34</mn><msub><mi>U</mi><mn>2</mn></msub><mi>cos</mi><mi>β</mi></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>I</mi><mi>d</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>U</mi><mi>d</mi></msub><mo>−</mo><msub><mi>E</mi><mi>M</mi></msub></mrow><mi>R</mi></mfrac></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><msqrt><mn>2</mn></msqrt><msub><mi>I</mi><mrow><mi>V</mi><mi>T</mi></mrow></msub><mo>=</mo><msqrt><mrow><mfrac><mn>2</mn><mn>3</mn></mfrac></mrow></msqrt><msub><mi>I</mi><mi>d</mi></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>P</mi><mi>d</mi></msub><mo>=</mo><mi>R</mi><msubsup><mi>I</mi><mi>d</mi><mn>2</mn></msubsup><mo>+</mo><msub><mi>E</mi><mi>M</mi></msub><msub><mi>I</mi><mi>d</mi></msub></mrow></mtd></mtr></mtable></mrow></semantics></math>
**逆变失败**：外接直流电源通过晶闸管电路形成短路；

 

**电压型逆变电路特点**：

 1.直流侧为电压源或并联大电容，电压基本无脉动，回路呈现低阻抗；

 2.直流电流源钳位，交流侧输出电压波形为矩形波，与负载阻抗角无关；

 3.交流测为阻感负载时需提供无功功率，直流侧电容缓冲无功能量；

<table><thead><tr><th><b>电压型逆变电路</b></th><th><b>电路</b></th><th><b>平均电压</b></th></tr></thead><tbody><tr><th> 半桥逆变电路 </th><td><img alt="single_phase_VSI" src="/archive/learn3/single_phase_VSI.png"/></td><td> 工作时需控制电容电压均衡； <math display="block"><semantics><mrow><msub><mi>U</mi><mrow><mi>O</mi><mn>1</mn></mrow></msub><mo>=</mo><mn>0.45</mn><msub><mi>U</mi><mi>d</mi></msub></mrow></semantics></math></td></tr><tr><th> 全桥逆变电路 </th><td><img alt="single_phase_full_bridge_VSI" src="/archive/learn3/single_phase_full_bridge_VSI.png"/></td><td><math display="block"><semantics><mrow><msub><mi>U</mi><mrow><mi>O</mi><mn>1</mn></mrow></msub><mo>=</mo><mn>0.9</mn><msub><mi>U</mi><mi>d</mi></msub></mrow></semantics></math></td></tr><tr><th> 三相电压型逆变电路 </th><td><img alt="3phaseVSI" src="/archive/learn3/3phaseVSI.png"/></td><td> 任意瞬间，有三个桥臂同时导通； <math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>a </mi><mi>n </mi><mn>1 </mn></mrow></msub><mo>=</mo><mn>0.45</mn><msub><mi>U</mi><mi>d</mi></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>a </mi><mi>b </mi><mn>1 </mn></mrow></msub><mo>=</mo><mn>0.78</mn><msub><mi>U</mi><mi>d</mi></msub></mrow></mtd></mtr></mtable></mrow></semantics></math></td></tr></tbody></table>

Table 4.
电压型逆变电路

**电流型逆变电路特点**：

 1.直流侧串联大电感，相当于电流源，直流侧电源基本无脉动，直流呈现高阻抗；

 2.交流测输出电流为矩形波，与负载阻抗角无关；

 3.交流测为阻感负载时需提供无功功率，无需并联二极管；

<table><thead><tr><th><b>电流型逆变电路</b></th><th><b>电路</b></th><th><b>平均电压</b></th></tr></thead><tbody><tr><th> 单相电流型逆变电路 </th><td><img alt="single_phaseCSI" src="/archive/learn3/single_phaseCSI.png"/></td><td> 负载电压接近正弦：基波频率接近负载电路谐振频率，谐波在负载电路上压降小； </td></tr><tr><th> 三相电流型逆变电路 </th><td><img alt="3phaseCSI" src="/archive/learn3/3phaseCSI.png"/></td><td> 每桥臂一周期导电120° <math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>a </mi><mi>n </mi><mn>1 </mn></mrow></msub><mo>=</mo><mn>0.816</mn><msub><mi>U</mi><mi>d</mi></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>a </mi><mi>b </mi><mn>1 </mn></mrow></msub><mo>=</mo><mn>0.78</mn><msub><mi>U</mi><mi>d</mi></msub></mrow></mtd></mtr></mtable></mrow></semantics></math></td></tr></tbody></table>

Table 5.
电流型逆变电路

## DC–DC converters · 直流-直流变流电路

**斩波电路**：将直流电转变为另一固定电压/可调电压的直流电；

 直接支流变流电路；

 间接支流变流电路；

 

**斩波电路控制方式**：

 1.脉冲宽度调制：

 2.频率调制：

 3.混合型调制；

 

**降压斩波电路（Buck）**：

![F1](/archive/learn3/buck.png)

Figure 1.
降压斩波电路（Buck）

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>U</mi><mi>O</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>t</mi><mrow><mi>o</mi><mi>n</mi></mrow></msub></mrow><mi>T</mi></mfrac><mi>E</mi><mo>=</mo><mi>α</mi><mi>E</mi></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>I</mi><mi>O</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>U</mi><mi>O</mi></msub><mo>−</mo><msub><mi>E</mi><mi>m</mi></msub></mrow><mi>R</mi></mfrac></mrow></mtd></mtr></mtable></mrow></semantics></math>

**电流断续条件**：
<math display="block"><semantics><mrow><mi>m</mi><mo>=</mo><mfrac><mrow><msub><mi>E</mi><mi>m</mi></msub></mrow><mi>E</mi></mfrac><mo>&gt;</mo><mfrac><mrow><msup><mi>e</mi><mrow><mi>α</mi><mi>ρ</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow><mrow><msup><mi>e</mi><mi>ρ</mi></msup><mo>−</mo><mn>1</mn></mrow></mfrac></mrow></semantics></math>
<math display="block"><semantics><mrow><mi>ρ</mi><mo>=</mo><mfrac><mi>T</mi><mi>τ</mi></mfrac><mo>,</mo><mi>τ</mi><mo>=</mo><mfrac><mi>L</mi><mi>R</mi></mfrac></mrow></semantics></math>
**电流瞬时极值**：
<math display="block"><semantics><mrow><msub><mi>I</mi><mrow><mi>max</mi></mrow></msub><mo>=</mo><mo stretchy="false">(</mo><mfrac><mrow><msup><mi>e</mi><mrow><mo>−</mo><mi>α</mi><mi>ρ</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow><mrow><msup><mi>e</mi><mrow><mo>−</mo><mi>ρ</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow></mfrac><mo>−</mo><mi>m</mi><mo stretchy="false">)</mo><mfrac><mi>E</mi><mi>R</mi></mfrac></mrow></semantics></math>
<math display="block"><semantics><mrow><msub><mi>I</mi><mrow><mi>min</mi></mrow></msub><mo>=</mo><mo stretchy="false">(</mo><mfrac><mrow><msup><mi>e</mi><mrow><mi>α</mi><mi>ρ</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow><mrow><msup><mi>e</mi><mi>ρ</mi></msup><mo>−</mo><mn>1</mn></mrow></mfrac><mo>−</mo><mi>m</mi><mo stretchy="false">)</mo><mfrac><mi>E</mi><mi>R</mi></mfrac></mrow></semantics></math>

**升压斩波电路（Boost）**：

![F2](/archive/learn3/boost.png)

Figure 2.
升压斩波电路（Boost）

<math display="block"><semantics><mrow><mi>β</mi><mo>=</mo><mfrac><mrow><msub><mi>t</mi><mrow><mi>o</mi><mi>f</mi><mi>f</mi></mrow></msub></mrow><mi>T</mi></mfrac><mo>,</mo><msub><mi>U</mi><mi>O</mi></msub><mo>=</mo><mfrac><mn>1</mn><mi>β</mi></mfrac><mi>E</mi></mrow></semantics></math>

**电流断续条件**：
<math display="block"><semantics><mrow><mi>m</mi><mo>=</mo><mfrac><mrow><msub><mi>E</mi><mi>m</mi></msub></mrow><mi>E</mi></mfrac><mo>&lt;</mo><mfrac><mrow><msup><mi>e</mi><mrow><mo>−</mo><mi>β</mi><mi>ρ</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow><mrow><msup><mi>e</mi><mrow><mo>−</mo><mi>ρ</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow></mfrac></mrow></semantics></math>
**电流瞬时极值**：
<math display="block"><semantics><mrow><msub><mi>I</mi><mrow><mi>max</mi></mrow></msub><mo>=</mo><mo stretchy="false">(</mo><mi>m</mi><mo>−</mo><mfrac><mrow><msup><mi>e</mi><mrow><mo>−</mo><mi>β</mi><mi>ρ</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow><mrow><msup><mi>e</mi><mrow><mo>−</mo><mi>ρ</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow></mfrac><mo stretchy="false">)</mo><mfrac><mi>E</mi><mi>R</mi></mfrac></mrow></semantics></math>
<math display="block"><semantics><mrow><msub><mi>I</mi><mrow><mi>min</mi></mrow></msub><mo>=</mo><mo stretchy="false">(</mo><mi>m</mi><mo>−</mo><mfrac><mrow><msup><mi>e</mi><mrow><mo>−</mo><mi>ρ</mi></mrow></msup><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>α</mi><mi>ρ</mi></mrow></msup></mrow><mrow><msup><mi>e</mi><mrow><mo>−</mo><mi>ρ</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow></mfrac><mo stretchy="false">)</mo><mfrac><mi>E</mi><mi>R</mi></mfrac></mrow></semantics></math>

<table><thead><tr><th><b>斩波电路</b></th><th><b>电路图</b></th><th><b>特点</b></th></tr></thead><tbody><tr><th> 升降压斩波电路（Buck-Boost） </th><td><img alt="buck_boost" src="/archive/learn3/buck_boost.png"/></td><td></td></tr><tr><th> Cuk斩波电路 </th><td><img alt="cuk" src="/archive/learn3/cuk.png"/></td><td> 输入电源电流与输出负载电流连续，便于滤波 </td></tr><tr><th> Sepic斩波电路 </th><td><img alt="sepic" src="/archive/learn3/sepic.png"/></td><td> 输入电源电流连续 </td></tr><tr><th> Zeta斩波电路 </th><td><img alt="zeta" src="/archive/learn3/zeta.png"/></td><td> 输出负载电流连续，便于滤波 </td></tr></tbody></table>

Table 6.
典型斩波电路

<math display="block"><semantics><mrow><msub><mi>U</mi><mi>O</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>t</mi><mrow><mi>o</mi><mi>n</mi></mrow></msub></mrow><mrow><msub><mi>t</mi><mrow><mi>o</mi><mi>f</mi><mi>f</mi></mrow></msub></mrow></mfrac><mi>E</mi><mo>=</mo><mfrac><mi>α</mi><mrow><mn>1</mn><mo>−</mo><mi>α</mi></mrow></mfrac><mi>E</mi></mrow></semantics></math>

**利用带隔离的DC-DC变流电路原因**：

 1.输入端与输出端需要隔离；

 2.某些应用中需要将多路输出相互隔离；

 3.输出电压与输入电压比例距1较远；

 4.交流环节采用较高工作频率，可减小变压器、滤波电感、滤波电容的体积，重量；

<table><thead><tr><th><b>带隔离的斩波电路</b></th><th><b>电路</b></th><th><b>特点</b></th></tr></thead><tbody><tr><th> 正激电路 </th><td><img alt="forward" src="/archive/learn3/forward.png"/></td><td><math display="block"><semantics><mrow><mfrac><mrow><msub><mi>U</mi><mi>O</mi></msub></mrow><mrow><msub><mi>U</mi><mi>i</mi></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><msub><mi>N</mi><mn>2</mn></msub></mrow><mrow><msub><mi>N</mi><mn>1</mn></msub></mrow></mfrac><mfrac><mrow><msub><mi>t</mi><mrow><mi>o</mi><mi>n</mi></mrow></msub></mrow><mi>T</mi></mfrac></mrow></semantics></math></td></tr><tr><th> 反激电路 </th><td><img alt="flyback" src="/archive/learn3/flyback.png"/></td><td><math display="block"><semantics><mrow><mfrac><mrow><msub><mi>U</mi><mi>O</mi></msub></mrow><mrow><msub><mi>U</mi><mi>i</mi></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><msub><mi>N</mi><mn>2</mn></msub></mrow><mrow><msub><mi>N</mi><mn>1</mn></msub></mrow></mfrac><mfrac><mrow><msub><mi>t</mi><mrow><mi>o</mi><mi>n</mi></mrow></msub></mrow><mrow><msub><mi>t</mi><mrow><mi>o</mi><mi>f</mi><mi>f</mi></mrow></msub></mrow></mfrac></mrow></semantics></math></td></tr><tr><th> 半桥电路 </th><td><img alt="half_bridge" src="/archive/learn3/half_bridge.png"/></td><td><math display="block"><semantics><mrow><mfrac><mrow><msub><mi>U</mi><mi>O</mi></msub></mrow><mrow><msub><mi>U</mi><mi>i</mi></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><msub><mi>N</mi><mn>2</mn></msub></mrow><mrow><msub><mi>N</mi><mn>1</mn></msub></mrow></mfrac><mfrac><mrow><msub><mi>t</mi><mrow><mi>o</mi><mi>n</mi></mrow></msub></mrow><mi>T</mi></mfrac></mrow></semantics></math></td></tr><tr><th> 全桥电路 </th><td><img alt="full_bridge" src="/archive/learn3/full_bridge.png"/></td><td><math display="block"><semantics><mrow><mfrac><mrow><msub><mi>U</mi><mi>O</mi></msub></mrow><mrow><msub><mi>U</mi><mi>i</mi></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><msub><mi>N</mi><mn>2</mn></msub></mrow><mrow><msub><mi>N</mi><mn>1</mn></msub></mrow></mfrac><mfrac><mrow><mn>2</mn><msub><mi>t</mi><mrow><mi>o</mi><mi>n</mi></mrow></msub></mrow><mi>T</mi></mfrac></mrow></semantics></math></td></tr><tr><th> 推挽电路 </th><td><img alt="push_pull" src="/archive/learn3/push_pull.png"/></td><td><math display="block"><semantics><mrow><mfrac><mrow><msub><mi>U</mi><mi>O</mi></msub></mrow><mrow><msub><mi>U</mi><mi>i</mi></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><msub><mi>N</mi><mn>2</mn></msub></mrow><mrow><msub><mi>N</mi><mn>1</mn></msub></mrow></mfrac><mfrac><mrow><mn>2</mn><msub><mi>t</mi><mrow><mi>o</mi><mi>n</mi></mrow></msub></mrow><mi>T</mi></mfrac></mrow></semantics></math></td></tr></tbody></table>

Table 7.
带隔离的斩波电路

## AC–AC converters · 交流-交流变流电路

![F3](/archive/learn3/single_phase_acac.png)

Figure 3.
单相交流调压电路

 
**交流调功电路**：与交流调压电路形式相同，改变接通整周波数、断开周波数进而调节平均功率；

## Pulse-width modulation · PWM控制技术

**面积等效原理**：冲量相等，形状不同的窄脉冲加在具有惯性的环节上时，效果基本相同；

**单极性PWM控制方式**：在输入电压半个周期内，三角波载波只在一种极性范围内变化；

 

**特定谐波消去法**：
<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mi>u</mi><mo stretchy="false">(</mo><mi>ω</mi><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mo>−</mo><mi>u</mi><mo stretchy="false">(</mo><mi>ω</mi><mi>t</mi><mo>+</mo><mi>π</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><mi>u</mi><mo stretchy="false">(</mo><mi>ω</mi><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>u</mi><mo stretchy="false">(</mo><mi>π</mi><mo>−</mo><mi>ω</mi><mi>t</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>a</mi><mi>n</mi></msub><mo>=</mo><mfrac><mn>4</mn><mi>π</mi></mfrac><mstyle><mrow><munderover><mo>∫</mo><mn>0</mn><mrow><mn>0.5</mn><mi>π</mi></mrow></munderover><mrow><mi>u</mi><mo stretchy="false">(</mo><mi>ω</mi><mi>t</mi><mo stretchy="false">)</mo><mi>sin</mi><mo stretchy="false">(</mo><mi>n</mi><mi>ω</mi><mi>t</mi><mo stretchy="false">)</mo><mi>d</mi><mi>ω</mi><mi>t</mi></mrow></mrow></mstyle></mrow></mtd></mtr></mtable></mrow></semantics></math>
**载波比**：载波频率与调制信号频率之比
<math display="block"><semantics><mrow><mi>N</mi><mo>=</mo><mfrac><mrow><msub><mi>f</mi><mi>c</mi></msub></mrow><mrow><msub><mi>f</mi><mi>r</mi></msub></mrow></mfrac></mrow></semantics></math>
**异步调制**：载波信号与调制信号不保持同步的调制方式；

**同步调制**：载波比为常数，且变频时载波、信号波保持同步；

 

**PWM整流电路**：

 **分类**：电压型、电流型；

 **控制**：要求输入电流为正弦波且和电压同相位；

  间接电流控制：未引入交流电流反馈；

  直接电流控制：引入交流电流反馈；

## Soft switching · 软开关技术

**零电压开关**：开关开通前两端电压为0；

**零电流开关**：开关关断前流过电流为0；

 

**软开关电路**：

 **准谐振电路**：

  1.零电压开关准谐振电路；

  2.零电流开关准谐振电路；

  3.零电压开关多谐振电路；

  4.用于逆变器的谐振直流环；

 **零开关PWM电路**：

  1.零电压开关PWM电路；

  2.零电流开关PWM电路；

 **零转换PWM电路**：

  1.零电压转换PWM电路；

  2.零电流转换PWM电路；

## Device application issues · 电力电子器件应用的共性问题

**过电压**：

 **外因**：1.操作过电压；

    2.雷击过电压；

 **内因**：1.换相过电压：晶闸管/换流二极管换相结束后不能立刻恢复阻断能力；

    2.关断过电压：线路电感在器件关断时产生；

 

**缓冲电路**：

 **关断缓冲电路**：吸收器件关断过电压与换相过电压；

 **开通缓冲电路**：抑制器件开通电流过冲与电流变化率；

## Power electronics applications · 电力电子技术应用

### Residential photovoltaic system

This project models a residential photovoltaic system connected to the grid. The report covers panel selection, array configuration and a MATLAB simulation of the single-phase grid-connected inverter.

- [Photovoltaic system design report · PDF](/archive/learn3/solar-grid.pdf)
- [Simulation files · RAR](/archive/learn3/solar-simulation.rar)
- [Figures · RAR](/archive/learn3/solar-figures.rar)

## Further reading

- [Power Electronics Handbook · PDF](/archive/learn3/power-electronics-handbook.pdf)
- [Power Electronics course](https://www.icourses.cn/sCourse/course_4101.html)
