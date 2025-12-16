import Card from "../Components/Card";
import Button from "../Components/Button.jsx";
import { data } from "../data.js";
import { useState, useEffect } from "react";
import { Sun } from "lucide-react";
import icon from "../assets/red-logo.png";

export default function Home() {
  // filter states are active, inactive, show all
  const [currentFilter, setCurrentFilter] = useState("all");
  // extension is a new array with updated boolean isActive value
  const [extensions, setExtensions] = useState(data);
  // bonus
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    // getItem is built in method that grabs from local storage to retrieve key of theme
    const savedTheme = localStorage.getItem("theme");
    // converting boolean value of lightMode to the string "light"
    if (savedTheme === "light") {
      setLightMode(true);
      // adds tag to html data-theme=="light"
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);
  const handleTheme = () => {
    const newMode = !lightMode;
    setLightMode(newMode);
    if (newMode === true) {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  };
  // map through new array called extensions, for each item, if item's id is the same as selected id,
  // then keep all properties the same but flip isActive boolean to opposite
  // if it's not the item id user selected, then return item unchanged
  const updateIsActive = (selectedId) => {
    const newExtension = extensions.map((item) =>
      item.id === selectedId ? { ...item, isActive: !item.isActive } : item
    );
    setExtensions(newExtension);
  };
  // function for remove button that updates extension array when clicking showAll
  const onRemove = (selectedId) => {
    const allExtensions = extensions.filter((ext) => ext.id !== selectedId);
    setExtensions(allExtensions);
    console.log(allExtensions, "after removing");
  };
  const handleShowAll = () => {
    setCurrentFilter("all");
  };
  const handleActive = () => {
    setCurrentFilter("active");
  };
  const handleInactive = () => {
    setCurrentFilter("inactive");
  };
  // return a different array depending on currentFilter button user clicks
  const getCurrentFilter = () => {
    if (currentFilter === "all") {
      return extensions;
    } else if (currentFilter === "active") {
      return extensions.filter((ext) => ext.isActive === true);
    } else if (currentFilter === "inactive") {
      return extensions.filter((ext) => ext.isActive === false);
    }
  };
  // calls function and stores returned array in a variable
  const updatedExtensions = getCurrentFilter();
  return (
    <div className="home">
      <div className="color-mode">
        <div className="mode-left">
          <img src={icon} alt="red icon" width="35" height="27" />
          <h4>Extensions</h4>
        </div>
        <button className="sun-icon" onClick={handleTheme}>
          <Sun size={15} />
        </button>
      </div>
      <header>
        <h1>Extensions List</h1>
        <div className="buttons_group">
          <Button text="Active" onClick={handleActive} />
          <Button text="Inactive" onClick={handleInactive} />
          <Button text="All" onClick={handleShowAll} />
        </div>
      </header>
      <div className="card-container">
        {updatedExtensions.map((item) => {
          return (
            <Card
              key={item.id}
              cardItem={item}
              changeStatus={updateIsActive}
              handleRemove={onRemove}
            />
          );
        })}
      </div>
    </div>
  );
}
