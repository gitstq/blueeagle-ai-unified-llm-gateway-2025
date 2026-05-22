<div align="center">

# 🦅 蓝鹰AI网关 | BlueEagle AI Gateway

### 全球顶尖AI模型，9%价格畅享 | World-Class AI Models at 9% of Official Pricing

**一个API，接入所有主流大模型 | One API to Access All Leading LLMs**

[🌐 官方网站 Official Website](https://ahg.codes) · [📖 快速开始 Quick Start](#-快速开始--quick-start) · [💰 价格 Pricing](#-充值与计费--pricing--billing)

<img src="https://img.shields.io/badge/价格倍率-0.09x-ff6b6b?style=for-the-badge&labelColor=333" alt="0.09x Pricing">
<img src="https://img.shields.io/badge/充值比例-1%3A1-51cf66?style=for-the-badge&labelColor=333" alt="1:1 Exchange">
<img src="https://img.shields.io/badge/原生号池-100%25-339af0?style=for-the-badge&labelColor=333" alt="Native Pool">
<img src="https://img.shields.io/badge/免费测试-Free-ffd43b?style=for-the-badge&labelColor=333" alt="Free Trial">
<img src="https://img.shields.io/badge/OpenAI兼容-Compatible-845ef7?style=for-the-badge&labelColor=333" alt="OpenAI Compatible">

</div>

---

## 📖 项目简介 | About

**蓝鹰AI网关（BlueEagle AI Gateway）** 是一个面向开发者和企业的全球顶尖AI大模型统一API网关服务。通过一个统一的API端点，即可无缝接入 OpenAI GPT、Anthropic Claude、Google Gemini 等全球主流大模型。

**BlueEagle AI Gateway** is a unified API gateway for developers and enterprises to access the world's leading AI models — OpenAI GPT, Anthropic Claude, Google Gemini, and more — through a single, consistent API endpoint.

> 💡 **核心优势**：充值比例 **1:1**（充1元=1美元官方额度），消耗倍率仅 **0.09x**（仅为官方定价的9%），按量计费，额度永久有效。
>
> 💡 **Key Advantage**: **1:1** exchange rate (¥1 CNY = $1 USD official credit), only **0.09x** consumption multiplier (just 9% of official pricing), pay-as-you-go, credits never expire.

🔥 **[立即注册，免费测试 Register Now for Free Trial](https://ahg.codes)**

---

## ✨ 核心优势 | Key Features

| 特性 Feature | 描述 Description |
|:---|:---|
| 💰 **0.09x 超低倍率** | 仅为官方定价的9%，GPT-4o单次对话低至几分钱 / Just 9% of official pricing |
| 💱 **1:1 充值比例** | 充1元人民币 = 1美元官方额度，无隐藏汇率损耗 / ¥1 CNY = $1 USD credit |
| 🏆 **100%原生官方号池** | 无掺假、无共享、无二次中转，纯净官方API直连 / Native official API, no mixing |
| 🆓 **免费测试** | 注册即送测试额度，零成本体验所有模型 / Free credits on registration |
| ⚡ **智能负载均衡** | 多账号智能调度 + 毫秒级自动故障切换 / Multi-account load balancing |
| 🔌 **OpenAI兼容** | 完全兼容OpenAI接口规范，零代码迁移 / Fully OpenAI-compatible API |
| ♾️ **额度永不过期** | 按量计费，用多少付多少，余额永久有效 / Pay-as-you-go, never expire |
| 🌍 **全球加速** | 全球CDN加速节点，低延迟高可用 / Global CDN, low latency |

---

## 📋 支持模型 | Supported Models

| 提供商 Provider | 模型 Models | 状态 Status |
|:---|:---|:---:|
| **OpenAI** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-4, GPT-3.5-Turbo, o1, o1-mini, o3-mini, DALL·E 3 | ✅ |
| **Anthropic** | Claude 4 Sonnet, Claude 4 Opus, Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus, Claude 3 Sonnet | ✅ |
| **Google** | Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.0 Flash, Gemini 1.5 Pro, Gemini 1.5 Flash | ✅ |
| **Antigravity** | Antigravity Series | ✅ |
| **DeepSeek** | DeepSeek V3, DeepSeek R1 | 🔜 即将支持 |
| **通义千问** | Qwen-Max, Qwen-Plus | 🔜 即将支持 |
| **Meta Llama** | Llama 3, Llama 3.1 | 🔜 即将支持 |

> 📌 持续更新中，更多模型即将上线！更多模型请求请通过官网提交。 / More models coming soon! Submit requests via our website.

---

## 🚀 快速开始 | Quick Start

### 前置条件 | Prerequisites

1. 前往 [https://ahg.codes](https://ahg.codes) 注册账号（注册即送免费测试额度）
2. 在控制台获取你的 API Key
3. 使用下方示例代码开始调用

### API 端点 | API Endpoint

```
Base URL: https://ahg.codes/v1
```

### 1. cURL 示例

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Hello, BlueEagle AI Gateway!"}
    ],
    "temperature": 0.7
  }'
```

### 2. Python 示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello, BlueEagle AI Gateway!"}
    ],
    temperature=0.7
)

print(response.choices[0].message.content)
```

### 3. Node.js 示例

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseURL: 'https://ahg.codes/v1'
});

const response = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [
    { role: 'system', content: 'You are a helpful assistant.' },
    { role: 'user', content: 'Hello, BlueEagle AI Gateway!' }
  ],
  temperature: 0.7
});

console.log(response.choices[0].message.content);
```

### 4. Claude 模型调用示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="claude-4-sonnet",
    messages=[
        {"role": "user", "content": "用中文写一首关于蓝鹰的诗"}
    ]
)

print(response.choices[0].message.content)
```

### 5. Gemini 模型调用示例

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gemini-2.5-pro",
    messages=[
        {"role": "user", "content": "Explain quantum computing in simple terms"}
    ]
)

print(response.choices[0].message.content)
```

> 💡 **提示**：所有模型均通过 OpenAI 兼容接口调用，只需更改 `model` 参数即可切换模型，无需修改其他代码。
>
> 💡 **Tip**: All models use the OpenAI-compatible API. Simply change the `model` parameter to switch between models — no other code changes needed.

---

## 💰 充值与计费 | Pricing & Billing

### 计费规则 | Billing Rules

| 项目 Item | 说明 Detail |
|:---|:---|
| **充值比例** | 1元人民币 = 1美元官方额度 (1:1) |
| **消耗倍率** | 0.09x（官方价格的9%） |
| **计费方式** | 按量计费 (Pay-as-you-go) |
| **额度有效期** | 永久有效，不清零 (Never expire) |
| **最低充值** | 无最低限制 (No minimum) |

### 费用示例 | Cost Example

以 **GPT-4o** 为例（官方定价：$5/1M input tokens, $15/1M output tokens）：

| 使用量 Usage | 官方价格 Official | 蓝鹰价格 BlueEagle | 节省 Savings |
|:---|:---:|:---:|:---:|
| 1M input tokens | $5.00 | **$0.45** | 91% |
| 1M output tokens | $15.00 | **$1.35** | 91% |
| 10M input + 5M output | $125.00 | **$11.25** | 91% |

> 🎉 充值10元人民币即可获得相当于官方 **$111** 的使用额度！
>
> 🎉 Top up just ¥10 CNY and get the equivalent of **$111** in official credits!

---

## ⚔️ 竞品对比 | Comparison

| 特性 Feature | 蓝鹰AI网关 BlueEagle | 官方直连 Official | 其他中转 Others |
|:---|:---:|:---:|:---:|
| **价格倍率** | **0.09x** | 1x | 0.3x ~ 0.8x |
| **充值比例** | **1:1** | 1:7+ | 1:5 ~ 1:7 |
| **号池质量** | **100%原生官方** | 官方 | 混合/共享 |
| **模型覆盖** | GPT+Claude+Gemini+... | 单一厂商 | 部分模型 |
| **免费测试** | ✅ | ❌ | 部分支持 |
| **负载均衡** | ✅ 智能调度 | ❌ | 部分支持 |
| **故障切换** | ✅ 毫秒级 | ❌ | ❌ |
| **OpenAI兼容** | ✅ | - | 部分兼容 |
| **额度有效期** | **永久** | 按月 | 30~90天 |

---

## 📁 项目结构 | Project Structure

```
BlueEagle-AI-Gateway/
├── README.md                 # 项目说明（本文件）
├── LICENSE                   # 开源协议
├── examples/                 # 调用示例代码
│   ├── python_example.py     # Python 示例
│   ├── nodejs_example.js     # Node.js 示例
│   └── curl_example.sh       # cURL 示例
└── docs/                     # 文档
    ├── pricing.md            # 详细计费说明
    └── migration_guide.md    # 迁移指南
```

---

## 📞 联系与支持 | Contact & Support

| 渠道 Channel | 链接 Link |
|:---|:---|
| 🌐 **官方网站 Website** | [https://ahg.codes](https://ahg.codes) |
| 📧 **邮箱 Email** | support@ahg.codes |
| 💬 **在线客服 Live Chat** | 官网右下角 / Bottom-right of website |

---

## ⚠️ 免责声明 | Disclaimer

本项目为蓝鹰AI网关的宣传介绍仓库，旨在帮助开发者了解和使用蓝鹰AI网关服务。所有模型服务由各模型官方提供，蓝鹰AI网关仅提供统一的API接入和转发服务。

This repository serves as a promotional introduction to BlueEagle AI Gateway, helping developers understand and use our service. All model services are provided by their respective official providers. BlueEagle AI Gateway provides unified API access and forwarding services only.

---

<div align="center">

**🔥 [立即体验 BlueEagle AI Gateway](https://ahg.codes) | [Start Your Free Trial Now](https://ahg.codes) 🔥**

⭐ 如果这个项目对你有帮助，请给一个 Star！
If you find this project helpful, please give it a Star!

</div>
