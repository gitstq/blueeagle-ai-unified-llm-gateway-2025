/**
 * 蓝鹰AI网关 (BlueEagle AI Gateway) - Node.js 调用示例
 * Official Website: https://ahg.codes
 * API Base URL: https://ahg.codes/v1
 */

import OpenAI from 'openai';

// ============================================
// 配置 | Configuration
// ============================================
const API_KEY = 'YOUR_API_KEY'; // 替换为你的API Key | Replace with your API key
const BASE_URL = 'https://ahg.codes/v1';

const client = new OpenAI({ apiKey: API_KEY, baseURL: BASE_URL });


// ============================================
// 示例1: 基础对话 | Basic Chat Completion
// ============================================
async function basicChat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello! Tell me about BlueEagle AI Gateway.' }
    ],
    temperature: 0.7,
    max_tokens: 1024
  });
  console.log('Response:', response.choices[0].message.content);
  console.log('Usage:', response.usage);
  return response;
}


// ============================================
// 示例2: 流式输出 | Streaming Response
// ============================================
async function streamingChat() {
  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'user', content: '用中文写一首关于蓝鹰的诗' }
    ],
    stream: true
  });
  process.stdout.write('Streaming: ');
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || '';
    process.stdout.write(content);
  }
  console.log();
}


// ============================================
// 示例3: Claude 模型调用 | Claude Model
// ============================================
async function claudeExample() {
  const response = await client.chat.completions.create({
    model: 'claude-4-sonnet',
    messages: [
      { role: 'system', content: 'You are an expert JavaScript developer.' },
      { role: 'user', content: 'Explain closures in JavaScript with a practical example.' }
    ],
    temperature: 0.5
  });
  console.log('Claude Response:', response.choices[0].message.content);
  return response;
}


// ============================================
// 示例4: Gemini 模型调用 | Gemini Model
// ============================================
async function geminiExample() {
  const response = await client.chat.completions.create({
    model: 'gemini-2.5-pro',
    messages: [
      { role: 'user', content: 'What are the latest advances in AI in 2025?' }
    ],
    temperature: 0.7
  });
  console.log('Gemini Response:', response.choices[0].message.content);
  return response;
}


// ============================================
// 示例5: 多轮对话 | Multi-turn Conversation
// ============================================
async function multiTurnChat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a math tutor.' },
      { role: 'user', content: 'What is the derivative of x^2?' },
      { role: 'assistant', content: 'The derivative of x^2 is 2x.' },
      { role: 'user', content: 'What about x^3?' }
    ],
    temperature: 0.3
  });
  console.log('Multi-turn Response:', response.choices[0].message.content);
  return response;
}


// ============================================
// 示例6: 模型列表查询 | List Models
// ============================================
async function listModels() {
  const models = await client.models.list();
  console.log('Available Models:');
  for (const model of models.data) {
    console.log(`  - ${model.id}`);
  }
  return models;
}


// ============================================
// 主函数 | Main
// ============================================
async function main() {
  console.log('='.repeat(60));
  console.log('🦅 蓝鹰AI网关 Node.js 调用示例');
  console.log('   BlueEagle AI Gateway - Node.js Examples');
  console.log('='.repeat(60));

  // 运行示例（取消注释以运行）
  // await basicChat();
  // await streamingChat();
  // await claudeExample();
  // await geminiExample();
  // await multiTurnChat();
  // await listModels();

  console.log('\n✅ 请取消注释上方代码以运行对应示例');
  console.log('✅ Uncomment the code above to run specific examples');
  console.log(`\n🌐 官网: https://ahg.codes`);
}

main().catch(console.error);
