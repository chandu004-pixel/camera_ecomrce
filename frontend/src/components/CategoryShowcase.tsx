'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { useStore } from '@/context/StoreContext';

const CATEGORIES = [
  {
    title: 'Mirrorless',
    accent: '#c9a96e',
    products: [
      { id: 'cm-1', name: 'Sony A7R V', price: '€4,500', image: '/Cameras/camera-7.png' },
      { id: 'cm-2', name: 'Canon EOS R5', price: '€3,890', image: '/Cameras/camera-8.png' },
      { id: 'cm-3', name: 'Nikon Z9', price: '€5,990', image: '/Cameras/camera-9.png' },
      { id: 'cm-4', name: 'Fujifilm X-T5', price: '€1,690', image: '/Cameras/camera-10.png' },
    ],
  },
  {
    title: 'Lenses',
    accent: '#a8b5a0',
    products: [
      { id: 'ln-1', name: 'Sony 50mm f/1.2 GM', price: '€2,290', image: '/lenses/lens-1.png' },
      { id: 'ln-2', name: 'Canon 85mm f/1.2 L', price: '€2,960', image: '/lenses/lens-2.png' },
      { id: 'ln-3', name: 'Zeiss Otus 55mm', price: '€3,980', image: '/lenses/lens-3.png' },
      { id: 'ln-4', name: 'Sigma 35mm f/1.2', price: '€1,490', image: '/lenses/lens-4.png' },
    ],
  },
  {
    title: 'Film',
    accent: '#8a7b6b',
    products: [
      { id: 'fm-1', name: 'Leica M6', price: '€3,200', image: '/Cameras/camera-1.png' },
      { id: 'fm-2', name: 'Hasselblad 500C', price: '€2,800', image: '/Cameras/camera-2.png' },
      { id: 'fm-3', name: 'Contax G2', price: '€1,950', image: '/Cameras/camera-3.png' },
      { id: 'fm-4', name: 'Nikon FM2', price: '€650', image: '/Cameras/camera-4.png' },
    ],
  },
  {
    title: 'Digital Compacts',
    accent: '#b8a9c9',
    products: [
      { id: 'dc-1', name: 'Fujifilm X100V', price: '€1,590', image: '/Cameras/camera-5.png' },
      { id: 'dc-2', name: 'Ricoh GR IIIx', price: '€1,050', image: '/Cameras/camera-6.png' },
      { id: 'dc-3', name: 'Leica Q3', price: '€5,950', image: '/Cameras/camera-7.png' },
      { id: 'dc-4', name: 'Sony RX1R II', price: '€3,300', image: '/Cameras/camera-8.png' },
    ],
  },
];

export default function CategoryShowcase() {
  const { addToCart } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  return (
    <div id="full-collection" className="w-full h-full pt-16 pb-12 px-[5vw] flex flex-col bg-white text-zinc-900">
        <div className="mb-8 text-center shrink-0">
          <h2 className="text-4xl lg:text-5xl font-serif text-zinc-900 tracking-tighter">Full Collection</h2>
          <p className="text-zinc-400 text-sm tracking-widest uppercase mt-3">Curated Categories</p>
        </div>

        <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 min-h-0">
          {CATEGORIES.map((cat, i) => (
            <div key={i} className="flex flex-col h-full overflow-hidden">
               <div className="flex items-center gap-3 mb-6 shrink-0">
                  <div className="w-5 h-[2px]" style={{ backgroundColor: cat.accent }} />
                  <h3 className="text-xs font-bold tracking-widest uppercase text-zinc-800">{cat.title}</h3>
               </div>
               
               <div className="flex-1 overflow-y-auto scrollbar-hide pr-2 space-y-6">
                  {cat.products.map((prod, j) => (
                     <div 
                       key={j} 
                       className="group cursor-pointer relative"
                     >
                        <div className="aspect-[4/5] relative bg-zinc-100 overflow-hidden rounded-[2px] mb-3">
                           <Image 
                             src={prod.image} 
                             alt={prod.name} 
                             fill 
                             sizes="(max-width: 1024px) 40vw, 20vw" 
                             className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" 
                           />
                           <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500" style={{ backgroundColor: cat.accent }} />
                           
                           {/* Choice Overlay */}
                           <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-white/90 backdrop-blur-sm flex flex-col gap-2 z-20">
                              <button 
                                onClick={() => addToCart({ id: prod.id, title: prod.name, price: prod.price, image: prod.image })}
                                className="w-full py-3 bg-black text-white text-[8px] font-black uppercase tracking-[0.3em] hover:bg-zinc-800 transition-colors"
                              >
                                 + Add to Bag
                              </button>
                              <button 
                                onClick={() => setSelectedProduct({...prod, category: cat.title})}
                                className="w-full py-3 border border-zinc-200 text-black text-[8px] font-black uppercase tracking-[0.3em] hover:bg-zinc-50 transition-colors"
                              >
                                 Explore Detail
                              </button>
                           </div>
                        </div>
                        <h4 className="text-sm text-zinc-600 tracking-wide group-hover:text-zinc-900 transition-colors">{prod.name}</h4>
                        <p className="text-[10px] text-zinc-400 font-mono mt-1">{prod.price}</p>
                     </div>
                  ))}
               </div>
            </div>
          ))}
        </div>

        {/* Quick View Modal */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex items-center justify-center p-6 lg:p-12"
            >
               <motion.div 
                 onClick={() => setSelectedProduct(null)}
                 className="absolute inset-0 bg-black/90 backdrop-blur-xl"
               />
               
               <motion.div 
                 initial={{ scale: 0.9, opacity: 0, y: 30 }}
                 animate={{ scale: 1, opacity: 1, y: 0 }}
                 exit={{ scale: 0.9, opacity: 0, y: 30 }}
                 className="relative w-full max-w-6xl h-[80vh] bg-white flex flex-col lg:flex-row overflow-hidden rounded-lg shadow-2xl"
               >
                  <button onClick={() => setSelectedProduct(null)} className="absolute top-8 right-8 z-50 text-black/40 hover:text-black transition-colors uppercase text-[10px] font-black tracking-widest flex items-center gap-2">
                     Close Archive <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>

                  <div className="w-full lg:w-1/2 h-1/2 lg:h-full relative bg-zinc-100">
                      <Image src={selectedProduct.image} alt={selectedProduct.name} fill className="object-cover" />
                  </div>

                  <div className="w-full lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center">
                      <span className="text-[10px] uppercase text-zinc-400 tracking-[0.4em] mb-4 font-bold">{selectedProduct.category}</span>
                      <h2 className="text-5xl lg:text-7xl font-serif text-black mb-10 tracking-tighter leading-none">{selectedProduct.name}</h2>
                      <p className="text-zinc-500 text-lg lg:text-xl leading-relaxed max-w-md mb-12">
                         An archival classic redefined for the modern connoisseur. This piece from the {selectedProduct.category} line emphasizes optical integrity and lasting craftsmanship.
                      </p>
                      
                      <div className="space-y-8">
                         <div className="flex justify-between items-center py-4 border-y border-zinc-100">
                            <span className="text-zinc-400 text-[10px] uppercase tracking-widest">Pricing</span>
                            <span className="text-2xl font-mono text-black">{selectedProduct.price}</span>
                         </div>
                         
                         <div className="flex gap-4">
                            <button 
                              onClick={() => { addToCart({ id: selectedProduct.id, title: selectedProduct.name, price: selectedProduct.price, image: selectedProduct.image }); setSelectedProduct(null); }}
                              className="flex-1 py-5 bg-black text-white text-[10px] font-black uppercase tracking-[0.4em] hover:bg-zinc-800 transition-colors"
                            >
                               Secure This Piece
                            </button>
                            <button className="px-8 py-5 border border-zinc-200 text-black text-[10px] font-black uppercase tracking-[0.4em] hover:bg-zinc-50 transition-colors">
                               Specs
                            </button>
                         </div>
                      </div>
                  </div>
               </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
    </div>
  );
}
