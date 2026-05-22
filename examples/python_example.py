"""
蓝鹰AI网关 (BlueEagle AI Gateway) - Python 调用示例
Official Website: https://ahg.codes
API Base URL: https://ahg.codes/v1
"""

from openai import OpenAI

# ============================================
# 配置 | Configuration
# ============================================
API_KEY = "YOUR_API_KEY"  # 替换为你的API Key | Replace with your API key
BASE_URL = "https://ahg.codes/v1"

client = OpenAI(api_key=API_KEY, base_url=BASE_URL)


# ============================================
# 示例1: 基础对话 | Basic Chat Completion
# ============================================
def basic_chat():
    """基础对话示例"""
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "Hello! Tell me about BlueEagle AI Gateway."}
        ],
        temperature=0.7,
        max_tokens=1024
    )
    print("Response:", response.choices[0].message.content)
    print("Usage:", response.usage)
    return response


# ============================================
# 示例2: 流式输出 | Streaming Response
# ============================================
def streaming_chat():
    """流式输出示例"""
    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "用中文写一首关于蓝鹰的诗"}
        ],
        stream=True
    )
    print("Streaming: ", end="")
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print()


# ============================================
# 示例3: Claude 模型调用 | Claude Model
# ============================================
def claude_example():
    """Claude 模型调用示例"""
    response = client.chat.completions.create(
        model="claude-4-sonnet",
        messages=[
            {"role": "system", "content": "You are an expert Python developer."},
            {"role": "user", "content": "Explain async/await in Python with a practical example."}
        ],
        temperature=0.5
    )
    print("Claude Response:", response.choices[0].message.content)
    return response


# ============================================
# 示例4: Gemini 模型调用 | Gemini Model
# ============================================
def gemini_example():
    """Gemini 模型调用示例"""
    response = client.chat.completions.create(
        model="gemini-2.5-pro",
        messages=[
            {"role": "user", "content": "What are the latest advances in AI in 2025?"}
        ],
        temperature=0.7
    )
    print("Gemini Response:", response.choices[0].message.content)
    return response


# ============================================
# 示例5: 多轮对话 | Multi-turn Conversation
# ============================================
def multi_turn_chat():
    """多轮对话示例"""
    messages = [
        {"role": "system", "content": "You are a math tutor."},
        {"role": "user", "content": "What is the derivative of x^2?"},
        {"role": "assistant", "content": "The derivative of x^2 is 2x."},
        {"role": "user", "content": "What about x^3?"}
    ]
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
        temperature=0.3
    )
    print("Multi-turn Response:", response.choices[0].message.content)
    return response


# ============================================
# 示例6: 模型列表查询 | List Models
# ============================================
def list_models():
    """查询可用模型列表"""
    models = client.models.list()
    print("Available Models:")
    for model in models.data:
        print(f"  - {model.id}")
    return models


# ============================================
# 主函数 | Main
# ============================================
if __name__ == "__main__":
    print("=" * 60)
    print("🦅 蓝鹰AI网关 Python 调用示例")
    print("   BlueEagle AI Gateway - Python Examples")
    print("=" * 60)

    # 运行示例（取消注释以运行）
    # basic_chat()
    # streaming_chat()
    # claude_example()
    # gemini_example()
    # multi_turn_chat()
    # list_models()

    print("\n✅ 请取消注释上方代码以运行对应示例")
    print("✅ Uncomment the code above to run specific examples")
    print(f"\n🌐 官网: https://ahg.codes")
