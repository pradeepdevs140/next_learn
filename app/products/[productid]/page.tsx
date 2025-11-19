



export default async  function product({params}:{
    params : Promise<{productid : string}>;
}) {
    const productId = (await params).productid;
  return (

   <h1>Welcome product {productId}</h1>
  );
}
