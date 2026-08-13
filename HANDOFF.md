# 360 Consulting: Sales AI Hub

**Run this first.** It reads your machine, tells you what is missing, and hands you the
command for each thing. Paste the output into your coding agent:

```bash
py ../../infra/dev-devices/check.py --json --target demo
```

We are handing you the 360 sales demo exactly as it stood, and the job is to rebuild it
on the Workspace shell in `../../fe/starter/`. We are not rebuilding it for you.

## What the demo is

The 360 Sales AI Hub. Open `demo/screen.html` in a browser; `demo/hub.html` and
`demo/walkthrough.html` are the two supporting pages. All three render from
`demo/data.json`, and `demo/artifacts/` holds files the pages reference.

The product lands on Ask AI: a chat plus canvas split, with a Client Portals rail on the
left. The rail's idea is that each of 360's clients gets a portal; `portal/index.html`
(the Blue Ridge sales OS) is the worked example of one, kept beside the demo so you can
see where a rail click is meant to land.

## What 360 contributes to the shared shell

Preserve the small interactions that make this more than a chat mock:

- Ask is a first-class destination and may be the default landing stage.
- Generated work appears as a grounded artifact card and opens in the editing canvas.
- Client Portals are a data-driven resource section, not hard-coded navigation.
- A portal is role-aware: executives see outcomes and commitments; operators see work,
  evidence, and status.
- Artifact previews, source labels, finalize/open transitions, and meaningful empty states
  survive the rebuild.

Those behaviors now exist as universal capabilities in `../../fe/starter/`. This handoff
decides which capabilities 360 uses and supplies 360's exact labels, records, roles, and
destinations.

## The job

1. Adapt the surfaces the demo shows onto the universal shell (`../../fe/starter/`,
   Fluent UI React v9, React 19, Vite, light theme). The demo defines what exists and
   what data each surface shows. The shell defines the chrome, the tokens and the stack.
   Where the demo's look disagrees with the shell, the shell wins, every time.
2. All data flows from `data.json` through the project adapter described in
   `../../fe/SHELL-CONTRACT.md`. Nothing else touches the fixture directly.
3. The Client Portals rail renders from data and links out; the portals themselves are
   out of scope.

## Definition of done

- Every surface the demo shows renders on the shell from `data.json` only.
- Chrome side-by-side with `../../fe/references/ai-hub-workspace.html`: a five-second
  glance cannot tell them apart.
- Token sweep clean: no literal value a token defines. Proved by
  `py ../../infra/dev-devices/check.py --only tokens --target <your build>`, which returns
  the file and the line for each one.
- A walkthrough with Zak, old demo and new build side by side, ending with the
  live-change test.

## Where the build lands

A new private repo under `esidedai`: `360-consulting-sales-hub`. Not in this repo.
