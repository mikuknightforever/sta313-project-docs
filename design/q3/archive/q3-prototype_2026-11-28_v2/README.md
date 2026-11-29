**存档版本 / Archived version — Q3 v2（2026-11-12）**

- **来源 / Source**：提交 `a336f1a`（tag `q3-v2`）的 `design/q3/prototype/`（存档前确认与该提交逐字相同），`Q3_DESIGN.md` 是存档当天（2026-11-28）的版本，截图是 v2 当时的截图。/ `design/q3/prototype/` from commit `a336f1a` (tag `q3-v2`, checked identical before archiving); `Q3_DESIGN.md` as of the archive date; screenshots from v2.
- **主要特点 / What this version is**：图 2a 为比例符号地图（圆面积 = 平均案件数，颜色 = 与全省之差 5 级），图 2b 悬停分析卡片，图 3 排序点图（灰点），图 4 选中 CMA 的走势，第 3 步结论卡片；没有失业率。/ Figure 2a is a proportional-symbol map with a hover analysis card (2b); Figure 3 a grey dot ranking; Figure 4 the selected CMA over time; no unemployment.
- **存档时只改了两处 / Only two changes were made when archiving**：
  1. `prototype/q3.js` 的数据路径多了两个 `../`（目录深了两层）。/ The data paths in `prototype/q3.js` gained two `../`.
  2. `prototype/index.html` 顶部加了一行存档横幅。/ A one-line archive banner at the top of `prototype/index.html`.
- **被取代的原因 / Why it was superseded**：小组选定额外版本 A（浮雕方格）作为图 2a，并按组员意见给图 3 上色、删去图 4、加入失业率图 5，见当前 [`design/q3/README.md`](../../README.md)。/ The group chose extra version A (relief tiles) for Figure 2a, coloured Figure 3, removed Figure 4 and added the unemployment Figure 5.
- **运行 / Run**：在仓库根目录 `python serve.py`，打开 <http://localhost:8000/design/q3/archive/q3-prototype_2026-11-28_v2/prototype/>。

以下为 v2 当时的 README 原文（路径指向当时的位置）/ The v2 README as it was (paths refer to the original location):

---

# Q3 原型 / Q3 Prototype

OW 受助时长与地区差异的可视化原型。设计理由见 [Q3_DESIGN.md](Q3_DESIGN.md)。
Prototype for OW assistance duration and regional differences. See [Q3_DESIGN.md](Q3_DESIGN.md) for the rationale.

## 运行 / Run

原型直接读取 `datasets/ONT-SA/selected/` 中的 CSV 和 `datasets/EXTERNAL/CMA-BOUNDARIES/` 中的 GeoJSON，浏览器不允许 `file://` 页面读取本地文件，因此需要在**仓库根目录**启动一个本地服务器：
The prototype reads the CSVs in `datasets/ONT-SA/selected/` and the GeoJSON boundaries in `datasets/EXTERNAL/CMA-BOUNDARIES/`. Browsers block this from `file://`, so start a local server from the **repository root**:

```bash
python -m http.server 8000
```

然后打开 / Then open: <http://localhost:8000/design/q3/prototype/>

需要联网加载 D3 7.9.0（cdnjs）。/ An internet connection is needed to load D3 7.9.0 from cdnjs.

## 可分享的视图 / Shareable views

URL 参数可以直接打开某个状态 / URL parameters open a specific state:

| 参数 / Parameter | 取值 / Values |
| --- | --- |
| `theme` | `light`, `dark` |
| `step` | `1`, `2`, `3`, `0`（Explore all） |
| `mode` | `count`, `share` |
| `iso` | `moa19`, `moa1318`, `moa512`, `moa04` |
| `period` | `latest`, `post`, `during`, `pre`, `all` |
| `cma` | CMA 编码 / code, e.g. `535` |
| `detail` | `share`, `mix` |
| `sort` | `share`, `cases`, `name` |
| `from`, `to` | 自定义季度范围（覆盖 `period`）/ custom quarter range (overrides `period`), e.g. `from=2015Q1&to=2019Q4` |

`period`、`from`/`to` 同时作用于第 2 步的地图（图 2a）、分析卡片（图 2b）、图 3 和图 4。
`period` and `from`/`to` drive every Step 2 view: the map (Figure 2a), the analysis card (Figure 2b), Figure 3 and Figure 4.

例 / Examples:
- `index.html?period=during&cma=535&mode=share&iso=moa19&detail=mix`
- `index.html?from=2015Q1&to=2019Q4&cma=550`

## 文件 / Files

- `prototype/index.html`、`q3.css`、`q3.js`：原型 / the prototype
- `prototype/_frame.html`：把页面放进 400px 宽的框里，便于在桌面浏览器里预览手机布局 / wraps the page in a 400px frame to preview the phone layout in a desktop browser
- `screenshots/`：/ screenshots:
  - `desktop-light.png`、`desktop-dark.png`：1360px 全页 / full page at 1360px
  - `mobile-light.png`、`mobile-dark.png`：400px 全页 / full page at 400px
  - `hover-toronto-light.png`：鼠标悬停 Toronto 时的图 2（卡片预览 + 联动高亮）/ Figure 2 while hovering Toronto (card preview and linked highlight)
  - `mobile-tap-ottawa-light.png`：手机点按 Ottawa 后的图 2 / Figure 2 after tapping Ottawa on a phone
  - `state-share-pandemic-light.png`、`state-share-pandemic-dark.png`：占比模式、仅 19+、疫情期、Toronto、完整构成 / share mode, 19+ only, pandemic period, Toronto, full mix

## 版本 / Versions

- v1（`55e5870`）：图 2 为 CMA × 季度热力图。/ Figure 2 was a CMA × quarter heatmap.
- v2：图 2 改为比例符号地图 + 悬停分析卡片，时期刷选移到第 2 步顶部。/ Figure 2 is a proportional-symbol map with a hover analysis card; the period brush moved to the top of Step 2.
