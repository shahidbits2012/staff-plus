---
sidebar_position: 2
title: "Order Management System"
sidebar_class_name: vt-draft
status: draft
summary: "Order lifecycle across payment, inventory, fulfilment and notification services, with sagas, the outbox pattern and millions of orders a day."
---

# Order Management System

## Problem Statement

Design an enterprise order management system that takes millions of orders a day and drives each one through its lifecycle — placed, paid, reserved, picked, shipped, delivered, cancelled or returned — across many downstream services such as payment, inventory, fulfilment, tax and notifications. Each step is owned by a different team and can fail independently, yet the order must always end in a consistent state that customers, support agents and finance agree on.
