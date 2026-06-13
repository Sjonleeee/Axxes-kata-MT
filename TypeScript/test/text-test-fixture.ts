import { DAYS, ITEMS, TITLE } from "../src/const";
import { updateItem } from "../src/gilded-tros";

export function app() {
  console.log(TITLE);

  for (let i = 1; i < DAYS; i++) {
    console.log(`-------- day ${i} --------`);
    console.log("name, sellIn, quality");

    ITEMS.map((item) => {
      console.log(item.toString());
      updateItem(item);
    });
  }
}

app();