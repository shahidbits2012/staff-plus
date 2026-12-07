---
sidebar_position: 3
title: "Distributed Inventory (stores & warehouses)"
sidebar_class_name: vt-draft
status: draft
summary: "Stock across thousands of stores and warehouses: reservations, no overselling under concurrency, and real-time availability."
---

# Distributed Inventory

## Problem Statement

Design an inventory system that tracks stock for millions of products across thousands of stores and warehouses. Online orders, in-store sales, returns and inbound shipments all change stock at the same time. The system must **never oversell** a scarce item during a flash sale, must hold stock for a customer while they check out, and must show shoppers near-real-time availability by location.
