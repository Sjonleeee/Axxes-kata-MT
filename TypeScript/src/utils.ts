import { Item } from './item';
import { MAX_QUALITY } from './const';

export const updateGoodWine = (item: Item): void => {
    if (item.quality < MAX_QUALITY) item.quality += 1;
    item.sellIn -= 1;
    if (item.sellIn < 0 && item.quality < MAX_QUALITY) item.quality += 1;
};

export const updateBackstagePasses = (item: Item): void => {
    if (item.quality < MAX_QUALITY) {
        item.quality += 1;
        if (item.sellIn <= 10 && item.quality < MAX_QUALITY) item.quality += 1;
        if (item.sellIn <= 5 && item.quality < MAX_QUALITY) item.quality += 1;
    }
    item.sellIn -= 1;
    if (item.sellIn < 0) item.quality = 0;
};

export const updateDefaultItem = (item: Item): void => {
    if (item.quality > 0) item.quality -= 1;
    item.sellIn -= 1;
    if (item.sellIn < 0 && item.quality > 0) item.quality -= 1;
};
export const updateSmellyItem = (item: Item): void => {
    if (item.quality > 0) item.quality -= 2;
    if (item.quality < 0) item.quality = 0;
    item.sellIn -= 1;
    if (item.sellIn < 0 && item.quality > 0) item.quality -= 2;
    if (item.quality < 0) item.quality = 0;
};

