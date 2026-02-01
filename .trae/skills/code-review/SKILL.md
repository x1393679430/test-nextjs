---
name: "code-review"
description: "Reviews code for security vulnerabilities, performance issues, and readability improvements. Invoke when user wants to review code quality or before pushing changes to repository."
---

# 代码审查工具

## 功能

本工具提供全面的代码审查，重点关注以下三个核心方面：

1. **安全性**：检测潜在的安全漏洞、敏感信息泄露、权限问题等
2. **性能**：分析代码性能瓶颈、内存使用、算法效率等
3. **可读性**：评估代码风格、命名规范、注释质量、代码结构等

## 使用方法

当用户要求：
- 审查代码质量
- 检查代码安全性
- 优化代码性能
- 提高代码可读性
- 在推送代码前进行检查

## 审查流程

1. **安全性审查**：
   - 检查敏感信息硬编码（API密钥、密码等）
   - 分析SQL注入、XSS等常见漏洞
   - 评估认证和授权机制
   - 检查输入验证和错误处理

2. **性能审查**：
   - 分析循环和递归的效率
   - 检查内存使用和垃圾回收
   - 评估网络请求和数据库查询
   - 审查资源加载和缓存策略

3. **可读性审查**：
   - 检查代码风格一致性
   - 评估命名规范（变量、函数、类名）
   - 分析注释质量和完整性
   - 审查代码结构和模块化程度

## 输出格式

审查结果将以清晰的结构化格式呈现：

```
## 代码审查报告

### 安全性问题
- [严重] 发现硬编码的API密钥
- [警告] 缺少输入验证

### 性能问题
- [警告] 循环嵌套过深
- [提示] 可使用缓存优化重复计算

### 可读性问题
- [提示] 函数过长，建议拆分
- [提示] 变量命名不够清晰

### 改进建议
- 建议使用环境变量存储敏感信息
- 建议添加更多注释说明复杂逻辑
- 建议优化数据库查询，添加索引
```

## 支持的文件类型

- JavaScript/TypeScript
- Python
- Java
- C/C++
- Go
- Ruby
- PHP
- 其他常见编程语言

## 示例用法

```bash
# 审查单个文件
trae code-review path/to/file.js

# 审查整个目录
trae code-review src/

# 审查特定类型的问题
trae code-review --focus=security src/
trae code-review --focus=performance src/
trae code-review --focus=readability src/
```

## 注意事项

- 本工具提供自动化审查，但不能替代人工审查
- 对于复杂的安全问题，建议结合专业安全工具使用
- 性能审查结果需要结合实际运行环境验证
- 可读性评估基于通用最佳实践，可能需要根据项目特定规范调整

## 最佳实践

- 在提交代码前运行审查
- 定期对关键模块进行全面审查
- 将审查结果纳入持续集成流程
- 根据审查反馈持续改进代码质量