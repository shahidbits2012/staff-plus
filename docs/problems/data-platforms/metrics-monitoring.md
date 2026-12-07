---
sidebar_position: 5
title: "Metrics & Monitoring (e.g. Datadog / Prometheus)"
sidebar_class_name: vt-draft
status: draft
summary: "Collect, store and query time-series metrics from millions of hosts, with downsampling, high cardinality and alerting."
---

# Metrics & Monitoring

## Problem Statement

Design a monitoring platform that collects metrics — CPU, latency, error counts, business KPIs — from millions of hosts and containers every few seconds, stores them for months, and powers dashboards and alerts. Queries over the last hour must return in under a second, alerts must fire within a minute of a problem, and the system must survive teams accidentally sending metrics with millions of unique label combinations.
