export function GET() {
  const products = [
    { id: 1, name: 'Laptop', price: 50000 },
    { id: 2, name: 'Telefon', price: 30000 },
    { id: 3, name: 'Tablet', price: 15000 },
  ];

  return Response.json(products);
}

/* export function POST(){

}

export function PUT(){

}

export function DELETE(){

} */
