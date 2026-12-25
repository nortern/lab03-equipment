import { useState } from "react";
import { EquipmentList } from "./components/EquipmentList";
import { loadItems, saveItems } from "./data/store";
import { borrowItem, listAvailable, removeItem, returnItem } from "./domain/borrowRules";
import type { Equipment } from "./types";

const USER_ID = "ก้อง";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);

  function update(next: Equipment[]) {
    setItems(next);
    saveItems(next);
  }

  function handleBorrow(id: number) {
    update(borrowItem(items, id, USER_ID));
  }

  function handleReturn(id: number) {
    update(returnItem(items, id));
  }

  function handleRemove(id: number) {
    update(removeItem(items, id));
  }

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {listAvailable(items).length}
      </p>
      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}