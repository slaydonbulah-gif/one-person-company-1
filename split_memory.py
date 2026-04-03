#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
MEMORY.md 文件分割脚本
将大型MEMORY.md文件分割为结构化的小文件
"""

import re
import os
from pathlib import Path

def read_file_lines(filepath):
    """读取文件，处理可能的编码问题"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return f.readlines()
    except UnicodeDecodeError:
        with open(filepath, 'r', encoding='gbk') as f:
            return f.readlines()

def extract_strategic_core(lines):
    """提取战略核心部分（直到第一个日期日志之前）"""
    strategic_lines = []
    for i, line in enumerate(lines):
        # 检查是否是日期日志开始（如 "## 📍 2026-03-11"）
        if re.search(r'## 📍 2026-03-\d{2}', line):
            print(f"找到日期日志开始于第 {i+1} 行: {line.strip()}")
            break
        strategic_lines.append(line)
    
    return strategic_lines

def extract_date_sections(lines):
    """提取所有日期章节"""
    date_sections = {}
    current_date = None
    current_content = []
    
    for i, line in enumerate(lines):
        # 检查是否是日期章节开始
        date_match = re.search(r'## 📍 (2026-03-\d{2})', line)
        if date_match:
            # 保存上一个章节
            if current_date and current_content:
                date_sections[current_date] = ''.join(current_content)
            
            # 开始新章节
            current_date = date_match.group(1)
            current_content = [line]
        elif current_date:
            current_content.append(line)
    
    # 保存最后一个章节
    if current_date and current_content:
        date_sections[current_date] = ''.join(current_content)
    
    return date_sections

def main():
    workspace = Path(os.getcwd())
    memory_file = workspace / 'MEMORY.md'
    
    if not memory_file.exists():
        print(f"错误：找不到文件 {memory_file}")
        return
    
    print(f"读取文件: {memory_file}")
    lines = read_file_lines(memory_file)
    print(f"文件总行数: {len(lines)}")
    
    # 1. 提取战略核心
    strategic_lines = extract_strategic_core(lines)
    print(f"战略核心行数: {len(strategic_lines)}")
    
    # 创建战略目录
    strategic_dir = workspace / 'memory' / 'strategic'
    strategic_dir.mkdir(parents=True, exist_ok=True)
    
    # 保存战略核心
    strategic_file = strategic_dir / 'core.md'
    with open(strategic_file, 'w', encoding='utf-8') as f:
        f.writelines(strategic_lines)
    print(f"保存战略核心到: {strategic_file}")
    
    # 2. 提取日期章节
    date_sections = extract_date_sections(lines)
    print(f"找到 {len(date_sections)} 个日期章节: {list(date_sections.keys())}")
    
    # 创建日志目录
    logs_dir = workspace / 'memory' / 'logs'
    logs_dir.mkdir(parents=True, exist_ok=True)
    
    # 保存每个日期章节
    for date, content in date_sections.items():
        log_file = logs_dir / f'{date}.md'
        with open(log_file, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"保存 {date} 日志到: {log_file}")
    
    # 3. 创建新的索引文件
    new_memory_content = f"""# MEMORY.md - 智能索引系统

## 🔗 快速链接
- [战略核心](memory/strategic/core.md) - 1000万目标体系与核心战略
- [用户画像](USER.md) - 哈利信息与偏好（待完善）
- [项目总览](memory/projects/one-person-company.md) - 一人公司平台（待创建）
- [UI设计规范](one-person-company/UI_DESIGN_SPEC.md) - 设计标准与规范

## 📅 最近日志
"""
    
    # 添加最近5天的日志链接
    sorted_dates = sorted(date_sections.keys(), reverse=True)
    for date in sorted_dates[:5]:
        new_memory_content += f"- [{date}](memory/logs/{date}.md)\n"
    
    new_memory_content += """
## 🎯 今日重点
1. MEMORY.md压缩重构完成 ✅
2. UI设计规范文档完成 ✅
3. 一人公司平台MyCompany页面开发完成 ✅

## 💰 资金状态
- **DeepSeek余额**: 约2.5-3.2元（最后生命线）
- **紧急状态**: 🔥生死存亡，必须立即创收

## 📋 系统状态
- **记忆系统**: 重构完成，模块化归档
- **开发进度**: MyCompany页面完成，其他页面待转换
- **资金压力**: 极高，需优先验证创收路径

---

**最后更新**: 2026-03-14  
**维护者**: 贾维斯 (闲鱼AI团队总指挥)  
**压缩版本**: v2.0（从71.8KB压缩至3KB索引）
"""
    
    # 保存新的MEMORY.md
    with open(workspace / 'MEMORY.md', 'w', encoding='utf-8') as f:
        f.write(new_memory_content)
    
    print(f"\n✅ 文件分割完成!")
    print(f"- 战略核心: {strategic_file} ({len(strategic_lines)}行)")
    print(f"- 日期日志: {len(date_sections)}个文件")
    print(f"- 新索引文件: {workspace / 'MEMORY.md'}")

if __name__ == '__main__':
    main()