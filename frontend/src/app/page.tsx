import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import CameraSection from "@/components/CameraSection";
import StepIntoLight from "@/components/StepIntoLight";
import MosaicCategoryTransition from "@/components/MosaicCategoryTransition";
import Footer from "@/components/Footer";

export default async function Home() {
  let message = "Loading...";

  try {
    const res = await fetch('http://127.0.0.1:5001/api/health', {
      cache: 'no-store'
    });

    if (!res.ok) {
      throw new Error(`Backend returned status: ${res.status}`);
    }

    const data = await res.json();
    message = data.message;

  } catch (error) {
    console.error("Fetch failed:", error);
    message = "Could not connect to the backend server. Is it running?";
  }

  return (
    <main className="flex min-h-screen flex-col bg-zinc-950 text-white">
      {/* 3D Cinematic Hero Component */}
      <Hero />

      {/* Slipstream Entrance Gallery 1 */}
      <Showcase 
        marqueeText="New Arrivals"
        className="pt-32 pb-8"
        direction="right" 
        duration={12} 
        products={[
          { id: 1, title: 'Leica M11', image: '/Cameras/camera-1.png' },
          { id: 2, title: 'Sony A7R V', image: '/Cameras/camera-2.png' },
          { id: 3, title: 'Fujifilm X100V', image: '/Cameras/camera-3.png' },
          { id: 4, title: 'Canon EOS R5', image: '/Cameras/camera-4.png' },
          { id: 5, title: 'Nikon Z9', image: '/Cameras/camera-5.png' },
          { id: 6, title: 'Hasselblad X2D', image: '/Cameras/camera-6.png' },
          { id: 7, title: 'Ricoh GR III', image: '/Cameras/camera-7.png' },
          { id: 8, title: 'Panasonic S1H', image: '/Cameras/camera-8.png' },
          { id: 9, title: 'Sigma fp L', image: '/Cameras/camera-9.png' },
          { id: 10, title: 'Olympus OM-1', image: '/Cameras/camera-10.png' },
        ]}
      />

      {/* Slipstream Entrance Gallery 2 */}
      <Showcase 
        marqueeText="Trending Collection"
        className="pt-8 pb-32"
        direction="left" 
        duration={16} 
        products={[
          { id: 11, title: 'Leica Q3', image: '/lenses/lens-1.png' },
          { id: 12, title: 'Sony A1', image: '/lenses/lens-2.png' },
          { id: 13, title: 'Fujifilm GFX 100 II', image: '/lenses/lens-3.png' },
          { id: 14, title: 'Canon EOS R3', image: '/lenses/lens-4.png' },
          { id: 15, title: 'Nikon Z8', image: '/lenses/lens-5.png' },
          { id: 16, title: 'Phase One XF', image: '/lenses/lens-6.png' },
          { id: 17, title: 'Mamiya 7', image: '/lenses/lens-7.png' },
          { id: 18, title: 'Contax T2', image: '/lenses/lens-8.png' },
          { id: 19, title: 'Leica SL3', image: '/lenses/lens-9.png' },
          { id: 20, title: 'Sony A7 IV', image: '/lenses/lens-10.png' },
        ]}
      />

      {/* Step Into Light — cinematic bridge text in the dark gap */}
      <StepIntoLight />

      {/* Camera Section */}
      <CameraSection />

      {/* Horizontal Transition: Tactile Cube -> Full Collection Grid */}
      <MosaicCategoryTransition />

      {/* Senior UI Footer */}
      <Footer />

    </main>
  );
}
