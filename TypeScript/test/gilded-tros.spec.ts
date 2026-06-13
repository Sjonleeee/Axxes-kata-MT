import { Item } from '../src/item';
import { GildedTros } from '../src/gilded-tros';

describe('GildedTrosTest', () => {
    it('Ring of Cleansening Code updates correctly', () => {
        const app = new GildedTros([new Item('Ring of Cleansening Code', 10, 20)]);
        app.updateQuality();
        expect(app.items[0].sellIn).toEqual(9);
        expect(app.items[0].quality).toEqual(19);
    });

    it('Good Wine updates correctly', () => {
        const app = new GildedTros([new Item('Good Wine', 2, 0)]);
        app.updateQuality();
        expect(app.items[0].sellIn).toEqual(1);
        expect(app.items[0].quality).toEqual(1);
    });

    it('Elixir of the SOLID updates correctly', () => {
        const app = new GildedTros([new Item('Elixir of the SOLID', 5, 7)]);
        app.updateQuality();
        expect(app.items[0].sellIn).toEqual(4);
        expect(app.items[0].quality).toEqual(6);
    });

    it('B-DAWG Keychain (sellIn 0) updates correctly', () => {
        const app = new GildedTros([new Item('B-DAWG Keychain', 0, 80)]);
        app.updateQuality();
        expect(app.items[0].sellIn).toEqual(0);
        expect(app.items[0].quality).toEqual(80);
    });

    it('B-DAWG Keychain (sellIn -1) updates correctly', () => {
        const app = new GildedTros([new Item('B-DAWG Keychain', -1, 80)]);
        app.updateQuality();
        expect(app.items[0].sellIn).toEqual(-1);
        expect(app.items[0].quality).toEqual(80);
    });

    it('Backstage passes for Re:Factor (15) updates correctly', () => {
        const app = new GildedTros([new Item('Backstage passes for Re:Factor', 15, 20)]);
        app.updateQuality();
        expect(app.items[0].sellIn).toEqual(14);
        expect(app.items[0].quality).toEqual(21);
    });

    it('Backstage passes for Re:Factor (10) caps at 50', () => {
        const app = new GildedTros([new Item('Backstage passes for Re:Factor', 10, 49)]);
        app.updateQuality();
        expect(app.items[0].sellIn).toEqual(9);
        expect(app.items[0].quality).toEqual(50);
    });

    it('Backstage passes for HAXX (5) caps at 50', () => {
        const app = new GildedTros([new Item('Backstage passes for HAXX', 5, 49)]);
        app.updateQuality();
        expect(app.items[0].sellIn).toEqual(4);
        expect(app.items[0].quality).toEqual(50);
    });

    it('quality never goes below 0', () => {
        const app = new GildedTros([new Item('Elixir of the SOLID', 0, 0)]);
        app.updateQuality();
        expect(app.items[0].quality).toEqual(0);
    });

    it('quality degrades twice as fast after sell date', () => {
        const app = new GildedTros([new Item('Elixir of the SOLID', 0, 10)]);
        app.updateQuality();
        expect(app.items[0].quality).toEqual(8);
    });
    it('Duplicate Code degrades twice as fast', () => {
        const app = new GildedTros([new Item('Duplicate Code', 5, 10)]);
        app.updateQuality();
        expect(app.items[0].quality).toEqual(8);
    });
    
    // it('Smelly item degrades 4x after sell date', () => {
    //     const app = new GildedTros([new Item('Long Methods', 0, 10)]);
    //     app.updateQuality();
    //     expect(app.items[0].quality).toEqual(6);
    // });
    
    // it('Smelly item quality never goes below 0', () => {
    //     const app = new GildedTros([new Item('Ugly Variable Names', 0, 1)]);
    //     app.updateQuality();
    //     expect(app.items[0].quality).toEqual(0);
    // });
});