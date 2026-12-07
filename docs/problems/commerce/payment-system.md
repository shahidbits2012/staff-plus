---
sidebar_position: 1
title: "Payment System (e.g. Stripe / PayPal)"
sidebar_class_name: vt-draft
status: draft
summary: "Charge customers through external payment providers with exactly-once money movement, a double-entry ledger, and safe retries."
---

# Payment System

## Problem Statement

Design a payment system that accepts payment requests from many internal services, charges customers through external payment providers (card networks, wallets, bank transfers), and records every money movement in a ledger. A customer must **never be charged twice**, even when clients retry, services crash mid-request, or the provider times out without saying whether the charge succeeded. Finance must be able to reconcile the ledger against provider settlement reports every day.
