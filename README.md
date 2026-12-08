# fjichang.blog — 纯静态 HTML + 原生 CSS 博客知识库

围绕「翻墙机场推荐」与机场服务相关主题组织的纯静态博客知识库网站，**零构建器、零外部 JS 框架或组件库**，所有 CSS、JS、图片与站内页面跳转链接均严格采用相对路径，支持本地直接双击（`file://` 协议）预览及直接部署上线。

## 目录结构

```text
├── index.html                  # 首页
├── about.html                  # 关于页面
├── contact.html                # 联系页面
├── privacy.html                # 隐私说明页面
├── search.html                 # 站内搜索页面（支持 file:// 离线检索）
├── 404.html                    # 404 错误页面
├── robots.txt                  # 搜索引擎抓取规则
├── sitemap.xml                 # XML 站点地图
├── favicon.svg                 # 站点图标
├── css/
│   └── style.css               # 全站原生 CSS 样式
├── js/
│   ├── main.js                 # 移动端菜单与本地搜索脚本（纯原生 JS）
│   └── search-data.js          # 本地搜索索引数据
├── images/                     # 静态 SVG 配图（1200x630）
├── _templates/
│   └── article-template.html   # 新增文章 HTML 模板
├── knowledge/                  # 知识库栏目及文章
├── recommendations/            # 机场推荐栏目及文章
├── reviews/                    # 机场测评栏目及文章
├── rankings/                   # 机场排行栏目及文章
├── tutorials/                  # 使用教程栏目及文章
├── blog/                       # 博客文章栏目及文章
└── tags/                       # 标签索引页
```

## 本地预览与部署到 fjichang.blog

- **本地双击预览**：直接双击打开 `index.html`（`file://` 协议）即可浏览全部栏目、文章、图片与站内搜索，所有相对路径均可正常加载与跳转。
- **直接部署上线**：无需任何构建命令，直接将整个项目目录上传至 Cloudflare Pages（构建命令留空、输出目录填 `.`）、GitHub Pages、Netlify 或 Nginx 静态根目录并绑定 `fjichang.blog` 即可。

## 后续维护清单

1. 复制 `_templates/article-template.html` 到对应栏目目录新建文章，并在对应栏目 `index.html` 与 `js/search-data.js`、`sitemap.xml` 中补充条目。
2. 编写新页面时，务必保持所有 `href`、`src` 使用相对路径（如 `../css/style.css`、`../images/...`），禁止使用 `/` 开头的根绝对路径。
3. 上线前核对 `contact.html` 中的联系邮箱 `contact@fjichang.blog` 是否已配置真实收件转发，并在搜索引擎站长平台提交 `https://fjichang.blog/sitemap.xml`。
