---
title: "The shape of critical events"
description: "A quick AI experiment turned 39 incidents from Factal’s API into a picture of how crises unfold over 72 hours."
pubDate: 'Dec 20 2026'
cover: '../../assets/posts/shape-of-critical-events-cover.webp'
coverAlt: 'Glowing stacked ridgelines for shootings and earthquakes: shootings spike early and flatten, while earthquakes spike and then trail off slowly.'
tags: ['ai', 'factal']
---

It started with a simple Codex prompt while I was taking the new Astra 6.3 model for a test run:

> “Take a look at the Factal API and docs, and brainstorm with me what we could visualize with lines and patterns that would make a nice LinkedIn post to illustrate your capabilities.”

The model suggested a visualization inspired by Joy Division’s iconic *Unknown Pleasures* album cover, mapping the rhythm of critical events over 72 hours.

Since Factal’s [verified incident data](https://www.factal.com/solutions/security-ai-safety-data/) focuses on new developments, rather than the volume of social media posts or news coverage, it offers a unique window into the pace and progression of a crisis.

A few minutes later, it was done.

![The shape of critical events, 2026: stacked ridgelines showing the frequency of Factal updates over 72 hours for shootings, earthquakes, wildfires and conflict. Shootings spike early and go flat, earthquakes spike with a long tail, wildfires rise and fall repeatedly, and conflict stays high throughout.](/blog-images/shape-of-critical-events-2026.webp)

It drew from 39 incidents in 2026, including the White House Correspondents’ Dinner shooting, the earthquakes in Venezuela, wildfires near Spokane, Wash., and the ongoing conflict in Yemen.

Each horizontal line represents 72 hours of activity, grouped by incident type. The higher the peak, the greater the frequency of verified updates.

Shootings tend to unfold rapidly, with the immediate threat often subsiding within minutes or hours. Across the 12 shootings Astra examined, 86% of updates came in the first six hours of the selected periods.

Major earthquakes share that initial burst, but there’s a much longer tail. As reports filter in from affected communities, the extent of the damage becomes clearer. Rescue efforts take time, and aftershocks can continue for days. Smaller quakes resolve quickly.

Wildfires are more dynamic. They can quiet down overnight and roar back to life the next day. Only 23% of updates in the wildfire sample came in the first six hours.

Conflict looks much as you might expect. A seemingly endless mountain range of violence. For this portion of the visualization, Astra drew from the Ukraine-Russia conflict, the Israeli-Palestinian conflict and the Yemen crisis.

This is just one quick experiment with a tiny fraction of Factal’s historical data, but it raises some interesting questions.

Are these fingerprints useful? Could we detect when an event deviates from its historical rhythm? Could these patterns inform operational planning? Tabletop exercises? Notification design?

Or maybe it was just a fun visualization for a LinkedIn post.
