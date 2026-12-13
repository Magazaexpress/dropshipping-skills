"""Copy skills into a project. Refuse to overwrite diverging files."""
import argparse
from pathlib import Path
import shutil

SOURCE = Path(__file__).resolve().parent / "skills"
ROOTS = {"claude": ".claude", "codex": ".agents"}


def install(project, agent="both", names=None, dry_run=False):
    project = Path(project).resolve(strict=True)
    if not project.is_dir():
        raise ValueError("Choose an existing project directory")
    available = {p.name: p for p in SOURCE.iterdir() if (p / "SKILL.md").is_file()}
    selected = sorted(set(names or available))
    unknown = set(selected) - available.keys()
    if unknown:
        raise ValueError("Unknown skills: " + ", ".join(sorted(unknown)))
    plan = []
    for key in (ROOTS if agent == "both" else [agent]):
        base = project / ROOTS[key] / "skills"
        for name in selected:
            src = available[name]
            dest = base / name
            for folder in (base.parent, base, dest):
                if (folder.is_symlink() or folder.resolve() != folder or
                        (folder.exists() and not folder.is_dir())):
                    raise ValueError(f"Unsafe destination: {folder}")
            files = [p for p in src.rglob("*") if p.is_file()
                     and "__pycache__" not in p.parts and p.suffix != ".pyc"]
            for p in files:
                target = dest / p.relative_to(src)
                if target.resolve() != target or target.is_symlink():
                    raise ValueError(f"Linked destination: {target}")
                if target.exists():
                    if not target.is_file() or p.read_bytes() != target.read_bytes():
                        raise ValueError(f"Local file differs: {target}. Review before replacing.")
                else:
                    if dest.exists():
                        raise ValueError(f"Incomplete or existing skill: {dest}. Review first.")
                    plan.append((p, target))
    if not dry_run:
        for src, target in plan:
            target.parent.mkdir(parents=True, exist_ok=True)
            with src.open("rb") as source, target.open("xb") as out:
                shutil.copyfileobj(source, out)
    return len(plan)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--project", required=True)
    parser.add_argument("--agent", choices=["both", *ROOTS], default="both")
    parser.add_argument("--only", nargs="+")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    try:
        n = install(args.project, args.agent, args.only, args.dry_run)
        print(f"{n} files " + ("planned" if args.dry_run else "copied"))
    except (ValueError, OSError) as exc:
        parser.error(str(exc))
