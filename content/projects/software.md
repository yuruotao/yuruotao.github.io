---
title: Custom Softwares
order: 1
featured: false
collection: software
summary: I built these desktop applications to record sensor signals from LCR meters, an optical spectrum analyzer, a SourceMeter and an oscilloscope.
zh:
  title: 自研软件
  summary: 我为实验室开发了这些桌面程序，用于控制 LCR 数字电桥、光谱分析仪、源表和示波器，记录并分析传感器信号。
---

During long experiments, I needed to record every reading without keeping the entire run in memory. I built these Python applications with PySide6 to plot sensor signals as they arrive and save the measurements to a local SQLite database.

**Downloads for Apple silicon Macs** require macOS 15 or later. Each ZIP includes the app and its Python runtime. I tested the builds with simulated instruments. Apple has not notarized these builds, so macOS may block them.

<!-- zh -->

长时间实验中，我想完整保存每次读数，又不希望数据一直堆积在内存里。我用 Python 和 PySide6 编写了这些程序，一边观察传感器信号的变化，一边把测量数据写入本地 SQLite 数据库。

**下载版本适用于搭载 Apple 芯片的 Mac**，需要 macOS 15 或更高版本。压缩包内包含应用程序和 Python 运行环境。目前已通过模拟仪器测试。这些版本尚未经过 Apple 公证，macOS 可能会阻止打开。
