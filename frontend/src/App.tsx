import { DataTable } from "./component/datatable";
import { users } from "./data/users";
import type { User } from "./data/users";

function App() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Generic Data Table</h1>

      <DataTable<User>
        data={users}
        columns={[
          {
            key: "id",
            header: "ID",
          },
          {
            key: "name",
            header: "Name",
          },
          {
            key: "email",
            header: "Email",
          },
          {
            key: "age",
            header: "Age",
          },
        ]}
      />
    </div>
  );
}

export default App;