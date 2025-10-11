import Dexie from "dexie";
import type{ Table } from "dexie"
import type { IItem } from "../types/IItem";

export class InventoryDB extends Dexie{
    items!: Table<IItem, number>


    constructor() {
        super("inventoryDB");
        this.version(1).stores({
            items: "++id,name,weight,amount,value,extraInfo,category"
        });
    }
}

export const db = new InventoryDB