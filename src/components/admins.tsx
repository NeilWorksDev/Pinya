const Admins = ({ adminDat }: { adminDat: any }) => {
  return (
    <li className="p-3 my-5 bg-slate-200" key={adminDat.adminId}>
      <h1>{adminDat.adminId}</h1>
      <h1>{adminDat.email}</h1>
      <h1>Last Login: {adminDat.lastLogin}</h1>
      <h1>Registartion Date: {adminDat.registration}</h1>
    </li>
  );
};

export default Admins;
