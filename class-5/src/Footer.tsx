export default function Footer({ onClick }) {
  return (
    <div>
      <button
        onClick={() => onClick("this is footer test")}
        className="border p-1 bg-blue-200 rounded-sm"
      >
        Click me from footer log
      </button>
    </div>
  );
}
