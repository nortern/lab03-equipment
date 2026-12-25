import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
}

export function EquipmentRow({ item }: RowProps) {
  const isFree = item.status === "available";

  return (
    <li className={isFree ? "row free" : "row busy"}>
      {item.name} · {isFree ? "ว่าง" : `${item.borrowedBy}ยืม`}{" "}
      {isFree ? <button>ยืม</button> : <button>คืน</button>} <button>ลบ</button>
    </li>
  );
}