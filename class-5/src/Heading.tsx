//destructuring
export default function Heading({ name }) {
  const name1 = () => {
    alert(`my name is ${name}`);
  };
  return (
    <div>
      <button
        onClick={name1}
        className="border p-1 bg-green-500 rounded-sm mx-auto"
      >
        Click me to show your name
      </button>
    </div>
  );
}
