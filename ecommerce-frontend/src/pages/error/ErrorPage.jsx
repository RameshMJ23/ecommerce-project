import { Header } from "../../components/Header";
import './ErrorPage.css';

export function ErrorPage({cart}){
  return (
    <>
      <title>Page Not Found</title>
      <link rel="icon" href="home-favicon.png" />

      <Header cart={cart}/>

      <div className="error-page">
        <p className="error-text">Sorry, Page not found</p>
      </div>
    </>
  );
}