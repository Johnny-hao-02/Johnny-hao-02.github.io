# Jiahao Yang — Academic Homepage

这是一套参考 AcademicPages 栏目组织、独立实现的轻量学术个人主页。无需 Jekyll、Node.js、数据库或付费服务器。可直接发布到 GitHub Pages，也可以离线双击 index.html 预览。

## 1. 修改个人信息（只改 content.js）

用 VS Code 打开 content.js，修改双引号里的文字，保留字段名、逗号、括号。首页、侧边栏、简历和其他页面会自动同步。

- name / chineseName：姓名
- subtitle / institution / location：在读身份、学校、所在地
- email：公开联系邮箱（不想公开就写 ""）
- about：个人简介，一段一个字符串
- researchIntro / interests：研究方向
- projects：研究项目
- publications：正式论文（目前为空，不会将项目冒充论文）
- notes：研究笔记（目前为研究主题草稿，可替换）
- education / experience / skills：在线简历
- more / moreClosing：其他个人介绍
- updated：更新时间，手动更新（例如 "2027-01-01"）

当前的英文个人信息以已有简历与研究方向为基础，发布前请核对姓名、学校、学位、日期、邮箱与研究内容。网站没有使用电话和他人的头像、文章、论文。未提供的社交链接不会显示。博客草稿请确认后再对外发布。

URL 不需要写在代码中——会随 GitHub Pages 的发布地址工作。

### 添加头像

准备你自己的照片，命名为 profile.jpg（确保实际文件格式是 JPEG），放在 assets/ 文件夹。
在 content.js 设置：

    profileImage: "assets/profile.jpg",

如果使用 PNG，请相应修改文件名。头像为空就显示姓名首字母。

### 添加学术链接

    links: {
      "Google Scholar": "https://scholar.google.com/citations?user=你的真实ID",
      "GitHub": "https://github.com/你的用户名",
      "LinkedIn": "",
      "ORCID": ""
    },

只填写你真实拥有的资料链接，其他保持空字符串。

### 添加论文

只有确定真实论文信息和发表状态后，才添加：

    publications: [
      {
        authors: "J. Yang, A. Author",
        title: "论文的真实标题",
        venue: "期刊名称、年份（注明 preprint 或 accepted 等真实状态）",
        doi: "https://doi.org/真实DOI",
        paper: "files/paper.pdf",
        code: ""
      }
    ],

没有 DOI、代码链接或 PDF 时可以留空。把有公开分享权限的文件放到 files/ 目录。

### 添加自己的 CV PDF

将你愿意公开的简历导出为 PDF，命名为 CV.pdf，放入 files/ 文件夹。
然后设置：

    cvPDF: "files/CV.pdf",

导航栏的 Curriculum Vitae 将直接打开此 PDF，和参考网页的配置方式类似。不填的话，默认打开内置在线简历，可使用 Print / Save as PDF 保存一份。

## 2. 本地预览

将下载的 ZIP 解压，直接双击 index.html，用 Chrome、Edge 或 Safari 打开。
所有栏目及内容都可离线查看；若想查看 HTTPS 发布时的路径效果，可以在 VS Code 打开解压目录，使用终端：

    python -m http.server 8000

再访问 http://localhost:8000/ 。按 Ctrl+C 停止。

## 3. 创建 GitHub Pages 仓库

1. 打开 https://github.com/ ，注册或登录账户并验证邮箱。
2. 访问 https://github.com/new 。
3. Owner 选择你自己的 GitHub 账户；Repository name 必须是 `你的实际GitHub用户名.github.io`（小写）。
   例如用户名为 jiahaoyang，则仓库名为 jiahaoyang.github.io（只是示例，实际可用性取决于用户名）。
4. 选择 Public 公开仓库，不需要勾选 README、.gitignore 或 license，点击 Create repository。
5. 仓库页面里点击 uploading an existing file（如果仓库非空，则 Add file → Upload files）。
6. 打开已解压的目录，将里面的文件和子文件夹上传（不是上传整个 ZIP，也不要再套一层文件夹）。确保 index.html、content.js、assets/、research/、blog/、cv/、more/ 和 files/ 都在仓库根目录。若 GitHub 网页未上传隐藏文件 .nojekyll，也可稍后新建此空文件。
7. 点击 Commit changes。

## 4. 启用 Pages

仓库 Settings → Pages → Build and deployment：
- Source: Deploy from a branch
- Branch: main（或者你的实际默认分支）
- Folder: / (root)
- 点击 Save。

等待部署完成（可能需要几分钟，GitHub 提示最长可能约 10 分钟）。在 Settings → Pages 查看站点链接或通过 Actions 查看部署状态。

最终网址是 https://你的GitHub用户名.github.io/ 。
这不是项目子路径，不需要买域名、不需要 /repository 后缀，也不需要填写 Custom domain。不要在仓库名后额外添加项目名称。

GitHub Pages 官方指引：https://docs.github.com/en/pages/quickstart

## 5. 更新网站

修改 content.js 后，进入 GitHub 仓库根目录，点击 content.js → 铅笔编辑 → Commit changes。上传新图片、PDF 或其他文件时使用 Add file → Upload files。网页通常会自动重新部署。

## 6. 文件结构

    index.html          首页入口
    content.js         整站的文字、链接、头像和 CV 配置
    assets/style.css   页面样式（不需要修改）
    assets/site.js     页面渲染与导航（不需要修改）
    research/index.html
    blog/index.html
    cv/index.html
    more/index.html
    files/             公开 PDF 等文件
    .nojekyll          告诉 GitHub Pages 不必运行 Jekyll
    README.md          本配置说明

## 7. 常见问题

- 404：检查仓库名字是否为实际用户名.github.io、index.html 是否位于仓库根目录、Pages 是否已经启用。
- 网页丢失样式：检查 assets 目录和 style.css 是否上传成功、大小写是否一致。
- 网页空白：检查 content.js 的逗号、引号、数组括号是否被误删，可用浏览器开发者工具 Console 查看报错。
- 头像或 CV 404：检查实际路径、文件名及大小写。
- 更新后未变化：检查 GitHub Actions 的部署状态，并等待或用 Ctrl+F5 强制刷新。

请注意：GitHub Pages 是公开网页。不要上传个人证件、电话号码、私人简历、研究原始数据或其他不适合公开的信息。
