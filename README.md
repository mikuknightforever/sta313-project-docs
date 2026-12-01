# STA313 项目文书 / Project Documentation

STA313 小组项目的文书协作仓库，保存会议纪要、任务分工、研究问题、展示材料、贡献记录及教师公开课程数据快照。文档采用中英双语，会议纪要统一放在独立的 `meetings/` 文件夹。

This repository holds meeting minutes, task assignments, research questions, presentation materials, contribution records, and a snapshot of the instructor's public course datasets for the STA313 group project. Documents are bilingual in Chinese and English. All meeting minutes are kept in the dedicated `meetings/` folder.

## Q2 可视化初步定稿 / Q2 Final Draft

### 1. 等轴测方块地图 / Isometric Block Treemap

比较安省 15 个都会区。底面积表示平均单人无子女案件数，高度表示两个项目的占比差，顶面颜色表示差距比一年前缩小或扩大。<br>
Compare 15 Ontario metropolitan areas. Footprint shows average single-person cases without children, height shows the gap in shares, and top colour shows year-over-year change in that gap.

![Q2 方块树图，显示 2026 年第一季度各都会区的差距 / Q2 block treemap showing metro-area gaps in 2026 Q1](design/q2/final/treemap.png)

### 2. 滚动故事 / Scroll Story

从全省的两条趋势线看到各都会区，了解差距如何缩小，以及疫情期间哪些地区出现反转。<br>
Follow the story from Ontario-wide trends to individual metro areas to see how the gap narrowed and where it widened during the pandemic.

![Q2 滚动故事第三幕，蓝色和橙色点分别表示 OW 和 ODSP 的占比 / Scene 3 showing metro-area shares for OW in blue and ODSP in orange](design/q2/final/scroll-story.png)

在文档仓库根目录运行 `python serve.py`，然后打开[交互版](http://localhost:8000/design/q2/final/)。<br>
Run `python serve.py` from the docs repository root and open the [interactive draft](http://localhost:8000/design/q2/final/).

[原始 M 方案 / Original M](design/q2/variants/m-block-treemap/index.html) · [原始 E 方案 / Original E](design/q2/variants/e-scroll/index.html) · [滚动效果参考 / Scroll reference](https://tympanus.net/Development/FullscreenScroll/)

## 文档入口 / Document Index

| 内容 / Content | 位置 / Location |
| --- | --- |
| 会议纪要 / Meeting minutes | [meetings/](meetings/README.md) |
| 任务分工与进度 / Tasks and progress | [TASKS.md](TASKS.md) |
| 贡献计划与团队规则 / Contribution plan and team agreement | [planning/TEAM_AGREEMENT.md](planning/TEAM_AGREEMENT.md) |
| 已确认研究框架与整体受众 / Agreed research framework and project audience | [research/RESEARCH_QUESTIONS.md](research/RESEARCH_QUESTIONS.md) |
| Pitch 材料与提交清单 / Pitch materials and submission checklist | [pitch/README.md](pitch/README.md) |
| 设计决策与迭代 / Design decisions and iterations | [design/DESIGN_LOG.md](design/DESIGN_LOG.md) |
| 成员贡献记录 / Member contributions | [contributions/CONTRIBUTION_LOG.md](contributions/CONTRIBUTION_LOG.md) |
| 课程数据：9 个 CSV、原始文件、字典与整理脚本 / Course datasets: 9 CSVs, originals, dictionaries, and preparation scripts | [datasets/](datasets/README.md) |
| 网页源码、五套 Demo 与本地启动 / Website source, five demos, and local startup | [sta313-project-web](https://github.com/mikuknightforever/sta313-project-web) |

## 协作方式 / How to Collaborate

1. 在对应目录新增或更新文档，也可通过 GitHub 网页的 Add file / Edit 完成。新增内容保留中英双语。<br>Add or update documents in the appropriate folder, using Git or GitHub's Add file / Edit interface. Provide both Chinese and English for new content.
2. 提交说明写清修改内容，例如“补充研究问题 / Add research questions”。<br>Use a descriptive commit message, such as “补充研究问题 / Add research questions”.
3. 更新[任务清单](TASKS.md)，补充成果链接，并在微信群通知组员。<br>Update the [task tracker](TASKS.md), link the work produced, and notify teammates in the WeChat group.
4. 各负责人每两至三天同步一次进度，会后一天内确认自己的待办。<br>Task leads share progress every two to three days; members confirm their action items within one day after each meeting.
5. 重要方案调整由全组讨论，并记录决定及理由。<br>Discuss major changes as a group and document the decision and rationale.

当前工作文档保留稳定名称，修改历史由 Git 记录。正式归档文件使用 `任务名_YYYY-MM-DD_vN.ext`；课程最终提交文件保留教师规定的名称。

Keep stable names for working documents and use Git to track revisions. Name archived versions `task_YYYY-MM-DD_vN.ext`; retain the instructor's required filenames for course submissions.

## 项目节点 / Project Milestones

| 节点 / Milestone | 时间 / Date | 说明 / Notes |
| --- | --- | --- |
| 贡献计划 / Contribution plan | 11 月 2 日 / Nov 2 | 提交 / Submit `plan.pdf` |
| Pitch 材料 / Pitch materials | 11 月 4 日 23:59，多伦多时间 / Nov 4, 11:59 p.m., Toronto time | `slides.ppt` / `slides.pptx`, `script.pdf`, `contribution.pdf` |
| Pitch 课堂展示 / Live pitch | LEC0101：11 月 9 日 / Nov 9；LEC5101：11 月 6 日 / Nov 6 | 按正式 lecture section 参加 / Attend your official lecture section |
| 设计草案 / Mock design | 11 月 19 日 / Nov 19 | 材料以课程说明为准 / Follow course instructions for required materials |
| 演示视频、最终作品、个人贡献与反思 / Demo video, final product, individual contribution and reflection | 12 月 7 日 / Dec 7 | 材料以课程说明为准 / Follow course instructions for required materials |

以上按工作区已有的 STA313 课程页面整理，学期上下文为 Fall 2026。如课程页面更新，以 Quercus / MarkUs 最新信息为准。内部任务日期见任务清单，不能替代课程截止日期。

These dates come from the course-page records already available in the workspace, using the Fall 2026 course context. If course information changes, follow the latest Quercus / MarkUs instructions. Internal task dates are listed in the task tracker and do not replace official deadlines.

## 文件范围 / Repository Scope

本仓库公开，保存项目工作文档及教师公开数据仓库的课程数据快照。成员联系方式、签名页、原始会议转录及匿名互评内容保存在团队私有空间。含签名和联系方式的正式 `plan.pdf` 通过课程指定渠道提交。

This is a public repository for project working documents and a course-data snapshot from the instructor's public repository. Keep contact details, signature pages, raw meeting transcripts, and anonymous peer assessments in the team's private workspace. Submit the official `plan.pdf`, including signatures and contact details, through the designated course platform.

网站源代码仓库 / Website source repository：[sta313-project-web](https://github.com/mikuknightforever/sta313-project-web)。当前保存五种建站路线 Demo、共享合成数据及本地启动器；最终展示网址待确定。<br>The website source repository contains five framework demos, shared synthetic data, and local launch tools. The final project website URL is still to be determined.
