import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Card from "./Components/Card";

function App() {
  return (
    <>
      <Header />

      <div className="min-h-screen flex gap-6 p-10 bg-gray-100">
        <Card title="First Card" />
        <Card title="Second Card" />
      </div>

      <Footer />
    </>
  );
}

export default App;
