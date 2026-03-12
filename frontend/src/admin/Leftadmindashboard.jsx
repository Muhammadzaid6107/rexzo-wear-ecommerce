import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMessage } from "@fortawesome/free-regular-svg-icons";
import { faBucket, faPlus, faChartArea } from "@fortawesome/free-solid-svg-icons";

const Leftadmindashboard = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="leftsideadmin">
        <div className="admin-container">
          <div className="heading">
            Admin<span>.</span>
          </div>

          <div className="buttons-container-admin">
            <div className="multiples-button">
              <button>Dashboard<FontAwesomeIcon icon={faChartArea} className="ic1"/></button>
              <button>Chat<FontAwesomeIcon icon={faMessage} className="ic1"/></button>
              <button>Orders<FontAwesomeIcon icon={faBucket} className="ic1"/></button>

              <button onClick={() => setOpen(!open)}>
                Add Product<FontAwesomeIcon icon={faPlus} className="ic1"/>
              </button>

              {open && (
                <div className="dropdown-buttons">
                  <button>Sweetpant and trouser<FontAwesomeIcon icon={faPlus} className="ic1"/></button>
                  <button>lagancy meet<FontAwesomeIcon icon={faPlus} className="ic1"/></button>
                  <button>blank<FontAwesomeIcon icon={faPlus} className="ic1"/></button>
                </div>
              )}
            </div>

            <div className="more-button">
              <button>Setting</button>
              <button>Logout</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Leftadmindashboard;

