import InventoryTask from "./InventoryTask";

export default function RestockPanel() {
  const tasks = [
    "Label 50 MacBooks",
    "Pack 20 Monitors",
    "Replenish USB-C Cables",
    "Restock Keyboard Trays",
  ];

  return (
    <section className="m-auto w-150 overflow-hidden rounded-lg border bg-white shadow-sm">
      <div className="p-4 border-b">
        <h3 className="text-sm font-semibold text-gray-900">Restock List</h3>
      </div>
      <div className="p-4 overflow-y-auto" >
        {tasks.map((t) => (
          <InventoryTask key={t} taskName={t} />
        ))}
      </div>
    </section>
  );
}
