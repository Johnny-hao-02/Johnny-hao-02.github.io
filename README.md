# Jiahao Yang's Academic Homepage

个人主页：https://johnny-hao-02.github.io/

## 1. 以后怎么更新网页？

**只修改仓库根目录里的 `content.js` 即可。**

1. 打开 GitHub 仓库，点击 `content.js`。
2. 点击右上角铅笔（Edit）。
3. 修改文字，然后点击 Commit changes。
4. 等待 GitHub Pages 更新，强制刷新网页（Windows：Ctrl + F5；Mac：Command + Shift + R）。

不需要修改 HTML、不需要安装软件、不需要运行构建命令。

## 2. 文字在哪里改？

| 想修改什么 | 在 content.js 中找 |
|---|---|
| 姓名、身份、学校、所在地、邮箱 | name、chineseName、subtitle、institution、location、email |
| 首页 About me | about |
| 首页研究兴趣 | researchIntro、interests |
| 论文 | publications |
| 没有论文时的提示 | publicationEmpty |
| 科研项目 | projects |
| Blog 文章 | notes |
| 简历 PDF | cvPDF |
| CV 教育经历 | education |
| CV 工作经历 | experience |
| CV 技能 | skills |
| More 内容 | more、moreClosing |
| 头像 | profileImage |
| 左侧学术及社交链接 | links |
| 更新时间 | updated |

### 修改介绍

如果姓名也写在 About me 中，修改姓名时记得一并修改该段介绍。

例如把 `about` 改为下方格式。每个字符串是一段文字：

```js
about: [
  "第一段英文介绍。",
  "第二段英文介绍。"
],
```

### 删除内容 / 暂时隐藏栏目正文

文字清空为 `""`，列表清空为 `[]`。例如：

```js
researchIntro: "",
interests: [],
publications: [],
publicationEmpty: "",
projects: [],
notes: [],
education: [],
experience: [],
skills: [],
more: [],
moreClosing: "",
cvPDF: "",
```

没有内容的栏目自动隐藏正文及子标题，但顶部导航和该页面的大标题仍然存在。

不要删除或注释掉文件最后的 `};`，不要漏掉中间的逗号和引号。一般不必使用 `//` 注释内容。

### 添加论文

在 `publications: []` 里添加一条或多条真实论文：

```js
publications: [
  {
    title: "Paper title",
    authors: "J. Yang, A. Author",
    venue: "Journal name, year",
    doi: "",
    paper: "",
    code: ""
  }
],
```

填写真实 DOI、PDF 或代码地址即可，没有的保持空字符串。

### 添加 Blog

```js
notes: [
  {
    title: "Blog title",
    label: "Research note",
    summary: "一句话简介。",
    paragraphs: ["第一段正文。", "第二段正文。"]
  }
],
```

点击文章标题可展开正文。

### 添加 CV / 项目 / More

```js
education: [
  { school: "University", degree: "Degree", dates: "2026 – Present", place: "City" }
],
experience: [
  { title: "Experience title", dates: "2026", description: "Description" }
],
projects: [
  { title: "Project title", status: "Status", description: "Description" }
],
skills: ["Python", "R"],
more: [
  { title: "Section title", text: "Description" }
],
```

修改具体字段，不要把整段示例直接追加到文件末尾。

### 更换头像、上传简历、添加链接

- 头像：在 `assets/` 上传自己的 `profile.jpg`，然后写 `profileImage: "assets/profile.jpg"`。
- 简历：在 `files/` 上传 `CV.pdf`，然后写 `cvPDF: "files/CV.pdf"`。顶部 Curriculum Vitae 将直接打开 PDF；不填则显示在线简历。
- 其他 PDF：放入 `files/`，论文的 `paper` 写入对应路径。
- Google Scholar、GitHub、LinkedIn 等：在 `links` 对应位置填入自己的完整网址。不填就不显示。

## 3. 哪些文件不用改？

- `index.html` 和 `research/blog/cv/more` 里的 `index.html`：页面入口。
- `assets/site.js`：动态显示内容、导航和交互。
- `assets/style.css`：字体、颜色、布局。
- `content.js`：所有日常需要更新的信息。

网页全部由 JavaScript 生成，不再有重复的静态个人资料，也不需要 build-static.cjs。

## 4. 从旧版升级（只做一次）

把新版压缩包解压后，将其中的文件和文件夹上传到仓库根目录，覆盖同名文件。
旧版的 `build-static.cjs` 和 `UPDATE_README.md` 可以在 GitHub 仓库中删除，已经不再使用。
不要上传压缩包本身，也不要额外套一个文件夹。
保留你已有的头像、PDF 附件以及 Pages 设置，不必重新创建仓库。

## 5. 预览和发布

本地：用浏览器打开根目录的 `index.html`；网页需要启用 JavaScript。建议用同一个文件夹内的全部源码进行预览。
线上：Pages 的发布源设为 main 分支和 / (root)。每次提交修改后自动部署。
如果暂停发布，继续保持原来的取消发布状态，等内容确认后再启用 Pages。

如果页面出现 “Unable to load content.js”，说明内容文件没有加载或存在语法错误。检查 `content.js` 的标点、最后的 `};`，并确认文件已经提交到仓库根目录。不要直接上传不愿公开的个人资料或附件。
