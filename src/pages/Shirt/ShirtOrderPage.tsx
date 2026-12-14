import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Header from "@/components/Header";
import { useAuth } from "@/contexts/Context";
import { config } from "@/config/env";
import shirtFrontImage from "@/assets/CamisaFrente.jpeg";
import shirtBackImage from "@/assets/CamisaCostas.jpeg";
import shirtSizeGuideImage from "@/assets/Tamanhos.jpg";

const shirtGolaTypes = ["Gola normal", "Gola V"];

const shirtSizes = [
    "P",
    "M",
    "G",
    "GG",
    "EGG",
    "Baby Look P",
    "Baby Look M",
    "Baby Look G",
    "Baby Look GG",
];

const shirtSizeInfos = [
    "(Altura: 65cm - Largura: 50cm)",
    "(Altura: 69cm - Largura: 54cm)",
    "(Altura: 71cm - Largura: 56cm)",
    "(Altura: 72cm - Largura: 58cm)",
    "(Altura: 78cm - Largura: 62cm)",
    "(Altura: 54cm - Largura: 39cm)",
    "(Altura: 56cm - Largura: 40cm)",
    "(Altura: 60cm - Largura: 42cm)",
    "(Altura: 64cm - Largura: 47cm)",
]

const inputClass = `
    w-full border border-[#E8DDD0] rounded-lg px-4 py-3
    bg-[#FAF7F2] text-[#3D2C1E] text-sm font-sans
    placeholder:text-[#C4B49A]
    focus:outline-none focus:border-[#B07D4A] focus:bg-white
    transition-colors duration-200
`;

export default function ShirtOrderPage() {
    const { isLoading } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [size, setSize] = useState("");
    const [gola, setGola] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch(`${config.apiUrl}/shirt/create`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ name: name.trim(), phone: phone.trim(), size, gola }),
            });
            const result = await response.json().catch(() => null);

            if (!response.ok) {
                throw new Error(result?.error || "Não foi possível registrar o pedido. Tente novamente.");
            }

            toast.success("Pedido de camisa realizado com sucesso!");
            navigate("/");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Não foi possível registrar o pedido.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2]">
                <p className="text-[#8C7355] font-serif text-lg tracking-wide animate-pulse">
                    Carregando...
                </p>
            </div>
        );
    }

    return (
        <>
            <Header />
            <main className="min-h-screen bg-[#FAF7F2] px-4 py-12 md:py-16">
                <section className="max-w-2xl mx-auto text-center mb-10">
                    <div className="inline-block mb-4">
                        <span className="text-xs font-sans tracking-[0.2em] uppercase text-[#B07D4A] bg-[#F0E6D3] px-4 py-1.5 rounded-full">
                            Área do Participante
                        </span>
                    </div>
                    <h1 className="font-serif text-4xl md:text-5xl text-[#3D2C1E] leading-tight mb-3">
                        Peça sua camisa
                    </h1>
                    <p className="text-[#8C7355] text-base leading-relaxed">
                        Informe os dados do pedido e escolha o tamanho desejado.
                    </p>
                </section>

                <section aria-label="Modelos da camisa" className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 mb-8">
                    <figure className="overflow-hidden rounded-2xl border border-[#E8DDD0] bg-white shadow-sm">
                        <img
                            src={shirtFrontImage}
                            alt="Frente da camisa COEZMUC"
                            className="block w-full aspect-square object-cover"
                        />
                        <figcaption className="px-4 py-3 text-center text-sm font-sans text-[#8C7355]">Frente</figcaption>
                    </figure>
                    <figure className="overflow-hidden rounded-2xl border border-[#E8DDD0] bg-white shadow-sm">
                        <img
                            src={shirtBackImage}
                            alt="Costas da camisa COEZMUC"
                            className="block w-full aspect-square object-cover"
                        />
                        <figcaption className="px-4 py-3 text-center text-sm font-sans text-[#8C7355]">Costas</figcaption>
                    </figure>
                </section>

                
                <section className="max-w-2xl mx-auto bg-white border border-[#E8DDD0] rounded-2xl overflow-hidden">
                    <div className="bg-[#F5EDE0] px-6 md:px-8 py-4 border-b border-[#E8DDD0]">
                        <h2 className="font-serif text-lg text-[#3D2C1E]">Dados do pedido</h2>
                    </div>
                    <form onSubmit={handleSubmit} className="px-6 md:px-8 py-6 space-y-5">
                        <div className="space-y-1.5">
                            <label htmlFor="shirt-name" className="block text-sm font-sans tracking-widest uppercase text-[#8C7355]">
                                Nome <span className="text-[#C0623A]">*</span>
                            </label>
                            <input
                                id="shirt-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                placeholder="Nome para identificar o pedido"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                className={inputClass}
                                maxLength={100}
                                required
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="shirt-phone" className="block text-sm font-sans tracking-widest uppercase text-[#8C7355]">
                                Telefone <span className="text-[#C0623A]">*</span>
                            </label>
                            <input
                                id="shirt-phone"
                                name="phone"
                                type="tel"
                                inputMode="numeric"
                                pattern="[0-9]{8,15}"
                                autoComplete="tel"
                                placeholder="Somente números"
                                value={phone}
                                onChange={(event) => setPhone(event.target.value.replace(/[^0-9]/g, ""))}
                                className={inputClass}
                                maxLength={15}
                                required
                            />
                        </div>

                        <div className="space-y-1.5">
                            
                            <label htmlFor="shirt-size" className="block text-sm font-sans tracking-widest uppercase text-[#8C7355]">
                                Tamanho <span className="text-[#C0623A]">*</span>
                            </label>
                            <select
                                id="shirt-size"
                                name="size"
                                value={size}
                                onChange={(event) => setSize(event.target.value)}
                                className={inputClass}
                                required
                            >
                                <option value="" disabled>Selecione o tamanho</option>
                                {shirtSizes.map((shirtSize, index) => (
                                    <option key={shirtSize} value={shirtSize}>{shirtSize} {shirtSizeInfos[index]}</option>
                                ))}
                                
                            </select>
                            <figure className="mb-4 overflow-hidden rounded-xl border border-[#E8DDD0] bg-[#FAF7F2] p-3">
                                <img
                                    src={shirtSizeGuideImage}
                                    alt="Guia de medidas da camisa: altura e largura"
                                    className="mx-auto block w-full max-w-sm h-auto object-contain"
                                    loading="lazy"
                                />
                                <figcaption className="pt-2 text-center text-xs font-sans text-[#8C7355]">Guia de medidas</figcaption>
                            </figure>
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="shirt-gola" className="block text-sm font-sans tracking-widest uppercase text-[#8C7355]">
                                Gola <span className="text-[#C0623A]">*</span>
                            </label>
                            <select
                                id="shirt-gola"
                                name="gola"
                                value={gola}
                                onChange={(event) => setGola(event.target.value)}
                                className={inputClass}
                                required
                            >
                                <option value="" disabled>Selecione o tipo de gola</option>
                                {shirtGolaTypes.map((golaType) => (
                                    <option key={golaType} value={golaType}>{golaType}</option>
                                ))}
                            </select>
                        </div>

                        <section aria-labelledby="shirt-info-heading" className="max-w-4xl mx-auto mb-8 bg-white border border-[#E8DDD0] rounded-2xl overflow-hidden">
                    <div className="bg-[#F5EDE0] px-6 md:px-8 py-4 border-b border-[#E8DDD0]">
                        <h2 id="shirt-info-heading" className="font-serif text-xl text-[#3D2C1E]">Informações importantes</h2>
                    </div>
                    <div className="px-6 md:px-8 py-6 space-y-6 font-sans text-sm text-[#6B5240] leading-relaxed">
                        <div>
                            <h3 className="text-xs font-sans tracking-widest uppercase text-[#8C7355] mb-3">Valores</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="rounded-xl bg-[#FAF7F2] border border-[#E8DDD0] px-4 py-3 flex items-center justify-between gap-3">
                                    <span>Gola redonda (normal)</span>
                                    <strong className="text-[#3D2C1E] whitespace-nowrap">R$ 40,00</strong>
                                </div>
                                <div className="rounded-xl bg-[#FAF7F2] border border-[#E8DDD0] px-4 py-3 flex items-center justify-between gap-3">
                                    <span>Gola V</span>
                                    <strong className="text-[#3D2C1E] whitespace-nowrap">R$ 45,00</strong>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-[#E8DDD0] bg-[#FAF7F2] p-4 space-y-2">
                            <p>As medidas aproximadas foram repassadas pela loja (Elys Confecções) por meio de modelos.</p>
                            <p className="font-semibold text-[#9B3D2A]">Não nos responsabilizamos pela escolha dos tamanhos, uma vez que não realizaremos trocas.</p>
                            <p>Para outros tamanhos, entre em contato para verificar a disponibilidade.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="rounded-xl border border-[#E8DDD0] p-4">
                                <h3 className="text-xs font-sans tracking-widest uppercase text-[#8C7355] mb-2">Pagamento antecipado</h3>
                                <p>O pedido exige pagamento antecipado por depósito em conta ou PIX em nome da AME.</p>
                                <p className="mt-2 font-semibold text-[#3D2C1E]">PIX AME: 21084157000112</p>
                            </div>
                            <div className="rounded-xl border border-[#E8DDD0] p-4">
                                <h3 className="text-xs font-sans tracking-widest uppercase text-[#8C7355] mb-2">Dúvidas e outros tamanhos</h3>
                                <p>Entre em contato pelo WhatsApp:</p>
                                <p className="mt-2 font-semibold text-[#3D2C1E]">Ana Paula: 988154536</p>
                                <p className="font-semibold text-[#3D2C1E]">Maristela: 988001524</p>
                            </div>
                        </div>

                        <div className="border-l-4 border-[#B07D4A] pl-4">
                            <p>Para confeccionar golas diferentes, a loja exige um pedido mínimo de 10 unidades por tipo de gola.</p>
                            <p className="mt-2">Se não houver encomendas suficientes para a gola escolhida, o valor será reembolsado.</p>
                        </div>
                    </div>
                </section>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-[#3D2C1E] text-[#FAF7F2] font-sans text-sm tracking-widest uppercase py-4 rounded-xl hover:bg-[#B07D4A] active:scale-[0.99] disabled:opacity-50 transition-all duration-300 cursor-pointer"
                            >
                                {isSubmitting ? "Enviando pedido..." : "Confirmar pedido"}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="w-full mt-3 py-3 text-sm font-sans text-[#8C7355] hover:text-[#B07D4A] transition-colors cursor-pointer"
                            >
                                Voltar
                            </button>
                        </div>
                    </form>
                </section>
            </main>
        </>
    );
}








