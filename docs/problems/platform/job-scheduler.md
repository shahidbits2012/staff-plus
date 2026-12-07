---
sidebar_position: 1
title: "Distributed Job Scheduler / Workflow Engine"
sidebar_class_name: vt-draft
status: draft
summary: "Run millions of scheduled and dependent jobs exactly once with leases, retries, timeouts and workflow state."
---

# Distributed Job Scheduler / Workflow Engine

## Problem Statement

Design a platform that runs background work for many teams: cron-style scheduled jobs, one-off delayed tasks, and multi-step workflows where steps depend on each other. Millions of jobs run every day. Each job must run **once** at its scheduled time even when workers crash, failed steps must be retried with back-off, and teams must be able to see, pause and re-run any job or workflow.
