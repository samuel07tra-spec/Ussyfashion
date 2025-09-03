import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="p-6 shadow-md bg-pink-100 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-pink-600">ussyfashion</h1>
        <nav className="space-x-6">
          <a href="#lookbook" className="hover:text-pink-500">Lookbook</a>
          <a href="#shop" className="hover:text-pink-500">Shop</a>
          <a href="#blog" className="hover:text-pink-500">Blog</a>
          <a href="#newsletter" className="hover:text-pink-500">Newsletter</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="text-center py-20 bg-gradient-to-r from-pink-200 via-pink-100 to-pink-200">
        <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-4xl font-bold mb-4 text-pink-700">
          Moda, Belleza y Maquillaje en un solo lugar
        </motion.h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Inspírate con tendencias de ropa, looks de maquillaje y tips de skincare. Todo con el estilo de <b>ussyfashion</b>.
        </p>
      </section>

      {/* Lookbook */}
      <section id="lookbook" className="py-16 px-6 bg-white">
        <h3 className="text-3xl font-semibold mb-8 text-center">Lookbook</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[1,2,3].map((i) => (
            <Card key={i} className="rounded-2xl shadow-lg overflow-hidden">
              <img src={`https://source.unsplash.com/400x40${i}/?fashion`} alt="Look" className="w-full h-64 object-cover" />
              <CardContent className="p-4">
                <h4 className="font-semibold text-lg mb-2">Outfit {i}</h4>
                <p className="text-sm text-gray-600 mb-4">Descubre este estilo único, ideal para tu día a día.</p>
                <Button className="w-full bg-pink-500 hover:bg-pink-600 text-white rounded-xl">Ver producto</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Shop / Productos */}
      <section id="shop" className="py-16 px-6 bg-pink-50">
        <h3 className="text-3xl font-semibold mb-8 text-center">Productos destacados</h3>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            {name:"Vestido Floral",img:"https://source.unsplash.com/400x401/?dress",link:"#"},
            {name:"Labial Mate",img:"https://source.unsplash.com/400x402/?makeup",link:"#"},
            {name:"Bolso Elegante",img:"https://source.unsplash.com/400x403/?bag",link:"#"},
            {name:"Skincare Set",img:"https://source.unsplash.com/400x404/?skincare",link:"#"},
          ].map((p) => (
            <Card key={p.name} className="rounded-2xl shadow-md overflow-hidden">
              <img src={p.img} alt={p.name} className="w-full h-48 object-cover" />
              <CardContent className="p-4">
                <h4 className="font-semibold text-lg mb-2">{p.name}</h4>
                <Button asChild className="w-full bg-pink-500 hover:bg-pink-600 text-white rounded-xl">
                  <a href={p.link} target="_blank">Comprar ahora</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="py-16 px-6 bg-white">
        <h3 className="text-3xl font-semibold mb-8 text-center">Guías de moda y belleza</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {["5 looks para este verano","Tips de maquillaje natural","Cómo cuidar tu piel"]).map((title,i)=>(
            <Card key={i} className="rounded-2xl shadow-md p-6">
              <h4 className="font-semibold text-xl mb-4">{title}</h4>
              <p className="text-gray-600 text-sm mb-4">Lee la guía completa y mejora tu estilo.</p>
              <a href="#" className="text-pink-500 font-semibold hover:underline">Leer más →</a>
            </Card>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="py-16 px-6 bg-pink-100 text-center">
        <h3 className="text-3xl font-semibold mb-4">Únete a la comunidad ussyfashion</h3>
        <p className="mb-6 text-gray-700">Recibe ofertas, tips de moda y novedades directamente en tu correo.</p>
        <form className="max-w-md mx-auto flex gap-2">
          <input type="email" placeholder="Tu correo" className="flex-1 p-3 rounded-xl border border-gray-300" />
          <Button className="bg-pink-500 hover:bg-pink-600 text-white rounded-xl">Suscribirme</Button>
        </form>
      </section>

      {/* Google AdSense Placeholder */}
      <section className="py-10 flex justify-center">
        <div className="w-full max-w-4xl text-center">
          <p className="text-sm text-gray-500 mb-2">Publicidad</p>
          <div className="border border-gray-300 rounded-xl p-6 bg-gray-50">
            {/* Reemplaza con tu ID de AdSense */}
            <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxxxxx"
              crossOrigin="anonymous"></script>
            <ins className="adsbygoogle"
              style={{display:"block"}}
              data-ad-client="ca-pub-xxxxxxxx"
              data-ad-slot="1234567890"
              data-ad-format="auto"
              data-full-width-responsive="true"></ins>
            <script>
              {(adsbygoogle = window.adsbygoogle || []).push({})}
            </script>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 bg-gray-900 text-gray-200 text-center">
        <p>© 2025 ussyfashion. Todos los derechos reservados.</p>
        <p className="text-xs mt-2">Este sitio contiene enlaces de afiliados y puede generar comisiones.</p>
      </footer>
    </div>
  );
}
