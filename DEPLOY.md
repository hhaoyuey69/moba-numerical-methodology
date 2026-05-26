# GitHub Pages 部署 · 5 步指南

将本项目部署到 `https://hhaoyuey69.github.io/moba-numerical-methodology/` 的完整步骤。

预计耗时：**5~10 分钟**（首次部署）

---

## 第 1 步 · 在 GitHub 网页上新建仓库

1. 打开 https://github.com/new
2. 填写：
   - **Owner**：`hhaoyuey69`
   - **Repository name**：`moba-numerical-methodology`
   - **Description**（可选）：`MOBA 数值差异分析与方法论沉淀 · 个人作品集`
   - **Public**（必选——免费账号 Pages 公开访问需要 Public 仓库）
   - **不要**勾选 "Add a README file" / "Add .gitignore" / "Choose a license"——本地已经有了
3. 点击 **Create repository**

创建完成后会跳转到一个空仓库页面，会提示你怎么 push existing repository。

---

## 第 2 步 · 在本地初始化 git 仓库

打开 Git Bash，进入项目目录：

```bash
cd "C:/Users/edbertlu/WorkBuddy/automation-2026-05-08-task-1/moba-numerical-methodology"

git init
git add .
git commit -m "init: 数值差异方法论作品集 v1"
git branch -M main
```

如果 `git config` 第一次用，先告诉 git 你是谁（仓库才能记录提交人）：

```bash
git config --global user.name "hhaoyuey69"
git config --global user.email "你的邮箱"
```

---

## 第 3 步 · 关联远程仓库 + push

```bash
git remote add origin https://github.com/hhaoyuey69/moba-numerical-methodology.git
git push -u origin main
```

第一次 push 会要求登录 GitHub：
- 用户名输 `hhaoyuey69`
- 密码不能直接用账号密码（GitHub 已不支持），需要用 **Personal Access Token (PAT)**：
  - 打开 https://github.com/settings/tokens
  - 点 "Generate new token (classic)"
  - 勾选 `repo` 权限即可，过期时间随意（建议 90 天）
  - 生成后**立即复制 token**（关闭后看不到了）
  - push 时把 token 当密码粘贴进去

push 成功后，刷新 GitHub 仓库页，会看到所有文件。

---

## 第 4 步 · 启用 GitHub Pages

1. 在仓库页面点 **Settings**（仓库右上角的标签）
2. 左侧菜单找到 **Pages**
3. **Source** 选择 `Deploy from a branch`
4. **Branch** 选 `main` / 文件夹选 `/ (root)`
5. 点 **Save**

页面顶部会出现一个绿色框，告诉你部署网址，**等 1~3 分钟**让 GitHub 构建。

最终访问地址：

> **https://hhaoyuey69.github.io/moba-numerical-methodology/**

---

## 第 5 步 · 验证 + 把 URL 加到简历

部署成功后，建议手动点几个关键链接确认全部正常：

- [ ] 首页正常显示（KPI 看板 + 5 方法论卡片）
- [ ] M1~M5 五个方法论页面能进入
- [ ] case-1 / case-2 两个案例能进入
- [ ] 首页 12 表导航的 "已精读 ↗" 链接能跳到 tables-source 下的精读页
- [ ] resume/resume.html 能正常预览（这一页只为打印优化，可能屏幕看略素）

确认无误后：

1. 把 URL 添加到简历 / Boss 直聘 / GitHub 个人主页
2. 把 PDF 简历附件 `Felix_数值方法论沉淀_简历附件.pdf` 当作单独附件投递

---

## 后续维护

修改任何 HTML 后，重新部署只需：

```bash
git add .
git commit -m "update: 描述本次改动"
git push
```

GitHub Pages 会在 1~2 分钟后自动重新构建。

---

## 常见问题

**Q: 部署后链接 404？**
A: 等 3 分钟。第一次构建有时较慢。仍然 404 检查 Settings → Pages 是否真的保存了。

**Q: 中文文件名链接打不开？**
A: 已经在打包时把底稿目录改名为 `tables-source/`，但底稿内的文件名（如 `第7张表-装备属性价值.html`）还是中文——大多数浏览器会自动 URL 编码，不影响访问。

**Q: 想用自定义域名？**
A: Settings → Pages → Custom domain 填入域名，再去域名服务商加 CNAME 记录指向 `hhaoyuey69.github.io`。

**Q: Token 用完忘了怎么办？**
A: 重新生成一个，旧的会失效。建议保存到密码管理器。
