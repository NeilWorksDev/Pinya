import Link from "next/link";

async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

const Novel = async () => {
  const novel = await getData();

  return (
    <div>
      <h1 className="text-4xl">Sample Novels</h1>
      <ul className="flex flex-col gap-5">
        {novel.map((n: any) => (
          <li className="bg-gray-100 p-5 cursor-pointer">
            <h4 className="text-xl font-bold">{n.title}</h4>
            <p>{n.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Novel;
