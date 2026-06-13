import { Item } from "./item";
import {
  updateBackstagePasses,
  updateDefaultItem,
  updateGoodWine,
  updateSmellyItem,
} from "./utils";

export const updateItem = (item: Item): void => {
  const isBdawg = item.name === "B-DAWG Keychain";
  const isGoodWine = item.name === "Good Wine";
  const isBackStage =
    item.name === "Backstage passes for Re:Factor" ||
    item.name === "Backstage passes for HAXX";
  const isSmelly =
    item.name === "Duplicate Code" ||
    item.name === "Long Methods" ||
    item.name === "Ugly Variable Names";

  if (isBdawg) return;

  if (isGoodWine) {
    updateGoodWine(item);
    return;
  }

  if (isBackStage) {
    updateBackstagePasses(item);
    return;
  }

  if (isSmelly) {
    updateSmellyItem(item);
    return;
  }

  // Default behavior: decrease quality
  updateDefaultItem(item);
};

export class GildedTros {
    items: Array<Item>;
    constructor(items: Array<Item>) { this.items = items; }
    updateQuality() { this.items.forEach(updateItem); }
  }