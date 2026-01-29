import { useCart } from "../Store";
import { domain } from "../Store";

export default function MyCart() {
  const { cart, removeFromCart } = useCart();

  const handleRemove = (id) => {
    removeFromCart(id);
  };
  return (
    <div className="min-h-screen bg-base-200 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          Shopping Cart ({cart.length} Products)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* قائمة المنتجات - العمود الأكبر */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.documentId}
                className="card card-side bg-base-100 shadow-sm border border-base-300 overflow-hidden flex-col md:flex-row"
              >
                <figure className="w-full md:w-40 h-40">
                  <img
                    src={domain + item.coverImg.url}
                    alt={item.name}
                    className="object-contain w-full h-full"
                  />
                </figure>
                <div className="card-body p-4 flex-row justify-between w-full">
                  <div className="flex flex-col justify-between">
                    <div>
                      <h2 className="card-title text-sm md:text-lg">
                        {item.name}
                      </h2>
                    </div>
                    {/* التحكم في الكمية */}
                    <div className="join border border-base-300 w-fit mt-2">
                      <button className="btn btn-sm join-item">-</button>
                      <button className="btn btn-sm btn-ghost join-item px-4">
                        1
                      </button>
                      <button className="btn btn-sm join-item">+</button>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between items-end">
                    <span className="text-lg font-bold">${item.price}</span>
                    <button
                      className="btn btn-circle btn-ghost btn-sm text-error"
                      onClick={() => handleRemove(item.documentId)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ملخص الطلب - العمود الجانبي */}
          <div className="lg:col-span-1">
            <div className="card bg-base-100 shadow-md border border-base-300 sticky top-8">
              <div className="card-body">
                <h2 className="card-title border-b pb-4 text-lg">ملخص الطلب</h2>
                <div className="space-y-3 mt-4">
                  <div className="flex justify-between">
                    <span>المجموع الفرعي</span>
                    <span>$240.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الشحن</span>
                    <span className="text-success">مجاني</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الضريبة (15%)</span>
                    <span>$36.00</span>
                  </div>
                  <div className="divider"></div>
                  <div className="flex justify-between font-bold text-xl">
                    <span>الإجمالي</span>
                    <span className="text-primary">$276.00</span>
                  </div>
                </div>
                <div className="card-actions mt-6">
                  <button className="btn btn-primary btn-block text-lg">
                    إتمام عملية الشراء
                  </button>
                  <button className="btn btn-outline btn-block btn-sm mt-2">
                    مواصلة التسوق
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
