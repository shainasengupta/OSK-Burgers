import { useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { OUTLETS, type MenuItem } from '../data/oskData';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

interface PlacedOrder {
  orderId: string;
  outletName: string;
  customerName: string;
  phone: string;
  mode: 'Pickup' | 'Dine-In';
  total: number;
  itemCount: number;
}

export function CartDrawer({
  isOpen,
  onClose,
  entries,
  onUpdateQty,
  onClearCart,
  onBrowseMenu,
}: CartDrawerProps) {
  const [selectedOutlet, setSelectedOutlet] = useState<'uzan-bazar' | 'zoo-road'>('uzan-bazar');
  const [orderMode, setOrderMode] = useState<'Pickup' | 'Dine-In'>('Pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const packagingFee = orderMode === 'Pickup' && subtotal > 0 ? 20 : 0;
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + packagingFee + gst;
  const totalCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = customerName.trim();
    const cleanedPhone = phone.replace(/\s+/g, '');

    if (!cleanedName) {
      setFormError('Please enter your name for the kitchen ticket.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const outletObj = OUTLETS.find((o) => o.id === selectedOutlet) ?? OUTLETS[0];
    const code = `OSK-${Math.floor(1000 + Math.random() * 9000)}`;

    setFormError('');
    setPlacedOrder({
      orderId: code,
      outletName: outletObj.shortName,
      customerName: cleanedName,
      phone: cleanedPhone,
      mode: orderMode,
      total: grandTotal,
      itemCount: totalCount,
    });
    onClearCart();
  };

  const resetAndClose = () => {
    setPlacedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#161210]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l-2 border-[#161210] bg-[#FAF7F0] text-[#161210]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2D9CA] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C8321B]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold tracking-wide uppercase text-[#161210]">
              Your Order Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close order bag"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2D9CA] text-[#574E46] hover:border-[#161210] hover:text-[#161210] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {placedOrder ? (
            <div className="rounded-xl border-2 border-[#161210] bg-white p-6">
              <div className="flex items-center gap-3 text-[#C8321B]">
                <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C8321B]">
                    Kitchen Ticket Sent
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#161210]">
                    Order #{placedOrder.orderId} Confirmed
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#574E46]">
                Fresh smash patties are hitting the flat-top at our{' '}
                <strong className="text-[#161210]">{placedOrder.outletName}</strong> outlet.
                Estimated ready time is <strong className="text-[#161210]">18–22 minutes</strong>.
              </p>

              <dl className="mt-5 space-y-2.5 border-t border-[#E2D9CA] pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#574E46]">Guest</dt>
                  <dd className="font-semibold text-[#161210]">{placedOrder.customerName}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#574E46]">Contact</dt>
                  <dd className="tabular-nums text-[#161210]">{placedOrder.phone}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#574E46]">Service</dt>
                  <dd className="text-[#161210]">
                    {placedOrder.mode} · {placedOrder.itemCount} items
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#E2D9CA] pt-2.5 text-base font-bold">
                  <dt>Payable at Counter</dt>
                  <dd className="tabular-nums text-[#C8321B]">₹{placedOrder.total}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  setPlacedOrder(null);
                  onClose();
                }}
                className="mt-6 w-full rounded-lg bg-[#161210] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#C8321B] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#E2D9CA] bg-white text-[#574E46]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#161210]">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#574E46]">
                Add an Oklahoma Smash, Signature Fryger, or Iced Cappuccino to pre-order for quick
                Guwahati pickup or dine-in.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseMenu();
                }}
                className="mt-6 rounded-lg bg-[#C8321B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A92713] transition-colors cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized List */}
              <ul className="divide-y divide-[#E2D9CA] rounded-xl border border-[#E2D9CA] bg-white">
                {entries.map(({ item, quantity }) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 p-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#161210]">{item.name}</p>
                      <p className="mt-0.5 tabular-nums text-xs text-[#574E46]">
                        ₹{item.price} each
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center gap-1 rounded-lg border border-[#E2D9CA] bg-[#FAF7F0] p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded text-[#574E46] hover:text-[#161210] cursor-pointer"
                        >
                          {quantity === 1 ? (
                            <Trash2 className="h-3.5 w-3.5" />
                          ) : (
                            <Minus className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className="min-w-[1.25rem] text-center tabular-nums text-xs font-bold text-[#161210]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded text-[#574E46] hover:text-[#C8321B] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="min-w-[3.25rem] text-right tabular-nums text-sm font-bold text-[#161210]">
                        ₹{item.price * quantity}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Pickup / Dine-in Configuration */}
              <form id="osk-checkout-form" onSubmit={handleCheckout} className="space-y-4">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#574E46]">
                    Select Guwahati Outlet
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {OUTLETS.map((outlet) => (
                      <button
                        key={outlet.id}
                        type="button"
                        onClick={() => setSelectedOutlet(outlet.id)}
                        className={`rounded-lg border-2 px-3 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                          selectedOutlet === outlet.id
                            ? 'border-[#C8321B] bg-[#F5B82E]/20 text-[#161210]'
                            : 'border-[#E2D9CA] bg-white text-[#574E46] hover:border-[#161210]'
                        }`}
                      >
                        <div className="font-bold text-[#161210]">{outlet.shortName}</div>
                        <div className="mt-0.5 truncate text-[11px] text-[#574E46]">
                          {outlet.neighborhood}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#574E46]">
                    Order Type
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-[#F2ECE1] p-1 border border-[#E2D9CA]">
                    {(['Pickup', 'Dine-In'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setOrderMode(mode)}
                        className={`rounded-md py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          orderMode === mode
                            ? 'bg-[#161210] text-white'
                            : 'text-[#574E46] hover:text-[#161210]'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cart-name" className="block text-xs font-semibold text-[#574E46]">
                      Your Name
                    </label>
                    <input
                      id="cart-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Rahul"
                      className="mt-1 w-full rounded-lg border border-[#E2D9CA] bg-white px-3 py-2 text-sm text-[#161210] placeholder:text-[#574E46]/50 focus:border-[#C8321B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cart-phone" className="block text-xs font-semibold text-[#574E46]">
                      Mobile (+91)
                    </label>
                    <input
                      id="cart-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98640 XXXXX"
                      className="mt-1 w-full rounded-lg border border-[#E2D9CA] bg-white px-3 py-2 text-sm tabular-nums text-[#161210] placeholder:text-[#574E46]/50 focus:border-[#C8321B] focus:outline-none"
                    />
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-[#C8321B]">
                    {formError}
                  </p>
                )}

                {/* Totals Breakdown */}
                <dl className="space-y-2 rounded-xl border border-[#E2D9CA] bg-white p-4 text-sm">
                  <div className="flex justify-between text-[#574E46]">
                    <dt>Item Subtotal</dt>
                    <dd className="tabular-nums font-medium text-[#161210]">₹{subtotal}</dd>
                  </div>
                  <div className="flex justify-between text-[#574E46]">
                    <dt>Packaging {orderMode === 'Dine-In' ? '(Dine-In)' : ''}</dt>
                    <dd className="tabular-nums font-medium text-[#161210]">₹{packagingFee}</dd>
                  </div>
                  <div className="flex justify-between text-[#574E46]">
                    <dt>GST (5%)</dt>
                    <dd className="tabular-nums font-medium text-[#161210]">₹{gst}</dd>
                  </div>
                  <div className="flex justify-between border-t border-[#E2D9CA] pt-2.5 text-base font-bold text-[#161210]">
                    <dt>Total (Pay at Counter / UPI)</dt>
                    <dd className="tabular-nums text-[#C8321B]">₹{grandTotal}</dd>
                  </div>
                </dl>
              </form>
            </div>
          )}
        </div>

        {/* Sticky Checkout Footer */}
        {!placedOrder && entries.length > 0 && (
          <div className="border-t border-[#E2D9CA] bg-white px-5 py-4">
            <button
              type="submit"
              form="osk-checkout-form"
              className="w-full rounded-lg bg-[#C8321B] px-5 py-3 text-sm font-bold text-white hover:bg-[#A92713] active:scale-[0.99] transition-all cursor-pointer"
            >
              Confirm {orderMode} Order · ₹{grandTotal}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
