import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute('/admin/dashboard')({
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  return (
    <div className="animate-[fade-in_0.3s_ease-out]">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display font-bold text-3xl text-gray-800">Dashboard</h1>
        { 'Dashboard' !== 'Dashboard' && (
          <button className="bg-[color:var(--color-rose)] text-white px-5 py-2 rounded-lg font-medium shadow-sm hover:bg-[color:var(--color-rose-light)] transition-colors">
            + Create New
          </button>
        )}
      </div>
      
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Today's Revenue", val: "₹12,450", sub: "+14% vs yesterday", color: "text-[color:var(--color-rose)]" },
          { label: "Total Orders", val: "48", sub: "(12 pending)", color: "text-amber-600" },
          { label: "Total Customers", val: "1,204", sub: "+24 new this month", color: "text-green-600" },
          { label: "Products Sold", val: "340", sub: "units this month", color: "text-blue-600" }
        ].map(s => (
          <div key={s.label} className="bg-white p-5 rounded-2xl shadow-sm border-t-4 border-[color:var(--color-gold)]">
            <div className="text-sm text-gray-500 font-medium">{s.label}</div>
            <div className={`text-3xl font-display font-bold mt-2 ${s.color}`}>{s.val}</div>
            <div className="text-xs mt-1 text-gray-400">{s.sub}</div>
          </div>
        ))}
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-display font-bold text-lg mb-4">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500">
                <tr><th className="p-3">Order #</th><th className="p-3">Customer</th><th className="p-3">Amount</th><th className="p-3">Status</th></tr>
              </thead>
              <tbody>
                <tr className="border-b"><td className="p-3">KCG-202401-001</td><td className="p-3">Priya S.</td><td className="p-3">₹1,499</td><td className="p-3"><span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs font-bold">Pending</span></td></tr>
                <tr className="border-b"><td className="p-3">KCG-202401-002</td><td className="p-3">Rahul V.</td><td className="p-3">₹899</td><td className="p-3"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">In Production</span></td></tr>
                <tr className="border-b"><td className="p-3">KCG-202401-003</td><td className="p-3">Anita K.</td><td className="p-3">₹2,499</td><td className="p-3"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">Delivered</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-display font-bold text-lg mb-4">Low Stock Alerts</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-red-50 text-red-700 rounded-lg">
              <div><div className="font-bold">Magic Mirror Lamp</div><div className="text-xs">Only 2 left in stock</div></div>
              <button className="bg-white text-red-700 px-3 py-1 rounded shadow-sm text-xs font-bold border border-red-200">Update Stock</button>
            </div>
            <div className="flex justify-between items-center p-3 bg-red-50 text-red-700 rounded-lg">
              <div><div className="font-bold">Engraved Wood Frame</div><div className="text-xs">Out of stock!</div></div>
              <button className="bg-white text-red-700 px-3 py-1 rounded shadow-sm text-xs font-bold border border-red-200">Update Stock</button>
            </div>
          </div>
        </div>
      </div>
    
    </div>
  );
}
