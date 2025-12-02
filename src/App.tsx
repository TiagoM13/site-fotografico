import Bio from "./components/Bio";
import GalleryGrid from "./components/GalleryGrid";
import HeaderProfile from "./components/HeaderProfile";
import { photos } from "./data/photos";

export default function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-stone-50 to-orange-50 text-gray-900">
      <main className="max-w-5xl mx-auto px-4 py-12">
        <header className="mb-8">
          <HeaderProfile
            name="IARA BARBOSA CASTRO"
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2"
            alt="IARA BARBOSA CASTRO - Influencer Digital"
          />
        </header>

        <section className="mb-12">
          <Bio text="Influencer digital e fotógrafa de São Luís-MA 📍 | 23 anos | Nascida em 15/03/2002 | Especializada em retratar a beleza dos lugares históricos e modernos de São Luís: como eram antigamente e como estão hoje. Memória visual maranhense através da fotografia." />
        </section>

        <section>
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-amber-900 text-center">
              Galeria
            </h2>
            <div className="w-24 h-1 bg-linear-to-r from-amber-600 to-orange-600 mx-auto mt-3 rounded-full" />
          </div>
          <GalleryGrid photos={photos} />
        </section>
      </main>
    </div>
  );
}
