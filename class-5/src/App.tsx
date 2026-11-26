import Heading from "./Heading";
import Footer from "./Footer";

export default function App() {
  const handleClick = (test) => {
    console.log(test);
  };
  const button = () => {
    alert("Button Clicked!");
  };
  return (
    <>
      <h1 className="text-black bg-pink-400 text-center text-3xl ">
        This is our first component
      </h1>

      <Heading name="one" />
      <Heading name="two" />
      <Heading name="three" />
      <Heading name="four" />
      <Heading name="five" />
      <Footer onClick={handleClick} />
      <button
        onClick={() => {
          button();
          console.log("Clicked successfully");
        }}
      >
        ami button amake click korte hobe
      </button>
    </>
  );
}
