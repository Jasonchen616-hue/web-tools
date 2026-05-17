# 游戏攻略站（静态原型）

## 1. 项目说明

- 这是一个**静态游戏攻略网站原型**，用于展示首页、游戏库、专题、分类、搜索与文章详情等页面流程。
- **当前不需要后端、不需要数据库**，所有内容为前端静态数据与脚本渲染。
- 页面可**直接双击对应 HTML 文件**在浏览器中打开（`file://` 协议），无需先启动服务。

## 2. 文件结构说明

| 文件 | 说明 |
|------|------|
| `index.html` | 首页 |
| `games.html` | 游戏库 |
| `game.html` | 单个游戏专题页（攻略列表） |
| `category.html` | 攻略分类列表页 |
| `search.html` | 搜索结果页 |
| `article.html` | 攻略详情页 |
| `site-data.js` | 统一静态数据源（`window.SITE_DB`） |
| `main.js` | 首页逻辑 |
| `games.js` | 游戏库页逻辑 |
| `game.js` | 游戏专题页逻辑 |
| `category.js` | 分类页逻辑 |
| `search.js` | 搜索页逻辑 |
| `article.js` | 文章详情页逻辑（正文仍为页内静态对象） |
| `styles.css` | 全站统一样式 |
| `data.js` | 可选兜底：在未加载 `site-data.js` 时提供 `SITE_DATA`（正常流程以 `site-data.js` 为准） |

其他：`category.html` / `games.html` 等页面底部可能含极短内联脚本（如顶栏搜索跳转），与主逻辑脚本分离。

## 3. 数据维护说明

- **游戏数据**：在 `site-data.js` 的 **`games`** 数组中维护（含 `id`、`name`、`types`、`description`、`guideCount`、`heat`、`href`、`coverTone` / `cover` / `coverAlt` / `coverSource` 等）。
- **攻略数据**：在 **`guides`** 数组中维护（含 `id`、`title`、`gameId`、`gameName`、`category`、`summary`、`difficulty`、`date`、`views`、`searchKind`、`href`、`beginnerPick` 等）。
- **分类数据（首页图标卡等）**：在 **`categories`** 中维护。
- **首页各区块**：通过 **`home`** 配置（如 `hotGameIds`、`latestGuideIds`、`hotGuideRank`、`beginner` 等）引用上述 `games` / `guides` 的 id。
- **游戏专题页**：通过 **`gameTopicPage`** 配置（如 `gameId`、`listGuideIds`、`readingOrder`、`hotRank`、文案与元信息等）。
- **分类列表页**：通过 **`categoryPage`**（如 `listGuideIds`、`sidebar`）控制列表与侧栏。

修改数据后保存，刷新浏览器即可看到效果（无需编译）。

## 4. 图片维护说明

- **推荐图片目录**：`assets/images/games/`（可按游戏 id 或文件名自行约定子路径）。
- **`cover` 为空**：使用与色相变量相关的**渐变占位**，与早期原型一致。
- **`cover` 填写本地相对路径**（如 `assets/images/games/xxx.jpg`）：在卡片封面区域显示图片，**等比例裁切**样式见 `styles.css`。
- **图片加载失败**：脚本会移除图片节点并去掉「有图」状态，**自动回退**到渐变占位。
- **不建议**在 `cover` 中直接使用外网图片链接（依赖网络、易失效，且不利于离线打开）。

## 5. 本地运行说明

- **默认**：直接双击任意入口 HTML（如 `index.html`）即可浏览。
- **可选本地静态服务**（便于统一路径习惯或后续联调）：在项目根目录执行：

  ```bash
  python3 -m http.server 8000
  ```

  浏览器访问 `http://127.0.0.1:8000/` 即可。

## 6. 后续扩展建议

- 优先在静态站中**补全页面流程与真实文案/图片**，再考虑动态化。
- 后期若需要接口与持久化，可评估 **FastAPI + SQLite** 等轻量组合，由后端生成 JSON 或模板数据供前端替换 `SITE_DB` 来源。
- **不建议**在内容与交互未稳定前接入过于复杂的后端与权限体系，以免维护成本陡增。

## 7. 注意事项

- **不要随意调整 `<script>` 引入顺序**：依赖 `SITE_DB` 的页面须**先加载 `site-data.js`，再加载该页业务脚本**（如 `main.js`、`games.js` 等）。
- **不要删除 `site-data.js`**：否则多页数据与首页组装会缺失或退化为空/兜底行为。
- 导航中**尚未实现的栏目**可继续用 **`#`** 占位，待有对应页面后再改为真实路径。

---

维护过程中若新增页面，请在本 README 的「文件结构」与「脚本顺序」中同步补充说明，便于后续协作。
