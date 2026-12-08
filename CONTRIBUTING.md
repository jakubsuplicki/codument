# Contributing

codument is a solo-authored, source-available project. I build and maintain it on my own, so it's both a working tool and a record of how I approach working with coding agents.

I'm not accepting code contributions, so please don't open a pull request. It's nothing personal; I just want to keep the codebase something I can fully stand behind.

What is very welcome:

- 🐛 Bug reports and 💡 ideas → open an issue
- 🧪 "I ran it on my repo and here's what happened" → issues or Discussions
- ⭐ a star, if it's useful to you

The Apache-2.0 license lets you fork, run, and adapt it freely for your own use.

---

## Running from source

Forking to adapt it for your own use is welcome. To build and test a local checkout:

```bash
git clone https://github.com/jakubsuplicki/codument.git
cd codument
npm install
npm run build
npm test
```

## Releasing

Nothing is automated. In order: move `## [Unreleased]` in `CHANGELOG.md` into a dated version
section; set the version in `package.json` and in both places in `package-lock.json`; run
`npm run lint && npm run typecheck && npm test && npm run build`; commit, tag `vX.Y.Z` and push;
create the GitHub release from the changelog section; `npm publish` last.
