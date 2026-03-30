import { createRoot } from "react-dom/client";
import Pizza from "./Pizza";

const App = () => {
  return (
    <div>
      <h1>Padre Gino's - Order now</h1>
      <Pizza
        name="pepperoni"
        desc="pep cheese and fries"
        image={"/public/pizzas/pepperoni.webp"}
      />
      <Pizza
        name="pepperoni"
        desc="pep cheese and fries"
        image={"/public/pizzas/hawaiian.webp"}
      />
      <Pizza
        name="pepperoni"
        desc="pep cheese and fries"
        image={"/public/pizzas/big_meat.webp"}
      />
    </div>
  );
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
