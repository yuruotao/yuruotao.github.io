---
title: Curriculum vitae
nav: CV
pdf: /Ruotao-Yu-CV.pdf
pdfSource: drive
journey:
  - city: Shijiazhuang
    lat: 38.04139
    lon: 114.47861
    labelSide: left
    period: Starting point
    note: From here in Hebei, I headed south to Nanning to study electrical engineering at Guangxi University.
    zh:
      city: 石家庄
      period: 起点
      note: 从河北石家庄出发，我一路南下，来到南宁，在广西大学学习电气工程及其自动化。
  - city: Nanning, Guangxi
    lat: 22.81667
    lon: 108.31667
    period: 2020 – 2024
    note: At Guangxi University, I worked with traffic and electricity data and helped plan where to build electric vehicle charging stations.
    zh:
      city: 广西南宁
      period: 2020 – 2024
      note: 在广西大学读本科时，我整理交通流量和用电数据，也参与了电动汽车充电站的选址研究。
  - city: Tianjin
    lat: 39.14222
    lon: 117.17667
    period: Since 2024
    note: I moved north to Nankai University for my master’s. Here I design circuits and write software to study how sensors respond to light and touch.
    zh:
      city: 天津
      period: 2024 年至今
      note: 从南宁北上，我来到南开大学攻读硕士学位。在这里，我设计电路、编写软件，研究传感器如何响应光照和触碰。
zh:
  title: 个人简历
  nav: 简历
---

## Education

### September 2024 – June 2027 (expected)

**M.S. in Electronic Science and Technology**

College of Electronic Information and Optical Engineering, Nankai University · Tianjin, China

Supervisors · [Prof. Wentao Xu](https://ceo.nankai.edu.cn/szll/gdzbmqjyjsyjs/xwt.htm) (physical reservoir, optoelectronic devices) and [Dr. Yu Cheng](https://ceo.nankai.edu.cn/szll/gdzbmqjyjsyjs/cy.htm) (iontronics, tactile sensing, electronic skin)

### September 2020 – June 2024

**B.E. in Electrical Engineering and Automation**

School of Electrical Engineering, Guangxi University · Nanning, China

Supervisors · [Dr. Bo Li](https://prof.gxu.edu.cn/teacherDetails/47c700b5-c2a9-42be-9883-03d7bc6477ce) (electric vehicles, transportation electrification, and smart grids) and [Prof. Jinghua Li](https://prof.gxu.edu.cn/teacherDetails/91e9a3de-75a0-461f-a8e9-b92f5be80f68) (grid dispatch and control)

## Research experience

### Who lives close to a charger?

I joined Dr. Bo Li’s group at Guangxi University as a research assistant. I collected data and built optimization models to help plan where charging stations should go and how they should operate. One of my first challenges was getting records from different sources to line up in time and space. I helped match [hourly electricity use](/publications/residential-load/) in 23 Guangxi communities with local weather and assemble nine years of [traffic counts](/publications/highway-traffic/) from 2,042 sensors on New Zealand highways. We published both datasets in *Scientific Data*.

As I worked with these records, I began to wonder whose trip actually gets shorter when a city adds chargers.

We used web crawlers to collect station locations and matched them to buildings across 337 Chinese cities. A station that looks close on a map can be a long drive away, so we used a routing API to rank nearby stations by driving distance. We compared the five nearest public charging stations with the five nearest petrol stations for each building. In our [study of charging access](/publications/charging-access/), we found that most people lived closer to a charger than to a petrol station. Yet access to chargers was less equal, partly because so many clustered in densely populated urban areas.

### Building the tools I needed in the lab

At Guangxi, I worked with years of recorded data. When I joined Prof. Wentao Xu’s group at Nankai, my first challenge was to capture every reading from a single long experiment. The instruments had separate controls, and a long recording could fill the computer’s memory. I wrote PySide and PyQt applications to coordinate the instruments and save readings directly to a local SQL database.

Our test setup could measure only one device at a time. To see how an entire array responded, I moved from writing software to designing printed circuit boards that could measure capacitance, current and voltage across multiple channels.

### What can a sensor tell us over time?

As I wrote the test software, I became curious about what we could learn from a light sensor after the light changed. I wrote software and prepared data for [image restoration simulations](/publications/adaptive-exposure/) that used the sensor’s response over time to recover details lost in shadow or glare.

Working with Dr. Yu Cheng on touch, I found that even the way we pressed a sensor against a material changed what we could learn from it. I ran experiments with a hemispherical iontronic sensor and trained a model to [recognize material softness](/publications/softness-sensing/) from the pressure curve during each press. When we pressed to a fixed depth, the model distinguished softness levels with 96.5% mean accuracy, compared with 84.7% when we applied a fixed force.

## Awards

- **2026** · BYD Automobile Scholarship, Nankai University (1%)
- **2026, 2025** · Gongneng Scholarship (Second Class), Nankai University

## Standardized test scores

**GRE · 327**

Verbal 157/170 · Quantitative 170/170 · Analytical Writing 3.5/6.0

**IELTS · 7.5**

Listening 8.0 · Reading 9.0 · Writing 7.0 · Speaking 6.0

<!-- details -->

## Undergraduate awards and certificates

### Languages

1. **2020.12** · College English Test, Band 4 — [691](/archive/certificates/CET4.pdf) · Certificate
2. **2021.06** · College English Test, Band 6 — [625](/archive/certificates/CET6.pdf) · Certificate
3. **2022.06** · College German Test, Band 4 — [Pass](/archive/certificates/CGT4.pdf) · Certificate
4. **2021.03** · 21st Century Cup National College English Speaking Competition — [Third prize](/archive/certificates/21_century_cup.pdf) · Campus
5. **2021.05** · National English Competition for College Students, Band C — [Special prize](/archive/certificates/2021_english_contest.pdf) · National
6. **2022.03** · National English Competition for College Students, Band C — [Special prize](/archive/certificates/2022_english_contest.pdf) · National
7. **2023.03** · National English Competition for College Students, Band C — [Special prize](/archive/certificates/2023_english_contest.pdf) · National

### Mathematics and modeling

1. **2021.12** · Chinese Mathematics Competition for non-mathematics majors — [First prize](/archive/certificates/2021_math_contest.pdf) · Provincial
2. **2022.12** · Chinese Mathematics Competition for non-mathematics majors — [First prize](/archive/certificates/2022_math_contest.pdf) · Provincial
3. **2022.02** · COMAP Interdisciplinary Contest in Modeling — [Meritorious Winner](/archive/model2/2022comap.pdf) · International
4. **2023.04** · COMAP Interdisciplinary Contest in Modeling — [Meritorious Winner](/archive/model8/2023comap.pdf) · International
5. **2022.12** · China Undergraduate Mathematical Contest in Modeling (CUMCM) — [Third prize](/archive/certificates/2021CUMCM.pdf) · Provincial

## Computer certificates

1. **2021.03** · National Computer Rank Examination, Level 2 · C — [Pass](/archive/certificates/NCR_2_C.pdf) · Certificate
2. **2021.03** · National Computer Rank Examination, Level 2 · Python — [Pass](/archive/certificates/NCR_2_py.pdf) · Certificate

## High school awards and certificates

1. **2017.07** · National High School Model United Nations China — [First award](/archive/certificates/NHSMUN_CHINA.pdf) · National
2. **2018.03** · National High School Model United Nations — [Participation](/archive/certificates/NHSMUN.pdf) · Certificate
3. **2018.10** · Independent, Skills-based Assessment program (ICAS) — [High Distinction & Study Tour Scholarship](/archive/certificates/ICAS.pdf) · Provincial
4. **2019** · Euclid Mathematics Contest — [Top 25%](/archive/certificates/euclid.pdf) · International
5. **2019.09** · National High School Physics Competition — [Third prize](/archive/certificates/high_school_physics.pdf) · National
6. **2019.10** · National High School Chemistry Competition — [Second prize](/archive/certificates/high_school_chem.pdf) · Provincial

<!-- zh -->

## 教育经历

### 2024 年 9 月 – 2027 年 6 月（预计）

**电子科学与技术硕士**

南开大学电子信息与光学工程学院 · 中国天津

导师 · [徐文涛教授](https://ceo.nankai.edu.cn/szll/gdzbmqjyjsyjs/xwt.htm)（神经形态器件）、[程雨博士](https://ceo.nankai.edu.cn/szll/gdzbmqjyjsyjs/cy.htm)（离子电子学与电子皮肤）

### 2020 年 9 月 – 2024 年 6 月

**电气工程及其自动化学士**

广西大学电气工程学院 · 中国南宁

导师 · [黎博博士](https://prof.gxu.edu.cn/teacherDetails/47c700b5-c2a9-42be-9883-03d7bc6477ce)（电动汽车与智能电网）、[黎静华教授](https://prof.gxu.edu.cn/teacherDetails/91e9a3de-75a0-461f-a8e9-b92f5be80f68)（电网调度与控制）

## 科研经历

### 谁离充电站更近？

在广西大学黎博博士课题组做科研助理时，我一边收集数据，一边建立优化模型，研究充电站建在哪里、如何运行。真正花时间的是把不同来源的记录一一对齐。我参与整理的两套数据集后来发表于 *Scientific Data*。其中一套将广西 23 个小区的[逐小时用电量](/publications/residential-load/)与当地气象记录相匹配，另一套汇集了新西兰公路上 2,042 个传感器采集的[交通流量数据](/publications/highway-traffic/)，时间跨度长达九年。

整理这些数据时，我开始好奇，城市里新建了这么多充电站，究竟谁能因此少开一段路？

我们用爬虫收集公共充电站和加油站的位置，再与全国 337 座城市的建筑物位置进行匹配。地图上看着近，开车过去却可能要绕远。于是，我们调用路径规划接口，按实际行车距离为每栋建筑附近的站点排序，分别比较最近的五座公共充电站和五座加油站。[这项研究](/publications/charging-access/)发现，对大多数人而言，充电站比加油站更近，但由于充电站更集中在人口稠密的城区，不同地区之间的便利程度差距也更大。

### 为实验室搭建测试平台

在广西大学，我常常一次处理好几年的数据。到了南开大学徐文涛教授课题组，我首先得想办法把一次长时间实验的数据完整地保存下来。几台仪器各有一套控制软件，连续采集的数据还可能占满电脑内存。我用 PySide 和 PyQt 编写程序，让仪器协同工作，并把读数实时写入本地 SQL 数据库。

原来的平台一次只能测一个器件。为了观察整个传感器阵列的响应，我从写软件转向设计印制电路板，采集多通道的电容、电流和电压信号。

### 信号随时间的变化能告诉我们什么？

写测试软件让我有机会仔细观察外界刺激改变后，器件的响应如何随时间变化。我开始琢磨能用这些变化做些什么。在[图像复原研究](/publications/adaptive-exposure/)中，我负责软件开发和数据整理，通过仿真研究如何利用光敏器件的动态响应，找回曝光不足或过度的图像中丢失的细节。

在程雨博士的指导下研究触觉感知时，我发现，哪怕只是改变按压方式，也会影响我们能从信号中读出什么。我用半球形离子式压力传感器做按压实验，训练模型根据整个按压过程中的压力曲线[辨别材料的软硬](/publications/softness-sensing/)。每次施加相同的力时，模型的平均准确率为 84.7%。改为每次按下相同的深度后，平均准确率提高到了 96.5%。

## 获奖经历

- **2026** · 南开大学比亚迪汽车奖学金（1%）
- **2026、2025** · 南开大学公能奖学金（二等）

## 标准化考试成绩

**GRE · 327**

语文 157/170 · 数学 170/170 · 分析性写作 3.5/6.0

**雅思 · 7.5**

听力 8.0 · 阅读 9.0 · 写作 7.0 · 口语 6.0

<!-- details -->

## 本科阶段获奖与证书

### 语言类

1. **2020.12** · 大学英语四级考试 — [691](/archive/certificates/CET4.pdf) · 证书
2. **2021.06** · 大学英语六级考试 — [625](/archive/certificates/CET6.pdf) · 证书
3. **2022.06** · 大学德语四级考试 — [通过](/archive/certificates/CGT4.pdf) · 证书
4. **2021.03** · “21 世纪杯”全国大学生英语演讲比赛 — [三等奖](/archive/certificates/21_century_cup.pdf) · 校级
5. **2021.05** · 全国大学生英语竞赛 C 类 — [特等奖](/archive/certificates/2021_english_contest.pdf) · 国家级
6. **2022.03** · 全国大学生英语竞赛 C 类 — [特等奖](/archive/certificates/2022_english_contest.pdf) · 国家级
7. **2023.03** · 全国大学生英语竞赛 C 类 — [特等奖](/archive/certificates/2023_english_contest.pdf) · 国家级

### 数学与建模

1. **2021.12** · 全国大学生数学竞赛（非数学类） — [一等奖](/archive/certificates/2021_math_contest.pdf) · 省级
2. **2022.12** · 全国大学生数学竞赛（非数学类） — [一等奖](/archive/certificates/2022_math_contest.pdf) · 省级
3. **2022.02** · 美国大学生交叉学科建模竞赛 — [Meritorious Winner](/archive/model2/2022comap.pdf) · 国际级
4. **2023.04** · 美国大学生交叉学科建模竞赛 — [Meritorious Winner](/archive/model8/2023comap.pdf) · 国际级
5. **2022.12** · 全国大学生数学建模竞赛 — [三等奖](/archive/certificates/2021CUMCM.pdf) · 省级

## 计算机等级证书

1. **2021.03** · 全国计算机等级考试二级 · C 语言 — [通过](/archive/certificates/NCR_2_C.pdf) · 证书
2. **2021.03** · 全国计算机等级考试二级 · Python — [通过](/archive/certificates/NCR_2_py.pdf) · 证书

## 高中阶段获奖与证书

1. **2017.07** · 全国高中生模拟联合国大会（中国） — [一等奖](/archive/certificates/NHSMUN_CHINA.pdf) · 国家级
2. **2018.03** · 美国高中生模拟联合国大会 — [参会证明](/archive/certificates/NHSMUN.pdf) · 证书
3. **2018.10** · 国际学科能力评估（ICAS） — [优异奖及游学奖学金](/archive/certificates/ICAS.pdf) · 省级
4. **2019** · 欧几里得数学竞赛 — [前 25%](/archive/certificates/euclid.pdf) · 国际级
5. **2019.09** · 全国中学生物理竞赛 — [三等奖](/archive/certificates/high_school_physics.pdf) · 国家级
6. **2019.10** · 全国高中生化学竞赛 — [二等奖](/archive/certificates/high_school_chem.pdf) · 省级
