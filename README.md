# Tayf

Tayf means "spectrum" in Arabic and Turkish.

Before a team sends a rover or a solar panel to the Moon or Mars, it tests that equipment somewhere on Earth. Tayf helps the team choose where and when. You pick a place on the Moon or Mars, the kind of test, and a month. Tayf then ranks places on Earth by how closely they match.

To check its own estimates, the team built a small sensor pod. It measures the same things as MEDA, the weather station on NASA's Perseverance rover on Mars. The pod records the ground and the air at a field site in Qatar. Tayf puts its readings beside the satellite estimates and the rover's readings from Mars.

In short, the app predicts, the pod measures, and the app compares.

## What you can do

- **Find test sites.** Choose a Moon or Mars location, a test, and a month. Tayf ranks Earth areas, and you can open one to see which conditions match and which are missing.
- **Compare sites.** Put any two locations on Earth, the Moon, or Mars side by side.
- **Sunlight.** See how high the Sun rises and which way it moves at a Moon or Mars site, next to a place on Earth.
- **Field measurements.** Load a sensor pod recording and compare it with satellite and rover data.
- **Sensor pod.** Connect the pod and watch its readings live, or replay a sample recording.
- **Ask Tayf.** Ask how to use a tool or what a score means.

Any view that uses sample data instead of a real recording says "simulated".

## Run it on your computer

You need Node.js 24.

```
cd app
npm ci
npm run dev
```

Then open the link it prints.

## Put it online

The site runs on Vercel. `vercel.json` tells Vercel how to build it. Import the GitHub repository on vercel.com and keep the default settings.

Ask Tayf answers common how-to questions without any setup. To let it answer other questions, add an `OPENAI_API_KEY` environment variable in the Vercel project settings and deploy again. Each question then costs money on that OpenAI account, so set a spending limit there.

## More detail

The `docs/` folder holds the full plans. Start with [the project brief](docs/project-brief.md) and [the mission plan](docs/mission-plan.md).
