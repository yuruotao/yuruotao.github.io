---
title: Electromagnetic Field Theory
category: Electrical engineering
order: 8
summary: Work from divergence and curl to field equations.
zh:
  title: 电磁场理论
---



## Vector fields and electrostatics

Divergence measures net outward flux per unit volume. Curl describes local circulation. Use these operators to move between integral laws and differential equations. The formulas below cover fields from line and surface charges, electric dipoles, polarization, Gauss’s law and dielectric interfaces. The final section connects boundary conditions with Poisson’s equation, Laplace’s equation and uniqueness.

**散度**：通量的分布密度；
<math display="block"><semantics><mrow><mi>d</mi><mi>i</mi><mi>v</mi><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo>=</mo><mo>∇</mo><mo>·</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover></mrow></semantics></math>
**旋度**：环量密度最大的法向矢量；
<math display="block"><semantics><mrow><mi>r</mi><mi>o</mi><mi>t</mi><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo>=</mo><mo>∇</mo><mo>×</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover></mrow></semantics></math>
**常用化简公式**：
<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mo>∇</mo><mo>·</mo><mo stretchy="false">(</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo>+</mo><mover><mi>B</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mover><mi>B</mi><mo stretchy="true">→</mo></mover><mo>·</mo><mo>∇</mo><mo>×</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo>−</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo>·</mo><mo>∇</mo><mo>×</mo><mover><mi>B</mi><mo stretchy="true">→</mo></mover></mrow></mtd><mtd><mrow><mo>∇</mo><mo>×</mo><mo stretchy="false">(</mo><mo>∇</mo><mi>u</mi><mo stretchy="false">)</mo><mo>=</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mo>∇</mo><mo>×</mo><mo stretchy="false">(</mo><mi>u</mi><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mi>u</mi><mo>·</mo><mo>∇</mo><mo>·</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo>+</mo><mo>∇</mo><mi>u</mi><mo>×</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover></mrow></mtd><mtd><mrow><mo>∇</mo><mo>·</mo><mo stretchy="false">(</mo><mo>∇</mo><mo>×</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mo>∇</mo><mo>·</mo><mo stretchy="false">(</mo><mo>∇</mo><mi>u</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mo>∇</mo><mn>2</mn></msup><mi>u</mi></mrow></mtd><mtd><mrow><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo>·</mo><mo stretchy="false">(</mo><mover><mi>B</mi><mo stretchy="true">→</mo></mover><mo>×</mo><mover><mi>C</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mover><mi>C</mi><mo stretchy="true">→</mo></mover><mo>·</mo><mo stretchy="false">(</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo>×</mo><mover><mi>B</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mover><mi>B</mi><mo stretchy="true">→</mo></mover><mo>·</mo><mo stretchy="false">(</mo><mover><mi>C</mi><mo stretchy="true">→</mo></mover><mo>×</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><mo>∇</mo><mo>×</mo><mo stretchy="false">(</mo><mo>∇</mo><mo>×</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mo>∇</mo><mo>·</mo><mo stretchy="false">(</mo><mo>∇</mo><mo>·</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></mtd><mtd><mrow><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo>×</mo><mo stretchy="false">(</mo><mover><mi>B</mi><mo stretchy="true">→</mo></mover><mo>×</mo><mover><mi>C</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mover><mi>B</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">(</mo><mover><mi>C</mi><mo stretchy="true">→</mo></mover><mo>·</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>−</mo><mover><mi>C</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">(</mo><mover><mi>A</mi><mo stretchy="true">→</mo></mover><mo>·</mo><mover><mi>B</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></mtd></mtr></mtable></mrow></semantics></math>
**库仑定律**：无限大真空中，两静止的带电体满足
<math display="block"><semantics><mrow><mover><mrow><msub><mi>F</mi><mrow><mn>12</mn></mrow></msub></mrow><mo stretchy="true">→</mo></mover><mo>=</mo><mfrac><mrow><msub><mi>q</mi><mn>1</mn></msub><msub><mi>q</mi><mn>2</mn></msub></mrow><mrow><mn>4</mn><mi>π</mi><msub><mi>ε</mi><mn>0</mn></msub></mrow></mfrac><mo>·</mo><mfrac><mrow><mover><mrow><msub><mi>e</mi><mrow><mn>21</mn></mrow></msub></mrow><mo stretchy="true">^</mo></mover></mrow><mrow><msup><mi>R</mi><mn>2</mn></msup></mrow></mfrac></mrow></semantics></math>
  其中，<math><semantics><mrow><msub><mi>ε</mi><mn>0</mn></msub><mo>=</mo><mn>8.85</mn><mo>×</mo><msup><mrow><mn>10</mn></mrow><mrow><mo>−</mo><mn>12</mn></mrow></msup><mi>F</mi><mo>/</mo><mi>m</mi></mrow></semantics></math>

**标量电位函数**：
<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mover><mi>E</mi><mo stretchy="true">→</mo></mover><mo>=</mo><mo>−</mo><mo>∇</mo><mi>φ</mi></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>U</mi><mrow><mi>A</mi><mi>B</mi></mrow></msub><mo>=</mo><msub><mi>φ</mi><mi>A</mi></msub><mo>−</mo><msub><mi>φ</mi><mi>B</mi></msub><mo>=</mo><mstyle><mrow><munderover><mo>∫</mo><mi>A</mi><mi>B</mi></munderover><mrow><mover><mi>E</mi><mo stretchy="true">→</mo></mover><mi>d</mi><mover><mi>l</mi><mo stretchy="true">→</mo></mover></mrow></mrow></mstyle></mrow></mtd></mtr><mtr><mtd><mrow><mi>φ</mi><mo stretchy="false">(</mo><mover><mi>r</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo><mo>=</mo><mfrac><mi>q</mi><mrow><mn>4</mn><mi>π</mi><msub><mi>ε</mi><mn>0</mn></msub><mi>r</mi></mrow></mfrac></mrow></mtd></mtr></mtable></mrow></semantics></math>
**电力线微分方程**：<math><semantics><mrow><mover><mi>E</mi><mo stretchy="true">→</mo></mover><mo>×</mo><mi>d</mi><mover><mi>l</mi><mo stretchy="true">→</mo></mover><mo>=</mo><mover><mn>0</mn><mo stretchy="true">→</mo></mover></mrow></semantics></math>

**无限长导线电场强度**：

**无限长电荷面电场强度**：

**电偶极子产生的电位**：

**极化电介质产生的电位**：

**电介质极化强度**：

**高斯定律**：

**电通密度**：

**静电场基本方程**：

**分界面衔接条件**：

**静电场中折射定律**：

**Poisson方程**：

**Laplace方程**：

**唯一性定理**：满足以下三个条件的电位函数是给定静电场的唯一解：

1. 场域中满足电位微分方程；对分区的均匀场域，满足每个分区场域方程；
2. 在不同介质分界面上，满足分界面衔接条件；
3. 在场域的边界面上，满足给定的边界条件；

：

：
