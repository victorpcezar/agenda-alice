/** @type {import('next').NextConfig} */
const nextConfig = {
  // App 100% client-side (dados no localStorage): exporta HTML estático em `out/`.
  // Serve tanto para hospedar como PWA quanto para o Capacitor (webDir: "out").
  output: "export",
  // Gera clientes/index.html (em vez de clientes.html), o formato mais compatível com hospedagem estática.
  trailingSlash: true,
  compiler: { styledComponents: true },
};

export default nextConfig;
