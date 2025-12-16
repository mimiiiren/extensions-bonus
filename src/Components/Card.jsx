import Toggle from "../Components/Toggle";

export default function Card({ cardItem, changeStatus, handleRemove }) {
  const { logo, name, description, isActive, id } = cardItem;
  return (
    <div className="card">
      <div className="card_header">
        <img
          src={logo}
          alt="logo for each extension"
          style={{ display: "inline" }}
        />
        <div className="card_content">
          <h2 className="card_name">{name}</h2>
          <p className="card_description">{description}</p>
        </div>
      </div>
      <div className="card_footer">
        <button onClick={() => handleRemove(id)}>Remove</button>
        <Toggle toggleState={isActive} updateData={changeStatus} itemID={id} />
      </div>
    </div>
  );
}
