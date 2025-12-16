export default function Button({ text, onClick }) {
  return (
    <div className="buttons">
      <button onClick={onClick}>{text}</button>
    </div>
  );
}
