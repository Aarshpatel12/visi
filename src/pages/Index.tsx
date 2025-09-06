import VisiARiseNavbar from "@/components/VisiARiseNavbar";
import VisiARiseHero from "@/components/VisiARiseHero";
import VisiARiseServices from "@/components/VisiARiseServices";
import VisiARiseBlog from "@/components/VisiARiseBlog";
import VisiARiseFooter from "@/components/VisiARiseFooter";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <VisiARiseNavbar />
      <VisiARiseHero />
      <VisiARiseServices />
      <VisiARiseBlog />
      <VisiARiseFooter />
    </main>
  );
};

export default Index;
