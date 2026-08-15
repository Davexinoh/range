"""python run.py drain-01   (same as python -m range run drain-01)"""

from range.cli import main

raise SystemExit(main(["run", *__import__("sys").argv[1:]]))
