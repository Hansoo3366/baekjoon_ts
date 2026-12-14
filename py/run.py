"""백준 파이썬 풀이 실행기.

사용법:
    npm run py 25501   # 25501.py 실행 (없으면 템플릿 생성)
    npm run py         # 가장 최근에 수정한 풀이 실행

예제 입력은 풀이 파일 맨 위 따옴표 세 개 블록에 붙여넣는다.
예제가 여러 개면 `---` 줄로 나눈다.
"""

import ast
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).parent
SELF_FILES = {"run.py"}

TEMPLATE = '''"""

"""
import sys
input = lambda: sys.stdin.readline().rstrip()


'''


def latest_problem() -> str:
    files = [p for p in ROOT.glob("*.py") if p.name not in SELF_FILES]
    if not files:
        sys.exit("풀이 파일이 없음. 예: npm run py 1000")
    return max(files, key=lambda p: p.stat().st_mtime).stem


def read_examples(src: Path) -> list[str]:
    doc = ast.get_docstring(ast.parse(src.read_text(encoding="utf-8")), clean=False)
    if not doc or not doc.strip():
        return []
    blocks = []
    current: list[str] = []
    for line in doc.strip("\n").split("\n"):
        if line.strip() == "---":
            blocks.append(current)
            current = []
        else:
            current.append(line)
    blocks.append(current)
    return ["\n".join(b).strip("\n") + "\n" for b in blocks if "".join(b).strip()]


def run_once(src: Path, data: str, label: str) -> None:
    print(f"── {label} ──", flush=True)
    start = time.perf_counter()
    result = subprocess.run([sys.executable, str(src)], input=data, text=True)
    elapsed = (time.perf_counter() - start) * 1000
    status = "" if result.returncode == 0 else f" · 종료 코드 {result.returncode}"
    print(f"   ({elapsed:.0f}ms{status})\n", flush=True)


def main() -> None:
    num = sys.argv[1] if len(sys.argv) > 1 else latest_problem()
    num = num.removesuffix(".py")
    src = ROOT / f"{num}.py"

    if not src.exists():
        src.write_text(TEMPLATE, encoding="utf-8")
        print(f"생성됨: py/{num}.py — 맨 위 따옴표 블록에 예제 입력 붙여넣으세요.")
        return

    examples = read_examples(src)
    if not examples:
        print("파일에 예제 입력 없음. 여기 붙여넣고 Ctrl+D:")
        examples = [sys.stdin.read()]

    for i, data in enumerate(examples, 1):
        run_once(src, data, f"{num}.py · 예제 {i}")


if __name__ == "__main__":
    main()
