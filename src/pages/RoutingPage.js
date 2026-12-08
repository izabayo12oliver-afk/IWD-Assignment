import { Routes, Route, NavLink } from "react-router-dom";
import { RouteHome, RouteAbout, RouteContact } from "../exercises/routing/Q16_BasicPages";
import { ProductList, ProductDetails } from "../exercises/routing/Q17_Products";
import NotFound from "../exercises/routing/Q19_NotFound";
import { BlogLayout, BlogList, BlogPost } from "../exercises/routing/Q20_Blog";

const subLinks = [
  { to: "/routing", label: "Home", end: true },
  { to: "/routing/about", label: "About" },
  { to: "/routing/contact", label: "Contact" },
  { to: "/routing/products", label: "Products" },
  { to: "/routing/blog", label: "Blog" },
  { to: "/routing/unknown", label: "Broken link" },
];

function RoutingPage() {
  return (
    <>
      <h2>Routing</h2>
      <p className="subtitle">Questions 16 to 20</p>

      <div className="card">
        <div className="card-header">
          <span className="badge">Q16 to Q20</span>
          <span className="card-title">Mini website with its own navigation bar</span>
        </div>
        <p className="card-desc">
          Q16: Home, About, Contact. Q17: product ID in the URL. Q18: this navigation bar.
          Q19: click "Broken link". Q20: nested blog routes.
        </p>

        <nav className="subnav">
          {subLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => (isActive ? "sub-link active" : "sub-link")}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="demo left">
          <Routes>
            <Route index element={<RouteHome />} />
            <Route path="about" element={<RouteAbout />} />
            <Route path="contact" element={<RouteContact />} />
            <Route path="products" element={<ProductList />} />
            <Route path="products/:id" element={<ProductDetails />} />
            <Route path="blog" element={<BlogLayout />}>
              <Route index element={<BlogList />} />
              <Route path=":postId" element={<BlogPost />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default RoutingPage;