<div align="center">

# Tayf

**Find the places on Earth that are most like the Moon and Mars.**

### [Open Tayf → tayf.dalil.page](https://tayf.dalil.page/)

<sub>Tayf means "spectrum" in Arabic and Turkish.</sub>

</div>

![The site finder ranks Earth areas by how closely they match Jezero crater on Mars](docs/images/site-finder.png)

## Why Tayf

Before a team sends a rover or a solar panel to the Moon or Mars, it tests that equipment somewhere on Earth. Tayf helps the team choose where and when.

You pick a place on the Moon or Mars, the kind of test, and a month. Tayf ranks places on Earth by how closely they match, and shows which conditions match and which are missing.

To check its own estimates, the team built a small sensor pod. It measures the same things as MEDA, the weather station on NASA's Perseverance rover. The pod records the ground and the air at a field site in Qatar. Tayf puts its readings beside the satellite estimates and the rover's readings from Mars.

> **The app predicts, the pod measures, and the app compares.**

## What you can do

| Tool | What it does |
|---|---|
| **Find test sites** | Choose a Moon or Mars location, a test, and a month. See the best-matching Earth areas. |
| **Compare sites** | Put any two locations on Earth, the Moon, or Mars side by side. |
| **Sunlight** | See how high the Sun rises and which way it moves at a Moon or Mars site, next to a place on Earth. |
| **Field measurements** | Load a sensor pod recording and compare it with satellite and rover data. |
| **Sensor pod** | Connect the pod and watch its readings live, or replay a sample recording. |
| **Ask Tayf** | Ask how to use a tool or what a score means. |

Any view that uses sample data instead of a real recording says "simulated".

<table>
  <tr>
    <td><img src="docs/images/compare-sites.png" alt="Compare sites shows Earth and Mars side by side"></td>
    <td><img src="docs/images/sunlight.png" alt="Sunlight compares the Sun's path on the Moon and on Earth"></td>
  </tr>
  <tr>
    <td align="center"><sub>Compare sites</sub></td>
    <td align="center"><sub>Sunlight</sub></td>
  </tr>
</table>

## Run it on your computer

You need Node.js 24.

```
cd app
npm ci
npm run dev
```

Then open the link it prints.

## Hosting

The live site at [tayf.dalil.page](https://tayf.dalil.page/) runs on Vercel and updates each time `main` changes. `vercel.json` tells Vercel how to build it.

Ask Tayf answers common how-to questions without any setup. To let it answer other questions, add an `OPENAI_API_KEY` environment variable in the Vercel project settings and deploy again. Each question then costs money on that OpenAI account, so set a spending limit there.

## More detail

The `docs/` folder holds the full plans. Start with [the project brief](docs/project-brief.md) and [the mission plan](docs/mission-plan.md).
