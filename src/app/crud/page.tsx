import AddAdmin from "@/components/addAdmin";
import ListAdmin from "@/components/listAdmin";

async function getData() {
  const res = await fetch("http://localhost:3000/api/register");

  if (!res.ok) {
    throw new Error("Network response was not ok");
  }

  return res.json();
}

const Crud = async () => {
  const adminDat = await getData();

  return (
    <div className="max-2-axl mx-auto mt-4">
      <div className="my-5 flex flex-col gap-4">
        <AddAdmin />
      </div>
      <ListAdmin admins={adminDat} />
    </div>
  );
};

export default Crud;
