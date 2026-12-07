---
sidebar_position: 6
title: "Fraud Detection"
sidebar_class_name: vt-draft
status: draft
summary: "Score payments and account actions in real time with rules and ML models inside the checkout latency budget."
---

# Fraud Detection

## Problem Statement

Design a fraud detection system that decides, in real time, whether to approve, challenge or block payments, sign-ups and account changes. Each decision combines hand-written rules with machine-learning scores built from recent behaviour, such as how many cards an account used in the last hour. Decisions must be made in under 100 ms during checkout, analysts must be able to change rules within minutes, and every decision must be explainable afterwards.
