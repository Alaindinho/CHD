// Layout.jsx
import Header from "./Header";
import Footer from "./Footer";
import '../Style/Layout.css';

export default function Layout({ children, setProductItems, conditionItem, setQuerySearch, setProductDetail, setHideHeader2, productItems}) {
  return (
    <div className="layout">
      <Header productItems={productItems} setProductItems={setProductItems} conditionItem={conditionItem} setQuerySearch={setQuerySearch} setProductDetail={setProductDetail} setHideHeader2={setHideHeader2}/>
      <main className="body-content">{children}</main>
      <Footer />
    </div>
  );
}
