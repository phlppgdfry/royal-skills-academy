#!/usr/bin/env python3
"""Validate preparation artifacts; this does not test a future learning app."""

import json
import math
import re
from collections import Counter
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
errors = []


def require(condition, message):
    if not condition:
        errors.append(message)


def load_json(relative):
    path = ROOT / relative
    try:
        return json.loads(path.read_text())
    except (OSError, ValueError) as exc:
        errors.append(f"{relative}: {exc}")
        return {}


required = [
    "README.md", "START-HERE.md", "AGENTS.md", "ROADMAP.md", "CURRICULUM.md",
    "PROGRESS.md", "CHANGELOG.md", "docs/PRODUCT.md", "docs/ARCHITECTURE.md",
    "docs/DESIGN.md", "docs/DATA-CONTRACTS.md", "docs/CONTENT-GUIDE.md",
    "docs/ASSESSMENT.md", "docs/SIMULATIONS.md", "docs/VENTURES.md",
    "docs/PRIVACY-COSTS.md", "docs/QA.md", "docs/DECISIONS.md",
    "docs/research/RESEARCH.md", "docs/research/SOURCES.md", "docs/BACKLOG.md",
    "docs/LAUNCH-CHECKLIST.md", "curriculum/queen-q01.md", "curriculum/WEEKS.md",
    "master-prompts/README.md", "templates/README.md", "examples/README.md",
]
for name in required:
    path = ROOT / name
    require(path.is_file() and path.stat().st_size > 50, f"Ontbrekend/leeg: {name}")

prompts = sorted((ROOT / "master-prompts").glob("MP[0-9][0-9]-*.md"))
require(len(prompts) == 11, f"Verwacht 11 masterprompts, gevonden {len(prompts)}")
require([p.name[2:4] for p in prompts] == [f"{n:02}" for n in range(1, 12)],
        "MP-nummers niet opeenvolgend")
for prompt in prompts:
    body = prompt.read_text()
    require(len(body.split()) >= 350, f"MP te beknopt: {prompt.name}")
    require("Acceptatiecriteria" in body and "Verificatie" in body,
            f"MP mist criteria/verificatie: {prompt.name}")

excluded = {".firecrawl", ".git", "node_modules", ".next", "out", "private"}
markdown_files = [p for p in ROOT.rglob("*.md") if not excluded.intersection(p.parts)]
for path in markdown_files:
    body = path.read_text()
    for target in re.findall(r"(?<!!)\[[^\]]+\]\(([^)]+)\)", body):
        target = target.strip().strip("<>").split("#", 1)[0]
        if not target or re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*:", target):
            continue
        require((path.parent / unquote(target)).exists(),
                f"Kapotte lokale link in {path.relative_to(ROOT)}: {target}")

plan = load_json("curriculum/weeks.json")
weeks = plan.get("weeks", [])
require(plan.get("kind") == "curriculum-plan", "Jaarplan moet als plan gemarkeerd zijn")
require([w.get("week") for w in weeks] == list(range(1, 53)), "Weken moeten 1–52 zijn")
expected = {"queen": 4, "king": 4, "emperor": 5, "financial": 6, "leverage": 6,
            "leadership": 8, "capital": 8, "integration": 7, "graduation": 4}
require(dict(Counter(w.get("academyId") for w in weeks)) == expected,
        "Onjuiste verdeling academies/leerfasen")
for week in weeks:
    require(len(week.get("lessonBriefs", [])) == 3, f"Week {week.get('week')}: geen drie briefs")
    require(bool(week.get("mission")) and week.get("status") == "planned",
            f"Week {week.get('week')}: missie/status ontbreekt")
    for source in week.get("sourceIds", []):
        require(source in (ROOT / "docs/research/SOURCES.md").read_text(),
                f"Onbekende bron: {source}")

scenario_data = load_json("examples/sales-scenarios.json")
scenarios = scenario_data.get("scenarios", [])
require(len(scenarios) == 4, "Vier scenarioseeds verwacht")
require(len({s.get("id") for s in scenarios}) == len(scenarios), "Dubbele scenario-ID")
for scenario in scenarios:
    nodes = scenario.get("nodes", [])
    by_id = {node.get("id"): node for node in nodes}
    require(len(by_id) == len(nodes), f"Dubbele node: {scenario.get('id')}")
    start = scenario.get("initialNodeId")
    require(start in by_id, f"Startnode ontbreekt: {scenario.get('id')}")
    for node in nodes:
        choices = node.get("choices", [])
        require(node.get("terminal") or bool(choices), "Niet-terminale node zonder keuze")
        require(not node.get("terminal") or not choices, "Terminale node heeft keuzes")
        require(len({c.get('id') for c in choices}) == len(choices), "Dubbele keuze-ID")
        for choice in choices:
            require(choice.get("nextNodeId") in by_id, "Scenario verwijst naar onbekende node")
            require(bool(choice.get("feedback")), "Keuze zonder feedback")
    reached = set()
    pending = [start]
    while pending:
        node_id = pending.pop()
        if node_id in reached or node_id not in by_id:
            continue
        reached.add(node_id)
        pending.extend(c["nextNodeId"] for c in by_id[node_id].get("choices", []))
    require(reached == set(by_id), f"Onbereikbare node: {scenario.get('id')}")

fixture_data = load_json("examples/finance-fixtures.json")
fixtures = fixture_data.get("fixtures", [])
require(len(fixtures) == 12, "Twaalf financiële referentiegevallen verwacht")


def calculate(fixture):
    v, kind = fixture["input"], fixture["calculator"]
    if kind == "contribution":
        amount = v["price"] - v["variableCost"]
        return {"amount": amount, "ratio": amount / v["price"]}
    if kind == "breakEven":
        contribution = v["price"] - v["variableCost"]
        return math.ceil(v["fixedCosts"] / contribution) if contribution > 0 else None
    if kind == "runway":
        return v["cash"] / v["netBurnPerMonth"] if v["netBurnPerMonth"] > 0 else None
    if kind == "cac":
        return v["acquisitionSpend"] / v["newCustomers"] if v["newCustomers"] > 0 else None
    if kind == "payback":
        return v["cac"] / v["monthlyContributionPerCustomer"]
    if kind == "npv":
        if v["ratePerPeriod"] <= -1:
            return None
        return -v["initialInvestment"] + sum(
            cash / (1 + v["ratePerPeriod"]) ** t
            for t, cash in enumerate(v["cashflows"], 1))
    raise ValueError(f"Onbekende calculator: {kind}")


def equivalent(actual, expected):
    if actual is None or expected is None:
        return actual is expected
    if isinstance(expected, dict):
        return actual.keys() == expected.keys() and all(
            equivalent(actual[key], val) for key, val in expected.items())
    return math.isclose(actual, expected, rel_tol=fixture_data.get("tolerance", 1e-8), abs_tol=1e-8)


for fixture in fixtures:
    try:
        require(equivalent(calculate(fixture), fixture["expected"]),
                f"Onjuiste referentie-uitkomst: {fixture.get('id')}")
    except (KeyError, ValueError, ZeroDivisionError, TypeError) as exc:
        errors.append(f"Fixture {fixture.get('id')}: {exc}")

if errors:
    for error in errors:
        print(f"FOUT: {error}")
    raise SystemExit(1)

print(f"OK: {len(markdown_files)} Markdownbestanden; lokale links geldig; 11 masterprompts.")
print("OK: 52 weken, 156 lesbriefs en 52 missies als plan; domeinverdeling en bronnen correct.")
print("OK: 4 scenarioseeds en 12 financiële referentiegevallen intern gecontroleerd.")
print("Niet door dit script gecontroleerd: appgedrag, volledige cursuskwaliteit of externe URL-beschikbaarheid. Zie npm run check en de MP01–MP07-browserverslagen voor de app.")
