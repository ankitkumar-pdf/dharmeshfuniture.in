// Simple JS to load products and wire contact form
document.getElementById('year').innerText = new Date().getFullYear();

async function loadProducts(){
  try{
    const res = await fetch('products.json');
    const products = await res.json();
    const grid = document.getElementById('productGrid');
    const tpl = document.getElementById('prodTpl');
    products.forEach(p=>{
      const node = tpl.content.cloneNode(true);
      node.querySelector('.thumb').src = p.image || 'assets/placeholder.svg';
      node.querySelector('.title').innerText = p.name;
      node.querySelector('.desc').innerText = p.short;
      node.querySelector('.price').innerText = p.price;
      node.querySelector('.addcart').addEventListener('click', ()=> alert(p.name + '\n\n' + p.long));
      grid.appendChild(node);
    });
  }catch(e){
    console.error(e);
  }
}

document.getElementById('contactForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const status = document.getElementById('status');
  status.innerText = 'Sending...';
  const data = {
    name: this.name.value, email: this.email.value, message: this.message.value
  };
  // Demo: we just simulate success. Replace with real API to persist/send.
  await new Promise(r=>setTimeout(r,700));
  status.innerText = 'Message sent (demo).';
  this.reset();
});

loadProducts();
