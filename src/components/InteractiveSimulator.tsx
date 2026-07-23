import React, { useState } from 'react';
import { TableOrder } from '../types';
import { TABLE_STATUSES } from '../data/manualData';
import { Tablet, Sparkles, CheckCircle2, RotateCcw, DollarSign, Plus, UserPlus, ShoppingBag, CreditCard, ChevronRight, BellRing } from 'lucide-react';

const INITIAL_TABLES: TableOrder[] = [
  {
    id: 'tbl-1',
    tableNumber: 1,
    customerName: 'Ananya P.',
    phone: '+91 98200 11223',
    status: 'empty',
    items: [],
    totalAmount: 0,
    timestamp: '10:15 AM'
  },
  {
    id: 'tbl-2',
    tableNumber: 2,
    customerName: 'Rahul Sharma',
    phone: '+91 98111 22334',
    status: 'ordered',
    items: [
      { name: 'Slim Fit Denim Jacket (L)', qty: 1, price: 3499 },
      { name: 'Iced Caramel Latte', qty: 1, price: 280 }
    ],
    totalAmount: 3779,
    timestamp: '10:22 AM'
  },
  {
    id: 'tbl-3',
    tableNumber: 3,
    customerName: 'Priya Verma',
    phone: '+91 97654 32109',
    status: 'preparing',
    items: [
      { name: 'Floral Summer Dress (M)', qty: 1, price: 2999 },
      { name: 'Matching Silk Scarf', qty: 1, price: 899 }
    ],
    totalAmount: 3898,
    timestamp: '10:18 AM'
  },
  {
    id: 'tbl-4',
    tableNumber: 4,
    customerName: 'Vikram Malhotra',
    phone: '+91 99887 76655',
    status: 'ready',
    items: [
      { name: 'Classic White Linen Shirt (XL)', qty: 2, price: 2499 }
    ],
    totalAmount: 4998,
    timestamp: '10:10 AM'
  },
  {
    id: 'tbl-5',
    tableNumber: 5,
    customerName: 'Sneha Patel',
    phone: '+91 98765 43210',
    status: 'served',
    items: [
      { name: 'Leather Crossbody Bag', qty: 1, price: 4599 }
    ],
    totalAmount: 4599,
    timestamp: '10:05 AM'
  },
  {
    id: 'tbl-6',
    tableNumber: 6,
    customerName: 'Karan Mehta',
    phone: '+91 91234 56789',
    status: 'paid',
    items: [
      { name: 'Mens Chronograph Watch', qty: 1, price: 8999 }
    ],
    totalAmount: 8999,
    paymentMethod: 'UPI',
    timestamp: '09:55 AM'
  }
];

export const InteractiveSimulator: React.FC = () => {
  const [tables, setTables] = useState<TableOrder[]>(INITIAL_TABLES);
  const [selectedTableId, setSelectedTableId] = useState<string>('tbl-2');
  const [notification, setNotification] = useState<string | null>(null);

  const selectedTable = tables.find(t => t.id === selectedTableId) || tables[0];

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const updateTableStatus = (
    tableId: string,
    newStatus: TableOrder['status'],
    paymentMethod?: TableOrder['paymentMethod']
  ) => {
    setTables(prev => prev.map(t => {
      if (t.id === tableId) {
        return {
          ...t,
          status: newStatus,
          paymentMethod: paymentMethod || t.paymentMethod
        };
      }
      return t;
    }));

    const statusNames: Record<TableOrder['status'], string> = {
      empty: 'Cleared & Reset to Green (Empty)',
      seated: 'Assigned Customer (Yellow)',
      ordered: 'New Order Received (Flashing Red)',
      preparing: 'Items in Preparation (Indigo)',
      ready: 'Items Ready for Delivery (Purple)',
      served: 'Items Served - Bill Pending (Orange)',
      bill_pending: 'Bill Pending (Orange)',
      paid: 'Payment Received (Gray)'
    };

    triggerNotification(`Table #${selectedTable.tableNumber} updated: ${statusNames[newStatus]}`);
  };

  const simulateIncomingOrder = () => {
    const emptyOrSeated = tables.filter(t => t.status === 'empty' || t.status === 'seated');
    if (emptyOrSeated.length === 0) {
      triggerNotification('All tables are currently active! Clear a table first to simulate.');
      return;
    }

    const target = emptyOrSeated[Math.floor(Math.random() * emptyOrSeated.length)];
    const mockNames = ['Rohan Kapoor', 'Deepika S.', 'Amitabh B.', 'Zoya Akhtar', 'Kabir Khan'];
    const mockItemsList = [
      [{ name: 'Cotton Polo Shirt (L)', qty: 1, price: 1999 }, { name: 'Capuccino', qty: 1, price: 220 }],
      [{ name: 'Ankle Length Denim (32)', qty: 1, price: 2799 }],
      [{ name: 'Silk Saree Blue', qty: 1, price: 6999 }, { name: 'Matching Clutch', qty: 1, price: 1499 }]
    ];

    const randomName = mockNames[Math.floor(Math.random() * mockNames.length)];
    const randomItems = mockItemsList[Math.floor(Math.random() * mockItemsList.length)];
    const total = randomItems.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);

    setTables(prev => prev.map(t => {
      if (t.id === target.id) {
        return {
          ...t,
          customerName: randomName,
          status: 'ordered',
          items: randomItems,
          totalAmount: total,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return t;
    }));

    setSelectedTableId(target.id);
    triggerNotification(`🚨 NEW ORDER ALERT on Table #${target.tableNumber} (${randomName})!`);
  };

  const resetAllTables = () => {
    setTables(INITIAL_TABLES);
    triggerNotification('Dashboard simulator reset to default state.');
  };

  const getStatusBadge = (status: TableOrder['status']) => {
    const info = TABLE_STATUSES.find(s => s.code.toLowerCase() === status || (status === 'bill_pending' && s.code === 'BILL_PENDING'));
    return info || TABLE_STATUSES[0];
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-[#C41E3A] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>Interactive Staff Practice Tool</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Shoppers Stop Tablet Dashboard Simulator</h2>
          <p className="text-xs text-slate-400 mt-1">
            Practice handling incoming orders, updating table color states, and collecting tender in real time!
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={simulateIncomingOrder}
            className="bg-[#C41E3A] hover:bg-[#a0182f] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg flex items-center space-x-2 transition-all active:scale-95 cursor-pointer"
          >
            <BellRing className="w-4 h-4 text-amber-300 animate-bounce" />
            <span>Simulate Incoming Order</span>
          </button>

          <button
            onClick={resetAllTables}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-3 py-2.5 rounded-xl flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>

      {/* Notification Banner */}
      {notification && (
        <div className="bg-amber-400 text-slate-950 font-bold text-xs p-3.5 rounded-xl shadow-md flex items-center justify-between animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center space-x-2">
            <BellRing className="w-4 h-4 shrink-0" />
            <span>{notification}</span>
          </div>
          <button onClick={() => setNotification(null)} className="text-slate-950 hover:opacity-75 font-black text-sm">✕</button>
        </div>
      )}

      {/* Simulator Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Floor Map Table Grid */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
              <Tablet className="w-4 h-4 text-[#C41E3A]" />
              <span>Retail Floor Plan Layout (Tap Table to Select)</span>
            </h3>
            <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-1 rounded">
              Active Store: Mumbai Flagship
            </span>
          </div>

          {/* Grid of Tables */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
            {tables.map((tbl) => {
              const statusInfo = getStatusBadge(tbl.status);
              const isSelected = selectedTableId === tbl.id;
              const isOrdered = tbl.status === 'ordered';

              return (
                <button
                  key={tbl.id}
                  onClick={() => setSelectedTableId(tbl.id)}
                  className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer relative overflow-hidden ${
                    isSelected ? 'ring-4 ring-[#C41E3A]/20 border-[#C41E3A] shadow-md' : 'border-slate-200 hover:border-slate-300'
                  } ${isOrdered ? 'animate-pulse' : ''}`}
                >
                  {/* Top bar color indicator */}
                  <div className={`absolute top-0 left-0 right-0 h-2 ${statusInfo.colorClass}`}></div>

                  <div className="flex items-center justify-between mt-1 mb-2">
                    <span className="font-black text-slate-900 text-base">Table #{tbl.tableNumber}</span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${statusInfo.badgeBg}`}>
                      {statusInfo.code}
                    </span>
                  </div>

                  <p className="font-bold text-slate-800 text-xs truncate">
                    {tbl.status === 'empty' ? 'Available' : tbl.customerName}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                    <span>{tbl.status === 'empty' ? 'No items' : `${tbl.items.length} items`}</span>
                    <span className="font-bold text-slate-900">{tbl.totalAmount > 0 ? `₹${tbl.totalAmount}` : '—'}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Color State Legend Bar */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-2 text-[10px] font-bold">
            {TABLE_STATUSES.map((st) => (
              <div key={st.code} className="flex items-center space-x-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg">
                <span className={`w-2.5 h-2.5 rounded-full ${st.colorClass}`}></span>
                <span className="text-slate-700">{st.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Table Action Panel */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div>
                <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">SELECTED TABLE</span>
                <h3 className="text-2xl font-black">Table #{selectedTable.tableNumber}</h3>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusBadge(selectedTable.status).badgeBg}`}>
                {getStatusBadge(selectedTable.status).code}
              </span>
            </div>

            {/* Customer Details */}
            <div className="bg-slate-800/80 p-3.5 rounded-xl mb-4 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">Customer:</span>
                <span className="font-bold text-white">{selectedTable.customerName || 'None'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Phone:</span>
                <span className="font-mono text-slate-300">{selectedTable.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Order Time:</span>
                <span className="text-slate-300">{selectedTable.timestamp}</span>
              </div>
            </div>

            {/* Itemized Order List */}
            <div className="mb-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Order Itemization</h4>
              {selectedTable.items.length === 0 ? (
                <div className="bg-slate-800/40 p-4 rounded-xl text-center text-xs text-slate-500 italic">
                  No items active on this table.
                </div>
              ) : (
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {selectedTable.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-slate-800 p-2.5 rounded-lg text-xs">
                      <div>
                        <span className="font-bold text-slate-100">{item.name}</span>
                        <span className="text-[10px] text-slate-400 block">Qty: {item.qty}</span>
                      </div>
                      <span className="font-bold text-amber-400">₹{item.price * item.qty}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2 text-sm font-bold border-t border-slate-800">
                    <span>Total Amount:</span>
                    <span className="text-emerald-400">₹{selectedTable.totalAmount}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons depending on status */}
          <div className="space-y-2 pt-4 border-t border-slate-800">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Staff State Transitions</p>

            {selectedTable.status === 'empty' && (
              <button
                onClick={() => updateTableStatus(selectedTable.id, 'seated')}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Assign Customer (Turn Yellow)</span>
              </button>
            )}

            {(selectedTable.status === 'seated' || selectedTable.status === 'ordered') && (
              <button
                onClick={() => updateTableStatus(selectedTable.id, 'preparing')}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Start Preparing Items (Turn Indigo)</span>
              </button>
            )}

            {selectedTable.status === 'preparing' && (
              <button
                onClick={() => updateTableStatus(selectedTable.id, 'ready')}
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mark Items Ready (Turn Purple)</span>
              </button>
            )}

            {selectedTable.status === 'ready' && (
              <button
                onClick={() => updateTableStatus(selectedTable.id, 'served')}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
                <span>Deliver & Mark Served (Turn Orange)</span>
              </button>
            )}

            {(selectedTable.status === 'served' || selectedTable.status === 'bill_pending') && (
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => updateTableStatus(selectedTable.id, 'paid', 'Cash')}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] py-2.5 rounded-lg text-center transition-colors cursor-pointer"
                >
                  Pay Cash
                </button>
                <button
                  onClick={() => updateTableStatus(selectedTable.id, 'paid', 'Card')}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] py-2.5 rounded-lg text-center transition-colors cursor-pointer"
                >
                  Pay Card
                </button>
                <button
                  onClick={() => updateTableStatus(selectedTable.id, 'paid', 'UPI')}
                  className="bg-purple-600 hover:bg-purple-500 text-white font-bold text-[11px] py-2.5 rounded-lg text-center transition-colors cursor-pointer"
                >
                  Pay UPI
                </button>
              </div>
            )}

            {selectedTable.status === 'paid' && (
              <button
                onClick={() => updateTableStatus(selectedTable.id, 'empty')}
                className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Sanitize & Clear Table (Reset to Green)</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
