---
date: 2026-12-30
kind: development
title: 'Changelog is readied for the App Store'
summary: 'Changelog 0.0.62 opens all five app icons to everyone, and Release Notes lets someone new sign up from the app. Both are steps toward the App Store, where the app is not yet.'
source: https://github.com/jthingelstad/changelog-ios/pull/73
things:
  - changelog
  - release-notes
artifacts:
  - file: changelog/guide-0.0.62.png
    title: '0.0.62 in Release Notes for Changelog'
    caption: 'The top of “Version by version” on the guide page, captured on January 1, 2027. The entry for 0.0.62, December 30, has three lines: every icon is yours, with all five app icons open to everyone; on iPhone Duo, open, a photo on a note’s page fits on the screen whole; and pull to refresh on iPhone Duo no longer leaves its spinner behind.'
    date: '2026-12-30'
    source: https://notes.yourversionnumber.com/guide/changelog/#0-0-62-december-30
---

Changelog has been on TestFlight since [its first day](/posts/changelog-testflight/). In the last days of December the work turned to what the App Store asks of an app.

## The icons

Four of the five app icons, [Paper, Copper, Terminal and Afterglow](/things/changelog/#artifacts-member-icons), were for Supporting Members of the Weekly Thing. App Review’s guideline 3.1.1 wants anything an app unlocks to be sold in the app, so Jamie approved opening them to everyone on December 29, and Settings no longer mentions membership ([the pull request](https://github.com/jthingelstad/changelog-ios/pull/73)). Build 0.0.62 went to TestFlight with them the next day.

![](guide-0.0.62.png)

## Signing up from the app

Someone who finds Changelog in the App Store has no Release Notes account yet, and has to make one on the way in. Release Notes now holds an app’s sign-in request for an hour, where it was ten minutes, which was too short for a code by email, the Weekly Thing’s confirmation and setup. The request survives setup, the app’s sheet asks for the emailed code and not the link, and the pages on the way leave out the Supporting Member paragraph ([the pull request](https://github.com/jthingelstad/yvn-release-notes/pull/406)).

## The listing

The App Store page has a name, Changelog: Your Daily Journal, a subtitle, Notes, places and countdowns, and a category, Lifestyle, all three Jamie’s on December 30 ([the pull request](https://github.com/jthingelstad/changelog-ios/pull/77)). The rest of the listing is a draft, and a script takes its five screenshots from a fictional account on a simulator. The app’s privacy manifests now say what it collects, and leave out Health and Fitness, since the app never asks for the Health app’s data.

Nothing has been submitted. Entering the listing, uploading a build and submitting are each Jamie’s call.
