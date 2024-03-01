import { Metadata } from "next";
import Link from "next/link";

type Props = {
  params: {
    id: string;
  };
};

export const generateMetadata = ({ params }: Props): Metadata => {
  const title = `About : ${params.id}`;
  return {
    title: `Target ${title}`,
  };
};

export default function SDSTargets({ params }: Props) {
  return (
    <>
      <h1>About {params.id}</h1>
      <Link href="/about">Back</Link>
    </>
  );
}
