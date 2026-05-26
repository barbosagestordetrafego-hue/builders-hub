#!/usr/bin/env python3
"""
Hook PostToolUse — loga toda invocação de skill em skill-usage-log.jsonl.
Recebe JSON via stdin com tool_name, tool_input, tool_response.
"""
import json
import sys
import os
from datetime import datetime

def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        sys.exit(0)

    if data.get("tool_name") != "Skill":
        sys.exit(0)

    tool_input = data.get("tool_input", {})
    skill_name = tool_input.get("skill", "")
    args = tool_input.get("args", "")

    if not skill_name:
        sys.exit(0)

    log_path = os.path.join(
        os.path.dirname(os.path.dirname(__file__)),
        "skill-usage-log.jsonl"
    )

    entry = {
        "timestamp": datetime.now().isoformat(),
        "skill": skill_name,
        "args": args[:300] if args else ""
    }

    with open(log_path, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")

if __name__ == "__main__":
    main()
