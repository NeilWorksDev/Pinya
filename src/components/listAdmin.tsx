import Admins from "./admins";

interface ListAdminProps {
  admins: any[]; // Replace 'any' with the appropriate type for 'admins'
}

const ListAdmin = ({ admins }: ListAdminProps) => {
  return (
    <ul>
      {admins.map(
        (
          adminDat: any // Replace 'any' with the appropriate type for 'adminDat'
        ) => (
          <Admins key={adminDat.id} adminDat={adminDat} />
        )
      )}
    </ul>
  );
};

export default ListAdmin;
