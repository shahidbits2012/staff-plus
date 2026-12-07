---
sidebar_position: 4
title: "Pricing & Promotions Engine"
sidebar_class_name: vt-draft
status: draft
summary: "Compute the final price for every cart and product page from base prices, promotions and coupons, with fast rule changes and low latency."
---

# Pricing & Promotions Engine

## Problem Statement

Design a global pricing and promotions engine that returns the final price for any product page, search result or cart. Prices come from base prices, regional and store-level overrides, time-boxed promotions, bundles and coupons, and merchandisers change these rules many times a day. Every price must be returned within a few milliseconds, the cart and the checkout must always agree, and a rule change must take effect everywhere within seconds.
