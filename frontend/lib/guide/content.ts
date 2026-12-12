// SPDX-FileCopyrightText: Copyright (c) 2026, NVIDIA CORPORATION & AFFILIATES.
// All rights reserved.
// SPDX-License-Identifier: Apache-2.0

import type { GuideSection } from '@/types/guide';

export const GUIDE_SECTIONS: GuideSection[] = [
	{
		id: 'overview',
		stepLabel: '01',
		title: '这款软件是什么？能帮你解决什么问题？',
		summary:
			'Auto-Ontology 在你的数据库和 AI 提问之间建立了一层可治理的“业务语义本体”，让 AI 先读懂业务口径，再生成准确可核对的 SQL 查询。',
		items: [
			{
				title: '为什么不直接让大模型查库？',
				body: '真实业务数据库往往表多、字段名晦涩、不同部门对“活跃客户”“净收入”等口径理解不一致。如果直接把表结构丢给大模型，模型很容易连错表、用错字段或编造指标。',
			},
			{
				title: 'Auto-Ontology 的三步工作方式',
				body: '第一步，软件自动读取源数据库的表结构、样例数据和查询历史，草拟出一套业务词典、字段映射、表关联关系和常用 SQL 指标；第二步，业务专家在界面中核对修改并打上“已认证（Certified）”标记；第三步，用户用自然语言提问时，AI 严格依据这套语义层检索、校验并执行 SQL，同时返回文字答案、SQL 代码、推理步骤和图表。',
			},
		],
	},
	{
		id: 'quickstart',
		stepLabel: '02',
		title: '首次上手四步流程',
		summary: '第一次部署并登录后，按下面四个步骤操作，几分钟内就可以开始准确的数据问答。',
		items: [
			{
				title: '第一步：连接业务数据库',
				body: '进入 Settings → Connections 新增数据源，支持 PostgreSQL、MySQL、Oracle、Snowflake、Databricks、ClickHouse、Trino、BigQuery、Kyuubi、HeavyDB、Microsoft Fabric 等引擎（DuckDB 和 SQLite 通过环境变量配置）。先测试连接，再勾选需要分析的 Schema 和表过滤规则并保存。',
				tip: '建议为 AI 分配仅含只读权限（SELECT）的数据库账号；UI 添加的连接与环境变量 CONNECTION_STRINGS 请二选一，不要混用。',
				action: {
					label: '前往连接配置',
					href: '/settings/connections',
					adminOnly: true,
				},
			},
			{
				title: '第二步：开启语义编译（Semantic Compilation）',
				body: '数据源接入后，系统会先同步表和列的元数据目录。随后进入 Settings → Configuration，打开 Semantic Compilation 开关。系统会自动逐表采样画像、提炼业务术语和同义词，并跨表验证外键关联与常用 SQL 指标。等待提示编译就绪即可。',
				tip: '后续再次编译只会处理尚无术语的新表，不会覆盖你人工修改过的术语和描述。',
				action: {
					label: '前往系统配置',
					href: '/settings/management',
					adminOnly: true,
				},
			},
			{
				title: '第三步：核对业务词典并标记认证',
				body: '打开左侧 Glossary（Business Glossary）查看自动生成的业务术语、映射字段与指标公式。对于企业特有的计算口径（例如财务收入确认规则），可以直接在线编辑描述或补充 SQL 属性；核对无误后标记为 Certified（已认证），修改保存后会自动重新生成向量并立即生效。',
				action: {
					label: '打开业务词典',
					href: '/terms',
				},
			},
			{
				title: '第四步：在 Chat 页面自然语言提问',
				body: '进入左侧 Chat 页面，直接像问同事一样用中文或英文提问，例如“上个月各产品线的销售额和下单客户数分别是多少？”。回答会附带完整 SQL、推理步骤、明细表格（支持导出 CSV）和可视化图表；在同一对话里可以直接多轮追问。',
				action: {
					label: '开始提问',
					href: '/chat',
				},
			},
		],
	},
	{
		id: 'modules',
		stepLabel: '03',
		title: '左侧导航各模块功能说明',
		summary: '了解界面中每个页面的职责，方便在不同工作场景快速找到入口。',
		items: [
			{
				title: 'Chat（对话问答）',
				body: '面向日常数据分析师与业务人员的主入口。用自然语言提问，系统通过 ReAct 推理循环检索语义层、验证表名与字段、执行 SQL 并返回可追溯的结论与图表。',
				action: { label: '进入 Chat', href: '/chat' },
			},
			{
				title: 'Discovery（语义图谱发现）',
				body: '以可视化图谱形式浏览整个企业的业务概念、表关系和连接结构，直观查看核心实体之间如何关联。',
				action: { label: '进入 Discovery', href: '/discovery' },
			},
			{
				title: 'Glossary（业务词典）',
				body: '集中管理所有业务术语（Terms）、同义词、列映射和 SQL 指标定义，支持搜索、编辑、认证与责任人管理。',
				action: { label: '进入 Glossary', href: '/terms' },
			},
			{
				title: 'Exploration & Data（数据探索与目录）',
				body: 'Exploration 用于交互式探索数据与验证分析思路；Data 用于查看已接入数据库、Schema、表、列、样例值及数据画像详情。',
				action: { label: '进入 Data', href: '/data' },
			},
			{
				title: 'Analysis / Analytics / Settings（高级分析与管理）',
				body: 'Analysis 管理保存的自定义 SQL 分析或预测分析；Analytics（管理员可见）用于查看系统问答使用统计；Settings（管理员可见）集中管理数据源连接、分区 Zones、标签 Rules、语义补充提示词、用户权限、SSO 单点登录及 Apache Ossie 模型导入导出。',
				action: {
					label: '进入 Settings',
					href: '/settings',
					adminOnly: true,
				},
			},
		],
	},
	{
		id: 'governance',
		stepLabel: '04',
		title: '语义治理、模型导入导出与权限协作',
		summary: '随着业务发展，持续沉淀组织知识并保证多人协作安全可控。',
		items: [
			{
				title: '补充全局业务说明与自定义提示词',
				body: '如果公司有通用的财年定义、缩写习惯或默认筛选条件，可以在 Settings → Semantic Input 中补充全局词典说明和自定义提示词，问答时会自动生效。',
				action: {
					label: '配置 Semantic Input',
					href: '/settings/semantic-input',
					adminOnly: true,
				},
			},
			{
				title: '以 Apache Ossie YAML 导入导出模型',
				body: '在 Settings → Import / Export 中，可以将当前治理好的语义本体导出为开放标准的 Apache Ossie YAML 文件，用于跨环境迁移、版本备份或从外部语义模型导入。',
				action: {
					label: '前往导入 / 导出',
					href: '/settings/import-export',
					adminOnly: true,
				},
			},
			{
				title: '多用户角色与单点登录（SSO）',
				body: '系统默认关闭自助注册，由管理员在 Settings → Users 中创建和分配角色（普通成员只读问答与浏览，管理员可维护连接与配置）。也可在 Settings → Single Sign-On 接入企业身份认证。',
			},
		],
	},
	{
		id: 'integrations',
		stepLabel: '05',
		title: '接入外部 AI 客户端（MCP）与 REST API',
		summary: '把经过认证的语义层安全开放给 Cursor、Claude Desktop 或企业内部脚本与系统。',
		items: [
			{
				title: '通过 MCP 接入 Cursor / Claude Desktop',
				body: 'Auto-Ontology 提供独立的只读 MCP 服务（默认监听 3003 端口，端点为 /mcp）。启动时将 AUTO_ONTOLOGY_API_URL 指向前端地址（例如 http://localhost:3000），在 AI 客户端配置 MCP URL 后，通过浏览器 OAuth 登录即可直接使用 check_readiness、check_answerable、search_terms 和 ask_question 等工具，严格沿用当前登录账号的权限。',
			},
			{
				title: '通过 API Token 调用流式问答接口',
				body: '点击右上角用户头像进入 API Tokens 页面创建令牌（令牌仅展示一次，请妥善保存）。调用 POST /api/chat/completions 并在请求头传入 x-api-key，即可通过 SSE 流式获取推理步骤、SQL、结果明细与图表；传入固定 UUID 作为 conversation_id 即可支持多轮对话。',
				action: {
					label: '管理 API Tokens',
					href: '/account/api-tokens',
				},
			},
		],
	},
	{
		id: 'troubleshooting',
		stepLabel: '06',
		title: '常见问题与快速排查',
		summary: '遇到使用异常时，先按以下高频排查点快速定位。',
		items: [
			{
				title: '提问总是返回“查不到数据”或结果为空',
				body: '请先确认两件事：第一，Settings → Configuration 中的 Semantic Compilation 已开启并且编译完成；第二，采集服务与后端服务配置的 EMBED_ENDPOINT 与 EMBED_MODEL 完全一致，避免向量空间错位。',
			},
			{
				title: '重启服务后界面左侧导航栏消失',
				body: '这通常是更换了 AUTH_SECRET 或重建数据库后，浏览器仍残留旧的登录 Cookie 所致。清除当前站点的浏览器 Cookie / Site Data 后重新登录即可恢复正常。',
			},
			{
				title: '数据里没有某项指标时，AI 会编造答案吗？',
				body: '不会。当问题涉及的业务概念在数据库中没有对应表或字段时，系统会明确提示数据未覆盖该维度，并建议补充数据源或换一种统计口径，而不会凭空猜测数字。',
			},
		],
	},
];

const matchesQuery = (text: string | undefined, normalizedQuery: string): boolean =>
	Boolean(text && text.toLowerCase().includes(normalizedQuery));

export const filterGuideSections = (sections: GuideSection[], rawQuery: string): GuideSection[] => {
	const normalized = rawQuery.trim().toLowerCase();
	if (!normalized) return sections;

	const filtered: GuideSection[] = [];
	for (const section of sections) {
		const sectionMatches =
			matchesQuery(section.title, normalized) || matchesQuery(section.summary, normalized);
		if (sectionMatches) {
			filtered.push(section);
			continue;
		}

		const matchingItems = section.items.filter(
			(item) =>
				matchesQuery(item.title, normalized) ||
				matchesQuery(item.body, normalized) ||
				matchesQuery(item.tip, normalized) ||
				matchesQuery(item.action?.label, normalized),
		);

		if (matchingItems.length > 0) {
			filtered.push({ ...section, items: matchingItems });
		}
	}

	return filtered;
};
