---
sidebar_position: 5
title: "Ticket Booking & Flash Sales (e.g. Ticketmaster)"
sidebar_class_name: vt-draft
status: draft
summary: "Sell a fixed number of seats to millions of fans at once: contention, temporary holds, waiting rooms and no double booking."
---

# Ticket Booking & Flash Sales

## Problem Statement

Design a ticketing system for concerts and sports events where millions of fans try to buy a few tens of thousands of seats in the first minutes of a sale. Users pick specific seats, which are held for them for a few minutes while they pay. A seat must **never be sold twice**, unpaid holds must expire and return to sale, and the system must stay fair and responsive while traffic spikes far beyond normal.
