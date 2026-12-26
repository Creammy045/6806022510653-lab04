// App: ขอรายการจาก API แล้วแสดงผล
//

// import { useEffect, useState } from "react";
// import type { Equipment } from "./types";
import { getItems } from "./api";
import { listAvailable } from "./domain/borrowRules";
import { EquipmentList } from "./components/EquipmentList";
import { useQuery } from "@tanstack/react-query";
import { AddForm } from "./components/AddForm";


// CP1 ดึงด้วย fetch + useEffect
//   - state 3 ตัว: items, loading (เริ่มที่ true), error (เริ่มที่ "")
//   - useEffect เรียก getItems() จาก ./api
//   - กำลังโหลด: <p>กำลังโหลด...</p>
//   - ผิดพลาด: <p role="alert">ข้อความ</p>
//   - สำเร็จ: บรรทัดสรุป "มีอุปกรณ์ 4 รายการ · ว่าง 2" และ <EquipmentList items={items} />
//     นับที่ว่างด้วย listAvailable(items) จาก ./domain/borrowRules

// export default function App() {

//   const [items, setItems] = useState<Equipment[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string>("");

//   useEffect(() => {
//     getItems()
//       .then((data) => {
//         setItems(data);
//       })
//       .catch((err: Error) => {
//         setError(err.message);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return <p>กำลังโหลด...</p>;
//   }

//   if (error) {
//     return <p role="alert">{error}</p>;
//   }


// CP2 เปลี่ยนเป็น useQuery
//   - ครอบแอปด้วย QueryClientProvider ใน main.tsx ก่อน
//   - ลบ useEffect และ state 3 ตัว ใช้ useQuery({ queryKey: ["items"], queryFn: getItems })

export default function App() {
  const { data, 
    isPending, isError } = useQuery({
    queryKey: ["items"],
    queryFn: getItems
  });

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      {isPending && <p>กำลังโหลด...</p>}

      {isError && <p role="alert">โหลดข้อมูลไม่สำเร็จ</p>}

      {!isPending && !isError && data && (
        <>
          <AddForm />
          <p>
            มีอุปกรณ์ {data.length} รายการ · ว่าง {listAvailable(data).length}
          </p>

          <EquipmentList items={data} />
        </>
      )}
    </main>
  );
}


// CP3 ใส่ <AddForm /> เหนือบรรทัดสรุป แล้วเขียน mutation ใน AddForm.tsx และ EquipmentRow.tsx
