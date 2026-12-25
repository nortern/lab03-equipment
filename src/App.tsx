import { useState } from "react";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";
import { loadItems, saveItems } from "./data/store";
import { addItem, borrowItem, listAvailable, removeItem, returnItem } from "./domain/borrowRules";
import type { Equipment } from "./types";

const USER_ID = "ก้อง";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");

  function update(createNext: () => Equipment[]): boolean {
    try {
      const next = createNext();
      setItems(next);
      saveItems(next);
      setMessage("");
      return true;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
      return false;
    }
  }

  function handleAdd(name: string): boolean {
    return update(() => addItem(items, name));
  }

  function handleBorrow(id: number) {
    update(() => borrowItem(items, id, USER_ID));
  }

  function handleReturn(id: number) {
    update(() => returnItem(items, id));
  }

  function handleRemove(id: number) {
    update(() => removeItem(items, id));
  }

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {listAvailable(items).length}
      </p>
      <AddForm onAdd={handleAdd} />
      {message && <p role="alert">{message}</p>}
      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}