import Header from "@/components/Header";
import About from "@/components/HomePageComponents/About";
import Banner from "@/components/HomePageComponents/Banner";
import CtaSection from "@/components/HomePageComponents/CtaSection";
import VideoSection from "@/components/HomePageComponents/VideoSection";



export function HomePage() {    
    return (
        <>
            <Header />
            <Banner />
            <About />
            <VideoSection />
            <CtaSection />
            <footer className="bg-[#3D2C1E] px-6 py-6 text-center">
                <a
                    href="/privacidade"
                    className="text-sm text-[#F5EDE0] underline underline-offset-4 hover:text-white transition"
                >
                    Política de Privacidade
                </a>
            </footer>
        </>
    )
}

