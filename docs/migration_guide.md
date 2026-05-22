# 🔄 迁移指南 | Migration Guide

## 从 OpenAI 官方迁移 | Migrating from OpenAI Official

只需修改 **2 行代码**，即可从 OpenAI 官方API无缝迁移到蓝鹰AI网关：

### Python

```python
# 修改前 | Before
client = OpenAI(api_key="sk-xxx")

# 修改后 | After
client = OpenAI(
    api_key="YOUR_BLUEEAGLE_KEY",      # 1. 替换API Key
    base_url="https://ahg.codes/v1"    # 2. 替换Base URL
)
```

### Node.js

```javascript
// 修改前 | Before
const client = new OpenAI({ apiKey: 'sk-xxx' });

// 修改后 | After
const client = new OpenAI({
  apiKey: 'YOUR_BLUEEAGLE_KEY',        // 1. 替换API Key
  baseURL: 'https://ahg.codes/v1'      // 2. 替换Base URL
});
```

### cURL

```bash
# 修改前 | Before
curl https://api.openai.com/v1/chat/completions \
  -H "Authorization: Bearer sk-xxx"

# 修改后 | After
curl https://ahg.codes/v1/chat/completions \
  -H "Authorization: Bearer YOUR_BLUEEAGLE_KEY"
```

## 从其他中转站迁移 | Migrating from Other Proxies

如果你已经在使用其他中转服务，迁移同样简单：

1. **注册蓝鹰账号** → [https://ahg.codes](https://ahg.codes)
2. **获取API Key** → 在控制台创建
3. **修改Base URL** → 改为 `https://ahg.codes/v1`
4. **替换API Key** → 使用蓝鹰的Key
5. **测试调用** → 运行你的代码验证

## 兼容性说明 | Compatibility

| 功能 Feature | 支持状态 Status |
|:---|:---:|
| Chat Completions | ✅ 完全支持 |
| Streaming | ✅ 完全支持 |
| Function Calling / Tools | ✅ 完全支持 |
| Vision (图像理解) | ✅ 完全支持 |
| Embeddings | ✅ 完全支持 |
| Image Generation (DALL·E) | ✅ 完全支持 |
| Models List | ✅ 完全支持 |
| Assistants API | ⚠️ 部分支持 |
| Fine-tuning | ❌ 暂不支持 |

## 常见问题 | FAQ

**Q: 迁移后响应格式会变吗？**
A: 不会。蓝鹰AI网关完全兼容OpenAI接口规范，响应格式与官方完全一致。

**Q: 支持的模型名称和官方一样吗？**
A: 是的，使用与官方相同的模型名称（如 `gpt-4o`, `claude-4-sonnet`, `gemini-2.5-pro`）。

**Q: 之前的代码需要做其他修改吗？**
A: 不需要。只需修改API Key和Base URL即可，其他代码完全不用改。

---

🌐 **[开始免费测试 Start Free Trial](https://ahg.codes)**
