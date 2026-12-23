import { useState, useRef } from "react";
import axios from "axios";
import { ToastContainer,toast } from "react-toastify";

function SuccessStory() {
  const rName = useRef();
  const rCompany = useRef();
  const rSalary = useRef();

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [salary, setSalary] = useState("");
  const [msg, setMsg] = useState("");

  const hName = (event) => setName(event.target.value);
  const hCompany = (event) => setCompany(event.target.value);
  const hSalary = (event) => setSalary(event.target.value);

  const save = (event) => {
    event.preventDefault();

    if (name.trim() === "") {
      alert("Please enter student name");
      setMsg("");
      rName.current.focus();
      return;
    }

    if (company.trim() === "") {
      alert("Please enter company name");
      setMsg("");
      rCompany.current.focus();
      return;
    }

    if (salary === "" || parseFloat(salary) <= 0) {
      alert("Please enter a valid salary");
      setMsg("");
      rSalary.current.focus();
      return;
    }

    const url = "https://successstory-react-app.onrender.com"; 
    const data = { name, company, salary };

    axios
      .post(url, data)
      .then((res) => {
        if (res.data.affectedRows === 1) {
          setMsg("Record saved successfully!");
          setName("");
          setCompany("");
          setSalary("");
          rName.current.focus();
        } else {
          setMsg("Error: " + JSON.stringify(res.data));
        }
      })
      .catch((err) => {
        setMsg("Issue: " + err.message);
      });
  };

  return (
    <div className="container">
      <h1>Success Story App</h1>
      <form onSubmit={save}>
        <input
          type="text"
          placeholder="Enter Student Name"
          ref={rName}
          onChange={hName}
          value={name}
        />

        <input
          type="text"
          placeholder="Enter Company Name"
          ref={rCompany}
          onChange={hCompany}
          value={company}
        />

        <input
          type="number"
          step="any"
          placeholder="Enter Salary (LPA)"
          ref={rSalary}
          onChange={hSalary}
          value={salary}
        />

        <input type="submit" value="Save Story" />
      </form>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}

export default SuccessStory;
