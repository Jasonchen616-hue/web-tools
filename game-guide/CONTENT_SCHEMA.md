# 内容数据结构规范（CONTENT_SCHEMA）

本文档描述静态游戏攻略站的内容数据约定，供维护 `site-data.js`、编写真实攻略内容，以及未来迁移到 **SQLite** 时对照使用。  
**当前阶段不建库、不接后端**；线上仍以 `window.SITE_DB` 为单一数据源。

---

## 1. 游戏数据结构 `games`

每条游戏记录建议包含以下字段：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | string | 是 | **唯一标识**，建议使用 **英文小写 + 短横线**，如 `dont-starve`、`ark-survival-evolved`（与现有 `g1` 等可并存迁移时统一） |
| `name` | string | 是 | 游戏**中文名**（展示用） |
| `originalName` | string | 否 | 游戏**原名**（如英文标题），便于检索与 SEO |
| `types` | string[] | 是 | 游戏**类型**标签数组，如 `["生存","多人联机"]` |
| `genre` | string | 建议 | **主类型**一句话，用于首页卡片副标题等 |
| `description` | string | 是 | **游戏简介**（专题页、游戏库卡片可用） |
| `guideCount` | number | 建议 | **攻略数量**（展示用，可与实际 `guides` 统计对齐） |
| `heat` | string | 建议 | **热度**展示文案，如 `高`、`极高` |
| `href` | string | 是 | 专题页链接；当前静态站多为 `game.html`，后期可带查询参数或独立 slug |
| `cover` | string | 否 | **本地封面**相对路径，空则渐变占位 |
| `coverAlt` | string | 建议 | 封面 **alt**，建议「游戏名 + 封面」 |
| `coverSource` | string | 否 | **图片来源**说明（版权/作者/站内自制） |
| `platforms` | string | 否 | **支持平台**，如 `Windows / macOS` |
| `multiplayer` | string | 否 | **联机**说明，如 `支持在线联机` |
| `updateDate` | string (ISO 日期) | 否 | **资料/条目**更新时间，与攻略 `updatedAt` 区分 |

**说明**：现有 `site-data.js` 可能使用 `coverTone` 等占位字段；迁移时可保留映射列或写入 `cover` 后弃用色相占位。

---

## 2. 攻略数据结构 `guides`

每篇攻略建议包含：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | string | 是 | **唯一标识**，建议英文短横线，如 `dont-starve-spring-rain` |
| `title` | string | 是 | **攻略标题** |
| `gameId` | string | 是 | 所属游戏 **`games.id`** |
| `gameName` | string | 建议 | 所属游戏**中文名**（列表展示冗余，便于静态页不联查） |
| `category` | string | 是 | **攻略分类**（与筛选、统计一致，见第 4 节枚举） |
| `categoryLabel` | string | 否 | **分类展示名**（可含空格或符号，如 `Boss 打法`） |
| `tags` | string[] | 否 | **标签**，如 `["联机版","四季"]` |
| `summary` | string | 是 | **摘要**（列表、搜索、卡片） |
| `difficulty` | string | 建议 | **难度**，如 `新手`、`进阶`、`高阶`（可与 UI 文案统一） |
| `date` | string (ISO 日期) | 是 | **发布日期** |
| `updatedAt` | string (ISO 日期) | 否 | **更新时间** |
| `views` | number | 建议 | **阅读量**（整数；展示可格式化为「万」） |
| `searchKind` | string | 建议 | **搜索筛选类型**，如 `攻略`、`新手`、`进阶`、`热门`、`游戏`（与搜索页 chip 一致） |
| `href` | string | 是 | 详情链接；当前多为 `article.html`，后期可为 `article.html?id=` 或 `/guides/:slug` |
| `beginnerPick` | boolean | 否 | 是否 **新手推荐** |
| `cover` | string | 否 | **文章封面**相对路径（列表/相关推荐用） |
| `seoTitle` | string | 否 | **SEO 标题**（可默认等于 `title`） |
| `seoDescription` | string | 否 | **SEO 描述**（可默认截断 `summary`） |

**关联**：首页 `home`、专题 `gameTopicPage.listGuideIds`、分类 `categoryPage.listGuideIds` 等应**只引用 `guides.id`**，避免在多处重复整篇攻略对象。

---

## 3. 文章正文结构 `articleContent`

正文由**块数组**组成，便于 `article.js` 渲染或与 DB 中 JSON 列对齐。建议块类型如下：

### `h2` — 二级标题

```json
{ "type": "h2", "text": "开局准备" }
```

### `h3` — 三级标题

```json
{ "type": "h3", "text": "角色与出生点检查" }
```

### `p` — 段落

```json
{ "type": "p", "text": "开局的核心不是立刻建家，而是先确认周围环境是否安全。" }
```

### `ul` — 无序列表

```json
{ "type": "ul", "items": ["优先收集树枝、草、燧石", "尽快做出斧子与镐子"] }
```

### `ol` — 有序列表

```json
{ "type": "ol", "items": ["草 / 树枝 / 燧石", "浆果丛与胡萝卜", "金子与石头"] }
```

### `tip` — 提示块

```json
{ "type": "tip", "title": "阅读提示", "text": "游戏随机性很强，请把本文当作优先级清单。" }
```

### `warning` — 警告块（后续可在 `article.js` 增加渲染分支）

```json
{ "type": "warning", "title": "注意", "text": "联机请遵守服务器规则，慎用控制台指令。" }
```

### `code` — 代码或参数块

```json
{ "type": "code", "caption": "常用快捷键", "code": "TAB  地图\n空格  最近对象交互" }
```

### `table` — 表格块（后续可扩展列为 `headers` + `rows`）

```json
{
  "type": "table",
  "caption": "装备对比（示例）",
  "headers": ["装备", "伤害", "耐久"],
  "rows": [
    ["矛", "中", "高"],
    ["火腿棒", "高", "中"]
  ]
}
```

**约定**：每篇完整文章还可包含顶层 `meta`（标题、游戏、分类、作者、发布时间等）与 `toc`（目录锚点与 `h2`/`h3` 的 `id` 对齐），与现有静态 `ARTICLE` 对象结构兼容扩展。

---

## 4. 分类 `categories`

当前攻略分类枚举（与筛选、首页分类卡一致）：

- 新手入门  
- 资源采集  
- 建造/家园  
- 武器装备  
- Boss打法  
- 地图探索  
- 联机玩法  
- MOD推荐  

**说明**：`guides.category` 应与上述之一严格一致（或建立「规范名 → 展示名」映射表）；`categoryLabel` 用于带空格或符号的展示。

---

## 5. 图片资源规范

### 目录建议

| 路径 | 用途 |
|------|------|
| `assets/images/games/` | **游戏封面** |
| `assets/images/articles/` | **攻略文章**插图/封面 |
| `assets/images/icons/` | **图标**（分类、功能等） |

### 命名规则

- 仅使用 **英文小写**  
- 单词之间用 **短横线 `-`**  
- **不使用中文文件名、空格、特殊符号**  

**示例**：

- `dont-starve-cover.jpg`  
- `ark-beginner-guide-01.jpg`  
- `category-icon-boss.svg`（若使用矢量）  

在 `site-data.js` 中 `cover` 等字段填写**相对 HTML 的路径**，如 `assets/images/games/dont-starve-cover.jpg`。

---

## 6. 后续 SQLite 表结构草案（设计说明，无 SQL）

仅表级意图，**实施时再写 DDL 与索引**。

| 表名 | 用途 |
|------|------|
| **games** | 游戏主数据，对应本文 §1 字段；`id` 主键 |
| **categories** | 分类字典（名称、排序、展示名、图标路径等） |
| **guides** | 攻略主表：`game_id` 外键、`category_id` 或规范分类字符串、摘要、难度、日期、阅读量、SEO、`search_kind`、`beginner_pick`、`cover` 等 |
| **guide_tags** | 多对多：`guide_id` + `tag`（或独立 `tags` 表再关联） |
| **guide_images** | 攻略附图：`guide_id`、路径、排序、`alt`、来源说明 |
| **users** | 后期作者/编辑账号（当前静态站可不填） |
| **guide_drafts** | 草稿与审核流程（可选，上线后再做） |

**正文**：可在 `guides` 上增加 `content_json`（存 §3 块数组），或拆 `guide_blocks` 行表；迁移时从 `site-data.js` 导出 JSON 导入即可。

**当前**：**不创建数据库**；以本文与 `CONTENT_SCHEMA.md` / `README.md` 为契约，后续再落库。

---

## 7. 维护原则

1. **当前阶段**仍以 **`site-data.js`**（`window.SITE_DB`）为唯一主数据；不要在多个页面 JS 里复制维护同一份游戏或攻略全量列表。  
2. **新增游戏**：优先在 **`games`** 追加，再在 `home` / 筛选等处引用其 `id`。  
3. **新增攻略**：优先在 **`guides`** 追加，首页/分类/专题通过 **`listGuideIds` / `home.*GuideIds`** 等引用 **`guides.id`**。  
4. **图片**：优先 **本地相对路径**；**不要**在内容里长期依赖外网热链。  
5. **脚本顺序**：先 **`site-data.js`**，再页面脚本（见 `README.md`）。  
6. 字段演进时，先更新 **本文档** 与 **`site-data.js`**，再改渲染逻辑，避免前后端/静态不一致。

---

*文档版本：与静态原型仓库同步维护；变更时请更新修订说明或提交记录。*
