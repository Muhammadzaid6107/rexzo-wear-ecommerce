

export default function Customers() {

  // Dummy customers (later from database)
  const customers = [
    { id: 1, name: "Ali Khan", email: "ali@gmail.com", orders: 5 },
    { id: 2, name: "Sara Ahmed", email: "sara@gmail.com", orders: 3 },
    { id: 3, name: "John Smith", email: "john@gmail.com", orders: 7 },
  ];

  return (
    <div className="customers-page">
      <div className="customers-header">
        <h1>Customers</h1>
        <input type="text" placeholder="Search customers..." />
      </div>

      <div className="customers-card">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Email</th>
              <th>Total Orders</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td className="customer-info">
                  <div className="avatar">
                    {c.name.charAt(0)}
                  </div>
                  <span>{c.name}</span>
                </td>
                <td>{c.email}</td>
                <td>{c.orders}</td>
                <td>
                  <span className="active-badge">Active</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
