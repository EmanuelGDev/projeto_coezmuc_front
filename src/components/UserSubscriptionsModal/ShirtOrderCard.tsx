import type { ShirtOrder } from "@/hooks/useUserShirtOrders";

type Props = {
    order: ShirtOrder;
};

export default function ShirtOrderCard({ order }: Props) {
    const orderDate = new Date(order.orderDate);
    const formattedDate = Number.isNaN(orderDate.getTime())
        ? "Data indisponível"
        : orderDate.toLocaleDateString("pt-BR");

    return (
        <article className="bg-white border border-[#E8DDD0] rounded-2xl overflow-hidden">
            <div className="bg-[#F5EDE0] px-6 py-4 border-b border-[#E8DDD0] flex items-center justify-between gap-3">
                <div>
                    <p className="text-xs font-sans tracking-[0.15em] uppercase text-[#B07D4A]">Pedido de camisa</p>
                    <h3 className="font-serif text-lg text-[#3D2C1E] mt-1">{order.name}</h3>
                </div>
                <span className="shrink-0 rounded-full bg-white border border-[#E8DDD0] px-3 py-1 text-sm font-sans font-medium text-[#3D2C1E]">
                    {order.size}
                </span>
            </div>
            <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <p className="text-xs font-sans tracking-widest uppercase text-[#8C7355]">Telefone</p>
                    <p className="text-sm font-sans text-[#3D2C1E] mt-1">{order.phone}</p>
                </div>
                <div>
                    <p className="text-xs font-sans tracking-widest uppercase text-[#8C7355]">Gola</p>
                    <p className="text-sm font-sans text-[#3D2C1E] mt-1">{order.gola}</p>
                </div>
            </div>
            <div className="px-6 py-3 border-t border-[#F0E6D3] text-xs font-sans text-[#B0A090]">
                Pedido realizado em {formattedDate}
            </div>
        </article>
    );
}
