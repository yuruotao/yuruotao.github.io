---
title: Embedded Systems
category: Computing
order: 24
summary: Study processor architecture, memory, peripherals and real-time constraints.
zh:
  title: 嵌入式系统
---

## Abstract

An embedded system is a microprocessor-based computer system designed to
perform a specific function within a larger mechanical or electrical
system. The most common types of embedded systems include consumer
electronics, medical devices, automobiles, and industrial process
control.

This article is the note for embedded system learning.

**Keywords: Embedded System**

## Study guide

An embedded system is a computer dedicated to a particular application. Memory, processor choice, power consumption and timing constraints shape its design. The first section covers memory, CPUs, integrated circuits and reusable IP cores. The second follows text, images, audio and video from their digital representation to transmission over a network.

## Embedded systems · 嵌入式系统

### Embedded system architecture · 嵌入式系统概述

**嵌入式系统**：为特定应用开发的专用计算机系统

- **特点**：专用性、稳定性、资源受限、高可靠性、实时性、软件固化；
- **分类**：
- 低端：4/8位，无操作系统，监控程序控制；
- 中端：8/16位，小型操作系统，UI简单；
- 高端：32/64位；
- **发展**：
- 20世纪60年代初：阿波罗导航计算机，第一个公认现代嵌入式系统；
- 20世纪60年代中：嵌入式系统批量生产；
- 20世纪70年代：微处理器出现后真正意义上的嵌入式系统发展；

**存储器**：

- 易失性存储器：SRAM，DRAM

FRAM：铁电RAM，MRAM：磁性RAM
- 非易失性存储器：
- 电可擦可编程只读EEPROM
- 闪存Flash ROM
- 磁盘，光盘存储器

**嵌入式CPU**：

- 特点：实时处理、低功耗、结构可扩展、集成测试电路
- 类型：
- 微处理器：PowerPC，MC68000，MIPS，AMD，x86
- 数字信号处理器（DSP）：处理数据信号的微处理器芯片，支持单指令多数据并行处理的指令
- 微控制器（MCU）：集成在单个芯片的小型计算机，包含CPU与内存

数码相机中一般使用8位MCU进行操作控制
- 片上系统（SoC）：集成电路加工工艺产物，高端嵌入式系统，可集成数字、模拟电路

**微电子技术**：

- 以半导体技术为核心
- 分类：
- 大规模（LSI）：3k-10万
- 超大规模（VLSI）：10万-100万
- 极大规模（ULSI）：大于100万
- 嵌入式芯片一般属于VLSI与ULSI

**集成电路**：

- 特点：体积小、重量轻、可靠性高
- 工作速度主要取决于组成逻辑门电路晶体管尺寸（极限工作频率）
- 芯片上电路元件线条越细，相同面积晶片可容纳更多晶体管

**SoC芯片**：

- 分类：
- 通用：芯片中可包含一个或多个CPU

自主开发处理器内核或购买其他企业处理器内核的IP授权
- 专用：半导体企业定制的芯片
- 开发流程：
1. 总体设计：RTL语言描述
2. 逻辑设计：逻辑综合软件将源文件进行综合
3. 综合与仿真
4. 芯片制造

**IP核**：

- 知识产权属于某相关团体的可复用设计单元（library）
- 核：完成并经过验证的集成电路
- 复用：所有SoC芯片包含CPU（以IP核形式集成于芯片）
- 级别：
- 逻辑门级：基本门电路
- 寄存器传输级：寄存器、多路选择器、译码器
- 行为/功能级：CPU、DSP、存储器、总线与接口电路
- 分类：
- 软核：灵活、可移植性（HDL）
- 固核：RTL
- 硬核：保证性能、开发工作量少（IC设计文件）
- CPU内核：ARM，MIPS、PowerPC

32位嵌入式处理器主要采用英国公司设计的ARM内核
- ARM内核授权内容：
- 芯片内核设计技术
- 软件开发工具
- 含ARM CPU的芯片销售权

### Data and networks · 计算机基础知识

**文本**：

- 基于特定字符集的一个字符流，每个字符均用二进制表示
- 汉字：GB2312（双字节），GB18030（向下兼容）
- Unicode：
- UTF-8：单字节可变长编码，一般采用3字节编码
- UTF-16：双字节可变长编码，一般采用双字节编码
- GB18030与Unicode基本兼容，编码不一定相同
- 分类：
- 简单文本：由字符编码组成，几乎不包含其他格式信息和结构信息（.txt）
- 丰富格式文本：doc，html，pdf
- 展示：打印输出、屏幕阅读
- 字符形状描述：点阵法、轮廓法

**图像**：

- 获取：
1. 扫描：划分网格
2. 分色：取样点的颜色分为三个基色（RGB）

灰度图像不用分色
3. 取样：测量取样点各基色的亮度值
4. 量化：对各取样点亮度值进行AD转换
- 参数：
- 分辨率
- 位平面数目：像素颜色分量的数目
- 像素深度：每个像素用多少个二进制位表示
- 颜色模型：RGB，CMYK
- 数据量：分辨率*像素深度/8（单位为字节）
- 压缩类型：
- 无损压缩：BMP，TIF，GIF，PNG
- 有损压缩：JPEG

**音频**：

- 声音信号数字化：取样、量化、编码
- 参数：
- 码率：每秒钟的数据量
- 压缩前码率=取样频率*量化位数*声道数
- 压缩：
- 无损压缩：FLAC，APE，M4A
- 有损压缩：MP3，WMA，AC3，AAC

**视频**：

- MPEG-1：VCD，数码相机（MP3为三层算法）
- MPEG-2：用途最广，DVD，数字卫星电视转播，数字有线电视，数字视频传输
- MPEG-4：应用最多，光盘，iPhone，XBOX

**通信**：

- 要素：信源、信道、信宿
- 分类：有线/无线

微波：手机、卫星、WiFi
- 传输技术：
- 调制：利用信源信号改变载波的某个参数
- 解调：接收方将信号恢复为原始信号
- 时分多路复用（TDM）：轮流使用同一线路传输数据
- 频分多路复用：信源的信号调制在不同频率的载波上
- 电路交换：通话全部时间内用户始终占用端到端的传输信道
- 分组交换：提高传输线路利用率

**计算机网络**：

- 分类：
- 局域网（LAN）：为一个单位所有，地理范围有限

使用专门铺设的传输介质进行联网和数据通信（主要用双绞线）

数据传输速率高，延迟时间短，误码率低
- 城域网（MAN）
- 广域网（WAN）
- 以太局域网：计算机网络的一种形式，以集线器或交换机为中心
- 分组交换技术：局域网采用

发送设备MAC，接收设备MAC，控制信息，有效载荷（传输的数据），校验信息
- 局域网分类：传输介质（有线，无线）、拓扑结构（星型，环形），访问控制方法（以太网、FDDI、令牌网）
- 以太网数据帧：前导码、帧起始定界符、目的MAC、源MAC、类型/长度、数据、帧校验序列
- 无线局域网：以太网与无线通信技术结合的产物

特点：
- 方便地移动计算机位置或改变网络的组成
- 借助无线电波传输（2.4GHz，5.8GHz）
- 协议为IEEE 802.11（WiFi），数据传输速率为11，54，108Mbps
- 需使用无线网卡，无线接入点为热点

**互联网**：

- 结构：最初：主干网、地区网、校园网

目前：基于互联网服务提供商（ISP）的多层次结构
- 接入：城域网的运营商作为ISP承担用户接入任务

城域网主干为光纤传输的高速宽带网
- 互联：将同构、异构的网络互相连接（IP协议、路由器）
- IP地址：所有主机使用独特的IP地址进行标识
- IPv4：每个IP地址用4B表示，包含网络号（从属的物理网络）、主机号（物理网络中的编号）
- 点分十进制：一个IP地址用4个十进制数表示
- IP地址分类包含ABC三个基本类，C常用于小规模局域网，每个网络最多包含254台计算机，DE备用

A类IP地址由1字节网络地址，3字节主机地址构成（最高位为0）
- IPv6：扩展IP地址为128位
- IP数据报：IP协议定义的独立于物理网的数据包的格式
- 所有在TCP/IP网络传输的数据在IP层面均需为IP数据报格式

IP协议：在Internet中负责选择合适路由，使packet找到目标机
- 头部信息：源IP，目的IP，协议版本等控制信息
- 数据区：最大（包含头部信息）64KB
- 路由器：遵循IP协议将异构网络互联的设备，功能主要包含选择路由、转发IP数据报、协议转换

路由器有多个I/O端口，路由器之间一般用高速通信链路连接，一个路由器可有多个IP地址
- 接入：
- ADSL：利用普通电话线为传输介质，有效传输距离3-5km
- 有线电视网：利用光纤同轴电缆混合网传输电视节目
- 光纤接入：使用传输介质的互联网接入系统
- 无线接入：必须有可用的AP（接入点）
