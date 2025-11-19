

export default async function review({params}:{
    params :Promise<{productid: string , reviewid : string}>;
}) {
       const {productid , reviewid} = await params
  return (
 
   <h1>Review of the product  {reviewid} id for the product {productid} </h1>
  );
}
