---
title: Your Version Number
summary: 'A website that writes your age as a software version, decades.years.days, with a Work Edition for job tenure.'
tagline: 'Your age as a software version, decades.years.days.'
collection: Personal tools and making
gadget:
  title: Your number, worked out here
  summary: A birthday becomes its version number, decades.years.days, and the day a job started becomes the Work Edition’s years.quarter.days, by the same arithmetic as the site.
status: active
url: https://yourversionnumber.com/
started: '2026-05-03'
topics:
  - play
sources:
  - kind: github
    repository: jthingelstad/yourversionnumber.com
    role: implementation
  - kind: website
    url: https://yourversionnumber.com/
    role: website
    sitemap: https://yourversionnumber.com/sitemap.xml
  - kind: website
    url: https://www.thingelstad.com/2018/02/24/your-version-number.html
    role: reference
  - kind: website
    url: https://www.thingelstad.com/2026/05/06/your-version-number-the-website.html
    role: reference
connections:
  - kind: lineage
    to: release-notes
    label: grew into
    detail: Release Notes uses Your Version Number’s birthday arithmetic in a daily email and personal journal.
    source: https://github.com/jthingelstad/yvn-release-notes
story:
  color: '#1763ff'
  introduction: A different way to count the days.
  engineering:
    - A framework-free static site calculates its numbers in the browser.
    - Dates, people, themes, and signed cards travel in the URL, making a view shareable without an account.
    - The related Release Notes product adds daily email and a personal journal. It has its own server and storage.
  stack:
    - JavaScript
    - CSS
    - Static web
    - URL state
  source: https://github.com/jthingelstad/yourversionnumber.com
  related:
    - release-notes
    - mb
  started: The idea began in 2018
  questions:
    - How does the version number work?
    - How is Release Notes related?
bundles:
  - id: share-pictures
    title: 'The share pictures, May 2026'
    caption: 'The two pictures a link to the site shows when it is shared, from the site’s repository, as they are there. Both were made on May 7, 2026, four days after the site was first shared.'
  - id: december-2026
    title: The site in December 2026
    caption: 'The pages of yourversionnumber.com on December 11, 2026. The people, roles and dates in the views are made up.'
artifacts:
  - file: og-birthday.png
    bundle: share-pictures
    title: The birthday edition’s share picture
    caption: 'The Birthday theme, with confetti: Alice at 3.6.0 on a white card, under Your Version Number in pink and purple script, beside the Birthdays button and the theme picker.'
    date: '2026-05-07'
    source: https://github.com/jthingelstad/yourversionnumber.com/blob/main/birthday/og-image.png
  - file: og-work.png
    bundle: share-pictures
    title: The Work Edition’s share picture
    caption: 'The Earnings theme, a ticker in green on black: TKR, Senior PM, at 3.2.40 with an up arrow, under LIVE and Your Version Number: Work Edition.'
    date: '2026-05-07'
    source: https://github.com/jthingelstad/yourversionnumber.com/blob/main/work/edition/og-image.png
  - file: front-door.png
    bundle: december-2026
    title: The front door
    caption: '“You shipped a new patch this morning.” The page asks for a birthday and gives a worked example, 5.2.113 for someone 52 years and 113 days old. The site shows a version of its own beside its name, 0.0.224, and a yellow button leads to the Work Edition: “Go to the office!”'
    date: '2026-12-11'
    source: https://yourversionnumber.com/
  - file: explainer.png
    bundle: december-2026
    title: What a first visit is told
    caption: 'A view opened for the first time, with a card over it: “This is an age, written like software.” It reads Ada’s 3.6.179 as 3 decades old, 6 years into that decade and 179 days since the birthday. “Tomorrow the last number goes up by one. That is the whole idea.”'
    date: '2026-12-11'
    source: 'https://yourversionnumber.com/birthday/?theme=departures&p=Ada:1990-06-15&p=Grace:1984-03-09'
  - file: birthday-departures.png
    bundle: december-2026
    title: 'Two birthdays, as a departures board'
    caption: 'The Departures theme with two made-up people: Ada at 3.6.179 and Grace at 4.2.277, each number on its own row of tiles and marked On time. The names, the dates and the theme are all in the page’s address.'
    date: '2026-12-11'
    source: 'https://yourversionnumber.com/birthday/?theme=departures&p=Ada:1990-06-15&p=Grace:1984-03-09'
  - file: themes.png
    bundle: december-2026
    title: Twenty themes
    caption: 'The top of the theme gallery: “Twenty ways to render the same three numbers. Nine more are about jobs and live in the Work Edition.” A date box sets the number every preview shows, here 5.2.330 in Birthday, Severe and Zen.'
    date: '2026-12-11'
    source: https://yourversionnumber.com/themes/
  - file: work-front-door.png
    bundle: december-2026
    title: The Work Edition’s front door
    caption: '“Your tenure also has a version number.” A page laid out as a form, FORM YVN-1, REV. 3, stamped “Confidential, distribute freely”, asks for an employee start date and gives a worked example, 3.2.40+888. “Weekends don’t ship.”'
    date: '2026-12-11'
    source: https://yourversionnumber.com/work/
  - file: work-timesheet.png
    bundle: december-2026
    title: 'A job, as a timesheet'
    caption: 'The Timesheet theme with one made-up role: JOB-0026, Engineer, at 2.4.41+759 under an Approved stamp, with 251.00 billable, 250.00 recorded and a variance of 1.00, and a stamp that says Submit by 5pm.'
    date: '2026-12-11'
    source: 'https://yourversionnumber.com/work/edition/?theme=timesheet&j=Engineer:2024-01-15'
---

In February 2018 Jamie wrote [Your Version Number](https://www.thingelstad.com/2018/02/24/your-version-number.html), building on a habit of his friend David Hussman, who gave his age as a version number. He mapped it to semantic versioning: decades are the major version, years into the decade the minor, and days since the last birthday the patch. He was v4.6.52 that day, and he made a Workflow script to show the versions of people in his address book. David died that August. The [site’s About page](https://yourversionnumber.com/about/) says the arithmetic is his, because it is. The breakfast where it started:

> The idea came from a conversation with my friend David Hussman. We were talking about software versions, about having a major version, a minor version, and every day, and we were riffing on it and both really jamming on what a fun concept it was.
>
> [Jamie, question 12](https://thingelstad.xyz/interviews/session-2/#q12)

[“We were at Sun Street Breads, having a conversation over breakfast.”](https://thingelstad.xyz/interviews/session-2/#q12) Of David: [“I really miss him. He was a good friend, and gone too early.”](https://thingelstad.xyz/interviews/session-2/#q12)

After a year of seeing his version through a [shortcut on his phone](https://www.thingelstad.com/2025/02/25/jamie.html), he made it a website with Claude Code in May 2026, first shared in [Weekly Thing 346](https://weekly.thingelstad.com/archive/346/) on May 3, 2026 and then in [a launch post](https://www.thingelstad.com/2026/05/06/your-version-number-the-website.html). Add one or more birthdays, pick [one of the themes](/artifacts/your-version-number/themes.png/), and [the page shows each version](/artifacts/your-version-number/birthday-departures.png/), counting up at midnight. Everything lives in the URL, so a view can be bookmarked, set as a home page, or sent to someone, with no account. Cards with a signed note work the same way. It is, he said, an idea [“that started as a seed and has refused to go away”](https://thingelstad.xyz/interviews/session-1/#q5), and [“Your Version Number is a great way to bring that into daily life in a way that’s fun and interesting”](https://thingelstad.xyz/interviews/session-2/#q12).

[The Work Edition](/artifacts/your-version-number/work-front-door.png/) applies the same idea to a job: completed years of tenure, the quarter of the current tenure year, and weekdays into that quarter, with a build number that counts every business day, and work themes such as a board update. In October 2026 the idea grew into [Release Notes](https://notes.yourversionnumber.com/), a daily email of the day’s version with a journal attached.
