---
title: Keithley 2400
category: SourceMeter · VISA
order: 40
trace: current
download: null
summary: I built this application to track how a device’s current changes under a fixed DC bias. I can adjust the integration time and batch size, watch the current settle, and record each reading in CSV or SQLite.
zh:
  category: 数字源表 · VISA
  summary: 为了观察器件在恒定直流偏压下的电流响应，我编写了这款源表控制程序。我可以调整积分时间和每批读取的点数，观察电流逐渐稳定的过程，并将读数保存为 CSV 文件或写入 SQLite 数据库。
---

1. Select a VISA resource or try **Demo · simulated 2400** to explore the interface without an instrument.
2. The **Source and sense** panel groups bias voltage, current limit, measurement range, integration time (NPLC) and batch size.
3. Choose **Live view only**, **Record to CSV** or **Record to SQLite**. Use **Export database to CSV** to reopen a saved run in a spreadsheet.

<!-- zh -->

1. 选择 VISA 资源，或使用 **Demo · simulated 2400** 在无仪器时体验界面。
2. **Source and sense** 面板集中显示偏压、限流值、电流量程、积分时间（NPLC）和批量读取点数。
3. **Recording** 支持实时查看、记录到 CSV 或写入 SQLite。也可以用 **Export database to CSV** 将数据库中的记录导出为电子表格可读的文件。
