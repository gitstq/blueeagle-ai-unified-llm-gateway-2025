#!/bin/bash
# ============================================
# 蓝鹰AI网关 (BlueEagle AI Gateway) - cURL 调用示例
# Official Website: https://ahg.codes
# API Base URL: https://ahg.codes/v1
# ============================================

# 配置 | Configuration
API_KEY="YOUR_API_KEY"  # 替换为你的API Key | Replace with your API key
BASE_URL="https://ahg.codes/v1"

echo "============================================================"
echo "🦅 蓝鹰AI网关 cURL 调用示例"
echo "   BlueEagle AI Gateway - cURL Examples"
echo "============================================================"

# ============================================
# 示例1: GPT-4o 基础对话 | Basic Chat
# ============================================
echo -e "\n📝 示例1: GPT-4o 基础对话"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello! Tell me about BlueEagle AI Gateway."}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool 2>/dev/null || echo "请安装 python3 或 jq 来格式化输出"

# ============================================
# 示例2: Claude 4 Sonnet 对话
# ============================================
echo -e "\n📝 示例2: Claude 4 Sonnet 对话"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-4-sonnet",
    "messages": [
      {"role": "user", "content": "用中文写一首关于蓝鹰的诗"}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool 2>/dev/null

# ============================================
# 示例3: Gemini 2.5 Pro 对话
# ============================================
echo -e "\n📝 示例3: Gemini 2.5 Pro 对话"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "Explain quantum computing in simple terms."}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool 2>/dev/null

# ============================================
# 示例4: 流式输出 | Streaming
# ============================================
echo -e "\n📝 示例4: GPT-4o 流式输出"
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Say hello in 5 languages."}
    ],
    "stream": true
  }'

echo -e "\n\n============================================================"
echo "🌐 官网: https://ahg.codes"
echo "============================================================"
