---
sidebar_position: 3
title: "Distributed Message Queue (build Kafka)"
sidebar_class_name: vt-draft
status: draft
summary: "Design a durable, partitioned log with replication, consumer groups, ordering and retention."
---

# Distributed Message Queue

## Problem Statement

Design a distributed message queue that services use to publish and consume streams of events, like Kafka. Producers write millions of messages per second to named topics; many independent consumer groups read them at their own pace and can replay from any point. Messages must not be lost when brokers fail, ordering must be preserved within a partition, and data must be kept for a configurable retention period.
