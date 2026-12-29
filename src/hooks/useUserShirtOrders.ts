import { useEffect, useState } from "react";
import { config } from "@/config/env";

export type ShirtOrder = {
    _id: string;
    name: string;
    phone: string;
    size: string;
    gola: string;
    orderDate: string;
};

export function useUserShirtOrders(userId: string) {
    const [data, setData] = useState<ShirtOrder[]>([]);
    const [loading, setLoading] = useState(Boolean(userId));
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        if (!userId) {
            setData([]);
            setLoading(false);
            return;
        }

        let cancelled = false;
        setLoading(true);
        setError(null);

        fetch(`${config.apiUrl}/shirt`, { credentials: "include" })
            .then(async (response) => {
                const result = await response.json().catch(() => null);
                if (!response.ok) {
                    throw new Error(result?.error || "Erro ao buscar pedidos de camisa");
                }
                return result;
            })
            .then((orders: ShirtOrder[]) => {
                if (!cancelled) setData(Array.isArray(orders) ? orders : []);
            })
            .catch((fetchError: unknown) => {
                if (!cancelled) {
                    setError(fetchError instanceof Error ? fetchError : new Error("Erro ao buscar pedidos de camisa"));
                }
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [userId]);

    return { data, loading, error };
}
