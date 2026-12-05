import { test } from "node:test";
import { strictEqual } from "node:assert";
import { loyaltyTiers, loyaltyRedemptionMinimumRentalDays } from "./loyalty";

test("90 reservations award two rental days", () => {
  strictEqual(loyaltyTiers.find((tier) => tier.count === 90)?.rewardDays, 2);
});

test("recurring tier awards one day every 60 reservation days", () => {
  const recurring = loyaltyTiers.at(-1);
  strictEqual(recurring?.count, 60);
  strictEqual(recurring?.rewardDays, 1);
});

test("redeeming a free rental day requires at least one week of rental", () => {
  strictEqual(loyaltyRedemptionMinimumRentalDays, 7);
});