import { updateItem } from "../src/gilded-tros";
import { Item } from "../src/item";

describe("GildedTrosTest", () => {
  it("Ring of Cleansening Code updates correctly", () => {
    const item = new Item("Ring of Cleansening Code", 10, 20);
    updateItem(item);
    expect(item.sellIn).toEqual(9);
    expect(item.quality).toEqual(19);
  });

  it("Good Wine updates correctly", () => {
    const item = new Item("Good Wine", 2, 0);
    updateItem(item);
    expect(item.sellIn).toEqual(1);
    expect(item.quality).toEqual(1);
  });

  it("Elixir of the SOLID updates correctly", () => {
    const item = new Item("Elixir of the SOLID", 5, 7);
    updateItem(item);
    expect(item.sellIn).toEqual(4);
    expect(item.quality).toEqual(6);
  });

  it("B-DAWG Keychain (sellIn 0) updates correctly", () => {
    const item = new Item("B-DAWG Keychain", 0, 80);
    updateItem(item);
    expect(item.sellIn).toEqual(0);
    expect(item.quality).toEqual(80);
  });

  it("B-DAWG Keychain (sellIn -1) updates correctly", () => {
    const item = new Item("B-DAWG Keychain", -1, 80);
    updateItem(item);
    expect(item.sellIn).toEqual(-1);
    expect(item.quality).toEqual(80);
  });

  it("Backstage passes for Re:Factor (15) updates correctly", () => {
    const item = new Item("Backstage passes for Re:Factor", 15, 20);
    updateItem(item);
    expect(item.sellIn).toEqual(14);
    expect(item.quality).toEqual(21);
  });

  it("Backstage passes for Re:Factor (10) caps at 50", () => {
    const item = new Item("Backstage passes for Re:Factor", 10, 49);
    updateItem(item);
    expect(item.sellIn).toEqual(9);
    expect(item.quality).toEqual(50);
  });

  it("Backstage passes for HAXX (5) caps at 50", () => {
    const item = new Item("Backstage passes for HAXX", 5, 49);
    updateItem(item);
    expect(item.sellIn).toEqual(4);
    expect(item.quality).toEqual(50);
  });

  it("quality never goes below 0", () => {
    const item = new Item("Elixir of the SOLID", 0, 0);
    updateItem(item);
    expect(item.quality).toEqual(0);
  });

  it("quality degrades twice as fast after sell date", () => {
    const item = new Item("Elixir of the SOLID", 0, 10);
    updateItem(item);
    expect(item.quality).toEqual(8);
  });

  it("Duplicate Code degrades twice as fast", () => {
    const item = new Item("Duplicate Code", 5, 10);
    updateItem(item);
    expect(item.quality).toEqual(8);
  });

  it("Smelly item degrades 4x after sell date", () => {
    const item = new Item("Long Methods", 0, 10);
    updateItem(item);
    expect(item.quality).toEqual(6);
  });

  it("Smelly item quality never goes below 0", () => {
    const item = new Item("Ugly Variable Names", 0, 1);
    updateItem(item);
    expect(item.quality).toEqual(0);
  });
});