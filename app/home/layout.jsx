import Header from "../components/Header/header";
function Layout({ children }) {
  return (
    <section>
      <Header />
      {children}
    </section>
  );
}

export default Layout;
