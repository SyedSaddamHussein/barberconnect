// ⚠️ IMPORTANT: After pasting, install icons:
// npm install lucide-react

import React, { useState } from "react";
import { Home, ShoppingBag, CalendarDays, BarChart3 } from "lucide-react";

function App() {
  const [role, setRole] = useState("customer");

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>BarberConnect – Smart Salon OS</h1>

      {/* Role Switch */}
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setRole("customer")}>Customer</button>{" "}
        <button onClick={() => setRole("barber")}>Barber</button>{" "}
        <button onClick={() => setRole("owner")}>Owner</button>
      </div>

      {/* CUSTOMER */}
      {role === "customer" && (
        <div>
          <h2>Customer App</h2>
          <p>Book salon, shop products, explore AI features.</p>

          <div style={{ marginTop: 20 }}>
            <button>Book Appointment</button>{" "}
            <button>Open Store</button>{" "}
            <button>AI Mirror</button>
          </div>
        </div>
      )}

      {/* BARBER */}
      {role === "barber" && (
        <div>
          <h2>Barber App</h2>
          <p>Manage schedule, services, and payments.</p>

          <div style={{ marginTop: 20 }}>
            <button>Add Service</button>{" "}
            <button>Checkout</button>{" "}
            <button>View Analytics</button>
          </div>
        </div>
      )}

      {/* OWNER */}
      {role === "owner" && (
        <div>
          <h2>Owner Dashboard</h2>
          <p>Track business performance and team.</p>

          <div style={{ marginTop: 20 }}>
            <button>View Sales</button>{" "}
            <button>Team Performance</button>{" "}
            <button>Notifications</button>
          </div>
        </div>
      )}

      {/* Bottom Tabs (simple demo) */}
      <div style={{ marginTop: 40, borderTop: "1px solid #ccc", paddingTop: 10 }}>
        <Home /> <ShoppingBag /> <CalendarDays /> <BarChart3 />
      </div>
    </div>
  );
}

export default App;