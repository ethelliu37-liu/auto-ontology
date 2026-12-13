# SPDX-FileCopyrightText: Copyright (c) 2026, NVIDIA CORPORATION & AFFILIATES.
# All rights reserved.
# SPDX-License-Identifier: Apache-2.0

from pathlib import Path
import re

REPO_ROOT = Path(__file__).resolve().parents[2]
USER_GUIDE_PATH = REPO_ROOT / "使用教程.md"
USER_GUIDE_HTML_PATH = REPO_ROOT / "使用教程.html"
AGENTS_MD_PATH = REPO_ROOT / "AGENTS.md"


def test_user_guide_exists_and_has_core_sections() -> None:
    assert USER_GUIDE_PATH.is_file(), f"Missing user guide: {USER_GUIDE_PATH}"
    content = USER_GUIDE_PATH.read_text(encoding="utf-8")

    required_headings = [
        "# NVIDIA Auto-Ontology 使用教程",
        "## 一、这款软件是什么？能帮你解决什么问题？",
        "## 二、第一次使用前的准备工作",
        "## 三、如何启动、查看与关闭软件",
        "## 四、登录系统并连接你的业务数据库",
        "## 五、生成、校对与认证语义本体",
        "## 六、开始用自然语言提问（Chat）",
        "## 七、把能力接入外部 AI 工具或业务系统",
        "## 八、常见问题快速排查",
    ]
    for heading in required_headings:
        assert heading in content, f"Missing section heading: {heading}"


def test_user_guide_relative_links_resolve() -> None:
    content = USER_GUIDE_PATH.read_text(encoding="utf-8")
    relative_links = re.findall(r"\[[^\]]+\]\((\./[^)#]+)\)", content)
    assert relative_links, "Expected at least one relative documentation link"

    for rel_path in relative_links:
        target = (REPO_ROOT / rel_path).resolve()
        assert target.exists(), f"Broken relative link in 使用教程.md: {rel_path}"


def test_user_guide_html_exists_and_has_sections_and_toc() -> None:
    assert USER_GUIDE_HTML_PATH.is_file(), (
        f"Missing HTML user guide: {USER_GUIDE_HTML_PATH}"
    )
    html = USER_GUIDE_HTML_PATH.read_text(encoding="utf-8")

    assert "<!DOCTYPE html>" in html
    assert "<title>NVIDIA Auto-Ontology 使用教程</title>" in html
    assert 'id="searchInput"' in html
    for idx in range(1, 9):
        assert f'href="#sec-{idx}"' in html, f"Missing TOC link #sec-{idx}"
        assert f'id="sec-{idx}"' in html, f"Missing section anchor sec-{idx}"


def test_agents_md_records_browser_html_output_rule() -> None:
    content = AGENTS_MD_PATH.read_text(encoding="utf-8")
    assert "## 注意事项" in content
    assert "Git commit" in content
    assert "测试" in content
    assert "HTML" in content and "浏览器" in content
