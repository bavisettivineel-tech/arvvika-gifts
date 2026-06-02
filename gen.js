const fs = require('fs');
const path = require('path');
const routes = ['cart', 'checkout', 'wishlist', 'orders.index', 'orders.$id', 'account', 'about', 'track', 'faq', 'admin.dashboard', 'admin.login'];

routes.forEach(r => {
  const isDynamic = r.includes('$');
  const name = r.split('.').map(s => s.charAt(0).toUpperCase() + s.slice(1).replace('$', '')).join('');
  const title = r.split('.').map(s => s.charAt(0).toUpperCase() + s.slice(1).replace('$', '')).join(' ');
  const pth = r === 'orders.index' ? '/orders/' : (r === 'admin.dashboard' ? '/admin/dashboard' : (r === 'admin.login' ? '/admin/login' : '/' + r.replace('.', '/')));
  
  const content = `import { createFileRoute } from '@tanstack/react-router';
import { Navbar } from '@/components/site/Navbar';
import { Footer } from '@/components/site/Footer';

export const Route = createFileRoute('${pth}')({
  component: ${name}Page,
});

function ${name}Page() {
  ${isDynamic ? 'const { id } = Route.useParams();' : ''}
  return (
    <div className="min-h-screen bg-[color:var(--color-cream)]">
      <Navbar />
      <main className="pt-10 pb-20 mx-auto max-w-7xl px-4 md:px-8">
        <h1 className="font-display font-bold text-4xl text-[color:var(--color-charcoal)] mb-8">${title}</h1>
        <p className="font-serif-italic text-lg text-[color:var(--color-text-muted)]">Content coming soon...</p>
      </main>
      <Footer />
    </div>
  );
}
`;

  fs.writeFileSync(path.join('src', 'routes', r + '.tsx'), content);
});
console.log('Routes generated successfully.');
