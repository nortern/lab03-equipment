import { EquipmentList } from "./components/EquipmentList";
import { loadItems } from "./data/store";
import { listAvailable } from "./domain/borrowRules";

export default function App() {
  const items = loadItems();

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {listAvailable(items).length}
      </p>
      <EquipmentList items={items} />
    </main>
  );
}