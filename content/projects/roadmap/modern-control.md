---
title: Modern Control Theory
category: Electrical engineering
order: 11
summary: From state-space models and stability to controllability, observers and optimal control.
zh:
  title: 现代控制理论
---

## Downloads

- [Supporting files · RAR](/archive/modern-control-1.rar)

## Study guide

1. **Represent the system.** Choose state variables and identify how the input, state and output interact through the matrices A, B, C and D. Compare different realizations of the same transfer function.
2. **Predict its response.** Separate the initial-state response from the input response. Compare matrix exponentials, the Laplace transform and the Cayley–Hamilton method for computing the state-transition matrix.
3. **Check the design constraints.** Controllability asks which states an input can reach. Observability asks which states can be reconstructed from measurements.
4. **Design and evaluate a controller.** Examine stability with Lyapunov functions, then study feedback, observers and optimal control. The last section includes MATLAB notes.

## Abstract

Comparing to classic control theory, modern control theory has a steeper
view since the subject of study focuses on state variables rather than
inputs and outputs. The state variables, corresponding to the degrees of
freedom of a system, provides the information of the system's inner
structure. Based on matrix theory, especially matrix factorization
techniques, the linear time-invariant systems can be better analyzed and
controlled.

The mathematical framework of this subject is similar to that in Classic
Control Theory, containing calculus, integral transformation, and linear
algebra in a large content. In the last chapter, optimal control, convex
optimization is also required.

**Keywords: Modern Control Theory, State Space, Lyapunov,
Controllability, Observability**

## State-space representation · 控制系统的状态空间表达式

**状态变量**：可完全表征系统运动状态的最小个数的一组变量；

**状态方程**：系统状态变量构成的一阶微分方程组；

**输出方程**：指定系统输出情况下，输出与状态变量间的函数关系式；

**状态空间表达式**：状态方程与输出方程构成的方程组；

选取一阶微分方程组为模型，可以将各状态变量的关系阐明，同时通过限定初始条件，给出方程组的解，即可预测状态变量在时域中的变化。

<math display="block"><semantics><mrow><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><mover><mi>x</mi><mo>·</mo></mover><mo>=</mo><mi>A</mi><mi>x</mi><mo>+</mo><mi>B</mi><mi>u</mi></mrow></mtd></mtr><mtr><mtd><mrow><mi>y</mi><mo>=</mo><mi>C</mi><mi>x</mi><mo>+</mo><mi>D</mi><mi>u</mi></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(1)

**A**：系统矩阵，状态变量间的关系；

**B**：输入矩阵，输入对状态变量的作用；

**C**：输出矩阵，输出量与状态变量的关系；

**D**：直接传递矩阵，输入量对输出量直接影响；

**模拟结构图**：选择状态变量微分量为积分环节输入量，相应状态变量即为微分结果，求和、反馈由**A**确定；状态变量个数与独立储能元件个数相同；

**传递函数实现**：由传递函数建立状态空间表达式；

 **最小实现**：无零极点对消的实现；

  对传递函数如方程（2）的系统，将其积分器输出作状态变量，可得状态方程（3）

<math display="block"><semantics><mrow><mi>W</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><msub><mi>b</mi><mn>0</mn></msub></mrow><mrow><msup><mi>s</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>*</mo><msup><mi>s</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mo>…</mo><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mo>*</mo><mi>s</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></mfrac></mrow></semantics></math>

(2)

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mover><mi>x</mi><mo>·</mo></mover><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>…</mo></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo>…</mo></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mo>⋱</mo></mtd><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>…</mo></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>2</mn></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mi>x</mi><mo>+</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd></mtr></mtable></mrow></mfenced><mi>u</mi></mrow></mtd></mtr><mtr><mtd><mrow><mi>y</mi><mo>=</mo><mo stretchy="false">[</mo><msub><mi>b</mi><mn>0</mn></msub><mo>,</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo>,</mo><mo>…</mo><mo>,</mo><mn>0</mn><mo stretchy="false">]</mo><mi>x</mi></mrow></mtd></mtr></mtable></mrow></semantics></math>

(3)

**有零点实现**：

  对传递函数如方程（4）的系统，将其积分器输出作状态变量，可得状态方程（5）

<math display="block"><semantics><mrow><mi>W</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><msub><mi>b</mi><mi>m</mi></msub><msup><mi>s</mi><mi>m</mi></msup><mo>+</mo><msub><mi>b</mi><mrow><mi>m</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>*</mo><msup><mi>s</mi><mrow><mi>m</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mo>…</mo><mo>+</mo><msub><mi>b</mi><mn>1</mn></msub><mo>*</mo><mi>s</mi><mo>+</mo><msub><mi>b</mi><mn>0</mn></msub></mrow><mrow><msup><mi>s</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>*</mo><msup><mi>s</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mo>…</mo><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mo>*</mo><mi>s</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></mfrac><mo stretchy="false">(</mo><mi>m</mi><mo>&gt;</mo><mi>n</mi><mo stretchy="false">)</mo></mrow></semantics></math>

(4)

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mover><mi>x</mi><mo>·</mo></mover><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>…</mo></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo>…</mo></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mo>⋱</mo></mtd><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>…</mo></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>2</mn></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mi>x</mi><mo>+</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>β</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>β</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msub></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mi>β</mi><mn>1</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>β</mi><mn>0</mn></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mi>u</mi></mrow></mtd></mtr><mtr><mtd><mrow><mi>y</mi><mo>=</mo><mo stretchy="false">[</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>0</mn><mo>,</mo><mo>…</mo><mo>,</mo><mn>0</mn><mo stretchy="false">]</mo><mi>x</mi><mo>+</mo><msub><mi>β</mi><mi>n</mi></msub><mi>u</mi></mrow></mtd></mtr></mtable></mrow></semantics></math>

(5)

  其中，

<math display="block"><semantics><mrow><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd><mtd><mn>1</mn></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msub></mrow></mtd><mtd><mrow><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd><mtd><mn>1</mn></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mo>⋱</mo></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>a</mi><mn>0</mn></msub></mrow></mtd><mtd><mrow><msub><mi>a</mi><mn>1</mn></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd><mtd><mn>1</mn></mtd></mtr></mtable></mrow></mfenced><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>β</mi><mi>n</mi></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>β</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>β</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msub></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mi>β</mi><mn>0</mn></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>b</mi><mi>n</mi></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>b</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>b</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msub></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mi>b</mi><mn>0</mn></msub></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(6)

**系统特征方程**：即为系统矩阵的特征方程，<math><semantics><mrow><mfenced close="|" open="|"><mrow><mi>λ</mi><mi>I</mi><mo>−</mo><mi>A</mi></mrow></mfenced><mo>=</mo><mn>0</mn></mrow></semantics></math>，通过计算特征根的数量，判断各状态变量的独立性；

**特征矢量**：满足<math><semantics><mrow><mi>λ</mi><mi>p</mi><mo>=</mo><mi>A</mi><mi>p</mi></mrow></semantics></math>
的非零矢量<math><semantics><mi>p</mi></semantics></math>
；

**广义特征矢量**：对具有重根的矩阵定义的近似特征矢量，可由公式（7）求出；

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mi>A</mi><msub><mi>p</mi><mn>2</mn></msub><mo>−</mo><msub><mi>λ</mi><mn>1</mn></msub><msub><mi>p</mi><mn>2</mn></msub><mo>=</mo><mo>−</mo><msub><mi>p</mi><mn>1</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow><mi>A</mi><msub><mi>p</mi><mn>3</mn></msub><mo>−</mo><msub><mi>λ</mi><mn>1</mn></msub><msub><mi>p</mi><mn>3</mn></msub><mo>=</mo><mo>−</mo><msub><mi>p</mi><mn>2</mn></msub></mrow></mtd></mtr></mtable></mrow></semantics></math>

(7)

**约旦标准型变换**：选取由特征向量组成的变换阵<math><semantics><mrow><mi>T</mi><mo>=</mo><mo stretchy="false">[</mo><msub><mi>p</mi><mn>1</mn></msub><mo>,</mo><msub><mi>p</mi><mn>2</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>p</mi><mi>n</mi></msub><mo stretchy="false">]</mo></mrow></semantics></math>，如<math><semantics><mrow><mi>x</mi><mo>=</mo><mi>T</mi><mi>z</mi></mrow></semantics></math>
进行变化，得到：

<math display="block"><semantics><mrow><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><mover><mi>z</mi><mo>·</mo></mover><mo>=</mo><msup><mi>T</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>A</mi><mi>T</mi><mi>z</mi><mo>+</mo><msup><mi>T</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>B</mi><mi>u</mi></mrow></mtd></mtr><mtr><mtd><mrow><mi>y</mi><mo>=</mo><mi>C</mi><mi>T</mi><mi>z</mi></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(8)

 得到原矩阵的约旦标准型（<math><semantics><mrow><msub><mi>λ</mi><mn>1</mn></msub></mrow></semantics></math>
为重根）。

<math display="block"><semantics><mrow><mi>J</mi><mo>=</mo><msup><mi>T</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>A</mi><mi>T</mi><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>λ</mi><mn>1</mn></msub></mrow></mtd><mtd><mn>1</mn></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>λ</mi><mn>1</mn></msub></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mn>1</mn></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>λ</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>λ</mi><mi>n</mi></msub></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(9)

A为标准型时（能控标准型）的变换阵：

 **特征值无重根**：

<math display="block"><semantics><mrow><mi>T</mi><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo>…</mo></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mrow><msub><mi>λ</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow><msub><mi>λ</mi><mn>2</mn></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msub><mi>λ</mi><mi>n</mi></msub></mrow></mtd></mtr><mtr><mtd><mrow><msubsup><mi>λ</mi><mn>1</mn><mn>2</mn></msubsup></mrow></mtd><mtd><mrow><msubsup><mi>λ</mi><mn>2</mn><mn>2</mn></msubsup></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msubsup><mi>λ</mi><mi>n</mi><mn>2</mn></msubsup></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msubsup><mi>λ</mi><mn>1</mn><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msubsup></mrow></mtd><mtd><mrow><msubsup><mi>λ</mi><mn>2</mn><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msubsup></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msubsup><mi>λ</mi><mi>n</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msubsup></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(10)

 **特征值有重根**：（重根部分，逐行求导）

<math display="block"><semantics><mrow><mi>T</mi><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>…</mo></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mrow><msub><mi>λ</mi><mn>1</mn></msub></mrow></mtd><mtd><mn>1</mn></mtd><mtd><mo>…</mo></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mrow><msubsup><mi>λ</mi><mn>1</mn><mn>2</mn></msubsup></mrow></mtd><mtd><mrow><mn>2</mn><msub><mi>λ</mi><mn>1</mn></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msubsup><mi>λ</mi><mn>1</mn><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msubsup></mrow></mtd><mtd><mrow><mo stretchy="false">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo><msubsup><mi>λ</mi><mn>1</mn><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msubsup></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mn>1</mn></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(11)

**系统传递函数**：

 **<math><semantics><mrow><mfrac><mrow><mi>X</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow><mrow><mi>U</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></mfrac></mrow></semantics></math>**：<math><semantics><mrow><msub><mi>W</mi><mrow><mi>u</mi><mi>x</mi></mrow></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mrow><mo stretchy="false">(</mo><mi>s</mi><mi>I</mi><mo>−</mo><mi>A</mi><mo stretchy="false">)</mo></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>B</mi></mrow></semantics></math>

 **<math><semantics><mrow><mfrac><mrow><mi>Y</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow><mrow><mi>X</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></mfrac></mrow></semantics></math>**：<math><semantics><mrow><msub><mi>W</mi><mrow><mi>u</mi><mi>x</mi></mrow></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>=</mo><mi>C</mi><msup><mrow><mo stretchy="false">(</mo><mi>s</mi><mi>I</mi><mo>−</mo><mi>A</mi><mo stretchy="false">)</mo></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>B</mi><mo>+</mo><mi>D</mi></mrow></semantics></math>

**子系统连接的传递函数**：

 **串联**：<math><semantics><mrow><mi>W</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>=</mo><msub><mi>W</mi><mn>2</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>*</mo><msub><mi>W</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></semantics></math>

 **并联**：<math><semantics><mrow><mi>W</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>=</mo><msub><mi>W</mi><mn>2</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>±</mo><msub><mi>W</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></semantics></math>

 **反馈**：<math><semantics><mrow><mi>W</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mrow><mo stretchy="false">[</mo><mi>I</mi><mo>+</mo><msub><mi>W</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>*</mo><msub><mi>W</mi><mn>2</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>*</mo><msub><mi>W</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></semantics></math>

 其中，<math><semantics><mrow><msub><mi>W</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></semantics></math>为主环节，<math><semantics><mrow><msub><mi>W</mi><mn>2</mn></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></semantics></math>为负反馈通路。

**离散系统状态空间表达式**：

<math display="block"><semantics><mrow><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>=</mo><mi>G</mi><mo>*</mo><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>+</mo><mi>H</mi><mo>*</mo><mi>u</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><mi>y</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>=</mo><mi>C</mi><mo>*</mo><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>+</mo><mi>D</mi><mo>*</mo><mi>u</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(12)

**非线性系统平衡点附近状态空间表达式**：

<math display="block"><semantics><mrow><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><mover><mrow><mover><mi>x</mi><mo stretchy="true">^</mo></mover></mrow><mo>·</mo></mover><mo>=</mo><mi>f</mi><mo stretchy="false">(</mo><mi>x</mi><mo>,</mo><mi>u</mi><mo stretchy="false">)</mo><mo>=</mo><msub><mrow><mfenced close="|" open=""><mrow><mfrac><mrow><mo>∂</mo><mi>f</mi></mrow><mrow><mo>∂</mo><mi>x</mi></mrow></mfrac></mrow></mfenced></mrow><mrow><msub><mi>x</mi><mn>0</mn></msub><mo>,</mo><msub><mi>u</mi><mn>0</mn></msub></mrow></msub><mo>*</mo><mover><mi>x</mi><mo stretchy="true">^</mo></mover><mo>+</mo><msub><mrow><mfenced close="|" open=""><mrow><mfrac><mrow><mo>∂</mo><mi>f</mi></mrow><mrow><mo>∂</mo><mi>u</mi></mrow></mfrac></mrow></mfenced></mrow><mrow><msub><mi>x</mi><mn>0</mn></msub><mo>,</mo><msub><mi>u</mi><mn>0</mn></msub></mrow></msub><mo>*</mo><mover><mi>u</mi><mo stretchy="true">^</mo></mover></mrow></mtd></mtr><mtr><mtd><mrow><mover><mi>y</mi><mo stretchy="true">^</mo></mover><mo>=</mo><mi>g</mi><mo stretchy="false">(</mo><mi>x</mi><mo>,</mo><mi>u</mi><mo stretchy="false">)</mo><mo>=</mo><mfenced close="|" open=""><mrow><mfrac><mrow><mo>∂</mo><mi>g</mi></mrow><mrow><mo>∂</mo><mi>x</mi></mrow></mfrac></mrow></mfenced><mo>*</mo><mover><mi>x</mi><mo stretchy="true">^</mo></mover><mo>+</mo><mfenced close="|" open=""><mrow><mfrac><mrow><mo>∂</mo><mi>g</mi></mrow><mrow><mo>∂</mo><mi>u</mi></mrow></mfrac></mrow></mfenced><mo>*</mo><mover><mi>u</mi><mo stretchy="true">^</mo></mover></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(13)

## Solving state equations · 控制系统状态空间表达式的解

**状态转移矩阵**：系统状态方程的自由解，描述系统状态变量的转换；

**状态转移矩阵性质**：

 **组合性**：<math><semantics><mrow><mi>Φ</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>*</mo><mi>Φ</mi><mo stretchy="false">(</mo><mi>τ</mi><mo stretchy="false">)</mo><mo>=</mo><mi>Φ</mi><mo stretchy="false">(</mo><mi>t</mi><mo>+</mo><mi>τ</mi><mo stretchy="false">)</mo></mrow></semantics></math>

 **可逆性**：<math><semantics><mrow><msup><mi>Φ</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>Φ</mi><mo stretchy="false">(</mo><mo>−</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>

 **微分性**：<math><semantics><mrow><mover><mi>Φ</mi><mo>·</mo></mover><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>A</mi><mo>*</mo><mi>Φ</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>Φ</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>*</mo><mi>A</mi></mrow></semantics></math>

 **交换性**：<math><semantics><mrow><mi>A</mi><mi>B</mi><mo>=</mo><mi>B</mi><mi>A</mi></mrow></semantics></math>时，<math><semantics><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>*</mo><msup><mi>e</mi><mrow><mi>B</mi><mi>t</mi></mrow></msup><mo>=</mo><msup><mi>e</mi><mrow><mo stretchy="false">(</mo><mi>A</mi><mo>+</mo><mi>B</mi><mo stretchy="false">)</mo><mi>t</mi></mrow></msup></mrow></semantics></math>
**状态转移矩阵计算**：

1.**定义**：<math><semantics><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>=</mo><mstyle><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>0</mn></mrow><mi>∞</mi></munderover><mrow><mfrac><mn>1</mn><mrow><mi>i</mi><mo>!</mo></mrow></mfrac></mrow></mstyle><msup><mrow><mo stretchy="false">(</mo><mi>A</mi><mi>t</mi><mo stretchy="false">)</mo></mrow><mi>i</mi></msup></mrow></semantics></math>

2.**线性变换**：

**状态转移矩阵变换（无重根）**：

<math display="block"><semantics><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>=</mo><mi>T</mi><msup><mi>e</mi><mrow><mi>Λ</mi><mi>t</mi></mrow></msup><msup><mi>T</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>=</mo><mi>T</mi><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msup><mi>e</mi><mrow><msub><mi>λ</mi><mn>1</mn></msub><mi>t</mi></mrow></msup></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow><msup><mi>e</mi><mrow><msub><mi>λ</mi><mn>2</mn></msub><mi>t</mi></mrow></msup></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><msup><mi>e</mi><mrow><msub><mi>λ</mi><mi>n</mi></msub><mi>t</mi></mrow></msup></mrow></mtd></mtr></mtable></mrow></mfenced><msup><mi>T</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow></semantics></math>

(14)

**状态转移矩阵变换（重根部分）**：

<math display="block"><semantics><mrow><msup><mi>e</mi><mrow><mi>J</mi><mi>t</mi></mrow></msup><mo>=</mo><msup><mi>e</mi><mrow><mi>λ</mi><mi>t</mi></mrow></msup><mo>*</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mi>t</mi></mtd><mtd><mrow><mfrac><mn>1</mn><mrow><mn>2</mn><mo>!</mo></mrow></mfrac><msup><mi>t</mi><mn>2</mn></msup></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><mfrac><mn>1</mn><mrow><mo stretchy="false">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo><mo>!</mo></mrow></mfrac><msup><mi>t</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup></mrow></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mi>t</mi></mtd><mtd><mo>…</mo></mtd><mtd><mrow><mfrac><mn>1</mn><mrow><mo stretchy="false">(</mo><mi>n</mi><mo>−</mo><mn>2</mn><mo stretchy="false">)</mo><mo>!</mo></mrow></mfrac><msup><mi>t</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msup></mrow></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo>…</mo></mtd><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mrow></mrow></mtd><mtd><mi>t</mi></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>…</mo></mtd><mtd><mn>1</mn></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(15)

3.**拉普拉斯逆变换**：<math><semantics><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>=</mo><msup><mi>L</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy="false">[</mo><msup><mrow><mo stretchy="false">(</mo><mi>s</mi><mi>I</mi><mo>*</mo><mi>A</mi><mo stretchy="false">)</mo></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy="false">]</mo></mrow></semantics></math>

4.**凯莱-哈密尔顿定理**：

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>=</mo><msub><mi>α</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><msup><mi>A</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mo>⋯</mo><mo>+</mo><msub><mi>α</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mi>A</mi><mo>+</mo><msub><mi>α</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mi>I</mi></mrow></mtd></mtr><mtr><mtd><mrow><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>α</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>α</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mi>α</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mtd></mtr></mtable></mrow></mfenced><mo>=</mo><msup><mrow><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mrow><msub><mi>λ</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow><msubsup><mi>λ</mi><mn>1</mn><mn>2</mn></msubsup></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msubsup><mi>λ</mi><mn>1</mn><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msubsup></mrow></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mrow><msub><mi>λ</mi><mn>2</mn></msub></mrow></mtd><mtd><mrow><msubsup><mi>λ</mi><mn>2</mn><mn>2</mn></msubsup></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msubsup><mi>λ</mi><mn>2</mn><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msubsup></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mrow><msub><mi>λ</mi><mi>n</mi></msub></mrow></mtd><mtd><mrow><msubsup><mi>λ</mi><mi>n</mi><mn>2</mn></msubsup></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msubsup><mi>λ</mi><mi>n</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msubsup></mrow></mtd></mtr></mtable></mrow></mfenced></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>·</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msup><mi>e</mi><mrow><msub><mi>λ</mi><mn>1</mn></msub><mi>t</mi></mrow></msup></mrow></mtd></mtr><mtr><mtd><mrow><msup><mi>e</mi><mrow><msub><mi>λ</mi><mn>2</mn></msub><mi>t</mi></mrow></msup></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msup><mi>e</mi><mrow><msub><mi>λ</mi><mi>n</mi></msub><mi>t</mi></mrow></msup></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></mtd></mtr></mtable></mrow></semantics></math>

(16)

**线性定常系统非齐次方程的解**：

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>Φ</mi><mo stretchy="false">(</mo><mi>t</mi><mo>−</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mo>*</mo><mi>x</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mo>+</mo><mstyle><mrow><munderover><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mi>t</mi></munderover><mrow><mi>Φ</mi><mo stretchy="false">(</mo><mi>t</mi><mo>−</mo><mi>τ</mi><mo stretchy="false">)</mo><mo>*</mo><mi>B</mi><mo>*</mo><mi>u</mi><mo stretchy="false">(</mo><mi>τ</mi><mo stretchy="false">)</mo><mi>d</mi><mi>τ</mi></mrow></mrow></mstyle></mrow></mtd></mtr><mtr><mtd><mrow><mi>u</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>K</mi><mo>*</mo><mi>δ</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>:</mo><mi>x</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>*</mo><mi>x</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mo>+</mo><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mi>B</mi><mi>K</mi></mrow></mtd></mtr><mtr><mtd><mrow><mi>u</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>K</mi><mo>*</mo><mn>1</mn><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>:</mo><mi>x</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>*</mo><mi>x</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mo>+</mo><msup><mi>A</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy="false">(</mo><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>−</mo><mi>I</mi><mo stretchy="false">)</mo><mi>B</mi><mi>K</mi></mrow></mtd></mtr></mtable></mrow></semantics></math>

(17)

**时变系统状态转移矩阵**：<math><semantics><mrow><mi>A</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>*</mo><mstyle><mrow><msubsup><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mi>t</mi></msubsup><mrow><mi>A</mi><mo stretchy="false">(</mo><mi>τ</mi><mo stretchy="false">)</mo></mrow></mrow></mstyle><mi>d</mi><mi>τ</mi><mo>=</mo><mstyle><mrow><msubsup><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mi>t</mi></msubsup><mrow><mi>A</mi><mo stretchy="false">(</mo><mi>τ</mi><mo stretchy="false">)</mo></mrow></mrow></mstyle><mi>d</mi><mi>τ</mi><mo>*</mo><mi>A</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>时：

<math display="block"><semantics><mrow><mi>Φ</mi><mo stretchy="false">(</mo><mi>t</mi><mo>,</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mo>=</mo><msup><mi>e</mi><mrow><mstyle><mrow><msubsup><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mi>t</mi></msubsup><mrow><mi>A</mi><mo stretchy="false">(</mo><mi>τ</mi><mo stretchy="false">)</mo></mrow></mrow></mstyle><mi>d</mi><mi>τ</mi></mrow></msup></mrow></semantics></math>

(18)

 <math><semantics><mrow><mi>A</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>*</mo><mstyle><mrow><msubsup><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mi>t</mi></msubsup><mrow><mi>A</mi><mo stretchy="false">(</mo><mi>τ</mi><mo stretchy="false">)</mo></mrow></mrow></mstyle><mi>d</mi><mi>τ</mi><mo>≠</mo><mstyle><mrow><msubsup><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mi>t</mi></msubsup><mrow><mi>A</mi><mo stretchy="false">(</mo><mi>τ</mi><mo stretchy="false">)</mo></mrow></mrow></mstyle><mi>d</mi><mi>τ</mi><mo>*</mo><mi>A</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>时：

<math display="block"><semantics><mrow><mi>Φ</mi><mo stretchy="false">(</mo><mi>t</mi><mo>,</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mo>=</mo><mi>I</mi><mo>+</mo><mstyle><mrow><msubsup><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mi>t</mi></msubsup><mrow><mi>A</mi><mo stretchy="false">(</mo><mi>τ</mi><mo stretchy="false">)</mo></mrow></mrow></mstyle><mi>d</mi><mi>τ</mi><mo>+</mo><mstyle><mrow><munderover><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mi>t</mi></munderover><mrow><mi>A</mi><mo stretchy="false">(</mo><mi>τ</mi><mo stretchy="false">)</mo></mrow></mrow></mstyle><mstyle><mrow><munderover><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mrow><msub><mi>t</mi><mn>1</mn></msub></mrow></munderover><mrow><mi>A</mi><mo stretchy="false">(</mo><msub><mi>τ</mi><mn>1</mn></msub><mo stretchy="false">)</mo></mrow></mrow></mstyle><mi>d</mi><msub><mi>τ</mi><mn>1</mn></msub><mi>d</mi><mi>τ</mi><mo>+</mo><mo>⋯</mo></mrow></semantics></math>

(19)

**离散系统状态方程的解**：

1.**状态转移矩阵**：

<math display="block"><semantics><mrow><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><mn>2</mn><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><mn>3</mn><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></mtd></mtr></mtable></mrow></mfenced><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mi>G</mi></mtd></mtr><mtr><mtd><mrow><msup><mi>G</mi><mn>2</mn></msup></mrow></mtd></mtr><mtr><mtd><mrow><msup><mi>G</mi><mn>3</mn></msup></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msup><mi>G</mi><mi>k</mi></msup></mrow></mtd></mtr></mtable></mrow></mfenced><mo>*</mo><mi>x</mi><mo stretchy="false">(</mo><mn>0</mn><mo stretchy="false">)</mo><mo>+</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mi>H</mi></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow><mi>G</mi><mi>H</mi></mrow></mtd><mtd><mi>H</mi></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow><msup><mi>G</mi><mn>2</mn></msup><mi>H</mi></mrow></mtd><mtd><mrow><mi>G</mi><mi>H</mi></mrow></mtd><mtd><mi>H</mi></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mi>H</mi></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow><msup><mi>G</mi><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>H</mi></mrow></mtd><mtd><mrow><msup><mi>G</mi><mrow><mi>k</mi><mo>−</mo><mn>2</mn></mrow></msup><mi>H</mi></mrow></mtd><mtd><mrow><msup><mi>G</mi><mrow><mi>k</mi><mo>−</mo><mn>3</mn></mrow></msup><mi>H</mi></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mi>H</mi></mtd></mtr></mtable></mrow></mfenced><mo>·</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><mi>u</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><mi>u</mi><mo stretchy="false">(</mo><mn>2</mn><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><mi>u</mi><mo stretchy="false">(</mo><mn>3</mn><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><mi>u</mi><mo stretchy="false">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(20)

2.**Z变换**：

<math display="block"><semantics><mtable><mtr><mtd><mrow><mi>Φ</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mi>G</mi><mi>k</mi></msup><mo>=</mo><msup><mi>Z</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy="false">[</mo><msup><mrow><mo stretchy="false">(</mo><mi>z</mi><mi>I</mi><mo>−</mo><mi>G</mi><mo stretchy="false">)</mo></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>z</mi><mo stretchy="false">]</mo></mrow></mtd></mtr><mtr><mtd><mrow><mstyle><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></munderover><mrow><msup><mi>G</mi><mrow><mi>k</mi><mo>−</mo><mi>j</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>H</mi><mi>u</mi><mo stretchy="false">(</mo><mi>j</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mi>Z</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy="false">[</mo><msup><mrow><mo stretchy="false">(</mo><mi>z</mi><mi>I</mi><mo>−</mo><mi>G</mi><mo stretchy="false">)</mo></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>H</mi><mi>u</mi><mo stretchy="false">(</mo><mi>z</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow></mstyle></mrow></mtd></mtr><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><mi>z</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mrow><mo stretchy="false">(</mo><mi>z</mi><mi>I</mi><mo>−</mo><mi>G</mi><mo stretchy="false">)</mo></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>*</mo><mo stretchy="false">[</mo><mi>z</mi><mi>x</mi><mo stretchy="false">(</mo><mn>0</mn><mo stretchy="false">)</mo><mo>+</mo><mi>H</mi><mi>u</mi><mo stretchy="false">(</mo><mi>z</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow></mtd></mtr></mtable></semantics></math>

(21)

**离散化**：

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>=</mo><mi>G</mi><mo stretchy="false">(</mo><mi>T</mi><mo stretchy="false">)</mo><mo>*</mo><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>+</mo><mi>H</mi><mo stretchy="false">(</mo><mi>T</mi><mo stretchy="false">)</mo><mo>*</mo><mi>u</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><mi>y</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>=</mo><mi>C</mi><mo>*</mo><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>+</mo><mi>D</mi><mo>*</mo><mi>u</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><mi>G</mi><mo stretchy="false">(</mo><mi>T</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mi>e</mi><mrow><mi>A</mi><mi>T</mi></mrow></msup><mo>,</mo><mi>H</mi><mo stretchy="false">(</mo><mi>T</mi><mo stretchy="false">)</mo><mo>=</mo><mstyle><mrow><munderover><mo>∫</mo><mn>0</mn><mi>T</mi></munderover><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mi>d</mi><mi>t</mi></mrow></mrow></mstyle><mo>*</mo><mi>B</mi></mrow></mtd></mtr></mtable></mrow></semantics></math>

(22)

**近似离散化**：

<math display="block"><semantics><mrow><mi>G</mi><mo stretchy="false">(</mo><mi>T</mi><mo stretchy="false">)</mo><mo>=</mo><mi>I</mi><mo>+</mo><mi>T</mi><mo>*</mo><mi>A</mi><mo>,</mo><mi>H</mi><mo stretchy="false">(</mo><mi>T</mi><mo stretchy="false">)</mo><mo>=</mo><mi>T</mi><mo>*</mo><mi>B</mi></mrow></semantics></math>

(23)

## Controllability and observability · 线性控制系统的能控性和能观性

**能控性**：<math><semantics><mo>∃</mo></semantics></math>一个分段连续的输入<math><semantics><mrow><mi>u</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>，能在有限时间区间<math><semantics><mrow><mo stretchy="false">[</mo><msub><mi>t</mi><mn>0</mn></msub><mo>,</mo><msub><mi>t</mi><mi>f</mi></msub><mo stretchy="false">]</mo></mrow></semantics></math>内，使系统由某初始状态<math><semantics><mrow><mi>x</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math>转移至<math><semantics><mo>∀</mo></semantics></math>指定终态<math><semantics><mrow><mi>x</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mi>f</mi></msub><mo stretchy="false">)</mo></mrow></semantics></math>，则状态<math><semantics><mrow><mi>x</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math>能控；

**系统能控充要条件**：

 1.特征值互异：<math><semantics><mrow><msup><mi>T</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>B</mi></mrow></semantics></math>
各行不全为0；

 特征值相同部分：约旦块最后一行相应<math><semantics><mrow><msup><mi>T</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>B</mi></mrow></semantics></math>
行不全为0；

 2.<math><semantics><mrow><msub><mi>W</mi><mrow><mi>u</mi><mi>x</mi></mrow></msub><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo></mrow></semantics></math>无零极点重合现象；

 3.能控性矩阵<math><semantics><mrow><mi>M</mi><mo>=</mo><mo stretchy="false">[</mo><mi>B</mi><mtext></mtext><mi>A</mi><mi>B</mi><mtext></mtext><mo>…</mo><mtext></mtext><msup><mi>A</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>B</mi><mo stretchy="false">]</mo></mrow></semantics></math>秩为<math><semantics><mi>n</mi></semantics></math>；

**能观性**：对<math><semantics><mo>∀</mo></semantics></math>
给定输入<math><semantics><mi>u</mi></semantics></math>
，在有限观测时间，使根据<math><semantics><mrow><mo stretchy="false">[</mo><msub><mi>t</mi><mn>0</mn></msub><mo>,</mo><msub><mi>t</mi><mi>f</mi></msub><mo stretchy="false">]</mo></mrow></semantics></math>的<math><semantics><mrow><mi>y</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>可唯一地确定<math><semantics><mrow><mi>x</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math>，则状态<math><semantics><mrow><mi>x</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math>可观测；

**系统能观的充要条件**：

 1.<math><semantics><mrow><mi>A</mi><mo>∼</mo><mi>Λ</mi></mrow></semantics></math>：<math><semantics><mi>C</mi></semantics></math>中无全为0的列；

 <math><semantics><mrow><mi>A</mi><mo>∼</mo><mi>J</mi></mrow></semantics></math>：每个约旦块开头的一列元素不为0；

 2.能观性矩阵<math><semantics><mrow><mi>N</mi><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mi>C</mi></mtd></mtr><mtr><mtd><mrow><mi>C</mi><mi>A</mi></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><mi>C</mi><msup><mi>A</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>
秩为<math><semantics><mi>n</mi></semantics></math>

**时变系统能控充要条件**：

 Gram矩阵<math><semantics><mrow><msub><mi>W</mi><mi>C</mi></msub><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>,</mo><msub><mi>t</mi><mi>f</mi></msub><mo stretchy="false">)</mo><mo>=</mo><mstyle><mrow><munderover><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mrow><msub><mi>t</mi><mi>f</mi></msub></mrow></munderover><mrow><mi>Φ</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mrow></mstyle><mi>B</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><msup><mi>B</mi><mi>T</mi></msup><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><msup><mi>Φ</mi><mi>T</mi></msup><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mi>d</mi><mi>t</mi></mrow></semantics></math>
非奇异

**时变系统能控必要条件**：

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>B</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>B</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>,</mo><msub><mi>B</mi><mi>i</mi></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mo>−</mo><mi>A</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>*</mo><msub><mi>B</mi><mi>i</mi></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>+</mo><mover><mrow><msub><mi>B</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow><mo>·</mo></mover><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>Q</mi><mi>C</mi></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mo stretchy="false">[</mo><msub><mi>B</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mtext></mtext><msub><mi>B</mi><mn>2</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mtext></mtext><mo>⋯</mo><mtext></mtext><msub><mi>B</mi><mi>n</mi></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow></mtd></mtr><mtr><mtd><mrow><mo>∃</mo><msub><mi>t</mi><mi>f</mi></msub><mo>&gt;</mo><mn>0</mn><mo>,</mo><mi>r</mi><mi>a</mi><mi>n</mi><mi>k</mi><msub><mi>Q</mi><mi>C</mi></msub><mo stretchy="false">(</mo><msub><mi>t</mi><mi>f</mi></msub><mo stretchy="false">)</mo><mo>=</mo><mi>n</mi></mrow></mtd></mtr></mtable></mrow></semantics></math>

(24)

**时变系统能观充要条件**：

 Gram矩阵<math><semantics><mrow><msub><mi>W</mi><mi>O</mi></msub><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>,</mo><msub><mi>t</mi><mi>f</mi></msub><mo stretchy="false">)</mo><mo>=</mo><mstyle><mrow><munderover><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mrow><msub><mi>t</mi><mi>f</mi></msub></mrow></munderover><mrow><msup><mi>Φ</mi><mi>T</mi></msup><mo stretchy="false">(</mo><mi>t</mi><mo>,</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo></mrow></mrow></mstyle><mo>*</mo><msup><mi>C</mi><mi>T</mi></msup><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mi>C</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>*</mo><mi>Φ</mi><mo stretchy="false">(</mo><mi>t</mi><mo>,</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mi>d</mi><mi>t</mi></mrow></semantics></math>非奇异；

**时变系统能观必要条件**：

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mi>C</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mi>C</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>,</mo><msub><mi>C</mi><mi>i</mi></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><msub><mi>C</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mi>A</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>+</mo><mover><mrow><msub><mi>C</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow><mo>·</mo></mover><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mrow><mi>R</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>C</mi><mn>1</mn></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mi>C</mi><mi>n</mi></msub><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></mtd></mtr><mtr><mtd><mrow><mo>∃</mo><msub><mi>t</mi><mi>f</mi></msub><mo>&gt;</mo><mn>0</mn><mo>,</mo><mtext></mtext><mi>r</mi><mi>a</mi><mi>n</mi><mi>k</mi><mi>R</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mi>f</mi></msub><mo stretchy="false">)</mo><mo>&gt;</mo><mi>n</mi></mrow></mtd></mtr></mtable></mrow></semantics></math>

(25)

**对偶系统**：满足<math><semantics><mrow><msub><mi>A</mi><mn>2</mn></msub><mo>=</mo><msubsup><mi>A</mi><mn>1</mn><mi>T</mi></msubsup><mo>,</mo><mtext></mtext><msub><mi>B</mi><mn>2</mn></msub><mo>=</mo><msubsup><mi>C</mi><mn>1</mn><mi>T</mi></msubsup><mo>,</mo><mtext></mtext><msub><mi>C</mi><mn>2</mn></msub><mo>=</mo><msubsup><mi>B</mi><mn>1</mn><mi>T</mi></msubsup></mrow></semantics></math>
的两系统；

 **性质**：传递函数矩阵互为转置，特征方程相同；

**对偶原理**：两对偶系统，其中一系统的能控性与另一系统能观性等价；

**能控标准型变换**：

 **能控标准1型**：

<math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>C</mi><mn>1</mn></mrow></msub><mo>=</mo><mo stretchy="false">[</mo><msup><mi>A</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>B</mi><mtext></mtext><mo>⋯</mo><mtext></mtext><mi>A</mi><mi>B</mi><mtext></mtext><mi>B</mi><mo stretchy="false">]</mo><mo>*</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd><mtd><mn>1</mn></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>a</mi><mn>2</mn></msub></mrow></mtd><mtd><mrow><msub><mi>a</mi><mn>3</mn></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mn>1</mn></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>a</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow><msub><mi>a</mi><mn>2</mn></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd><mtd><mn>1</mn></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(26)

**能控标准2型**：

<math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>C</mi><mn>2</mn></mrow></msub><mo>=</mo><mi>M</mi></mrow></semantics></math>

(27)

**能观标准型变换**：

 **能观标准1型**：

<math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>O</mi><mn>1</mn></mrow></msub><mo>=</mo><mi>N</mi></mrow></semantics></math>

(28)

**能观标准2型**：

<math display="block"><semantics><mrow><msub><mi>T</mi><mrow><mi>O</mi><mn>2</mn></mrow></msub><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mrow><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msub><mi>a</mi><mn>2</mn></msub></mrow></mtd><mtd><mrow><msub><mi>a</mi><mn>1</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mn>1</mn></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msub><mi>a</mi><mn>3</mn></msub></mrow></mtd><mtd><mrow><msub><mi>a</mi><mn>2</mn></msub></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mo>⋮</mo></mtd><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mn>1</mn></mtd><mtd><mrow><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mn>1</mn></mtd></mtr></mtable></mrow></mfenced><mo>*</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><mi>C</mi><msup><mi>A</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup></mrow></mtd></mtr><mtr><mtd><mrow><mi>C</mi><msup><mi>A</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msup></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><mi>C</mi><mi>A</mi></mrow></mtd></mtr><mtr><mtd><mi>C</mi></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(29)

**能控性分解**：<math><semantics><mrow><msub><mi>R</mi><mi>C</mi></msub><mo>=</mo><mfenced close="]" open="["><mrow><msub><mi>R</mi><mn>1</mn></msub><mtext></mtext><msub><mi>R</mi><mn>2</mn></msub><mtext></mtext><mo>⋯</mo><mtext></mtext><msub><mi>R</mi><mi>n</mi></msub></mrow></mfenced></mrow></semantics></math>，前<math><semantics><mrow><msub><mi>n</mi><mn>1</mn></msub></mrow></semantics></math>个列为<math><semantics><mi>M</mi></semantics></math>中线性无关的列，后<math><semantics><mrow><mo stretchy="false">(</mo><mi>n</mi><mo>−</mo><msub><mi>n</mi><mn>1</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math>列在保证线性无关时任意选取；

**能观性分解**：<math><semantics><mrow><msubsup><mi>R</mi><mi>O</mi><mrow><mo>−</mo><mn>1</mn></mrow></msubsup><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msubsup><mi>R</mi><mn>1</mn><mo>'</mo></msubsup></mrow></mtd></mtr><mtr><mtd><mrow><msubsup><mi>R</mi><mn>2</mn><mo>'</mo></msubsup></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msubsup><mi>R</mi><mi>n</mi><mo>'</mo></msubsup></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>，前<math><semantics><mrow><msub><mi>n</mi><mn>1</mn></msub></mrow></semantics></math>个行为<math><semantics><mi>N</mi></semantics></math>中线性无关的行，后<math><semantics><mrow><mo stretchy="false">(</mo><mi>n</mi><mo>−</mo><msub><mi>n</mi><mn>1</mn></msub><mo stretchy="false">)</mo></mrow></semantics></math>行在保证线性无关时任意选取；

**能控能观性分解**：

 1.对系统按能控性分解，取状态变换阵；

 2.对能控、不能控子系统分别按能观性进行分解；

对传递函数为<math><semantics><mrow><mi>W</mi><mo stretchy="false">(</mo><mi>s</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><msub><mi>β</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>s</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><msub><mi>β</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msub><msup><mi>s</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msup><mo>+</mo><mo>⋯</mo><mo>+</mo><msub><mi>β</mi><mn>1</mn></msub><mi>s</mi><mo>+</mo><msub><mi>β</mi><mn>0</mn></msub></mrow><mrow><msup><mi>s</mi><mi>n</mi></msup><mo>+</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msup><mi>s</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msup><mo>+</mo><mo>⋯</mo><mo>+</mo><msub><mi>a</mi><mn>1</mn></msub><mi>s</mi><mo>+</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></mfrac></mrow></semantics></math>
的系统：

**能控标准型实现**：

<math display="block"><semantics><mrow><msub><mi>A</mi><mi>C</mi></msub><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>I</mi><mi>r</mi></msub></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>I</mi><mi>r</mi></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>0</mn></msub><msub><mi>I</mi><mi>r</mi></msub></mrow></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>1</mn></msub><msub><mi>I</mi><mi>r</mi></msub></mrow></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>2</mn></msub><msub><mi>I</mi><mi>r</mi></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msub><mi>I</mi><mi>r</mi></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><msub><mi>B</mi><mi>C</mi></msub><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mn>0</mn><mi>r</mi></msub></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mn>0</mn><mi>r</mi></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>I</mi><mi>r</mi></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><msub><mi>C</mi><mi>C</mi></msub><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>β</mi><mn>0</mn></msub></mrow></mtd><mtd><mrow><msub><mi>β</mi><mn>1</mn></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msub><mi>β</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(30)

**能观标准型实现**：

<math display="block"><semantics><mrow><msub><mi>A</mi><mi>C</mi></msub><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>0</mn></msub><msub><mi>I</mi><mi>m</mi></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>I</mi><mi>m</mi></msub></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>1</mn></msub><msub><mi>I</mi><mi>m</mi></msub></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>I</mi><mi>m</mi></msub></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mn>2</mn></msub><msub><mi>I</mi><mi>m</mi></msub></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>I</mi><mi>m</mi></msub></mrow></mtd><mtd><mrow><mo>−</mo><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><msub><mi>I</mi><mi>m</mi></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><msub><mi>B</mi><mi>C</mi></msub><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>β</mi><mn>0</mn></msub></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mi>β</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msub></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>β</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><msub><mi>C</mi><mi>C</mi></msub><mo>=</mo><mfenced close="]" open="["><mrow><msub><mn>0</mn><mi>m</mi></msub><mtext></mtext><msub><mn>0</mn><mi>m</mi></msub><mtext></mtext><msub><mn>0</mn><mi>m</mi></msub><mo>⋯</mo><mtext></mtext><msub><mi>I</mi><mi>m</mi></msub></mrow></mfenced></mrow></semantics></math>

(31)

**传递函数实现为最小实现的充要条件**：<math><semantics><mrow><mi>Σ</mi><mo stretchy="false">(</mo><mi>A</mi><mo>,</mo><mi>B</mi><mo>,</mo><mi>C</mi><mo stretchy="false">)</mo></mrow></semantics></math>能控能观；

## Stability and Lyapunov methods · 稳定性与李雅普诺夫方法

**李雅普诺夫稳定性**：对<math><semantics><mrow><mo>∀</mo><mi>ε</mi><mo>&gt;</mo><mn>0</mn><mo>,</mo><mtext></mtext><mo>∃</mo><mi>δ</mi><mo stretchy="false">(</mo><mi>ε</mi><mo>,</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mo>&gt;</mo><mn>0</mn><mo>,</mo><mtext></mtext><msub><mi>x</mi><mn>0</mn></msub><mo>∈</mo><mi>U</mi><mo stretchy="false">(</mo><msub><mi>x</mi><mi>e</mi></msub><mo>;</mo><mi>δ</mi><mo stretchy="false">)</mo></mrow></semantics></math>时，<math><semantics><mrow><mi>Φ</mi><mo stretchy="false">(</mo><mi>t</mi><mo>;</mo><msub><mi>x</mi><mn>0</mn></msub><mo>,</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mo>∈</mo><mi>U</mi><mo stretchy="false">(</mo><msub><mi>x</mi><mi>e</mi></msub><mo>;</mo><mi>ε</mi><mo stretchy="false">)</mo><mo>,</mo><mi>t</mi><mo>≥</mo><msub><mi>t</mi><mn>0</mn></msub></mrow></semantics></math>，则系统李雅普诺夫稳定；

**李雅普诺夫一致稳定**：<math><semantics><mi>δ</mi></semantics></math>不依赖于<math><semantics><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow></semantics></math>；

**渐近稳定**：系统李雅普诺夫稳定，且<math><semantics><mrow><munder><mrow><mi>lim</mi></mrow><mrow><mi>t</mi><mo>→</mo><mi>∞</mi></mrow></munder><mi>x</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mn>0</mn></mrow></semantics></math>；

**输出稳定**：系统由有界输入引起的输出有界；

**非线性系统稳定性判别**：

 <math><semantics><mrow><mi>Δ</mi><mover><mi>x</mi><mo>·</mo></mover><mo>=</mo><msub><mrow><mfenced close="|" open=""><mrow><mfrac><mrow><mo>∂</mo><mi>f</mi></mrow><mrow><mo>∂</mo><mi>x</mi></mrow></mfrac></mrow></mfenced></mrow><mrow><mi>x</mi><mo>=</mo><msub><mi>x</mi><mi>e</mi></msub></mrow></msub><mi>Δ</mi><mi>x</mi></mrow></semantics></math>

 1.Jacobi矩阵所有特征值有负实部：系统在<math><semantics><mrow><msub><mi>x</mi><mi>e</mi></msub></mrow></semantics></math>渐近稳定；

 2.Jacobi矩阵至少一个特征值有正实部：<math><semantics><mrow><msub><mi>x</mi><mi>e</mi></msub></mrow></semantics></math>不稳定；

 3.Jacobi矩阵至少一个特征值实部为0：临界情况；

**希尔维斯特判据**：对<math><semantics><mrow><mi>P</mi><mo>=</mo><msup><mi>P</mi><mi>T</mi></msup></mrow></semantics></math>：

 1.<math><semantics><mrow><msub><mi>Δ</mi><mi>i</mi></msub><mo>&gt;</mo><mn>0</mn><mo>,</mo><mi>P</mi></mrow></semantics></math>正定；

 2.<math><semantics><mrow><msub><mi>Δ</mi><mi>i</mi></msub><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><mo>&gt;</mo><mn>0</mn><mo>,</mo><mi>i</mi><mo>=</mo><mn>2</mn><mi>k</mi></mrow></mtd></mtr><mtr><mtd><mrow><mo>&lt;</mo><mn>0</mn><mo>,</mo><mi>i</mi><mo>=</mo><mn>2</mn><mi>k</mi><mo>+</mo><mn>1</mn></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><mi>P</mi></mrow></semantics></math>负定；

 3.<math><semantics><mrow><msub><mi>Δ</mi><mi>i</mi></msub><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><mo>≥</mo><mn>0</mn><mo>,</mo><mi>i</mi><mo>≠</mo><mi>n</mi></mrow></mtd></mtr><mtr><mtd><mrow><mo>=</mo><mn>0</mn><mo>,</mo><mi>i</mi><mo>=</mo><mi>n</mi></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><mi>P</mi></mrow></semantics></math>半正定；

 4.<math><semantics><mrow><msub><mi>Δ</mi><mi>i</mi></msub><mfenced close="" open="{"><mrow><mtable><mtr><mtd><mrow><mo>≥</mo><mn>0</mn><mo>,</mo><mi>i</mi><mo>=</mo><mn>2</mn><mi>k</mi></mrow></mtd></mtr><mtr><mtd><mrow><mo>≤</mo><mn>0</mn><mo>,</mo><mi>i</mi><mo>=</mo><mn>2</mn><mi>k</mi><mo>+</mo><mn>1</mn></mrow></mtd></mtr><mtr><mtd><mrow><mo>=</mo><mn>0</mn><mo>,</mo><mi>i</mi><mo>=</mo><mi>n</mi></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><mi>P</mi></mrow></semantics></math>半负定；

**李雅普诺夫第二法**：对正定标量函数<math><semantics><mrow><mi>V</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>,</mo><mo stretchy="false">(</mo><mi>V</mi><mo stretchy="false">(</mo><mn>0</mn><mo stretchy="false">)</mo><mo>=</mo><mn>0</mn><mo stretchy="false">)</mo></mrow></semantics></math>

 **稳定判据**：<math><semantics><mrow><mover><mi>V</mi><mo>·</mo></mover><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow></semantics></math>半负定；

 **渐近稳定判据**：<math><semantics><mrow><mover><mi>V</mi><mo>·</mo></mover><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow></semantics></math>负定，或<math><semantics><mrow><mover><mi>V</mi><mo>·</mo></mover><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow></semantics></math>半负定，且对<math><semantics><mrow><mo>∀</mo><mi>x</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mn>0</mn></msub><mo stretchy="false">)</mo><mo>≠</mo><mn>0</mn></mrow></semantics></math>，<math><semantics><mrow><mover><mi>V</mi><mo>·</mo></mover><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow></semantics></math>不恒为0；

 **大范围渐近稳定判据**：渐近稳定，且<math><semantics><mrow><munder><mrow><mi>lim</mi></mrow><mrow><mfenced close="‖" open="‖"><mi>x</mi></mfenced><mo>→</mo><mi>∞</mi></mrow></munder><mi>V</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mi>∞</mi></mrow></semantics></math>

**线性定常系统渐近稳定判据**：

 <math><semantics><mrow><msub><mi>x</mi><mi>e</mi></msub></mrow></semantics></math>为大范围渐近稳定点的充分必要条件：<math><semantics><mi>A</mi></semantics></math>的特征根具有负实部/存在对称矩阵<math><semantics><mi>P</mi></semantics></math>，<math><semantics><mrow><msup><mi>A</mi><mi>T</mi></msup><mi>P</mi><mo>+</mo><mi>P</mi><mi>A</mi><mo>&lt;</mo><mn>0</mn></mrow></semantics></math>

**李雅普诺夫方程**：对<math><semantics><mo>∀</mo></semantics></math>正定实对称矩阵<math><semantics><mi>Q</mi></semantics></math>，若存在正定实对称阵<math><semantics><mi>P</mi></semantics></math>，<math><semantics><mrow><msup><mi>A</mi><mi>T</mi></msup><mi>P</mi><mo>+</mo><mi>P</mi><mi>A</mi><mo>=</mo><mo>−</mo><mi>Q</mi></mrow></semantics></math>，可取<math><semantics><mrow><mi>V</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mi>x</mi><mi>T</mi></msup><mi>P</mi><mi>x</mi></mrow></semantics></math>；（常取Q=I）

**线性时变系统在<math><semantics><mrow><msub><mi>x</mi><mi>e</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>大范围渐近稳定充要条件**：对<math><semantics><mo>∀</mo></semantics></math>对称正定阵<math><semantics><mrow><mi>Q</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>，<math><semantics><mo>∃</mo></semantics></math>对称正定阵<math><semantics><mrow><mi>P</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>，

<math display="block"><semantics><mrow><mover><mi>P</mi><mo>·</mo></mover><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><mo>−</mo><msup><mi>A</mi><mi>T</mi></msup><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mi>P</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>−</mo><mi>P</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mi>A</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>−</mo><mi>Q</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>

(32)

 系统李雅普诺夫函数：<math><semantics><mrow><mi>V</mi><mo stretchy="false">(</mo><mi>x</mi><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mi>x</mi><mi>T</mi></msup><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mi>P</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mi>x</mi><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo></mrow></semantics></math>

**定常离散系统在<math><semantics><mrow><msub><mi>x</mi><mi>e</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>渐近稳定充要条件**：

 1.G的特征根在单位开圆盘内；

 2.对<math><semantics><mo>∀</mo></semantics></math>正定实对称矩阵<math><semantics><mi>Q</mi></semantics></math>，若存在正定实对称阵<math><semantics><mi>P</mi></semantics></math>，有

<math display="block"><semantics><mrow><msup><mi>G</mi><mi>T</mi></msup><mi>P</mi><mi>G</mi><mo>−</mo><mi>P</mi><mo>=</mo><mi>Q</mi></mrow></semantics></math>

(33)

 李雅普诺夫函数可取为<math><semantics><mrow><mi>V</mi><mo stretchy="false">[</mo><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>=</mo><msup><mi>x</mi><mi>T</mi></msup><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mi>P</mi><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></semantics></math>

**时变离散系统渐近稳定充要条件**：

 对<math><semantics><mo>∀</mo></semantics></math>正定实对称矩阵<math><semantics><mrow><mi>Q</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></semantics></math>，<math><semantics><mo>∃</mo></semantics></math>正定实对称矩阵<math><semantics><mrow><mi>P</mi><mo stretchy="false">(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo stretchy="false">)</mo></mrow></semantics></math>，有

<math display="block"><semantics><mrow><msup><mi>G</mi><mi>T</mi></msup><mo stretchy="false">(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo>,</mo><mi>k</mi><mo stretchy="false">)</mo><mi>P</mi><mo stretchy="false">(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo stretchy="false">)</mo><mi>G</mi><mo stretchy="false">(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo>,</mo><mi>k</mi><mo stretchy="false">)</mo><mo>−</mo><mi>P</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>=</mo><mo>−</mo><mi>Q</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></semantics></math>

(34)

 李雅普诺夫函数可取为<math><semantics><mrow><mi>V</mi><mo stretchy="false">[</mo><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>,</mo><mi>k</mi><mo stretchy="false">]</mo><mo>=</mo><msup><mi>x</mi><mi>T</mi></msup><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mi>P</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo></mrow></semantics></math>

**克拉索夫斯基法**：

 系统在原点渐近稳定充分条件：<math><semantics><mo>∀</mo></semantics></math>正定实对称矩阵<math><semantics><mi>P</mi></semantics></math>，<math><semantics><mrow><mi>Q</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mo>−</mo><mo stretchy="false">[</mo><msup><mi>J</mi><mi>T</mi></msup><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mi>P</mi><mo>+</mo><mi>P</mi><mi>J</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow></semantics></math>正定，<math><semantics><mrow><mi>V</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mrow><mover><mi>x</mi><mo>·</mo></mover></mrow><mi>T</mi></msup><mi>P</mi><mover><mi>x</mi><mo>·</mo></mover></mrow></semantics></math>为系统一个李雅普诺夫函数；（<math><semantics><mrow><mi>P</mi><mo>=</mo><mi>I</mi></mrow></semantics></math>
时，为克拉索夫斯基表达式）

**变量梯度法**：

 1.设<math><semantics><mrow><mo>∇</mo><mi>V</mi><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>a</mi><mrow><mn>11</mn></mrow></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msub><mi>a</mi><mrow><mn>1</mn><mi>n</mi></mrow></msub></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd><mtd><mrow></mrow></mtd><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mi>a</mi><mrow><mi>n</mi><mn>1</mn></mrow></msub></mrow></mtd><mtd><mo>…</mo></mtd><mtd><mrow><msub><mi>a</mi><mrow><mi>n</mi><mi>n</mi></mrow></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mo>*</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>x</mi><mn>1</mn></msub></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mi>x</mi><mi>n</mi></msub></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

 2.取<math><semantics><mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></semantics></math>，使<math><semantics><mrow><mover><mi>V</mi><mo>·</mo></mover><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow></semantics></math>负定，同时旋度方程

<math display="block"><semantics><mrow><mfrac><mrow><mo>∂</mo><mo>∇</mo><msub><mi>V</mi><mi>i</mi></msub></mrow><mrow><mo>∂</mo><msub><mi>x</mi><mi>j</mi></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><mo>∂</mo><mo>∇</mo><msub><mi>V</mi><mi>j</mi></msub></mrow><mrow><mo>∂</mo><msub><mi>x</mi><mi>i</mi></msub></mrow></mfrac></mrow></semantics></math>

(35)

 满足，<math><semantics><mrow><mover><mi>V</mi><mo>·</mo></mover><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><msup><mrow><mo stretchy="false">(</mo><mo>∇</mo><mi>V</mi><mo stretchy="false">)</mo></mrow><mi>T</mi></msup><mover><mi>x</mi><mo>·</mo></mover></mrow></semantics></math>；

 3.积分，<math><semantics><mrow><mi>V</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mstyle><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mrow><mstyle><mrow><munderover><mo>∫</mo><mn>0</mn><mrow><msub><mi>x</mi><mi>i</mi></msub><mo stretchy="false">(</mo><msub><mi>x</mi><mi>j</mi></msub><mo>=</mo><mn>0</mn><mo stretchy="false">)</mo></mrow></munderover><mrow><mo>∇</mo><msub><mi>V</mi><mi>i</mi></msub><mi>d</mi><msub><mi>x</mi><mi>i</mi></msub></mrow></mrow></mstyle></mrow></mstyle></mrow></semantics></math>；

 4.校核<math><semantics><mrow><mi>V</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow></semantics></math>
为正定的渐近稳定范围；

## Linear time-invariant system design · 线性定常系统的综合

**状态反馈**：<math><semantics><mrow><mi>u</mi><mo>=</mo><mi>K</mi><mi>x</mi><mo>+</mo><mi>v</mi></mrow></semantics></math>

 <math><semantics><mrow><msub><mi>Σ</mi><mi>K</mi></msub><mo stretchy="false">[</mo><mo stretchy="false">(</mo><mi>A</mi><mo>+</mo><mi>B</mi><mi>K</mi><mo stretchy="false">)</mo><mo>,</mo><mi>B</mi><mo>,</mo><mi>C</mi><mo stretchy="false">]</mo></mrow></semantics></math>

 不改变系统能控性，不一定不改变能观性；

**输出反馈**：<math><semantics><mrow><mi>u</mi><mo>=</mo><mi>H</mi><mi>y</mi><mo>+</mo><mi>v</mi></mrow></semantics></math>

 <math><semantics><mrow><msub><mi>Σ</mi><mi>H</mi></msub><mo stretchy="false">[</mo><mo stretchy="false">(</mo><mi>A</mi><mo>+</mo><mi>B</mi><mi>H</mi><mi>C</mi><mo stretchy="false">)</mo><mo>,</mo><mi>B</mi><mo>,</mo><mi>C</mi><mo stretchy="false">]</mo></mrow></semantics></math>

 不改变系统能控能观性；

**输出到<math><semantics><mi>x</mi></semantics></math>反馈**：<math><semantics><mrow><mover><mi>x</mi><mo>·</mo></mover><mo>=</mo><mi>A</mi><mi>x</mi><mo>+</mo><mi>B</mi><mi>u</mi><mo>+</mo><mi>G</mi><mi>y</mi></mrow></semantics></math>

 <math><semantics><mrow><msub><mi>Σ</mi><mi>G</mi></msub><mo stretchy="false">[</mo><mo stretchy="false">(</mo><mi>A</mi><mo>+</mo><mi>G</mi><mi>C</mi><mo stretchy="false">)</mo><mo>,</mo><mi>B</mi><mo>,</mo><mi>C</mi><mo stretchy="false">]</mo></mrow></semantics></math>

**极点配置**：

**状态反馈任意配置极点的充要条件**：系统完全能控；

**完全能控系统通过带动态补偿器的输出反馈实现任意配置极点的充要条件**：

 1.系统完全能观；

 2.动态补偿器阶数为（n-1）；

**输出到<math><semantics><mrow><mover><mi>x</mi><mo>·</mo></mover></mrow></semantics></math>任意配置极点的充要条件**：系统完全能观；

**系统镇定**：

**状态反馈能使系统镇定的充要条件**：不能控子系统渐近稳定；

**输出反馈能使系统镇定的充要条件**：系统能控能观子系统极点可任意配置，且其余子系统渐近稳定；

**输出至<math><semantics><mrow><mover><mi>x</mi><mo>·</mo></mover></mrow></semantics></math>反馈能使系统镇定的充要条件**：系统不能观子系统渐近稳定；

**系统解耦**：

 **前馈补偿器解耦**：增加系统维数；

 **状态反馈解耦**：

  <math><semantics><mrow><msub><mi>d</mi><mi>i</mi></msub></mrow></semantics></math>：满足<math><semantics><mrow><msub><mi>c</mi><mi>i</mi></msub><msup><mi>A</mi><mi>l</mi></msup><mi>B</mi><mo>≠</mo><mn>0</mn></mrow></semantics></math>的最小整数<math><semantics><mi>l</mi></semantics></math>；

<math display="block"><semantics><mrow><mi>D</mi><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>c</mi><mn>1</mn></msub><msup><mi>A</mi><mrow><msub><mi>d</mi><mn>1</mn></msub></mrow></msup></mrow></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mrow><msub><mi>c</mi><mi>m</mi></msub><msup><mi>A</mi><mrow><msub><mi>d</mi><mi>m</mi></msub></mrow></msup></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><mi>E</mi><mo>=</mo><mi>D</mi><mi>B</mi><mo>,</mo><mi>L</mi><mo>=</mo><mi>D</mi><mi>A</mi></mrow></semantics></math>

(36)

 系统采用状态反馈可解耦的充要条件：<math><semantics><mrow><mi>det</mi><mi>E</mi><mo>≠</mo><mn>0</mn></mrow></semantics></math>

 **积分型解耦系统**：若<math><semantics><mrow><mi>Σ</mi><mo stretchy="false">(</mo><mi>A</mi><mo>,</mo><mi>B</mi><mo>,</mo><mi>C</mi><mo stretchy="false">)</mo></mrow></semantics></math>状态反馈能解耦，则系统

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mover><mi>x</mi><mo>·</mo></mover><mo>=</mo><mo stretchy="false">(</mo><mi>A</mi><mo>+</mo><mi>B</mi><mi>K</mi><mo stretchy="false">)</mo><mi>x</mi><mo>+</mo><mi>B</mi><mi>F</mi><mi>v</mi></mrow></mtd></mtr><mtr><mtd><mrow><mi>y</mi><mo>=</mo><mi>C</mi><mi>x</mi></mrow></mtd></mtr></mtable></mrow></semantics></math>

(37)

 为一积分型解耦系统，状态反馈矩阵<math><semantics><mrow><mi>K</mi><mo>=</mo><mo>−</mo><msup><mi>E</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>L</mi></mrow></semantics></math>，输入变换矩阵<math><semantics><mrow><mi>F</mi><mo>=</mo><msup><mi>E</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow></semantics></math>

 **能解耦标准型**：

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mover><mi>A</mi><mo stretchy="true">^</mo></mover><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>A</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>A</mi><mi>m</mi></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><mover><mi>B</mi><mo stretchy="true">^</mo></mover><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>b</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>b</mi><mi>m</mi></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><mover><mi>C</mi><mo stretchy="true">^</mo></mover><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>C</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>C</mi><mi>m</mi></msub></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></mtd></mtr><mtr><mtd><mrow><msub><mi>A</mi><mi>i</mi></msub><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>I</mi><mrow><mi>d</mi><mi>i</mi></mrow></msub></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><msub><mi>B</mi><mi>i</mi></msub><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>⋮</mo></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><msub><mi>C</mi><mi>i</mi></msub><mo>=</mo><mfenced close="]" open="["><mrow><mn>1</mn><mtext></mtext><mn>0</mn><mtext></mtext><mo>⋯</mo><mtext></mtext><mn>0</mn></mrow></mfenced></mrow></mtd></mtr></mtable></mrow></semantics></math>

(38)

**状态反馈使系统解耦并任意配置极点的充要条件**：

<math display="block"><semantics><mrow><mover><mi>K</mi><mo stretchy="true">^</mo></mover><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>k</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>k</mi><mi>m</mi></msub></mrow></mtd></mtr></mtable></mrow></mfenced><mo>,</mo><mover><mi>F</mi><mo stretchy="true">^</mo></mover><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>f</mi><mn>1</mn></msub></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mo>⋱</mo></mtd><mtd><mrow></mrow></mtd></mtr><mtr><mtd><mrow></mrow></mtd><mtd><mrow></mrow></mtd><mtd><mrow><msub><mi>f</mi><mi>m</mi></msub></mrow></mtd></mtr></mtable></mrow></mfenced></mrow></semantics></math>

(39)

**全状态观测器**：<math><semantics><mrow><mover><mi>Σ</mi><mo stretchy="true">^</mo></mover></mrow></semantics></math>以<math><semantics><mrow><msub><mi>Σ</mi><mn>0</mn></msub></mrow></semantics></math>的输入、输出作为输入量，产生<math><semantics><mrow><mover><mi>x</mi><mo stretchy="true">^</mo></mover></mrow></semantics></math>，满足<math><semantics><mrow><munder><mrow><mi>lim</mi></mrow><mrow><mi>t</mi><mo>→</mo><mi>∞</mi></mrow></munder><mfenced close="|" open="|"><mrow><mi>x</mi><mo>−</mo><mover><mi>x</mi><mo stretchy="true">^</mo></mover></mrow></mfenced><mo>=</mo><mn>0</mn></mrow></semantics></math>，则<math><semantics><mrow><mover><mi>Σ</mi><mo stretchy="true">^</mo></mover></mrow></semantics></math>为状态观测器；

 **状态观测器存在的充要条件**：原系统不能观子系统渐近稳定；

 **全状态观测器方程**：

<math display="block"><semantics><mrow><mover><mrow><mover><mi>x</mi><mo stretchy="true">^</mo></mover></mrow><mo>·</mo></mover><mo>=</mo><mo stretchy="false">(</mo><mi>A</mi><mo>−</mo><mi>G</mi><mi>C</mi><mo stretchy="false">)</mo><mover><mi>x</mi><mo stretchy="true">^</mo></mover><mo>+</mo><mi>G</mi><mi>y</mi><mo>+</mo><mi>B</mi><mi>u</mi></mrow></semantics></math>

(40)

**降维观测器设计**：

 1.判断系统能观性，计算rankC；

 2.作变换<math><semantics><mrow><mi>x</mi><mo>=</mo><mi>T</mi><mover><mi>x</mi><mo stretchy="true">¯</mo></mover></mrow></semantics></math>，其中

<math display="block"><semantics><mrow><mi>T</mi><mo>=</mo><msup><mrow><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><msub><mi>C</mi><mn>0</mn></msub></mrow></mtd></mtr><mtr><mtd><mi>C</mi></mtd></mtr></mtable></mrow></mfenced></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow></semantics></math>

(41)

 <math><semantics><mrow><msub><mi>C</mi><mn>0</mn></msub></mrow></semantics></math>为任意保证变换阵非奇异的矩阵；

 3.将<math><semantics><mrow><mo stretchy="false">(</mo><mover><mrow><msub><mi>A</mi><mrow><mn>11</mn></mrow></msub></mrow><mo stretchy="true">¯</mo></mover><mo>−</mo><mover><mi>G</mi><mo stretchy="true">¯</mo></mover><mo>*</mo><mover><mrow><msub><mi>A</mi><mrow><mn>21</mn></mrow></msub></mrow><mo stretchy="true">¯</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>的特征值按期望配置；

 4.观测器方程

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mover><mrow><mover><mrow><mover><mi>w</mi><mo stretchy="true">¯</mo></mover></mrow><mo stretchy="true">^</mo></mover></mrow><mo>·</mo></mover><mo>=</mo><mo stretchy="false">(</mo><mover><mrow><msub><mi>A</mi><mrow><mn>11</mn></mrow></msub></mrow><mo stretchy="true">¯</mo></mover><mo>−</mo><mover><mi>G</mi><mo stretchy="true">¯</mo></mover><mo>*</mo><mover><mrow><msub><mi>A</mi><mrow><mn>21</mn></mrow></msub></mrow><mo stretchy="true">¯</mo></mover><mo stretchy="false">)</mo><mover><mrow><mover><mrow><msub><mi>x</mi><mn>1</mn></msub></mrow><mo stretchy="true">¯</mo></mover></mrow><mo stretchy="true">^</mo></mover><mo>+</mo><mo stretchy="false">(</mo><mover><mrow><msub><mi>A</mi><mrow><mn>12</mn></mrow></msub></mrow><mo stretchy="true">¯</mo></mover><mo>−</mo><mover><mi>G</mi><mo stretchy="true">¯</mo></mover><mo>*</mo><mover><mrow><msub><mi>A</mi><mrow><mn>22</mn></mrow></msub></mrow><mo stretchy="true">¯</mo></mover><mo stretchy="false">)</mo><mover><mi>y</mi><mo stretchy="true">¯</mo></mover><mo>+</mo><mo stretchy="false">(</mo><mover><mrow><msub><mi>B</mi><mn>1</mn></msub></mrow><mo stretchy="true">¯</mo></mover><mo>−</mo><mover><mi>G</mi><mo stretchy="true">¯</mo></mover><mo>*</mo><mover><mrow><msub><mi>B</mi><mn>2</mn></msub></mrow><mo stretchy="true">¯</mo></mover><mo stretchy="false">)</mo><mover><mi>u</mi><mo stretchy="true">¯</mo></mover></mrow></mtd></mtr><mtr><mtd><mrow><mover><mrow><mover><mrow><msub><mi>x</mi><mn>1</mn></msub></mrow><mo stretchy="true">¯</mo></mover></mrow><mo stretchy="true">^</mo></mover><mo>=</mo><mover><mrow><mover><mi>w</mi><mo stretchy="true">¯</mo></mover></mrow><mo stretchy="true">^</mo></mover><mo>+</mo><mover><mi>G</mi><mo stretchy="true">¯</mo></mover><mover><mi>y</mi><mo stretchy="true">¯</mo></mover></mrow></mtd></mtr></mtable></mrow></semantics></math>

(42)

 5.状态矢量估计值

<math display="block"><semantics><mrow><mover><mrow><mover><mi>x</mi><mo stretchy="true">¯</mo></mover></mrow><mo stretchy="true">^</mo></mover><mo>=</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mi>I</mi></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr></mtable></mrow></mfenced><mover><mrow><mover><mi>w</mi><mo stretchy="true">¯</mo></mover></mrow><mo stretchy="true">^</mo></mover><mo>+</mo><mfenced close="]" open="["><mrow><mtable><mtr><mtd><mrow><mover><mi>G</mi><mo stretchy="true">¯</mo></mover></mrow></mtd></mtr><mtr><mtd><mi>I</mi></mtd></mtr></mtable></mrow></mfenced><mover><mi>y</mi><mo stretchy="true">¯</mo></mover></mrow></semantics></math>

(43)

 6.反变换：<math><semantics><mrow><mover><mi>x</mi><mo stretchy="true">^</mo></mover><mo>=</mo><mi>T</mi><mover><mrow><mover><mi>x</mi><mo stretchy="true">¯</mo></mover></mrow><mo stretchy="true">^</mo></mover></mrow></semantics></math>
 **闭环极点设计分离性**：系统能控能观，则状态反馈阵与观测器反馈阵的设计不相互影响；

 **传递函数阵不变性**：带观测器状态反馈闭环系统传递函数与直接状态反馈闭环系统传递函数相同；

 **观测器反馈与直接状态反馈等效性**：<math><semantics><mrow><mi>t</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math>观测器反馈与直接状态反馈等效；

## Optimal control · 最优控制

**研究最优控制前提条件**：

 1.给出受控系统的动态描述（状态方程）；

 2.明确控制作用域；

 3.明确初始条件；

 4.明确终端条件；

 5.给出性能指标（目标泛函）；

**多元函数<math><semantics><mrow><mi>f</mi><mo>=</mo><mi>f</mi><mo stretchy="false">(</mo><mover><mi>u</mi><mo stretchy="true">→</mo></mover><mo stretchy="false">)</mo></mrow></semantics></math>
取得极值充要条件**：

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mfrac><mrow><mo>∂</mo><mi>f</mi></mrow><mrow><mo>∂</mo><mover><mi>u</mi><mo stretchy="true">→</mo></mover></mrow></mfrac><mo>=</mo><mover><mn>0</mn><mo stretchy="true">→</mo></mover></mrow></mtd></mtr><mtr><mtd><mrow><mfrac><mrow><msup><mo>∂</mo><mn>2</mn></msup><mi>f</mi></mrow><mrow><mo>∂</mo><msup><mi>u</mi><mn>2</mn></msup></mrow></mfrac><mo>≠</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow></semantics></math>

(44)

**离散时间系统最优控制**：

对系统

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo stretchy="false">)</mo><mo>=</mo><mi>f</mi><mo stretchy="false">[</mo><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>,</mo><mi>u</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>,</mo><mi>k</mi><mo stretchy="false">]</mo></mrow></mtd></mtr><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><mn>0</mn><mo stretchy="false">)</mo><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub></mrow></mtd></mtr></mtable></mrow></semantics></math>

(45)

利用Laglange乘子法，确定控制序列<math><semantics><mrow><mo>{</mo><mi>u</mi><mo stretchy="false">(</mo><mn>0</mn><mo stretchy="false">)</mo><mo>,</mo><mi>u</mi><mo stretchy="false">(</mo><mn>1</mn><mo stretchy="false">)</mo><mo>,</mo><mo>…</mo><mi>u</mi><mo stretchy="false">(</mo><mi>N</mi><mo>−</mo><mn>1</mn><mo stretchy="false">)</mo><mo>}</mo></mrow></semantics></math>，使目标函数<math><semantics><mrow><mi>J</mi><mo>=</mo><mi>Φ</mi><mo stretchy="false">[</mo><mi>x</mi><mo stretchy="false">(</mo><mi>N</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>+</mo><mstyle><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>0</mn></mrow><mrow><mi>N</mi><mo>−</mo><mn>1</mn></mrow></munderover><mrow><mi>L</mi><mo stretchy="false">[</mo><mi>x</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>,</mo><mi>u</mi><mo stretchy="false">(</mo><mi>k</mi><mo stretchy="false">)</mo><mo>,</mo><mi>k</mi><mo stretchy="false">]</mo></mrow></mstyle></mrow></semantics></math>取得最小值；

**泛函**：宗量为函数，建立函数到实数的映射的函数；

 **变分**：求泛函的极值问题；

 **泛函极小值**：泛函<math><semantics><mrow><mi>J</mi><mo stretchy="false">[</mo><mi>y</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow></semantics></math>满足

<math display="block"><semantics><mrow><mi>Δ</mi><mi>J</mi><mo>=</mo><mi>J</mi><mo stretchy="false">[</mo><mi>y</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>−</mo><mi>J</mi><mo stretchy="false">[</mo><msub><mi>y</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mo>≥</mo><mn>0</mn></mrow></semantics></math>

(46)

**泛函的变分**：泛函增量的线性主部；

<math display="block"><semantics><mrow><mi>δ</mi><mi>J</mi><mo>=</mo><msub><mrow><mfenced close="|" open=""><mrow><mfrac><mo>∂</mo><mrow><mo>∂</mo><mi>a</mi></mrow></mfrac><mi>J</mi><mo stretchy="false">[</mo><mi>y</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>+</mo><mi>a</mi><mo>*</mo><mi>δ</mi><mi>y</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow></mfenced></mrow><mrow><mi>a</mi><mo>=</mo><mn>0</mn></mrow></msub></mrow></semantics></math>

(47)

**泛函极值定理**：若可微泛函在<math><semantics><mrow><msub><mi>y</mi><mn>0</mn></msub><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow></semantics></math>上达到极值，则在其上的变分为0；

<math><semantics><mrow><mi>J</mi><mo>=</mo><mstyle><mrow><munderover><mo>∫</mo><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow><mrow><msub><mi>t</mi><mi>f</mi></msub></mrow></munderover><mrow><mi>L</mi><mo stretchy="false">(</mo><mi>x</mi><mo>,</mo><mover><mi>x</mi><mo>·</mo></mover><mo>,</mo><mi>t</mi><mo stretchy="false">)</mo><mi>d</mi><mi>t</mi></mrow></mrow></mstyle></mrow></semantics></math>

  **欧拉方程**：

<math display="block"><semantics><mrow><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><mi>x</mi></mrow></mfrac><mo>−</mo><mfrac><mi>d</mi><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><mover><mi>x</mi><mo>·</mo></mover></mrow></mfrac><mo>=</mo><mn>0</mn></mrow></semantics></math>

(48)

**横截条件**（自由始端）：

<math display="block"><semantics><mrow><mtable><mtr><mtd><mrow><msub><mrow><mfenced close="|" open=""><mrow><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><mover><mi>x</mi><mo>·</mo></mover></mrow></mfrac></mrow></mfenced></mrow><mrow><msub><mi>t</mi><mn>0</mn></msub></mrow></msub><mo>=</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mi>x</mi><mo stretchy="false">(</mo><msub><mi>t</mi><mi>f</mi></msub><mo stretchy="false">)</mo><mo>=</mo><msub><mi>x</mi><mi>f</mi></msub></mrow></mtd></mtr></mtable></mrow></semantics></math>

(49)

**端点可变**（固定始端）：

<math display="block"><semantics><mrow><msub><mrow><mo>{</mo><mi>L</mi><mo>+</mo><mo stretchy="false">[</mo><mover><mi>C</mi><mo>·</mo></mover><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo>−</mo><mover><mi>x</mi><mo>·</mo></mover><mo stretchy="false">(</mo><mi>t</mi><mo stretchy="false">)</mo><mo stretchy="false">]</mo><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><mover><mi>x</mi><mo>·</mo></mover></mrow></mfrac><mo>}</mo></mrow><mrow><mi>t</mi><mo>=</mo><msub><mi>t</mi><mi>f</mi></msub></mrow></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>

(50)

## MATLAB programs · MATLAB相关程序

`ss(A,B,C,D); create a state-space model

tf('s'); allow transfer function to be entered in symbolic form with variable s

tf(num,dem); allow transfer function to be created with coefficients

eig(A); returns a column vector containing the eigenvalues of A

lsim(sys,u,t,x0); plots the simulated time response of sys to time t and input u

ctrb(A,B)/(sys); returns the controllability matrix of the system

obsv(A,C)/(sys); returns the observability matrix of the system

place(A,B,P); place the polar as desire`

## Course project · Aircraft pitch control

The simulation models longitudinal aircraft motion and compares state feedback with and without an observer. The target pitch is zero radians. In the reported simulation, pitch deviation was 0.08 radians with the observer and 0.2 radians without it.

- [Aircraft pitch control report · PDF](/archive/learn1/aircraft-pitch.pdf)
- [Code and simulation · RAR](/archive/learn1/pitch-simulation.rar)

## Further reading

- [Modern Control Theory, Zhejiang University](https://www.icourse163.org/course/ZJU-1206497805)
- [Control Tutorials for MATLAB and Simulink](https://ctms.engin.umich.edu/CTMS/index.php?aux=Home)
- [Control System Toolbox documentation](https://www.mathworks.com/help/control/index.html)
