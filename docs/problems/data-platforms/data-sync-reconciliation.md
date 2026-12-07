---
sidebar_position: 2
title: "Data Sync & Reconciliation"
sidebar_class_name: vt-draft
status: draft
summary: "Keep many systems consistent with change data capture, detect drift with reconciliation, and repair it automatically."
---

# Data Sync & Reconciliation

## Problem Statement

Design a platform that keeps the same business data — customers, orders, balances, metrics — consistent across many systems that each own a copy, such as operational databases, a data lake, and downstream services. Changes must flow between them quickly, and when copies drift apart because of bugs, late events or manual fixes, the platform must **detect** the difference, decide which copy is right, and **repair** the others automatically, with an audit trail for every correction.
