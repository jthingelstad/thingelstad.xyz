---
title: Planet Kubb Score
summary: 'Jamie’s notation and scoring system for recording Kubb games, begun on Planet Kubb in 2012. In November 2026 it got a second version, Planet Kubb Notation 2, with a grammar and a conformance suite, and the Kubb Engine writes its games in it.'
collection: Games
status: active
url: null
started: '2012'
topics:
  - play
  - archives
gadget:
  title: Score a game
  summary: A game written in Planet Kubb Notation, read and scored as it is typed by the notation’s own grammar and scorer, with the line and column wherever it stops being valid notation.
sources:
  - kind: website
    url: https://web.archive.org/web/20120715062240/http://wiki.planetkubb.com/wiki/Notation
    role: archive
    photograph: true
  - kind: github
    repository: Planet-Kubb/scoring
    role: historical
  - kind: github
    repository: Planet-Kubb/PyKubb
    role: historical
  - kind: github
    repository: Planet-Kubb/pk-kubb-score
    role: implementation
connections:
  - to: planet-kubb
    label: began on
    detail: The notation was first published on the Planet Kubb Wiki, and the scoring materials live in the Planet Kubb GitHub organization.
    source: https://web.archive.org/web/20120715062240/http://wiki.planetkubb.com/wiki/Notation
artifacts:
  - file: notation-2.md
    title: Planet Kubb Notation 2
    caption: 'The notation’s own document, edition 2026.11.1: what a game file means, its two forms, the lenient one a person writes and the canonical one programs write, a turn line, the pitch frame, and the position lines for the pitch, the lay, the stance and the felled.'
    date: '2026-11-28'
    source: https://github.com/Planet-Kubb/pk-kubb-score/blob/v2-2026.11.1/docs/notation-2.md
  - file: conformance-manifest.json
    title: The conformance suite’s manifest
    caption: 'The files of the conformance suite for edition 2026.11.1 and what each checks: 27 lenient and 18 canonical cases to parse, 122 invalid ones to refuse, 24 to rewrite in the canonical form, 31 for a reader, and 150 from the archive of games.'
    date: '2026-11-28'
    source: https://github.com/Planet-Kubb/pk-kubb-score/blob/v2-2026.11.1/conformance/manifest.json
  - file: kubb-notation-diagram.png
    title: A turn, labeled
    caption: 'The diagram from the Planet Kubb Wiki’s Notation page, as the notation’s repository keeps it: one line, “6. ja:3ir b:i a b:3f b:fb ja:- ja:b k:= k:K # Great win!”, with braces naming its parts, the turn number, the kubb tossing phase, the advantage indicator, the baton tossing phase and the note.'
    date: '2012'
    source: https://github.com/Planet-Kubb/pk-kubb-score/blob/main/docs/Kubb_notation_diagram.png
---

Planet Kubb Score is Jamie’s system for writing down a game of Kubb “like a baseball box score.” He created it with Garrick van Buren, who said on [Open Loop #3](https://www.thingelstad.com/projects/open-loop/3-kubb-fever/) in July 2012 that they had been working on it “almost from the very beginning” and who drew up the first scoresheet. Jamie calls it “the very first scoring & notation system for Kubb” ([Fun Facts](https://www.thingelstad.com/about/fun-facts/)). By July 2012 the Planet Kubb Wiki had a [Notation page](https://web.archive.org/web/20120715062240/http://wiki.planetkubb.com/wiki/Notation) whose goals were a notation that scales from player-by-player detail to simple games, can be sent over Twitter “turn by turn, tweet by tweet,” and is language neutral. In the interview he remembered that [“we brainstormed a lot around things like the Planet Kubb notation system and score sheets”](https://thingelstad.xyz/interviews/session-2/#q17).

The [scoring repository](https://github.com/Planet-Kubb/scoring) holds the Planet Kubb scoresheet, including version 11 from Garrick, added in July 2014. [PyKubb](https://github.com/Planet-Kubb/PyKubb), started in August 2014, is a Python module to analyze Kubb games and output statistics. In October 2013 Jamie was “proud of” a [new scoresheet with on-pitch stats](https://www.thingelstad.com/2013/10/31/proud-of-this.html). In August 2014 he [wrote a Backus-Naur form grammar](https://www.thingelstad.com/2014/08/27/what-did-i.html) for the notation, and in 2017 mentioned having tried to write a parser for it with PyParsing ([Weekly Thing 25](https://weekly.thingelstad.com/archive/25/)).

In November 2026 the notation got a second version. [Planet Kubb Notation 2](#artifact-notation-2.md) was tagged v2-2026.11 on November 21 ([the pull request](https://github.com/Planet-Kubb/pk-kubb-score/pull/7)). It keeps one line a turn, short enough to write at the side of the pitch, and adds a canonical form that programs write and positions on the pitch, on lines of their own. A grammar says what is well formed, and [a conformance suite](#artifact-conformance-manifest.json) says what a parser must accept and refuse. [The Kubb Engine](/things/kubb-engine/) writes its score sheets in it from version 0.13.1, the same day, and since November 24 [its record mode](/things/kubb-engine/#artifact-record-mode-1.1.0.md) keeps score of a real game in it. A second edition, 2026.11.1, followed on November 28.

He is rebuilding the scoresheets and the site around it. The site is not published yet.
