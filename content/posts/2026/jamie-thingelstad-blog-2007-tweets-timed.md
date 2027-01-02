---
date: 2026-12-30
kind: development
title: 'The blog’s earliest tweets get their times'
summary: 'The 315 tweets from January 2007 to April 2008 had a date and no time. Each now has a time estimated from the tweet ids around it, and 164 of them moved to the right day.'
source: https://www.thingelstad.com/2026/12/30/fixing-tweets-from-2007.html
things:
  - jamie-thingelstad-blog
---

The tweets were imported into the blog years ago, and Twitter’s archive has no full timestamps for the earliest ones. All 315 were stamped midnight UTC, so each showed at 6 or 7 in the evening, often a day early.

Tweet ids were handed out in order then, so a tweet’s time lies between the times of the ids on either side of it. Jamie’s idea was to use other people’s tweets as those neighbors. TweetedAt, a project from Old Dominion University, has published about 4,300 early tweet ids with their exact times, about one every 12 hours for those months. Claude estimated each tweet’s time from them and tested the method on tweets whose times are known: it was typically off by about 16 minutes.

The tweets were then updated on micro.blog and checked one by one, and the links in other posts that pointed to a tweet that moved were fixed.
