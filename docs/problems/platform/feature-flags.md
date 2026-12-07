---
sidebar_position: 2
title: "Feature Flags & Config Distribution (e.g. LaunchDarkly)"
sidebar_class_name: vt-draft
status: draft
summary: "Change flags and config for 100K servers and millions of clients in seconds, with targeting, gradual rollout and kill switches."
---

# Feature Flags & Config Distribution

## Problem Statement

Design a feature-flag and configuration service that lets engineers turn features on or off, roll them out to a percentage of users or a specific market, and change configuration values without deploying. Changes must reach hundreds of thousands of servers and millions of mobile clients within seconds, flag checks must add almost no latency, and applications must keep working with the last known values if the service is unreachable.
