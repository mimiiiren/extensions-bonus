import Switch from "react-switch";
import { useState } from "react";

const Toggle = ({ toggleState, updateData, itemID }) => {
  const [checked, setChecked] = useState(toggleState);
  // handleChange first handles visual toggle, then updates isActive value in data
  // put in same function beause both actions happen at the same time
  const handleChange = (nextChecked) => {
    setChecked(nextChecked);
    updateData(itemID);
  };
  return (
    <div className="toggle">
      <Switch
        onChange={handleChange}
        checked={checked}
        className="react-switch"
        uncheckedIcon={false}
        checkedIcon={false}
        onColor="#EE5F54"
      />
    </div>
  );
};
export default Toggle;
