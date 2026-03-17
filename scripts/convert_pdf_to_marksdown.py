#!/usr/bin/env python3
from __future__ import annotations

import argparse
import re
from pathlib import Path
from typing import List


def extract_pages_text(pdf_path: Path) -> List[str]:
    """PDFからページごとのテキストを抽出する。"""
    try:
        from pypdf import PdfReader
    except ImportError as e:
        raise SystemExit(
            "pypdf が必要です。次を実行してください: pip install pypdf"
        ) from e

    reader = PdfReader(str(pdf_path))
    pages_text: List[str] = []
    for page in reader.pages:
        pages_text.append(page.extract_text() or "")
    return pages_text


def is_heading(line: str) -> bool:
    """見出しらしい行を簡易判定する。"""
    s = line.strip()
    if not s:
        return False
    if len(s) > 90:
        return False
    if re.match(r"^\d+(\.\d+)*\s+\S+", s):
        return True
    if s.isupper() and len(s.split()) <= 12:
        return True
    return False


def normalize_line(line: str) -> str:
    """行内の不要な空白を整理する。"""
    s = line.replace("\u00a0", " ")  # NBSP
    s = re.sub(r"\s+", " ", s).strip()
    return s


def page_text_to_markdown(page_text: str) -> str:
    """1ページ分の生テキストをMarkdownに整形する。"""
    # 行末ハイフン分割を復元（例: docu-\nmentation -> documentation）
    text = re.sub(r"(\w)-\n(\w)", r"\1\2", page_text)
    raw_lines = text.splitlines()

    out: List[str] = []
    paragraph: List[str] = []

    def flush_paragraph() -> None:
        nonlocal paragraph
        if paragraph:
            out.append(" ".join(paragraph))
            paragraph = []

    for raw in raw_lines:
        line = normalize_line(raw)

        if not line:
            flush_paragraph()
            continue

        # 箇条書き
        if re.match(r"^[\-\*\u2022]\s+", line):
            flush_paragraph()
            item = re.sub(r"^[\-\*\u2022]\s+", "", line)
            out.append(f"- {item}")
            continue

        # 番号付きリスト
        if re.match(r"^\d+[\.\)]\s+", line):
            flush_paragraph()
            out.append(line)
            continue

        # 見出し
        if is_heading(line):
            flush_paragraph()
            out.append(f"## {line}")
            continue

        # 通常段落
        paragraph.append(line)

    flush_paragraph()
    return "\n\n".join(out).strip()


def convert_pdf_to_markdown(pdf_path: Path, output_path: Path) -> None:
    pages = extract_pages_text(pdf_path)

    title = pdf_path.stem.replace("_", " ")
    md_parts: List[str] = [f"# {title}", ""]

    for i, page_text in enumerate(pages, start=1):
        content = page_text_to_markdown(page_text)
        if content:
            md_parts.append(f"<!-- page: {i} -->")
            md_parts.append(content)
            md_parts.append("")

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text("\n".join(md_parts).rstrip() + "\n", encoding="utf-8")


def build_arg_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="PDFをMarkdown形式に変換するスクリプト"
    )
    parser.add_argument(
        "input_pdf",
        nargs="?",
        default="doc/OECD_Data_API_documentation.pdf",
        help="入力PDFパス (default: doc/OECD_Data_API_documentation.pdf)",
    )
    parser.add_argument(
        "-o",
        "--output",
        default=None,
        help="出力Markdownパス (default: 入力PDFと同名で .md)",
    )
    return parser


def main() -> None:
    parser = build_arg_parser()
    args = parser.parse_args()

    pdf_path = Path(args.input_pdf)
    if not pdf_path.exists():
        raise SystemExit(f"入力PDFが見つかりません: {pdf_path}")

    output_path = Path(args.output) if args.output else pdf_path.with_suffix(".md")
    convert_pdf_to_markdown(pdf_path, output_path)
    print(f"変換完了: {output_path}")


if __name__ == "__main__":
    main()