# STRIDE — 原创球鞋店演示站（交付文档）

> 给跨境卖家的 Shopify 建站服务演示案例。全部商品、文案、图形均为原创，未抄取任何第三方站点内容。

## 一、访问方式

- 本地：`http://127.0.0.1:4174/`
- 公网（临时隧道）：`https://keys-clinton-emissions-corporation.trycloudflare.com`
- 源码目录：`C:\Users\juno\Documents\deepseek-harness\default-workspace\stride-shop\`

## 二、页面清单（13 个）

| 页面 | 文件 | 说明 |
|---|---|---|
| 首页 | index.html | Hero、分类、Best Sellers、品牌故事、New Arrivals、博客预览、订阅栏 |
| 商品列表 | collection.html | 分类筛选、尺码筛选、排序、搜索词过滤 |
| 商品详情 | product.html | 规格/尺码选择、数量、加入购物袋、收藏、评分与评价、相关推荐 |
| 心愿单 | wishlist.html | 收藏的商品集合 |
| 结账页 | checkout.html | 演示结账流程（不真实扣款） |
| 品牌故事 | about.html | 品牌定位与理念 |
| 博客列表 | blogs.html | 3 篇原创文章 |
| 博客正文 | blog-post.html | 文章详情 |
| 联系我们 | contact.html | 表单 + 商家信息 |
| FAQ | faq.html | 常见问题折叠面板 |
| 物流政策 | shipping-policy.html | 含商家信息 |
| 退换政策 | refund-policy.html | 含商家信息 |
| 隐私政策 | privacy-policy.html | 含商家信息 |

## 三、功能对照（对应服务套餐表）

- ✅ 首页设计 / 产品页面 / 产品系列页面 / About / Contact / FAQ / 结账页 / Blogs / 政策页
- ✅ 响应式布局（手机 / 平板 / 电脑）
- ✅ 颜色（款式）选择器、尺码选择器
- ✅ 相关产品推荐
- ✅ 产品评价 / 评分
- ✅ 产品徽章（NEW / SALE）
- ✅ 收藏与心愿单（本地存储）
- ✅ AJAX 购物袋（抽屉式，免刷新）
- ✅ 折扣码（演示码 STRIDE10，9 折）
- ✅ 会员注册 / 登录（演示，数据存浏览器）
- ✅ 站内搜索
- ✅ 搜索 / 筛选功能
- ✅ 公告栏、邮件订阅表单
- ✅ 多种支付方式展示（Visa / MasterCard / PayPal / Apple Pay）
- ⚠️ 支付、物流、会员账户等真实交易能力需要 Shopify 平台承载（见第四节）
- ⚠️ 多语言 / 多货币：Shopify 原生支持，接入平台后开启

## 四、搬到真 Shopify 的步骤（Dawn 主题）

1. **注册 Shopify**：客户本人注册（或你注册 Partner 账号代管），开启试用。
2. **安装 Dawn 主题**（Shopify 官方免费主题，就是这种简约电商风）。
3. **改品牌**：后台 → 在线商店 → 主题 → 自定义：Logo、配色（本演示用黑色 `#141414` + 电光橙 `#ff4b1f`）、字体、导航菜单。
4. **建系列**：Running / Basketball / Lifestyle / Sale；**导入商品**：把 `js/data.js` 里的 10 个商品（名称、价格、描述、尺码）录入商品库，图片用 `assets/01~10.svg`（可先换成实拍图）。
5. **建页面**：About / FAQ / Contact / 三个政策页 — 内容直接复制本项目对应 HTML 的正文。
6. **配置**：域名（客户实名买）、免费企业邮箱（腾讯/阿里云）、支付（客户自己的 Stripe/PayPal/信用卡通道）、物流（运费规则 $75 包邮）、折扣码（STRIDE10 这种，Shopify 后台直接建）。
7. **测试下单** → 用 Shopify 测试支付模式走一遍 → 上线。

> 本项目是"前端高保真演示"，用来向客户展示效果和流程；真实收单必须在 Shopify 后台完成（KYC、支付通道、物流都绑定在客户公司主体上）。

## 五、商家信息（按客户提供已填入）

处处已统一为：

```
KUNGANG DIGITAL TECHNOLOGY CO., LIMITED
RM 1905 NAM WO HONG BLDG, 148 WING LOK ST, SHEUNG WAN, HONG KONG
info@kungangdigital.com
```

出现位置：页脚、联系页、结账页、三个政策页、FAQ 演示说明。

> 提醒：正式上线前请确认该公司确为客户真实注册主体（Shopify/支付 KYC 会核验）。

## 六、修改方式

- 商品数据：`js/data.js`（改名称/价格/描述/徽章）
- 文案与页面：对应 `.html` 文件
- 配色：`css/style.css` 顶部 `:root` 变量
- 图标/图片：`assets/*.svg`（生成脚本 `tools/gen-sneakers.js` 可批量换配色）
