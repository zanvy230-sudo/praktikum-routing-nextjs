import Link from "next/link";

export default function BlogList() {
  return (
    <div>
      <h1>Blog List</h1>
      <Link href="/blogs/1">Blog 1</Link>
      <br />
      <Link href="/blogs/2">Blog 2</Link>
      <br />
      <Link href="/blogs/3">Blog 3</Link>
    </div>
  );
}