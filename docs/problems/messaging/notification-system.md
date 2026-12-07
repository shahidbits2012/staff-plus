---
sidebar_position: 3
title: "Notification System"
sidebar_class_name: vt-draft
status: draft
summary: "Deliver notifications across push, email, SMS and in-app with user preferences, rate limits, deduplication and retries."
---

# Notification System

## Problem Statement

Design a notification platform that many product teams use to reach users through push, email, SMS and in-app messages. Teams send events such as "order shipped" or "new follower"; the platform decides which channels to use based on user preferences and quiet hours, never sends the same notification twice, limits how often a user is notified, and retries through third-party providers that are slow or temporarily down.
