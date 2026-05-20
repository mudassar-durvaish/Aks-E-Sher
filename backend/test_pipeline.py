import asyncio
import sys
sys.path.insert(0, '.')
from pipeline import run_pipeline

async def test():
    events = []
    async for ev in run_pipeline():
        events.append(ev)
        t = ev.get("type", "")
        agent = ev.get("agent", "SYS")
        msg = str(ev.get("message", ""))[:80]
        print(f"[{agent:<15}] [{t:<22}] {msg}")

    print()
    print(f"Total events: {len(events)}")

    map_ev = next(
        (e for e in events if e.get("type") == "agent_complete" and e.get("agent") == "Strategist"),
        None,
    )
    if map_ev:
        md = map_ev.get("data", {}).get("map_data")
        if md:
            print("MAP DATA: OK ->", list(md.keys()))
        else:
            print("MAP DATA: MISSING in Strategist output")
    else:
        print("Strategist agent_complete event: NOT FOUND")

asyncio.run(test())
