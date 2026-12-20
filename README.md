# 大退网

两页静态网站：`index.html` 查看票务投诉数据；`help.html` 整理退票流程、材料、费用和申请草稿。

## 本地运行

需要 Python 3.11+、Node.js 22+（测试）和 curl（公开数据采集），无第三方软件包依赖。

```sh
python3 scripts/build.py
python3 -m http.server 8765 --bind 127.0.0.1 --directory _site
```

- 数据页：http://127.0.0.1:8765/
- 退票指南：http://127.0.0.1:8765/help.html

```sh
node --test tests/*.test.cjs
python3 -m unittest discover -s tests -p 'test_*.py' -v
python3 scripts/validate_data.py
```

## 数据来源与更新方式

### 近期报告

首页默认展示[网经社 / 电诉宝 2026 年 11 月票务月报](https://imgs-b2b.100ec.cn/detail--6666765.html)，2026-12-11 发布。另可切换第三季度电诉宝报告、黑猫 2026 年上半年报告。期间、来源、覆盖范围及样本总量是否披露分别记录，不将跨期或跨源数据拼成一个总数。

公开报告由原文核对后录入；新报告应先核实再更新 `reports` 和 `sources`。没有按百分比反推出未披露的样本量。

### 当前品牌累计统计

`python3 update_data.py` 请求消费保公开品牌统计接口。已通过消费保当前官网的品牌搜索结果逐一核对以下 ID 及统计数值：

| 平台 | 消费保品牌 ID |
|---|---:|
| 大麦网 | 18293 |
| 猫眼 | 18295 |
| 秀动 | 24990 |
| 淘票票 | 18299 |
| 摩天轮票务 | 18319 |
| 纷玩岛 | 54467 |

接口：`https://api.xfb315.com/brand/getBrandStatistics?brand_id={id}&type=all`

当前官网：`https://www.xfb365.com/brands/{id}`

数据为源站品牌累计投诉，累计起始日期未披露，并非只含演唱会或退票。`end` 为源站“已完成”，`reply_count` 为“已回复”，都不等于实际退款结果。源站没有提供对应订单总数，因此不计算投诉发生率。

每次记录 UTC 采集时间与公共聚合响应：

- `platforms[].observedAt`：该平台最近成功取数时间。
- `collection`：每个平台本次状态、最近尝试和成功时间、原始公开计数。
- `snapshots/latest.json`：供页面读者核查的最近一次响应依据。
- `history`：新的成功采集日快照。同一天更新保留各平台各自的取数时间，失败平台不会被写成新观测。

网络或格式错误时保留最后成功数值和时间，标记 `stale` / `unavailable`。全部失败不追加历史。报告的核对时间不因 API 取数而变化。原始旧数据在 `archive/legacy-2026-12-20.json`，不与新曲线拼接，也不发布到站点。

### 近期报道

仅展示公开报道中的简要问题线索、投诉日期和原文链接；标明截至报道时结果尚未核实，不当作本站投诉数据库的全量样本。

## GitHub Pages

部署地址：https://goodlucktian.github.io/datui/

仓库 Settings → Pages 的 Source 已切换为 **GitHub Actions**。`pages.yml` 对 `master` 的推送执行数据校验、工具测试和构建，通过后发布 `_site/`；PR 仅运行检查。

`daily-update.yml` 每 6 小时尝试采集公开累计数据，并提交 `data.js` 和 `snapshots/latest.json`；无真实值的失败状态也保留，避免伪装刷新。Pages 用 `workflow_run` 在数据工作流完成后接续发布，兼容 `GITHUB_TOKEN` 提交不触发 push 工作流的情况。

只发布 HTML、`assets/`、`data.js`、`snapshots/`。源代码脚本、归档、测试和 Netlify 配置不进入发布目录。Netlify 继续停止自动构建和发布。

## 退票指南与工具

- 核对规则 → 保存材料 → 向平台明确申请 → 仍未解决时选择正式渠道。
- 按场景整理材料；输入票价、张数和费率试算费用。
- 生成可编辑草稿，复制或下载 TXT。
- 页面输入仅在浏览器当前页面内使用，不上传、不持久化，不代为提交投诉。

费率需用户按具体场次填写；未接入逐场演出的退票规则库，不保证退款结果。
