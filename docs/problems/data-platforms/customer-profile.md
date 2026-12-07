---
sidebar_position: 4
title: "Customer Profile Platform"
sidebar_class_name: vt-draft
status: draft
summary: "One source of truth for customer data, read by hundreds of services, with clear ownership, caching and change events."
---

# Customer Profile Platform

## Problem Statement

Design a central customer profile platform that holds identity, contact details, preferences, addresses and consent for hundreds of millions of customers, and is read by hundreds of internal services. Different teams own different parts of the profile. Reads must be fast and highly available, updates must reach every consumer quickly, and privacy requests such as "delete my data" must be applied everywhere.
