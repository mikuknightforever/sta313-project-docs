# Q3 · Kunjing Tian 的滚动叙事版本

基于 `q3-filled-map` 的 `e25b7442adea8411fee458c13b82cb75fb6a8fc6`，供电脑网页展示与组内评审。

- 浅米白背景，保留研究总标题、各视图章节标题、所有图表小标题与相关性小节标题；每张图下提供精简灰色说明。
- 高度图例与 Thunder Bay 小地图位于地图画布左侧的小栏内，主地图不再为上方图例预留空白；桌面时间筛选与缩略轴并排。
- 四个视图：Ontario duration mix、3D Filled map、regional ranking、unemployment context。
- 移除顶部 Duration / Regions / Ranking / Context 导航，滚动或方向键切换视图；地图只保留 3D Filled map 和旋转。
- 城市选择与时间筛选跨视图保留；Ranking 保留排序，移除 Show as table。
- 原有课程数据及统计计算沿用 Filled map 分支。D3 7.9.0 随源码提供，许可见 `assets/vendor/D3-LICENSE.txt`。

## 本地打开

下载本分支的完整仓库，在仓库根目录运行：

```sh
python3 -m http.server 8013 --bind 127.0.0.1
```

在 Chrome 中访问 <http://127.0.0.1:8013/design/q3/prototype/>。请通过服务器访问，CSV 与 GeoJSON 需要 HTTP 加载。

## 检查记录

JavaScript 语法检查通过；电脑浏览器已检查四个视图、正反方向转场、地图旋转、城市选择、时间筛选，以及米白底色和 Ranking 按钮移除。
