import Link from "next/link";

type Props = {
  params: {
    productId: string
  }
}
export default function ProductDetails({ params }: Props) {
  return (
    <div>
      <h1>Details about product {params.productId}</h1>
      <h2>Reviews</h2>
      <Link href={`/products/${params.productId}/reviews/1`}>Review 1</Link>
      <br />
      <Link href={`/products/${params.productId}/reviews/2`}>Review 2</Link>
      <br />
      <Link href={`/products/${params.productId}/reviews/3`}>Review 3</Link>
      <br /><br />
      <Link href="/products">Kembali ke Product List</Link>
    </div>
  );
}