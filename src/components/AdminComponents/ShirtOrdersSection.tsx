import { useCallback, useEffect, useMemo, useState } from "react";
import { config } from "@/config/env";

type ShirtOrder = {
    _id: string;
    name: string;
    phone: string;
    size: string;
    gola: string;
    orderDate: string;
};

const PAGE_SIZE = 15;
const SHIRT_SIZES = ["P", "M", "G", "GG", "EGG", "Baby Look P", "Baby Look M", "Baby Look G", "Baby Look GG"];
const GOLA_TYPES = ["Gola normal", "Gola V"];
const controlClass = "mt-2 w-full border border-[#E8DDD0] rounded-lg px-4 py-2.5 bg-[#FAF7F2] text-[#3D2C1E] text-sm font-sans focus:outline-none focus:border-[#B07D4A] focus:bg-white";

export default function ShirtOrdersSection() {
    const [orders, setOrders] = useState<ShirtOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [sizeFilter, setSizeFilter] = useState("");
    const [golaFilter, setGolaFilter] = useState("");
    const [page, setPage] = useState(1);
    const [exporting, setExporting] = useState(false);

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            const response = await fetch(`${config.apiUrl}/shirt`, { credentials: "include" });
            const result = await response.json().catch(() => null);
            if (!response.ok) {
                throw new Error(result?.error || "Não foi possível carregar os pedidos de camisa.");
            }
            setOrders(Array.isArray(result) ? result : []);
        } catch (fetchError) {
            setError(fetchError instanceof Error ? fetchError.message : "Erro ao carregar os pedidos.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchOrders();
    }, [fetchOrders]);

    async function exportOrders() {
        setExporting(true);
        try {
            const response = await fetch(`${config.apiUrl}/shirt/export`, { credentials: "include" });
            if (!response.ok) {
                const result = await response.json().catch(() => null);
                throw new Error(result?.error || "Não foi possível exportar os pedidos.");
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `pedidos-camisas-${new Date().toISOString().slice(0, 10)}.xlsx`;
            link.click();
            window.URL.revokeObjectURL(url);
        } catch (exportError) {
            setError(exportError instanceof Error ? exportError.message : "Erro ao exportar os pedidos.");
        } finally {
            setExporting(false);
        }
    }

    const filteredOrders = useMemo(() => {
        const query = search.trim().toLocaleLowerCase("pt-BR");
        return orders.filter((order) => {
            const matchesSearch = !query || [order.name, order.phone, order.size, order.gola]
                .join(" ")
                .toLocaleLowerCase("pt-BR")
                .includes(query);
            return matchesSearch
                && (!sizeFilter || order.size === sizeFilter)
                && (!golaFilter || order.gola === golaFilter);
        });
    }, [orders, search, sizeFilter, golaFilter]);

    const totalPages = Math.ceil(filteredOrders.length / PAGE_SIZE);
    const paginatedOrders = filteredOrders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    function formatDate(date: string) {
        const parsed = new Date(date);
        return Number.isNaN(parsed.getTime()) ? "—" : parsed.toLocaleDateString("pt-BR");
    }

    function resetFilters() {
        setSearch("");
        setSizeFilter("");
        setGolaFilter("");
        setPage(1);
    }

    return (
        <section className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
                <div>
                    <span className="inline-block text-xs font-sans tracking-[0.2em] uppercase text-[#B07D4A] bg-[#F0E6D3] px-4 py-1.5 rounded-full mb-3">
                        Pedidos
                    </span>
                    <h1 className="font-serif text-2xl md:text-3xl text-[#3D2C1E]">Pedidos de camisas</h1>
                    <p className="text-[#8C7355] text-sm font-sans mt-1">
                        {filteredOrders.length} de {orders.length} pedido{orders.length !== 1 ? "s" : ""}
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-white border border-[#E8DDD0] rounded-xl px-4 py-2 text-center min-w-24">
                        <p className="text-[10px] font-sans tracking-widest uppercase text-[#8C7355]">Total</p>
                        <p className="font-serif text-2xl leading-tight text-[#3D2C1E]">{orders.length}</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => void exportOrders()}
                        disabled={exporting || orders.length === 0}
                        className="cursor-pointer px-4 py-2 bg-[#3D2C1E] text-[#FAF7F2] text-xs font-sans tracking-wider uppercase rounded-lg hover:bg-[#B07D4A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {exporting ? "Exportando..." : "Exportar para planilha"}
                    </button>
                </div>
            </div>

            <div className="bg-white border border-[#E8DDD0] rounded-xl p-4 mb-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                    <label htmlFor="shirt-order-search" className="block text-xs font-sans tracking-widest uppercase text-[#8C7355]">
                        Buscar pedido
                        <input
                            id="shirt-order-search"
                            type="search"
                            value={search}
                            onChange={(event) => { setSearch(event.target.value); setPage(1); }}
                            placeholder="Nome ou telefone"
                            className={controlClass}
                        />
                    </label>
                    <label htmlFor="shirt-size-filter" className="block text-xs font-sans tracking-widest uppercase text-[#8C7355]">
                        Tamanho
                        <select id="shirt-size-filter" value={sizeFilter} onChange={(event) => { setSizeFilter(event.target.value); setPage(1); }} className={controlClass}>
                            <option value="">Todos os tamanhos</option>
                            {SHIRT_SIZES.map((size) => <option key={size} value={size}>{size}</option>)}
                        </select>
                    </label>
                    <label htmlFor="shirt-gola-filter" className="block text-xs font-sans tracking-widest uppercase text-[#8C7355]">
                        Gola
                        <select id="shirt-gola-filter" value={golaFilter} onChange={(event) => { setGolaFilter(event.target.value); setPage(1); }} className={controlClass}>
                            <option value="">Todos os tipos</option>
                            {GOLA_TYPES.map((gola) => <option key={gola} value={gola}>{gola}</option>)}
                        </select>
                    </label>
                    <button
                        type="button"
                        onClick={resetFilters}
                        disabled={!search && !sizeFilter && !golaFilter}
                        className="px-4 py-2.5 text-sm font-sans text-[#8C7355] border border-[#E8DDD0] rounded-lg hover:bg-[#F0E6D3] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                        Limpar filtros
                    </button>
                </div>
            </div>

            {error && (
                <div className="bg-white border border-red-200 rounded-xl px-5 py-4 mb-4 text-sm text-[#991B1B] font-sans">{error}</div>
            )}

            {loading ? (
                <div className="bg-white border border-[#E8DDD0] rounded-2xl py-12 text-center text-[#8C7355] font-serif animate-pulse">
                    Carregando pedidos de camisa...
                </div>
            ) : (
                <>
                    <div className="hidden md:block bg-white border border-[#E8DDD0] rounded-2xl overflow-hidden">
                        <table className="w-full text-left table-fixed">
                            <thead>
                                <tr className="bg-[#F5EDE0] border-b border-[#E8DDD0]">
                                    <th className="px-4 py-3 text-xs font-sans tracking-widest uppercase text-[#8C7355] w-[28%]">Nome</th>
                                    <th className="px-4 py-3 text-xs font-sans tracking-widest uppercase text-[#8C7355] w-[24%]">Telefone</th>
                                    <th className="px-4 py-3 text-xs font-sans tracking-widest uppercase text-[#8C7355] w-[18%]">Tamanho</th>
                                    <th className="px-4 py-3 text-xs font-sans tracking-widest uppercase text-[#8C7355] w-[18%]">Gola</th>
                                    <th className="px-4 py-3 text-xs font-sans tracking-widest uppercase text-[#8C7355] w-[12%]">Data</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedOrders.map((order, index) => (
                                    <tr key={order._id} className={`border-b border-[#F0E6D3] hover:bg-[#FAF7F2] ${index % 2 === 0 ? "bg-white" : "bg-[#FDFAF7]"}`}>
                                        <td className="px-4 py-3 text-sm font-medium text-[#3D2C1E] font-sans truncate">{order.name}</td>
                                        <td className="px-4 py-3 text-sm text-[#6B5240] font-sans">{order.phone}</td>
                                        <td className="px-4 py-3 text-sm text-[#6B5240] font-sans">{order.size}</td>
                                        <td className="px-4 py-3 text-sm text-[#6B5240] font-sans">{order.gola}</td>
                                        <td className="px-4 py-3 text-sm text-[#8C7355] font-sans">{formatDate(order.orderDate)}</td>
                                    </tr>
                                ))}
                                {paginatedOrders.length === 0 && <tr><td colSpan={5} className="px-5 py-12 text-center text-[#8C7355] font-sans text-sm">Nenhum pedido encontrado.</td></tr>}
                            </tbody>
                        </table>
                    </div>

                    <div className="md:hidden space-y-3">
                        {paginatedOrders.map((order) => (
                            <article key={order._id} className="bg-white border border-[#E8DDD0] rounded-xl p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <h2 className="font-serif text-lg text-[#3D2C1E]">{order.name}</h2>
                                    <span className="shrink-0 bg-[#F0E6D3] text-[#8C7355] rounded-full px-3 py-1 text-xs font-sans">{order.size}</span>
                                </div>
                                <div className="mt-3 space-y-1 text-sm text-[#6B5240] font-sans">
                                    <p>Telefone: {order.phone}</p>
                                    <p>Gola: {order.gola}</p>
                                </div>
                                <p className="mt-3 pt-3 border-t border-[#F0E6D3] text-xs text-[#B0A090] font-sans">Pedido em {formatDate(order.orderDate)}</p>
                            </article>
                        ))}
                        {paginatedOrders.length === 0 && <div className="bg-white border border-[#E8DDD0] rounded-xl py-12 text-center text-[#8C7355] font-sans text-sm">Nenhum pedido encontrado.</div>}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex items-center justify-between mt-4">
                            <p className="text-xs text-[#8C7355] font-sans">Mostrando {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredOrders.length)} de {filteredOrders.length}</p>
                            <div className="flex items-center gap-2">
                                <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} className="px-3 py-1.5 text-xs font-sans border border-[#E8DDD0] rounded-lg text-[#8C7355] hover:bg-[#F0E6D3] disabled:opacity-40 disabled:cursor-not-allowed">Anterior</button>
                                <span className="text-xs text-[#8C7355] font-sans">{page} / {totalPages}</span>
                                <button type="button" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={page === totalPages} className="px-3 py-1.5 text-xs font-sans border border-[#E8DDD0] rounded-lg text-[#8C7355] hover:bg-[#F0E6D3] disabled:opacity-40 disabled:cursor-not-allowed">Próxima</button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

