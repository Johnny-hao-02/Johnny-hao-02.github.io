# 网站修复补丁（v2）
适用于已经部署到 Johnny-hao-02.github.io 的上一版网站。
此次仅增加静态 HTML 兜底、JavaScript 安全渲染和生成工具；不改动个人资料 content.js、样式 assets/style.css、照片或文件。

## 如何更新 GitHub 网站
1. 解压本补丁（不是上传 ZIP）。
2. 登录 https://github.com/Johnny-hao-02/Johnny-hao-02.github.io ，选择 main 分支。
3. Add file → Upload files，把补丁内的文件及文件夹拖进去（保留层级及同名文件路径）。同名文件应覆盖。
4. Commit changes，等待 Actions/Pages 的部署成功。按 Ctrl+F5（Windows）或 Command+Shift+R（Mac）强制刷新。
不必调整 Pages 设置，不必更改域名或删除仓库。

补丁文件：
- index.html
- research/index.html
- blog/index.html
- cv/index.html
- more/index.html
- assets/site.js
- build-static.cjs
- UPDATE_README.md

## 更新后的行为
不支持 JavaScript、content.js/site.js 请求失败或发生代码错误时，静态页面依然可读、可导航。脚本正常工作时，会继续使用 content.js 最新内容渲染。页面不会因为整个渲染过程中的错误而被清空。

正常更新内容仍只需改 content.js。为了让无脚本版本、搜索引擎可读内容也同步，推荐在本地安装 Node.js（如果已经安装就无须重复安装），在完整的网站目录运行：
    node build-static.cjs
这会根据 content.js 重建五个 HTML 页面。提交新生成的 HTML 和 content.js 后部署即可。这一步不是浏览或 GitHub Pages 部署所必需的，但尤其在需要删除旧公开信息时应确保静态内容同步。
若你此前已修改过个人信息，先使用仓库中最新的 content.js，运行该命令后再上传补丁。

静态页面的导航会使用显式 index.html 路径以兼容本地双击预览，线上 JavaScript 正常时自动使用原先的栏目路径。

注意：修复包并未修改你的远程仓库；必须上传并提交上述文件才能使修复生效。
