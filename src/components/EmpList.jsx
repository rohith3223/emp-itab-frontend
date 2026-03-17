import { useEffect, useState } from "react";
import { getEmps, updateEmp, deleteEmp } from "../services/EmpService";

function EmpList() {

    const [emps, setEmps] = useState([]);
    const[id,setId]=useState("");
    const[name,setName]=useState("");
    const[desg,setDesg]=useState("");
    const[salary,setSalary]=useState("");
    const[isEditing,setIsEditing]=useState(false);

    const loadEmps = () => {
        getEmps()
            .then(res => setEmps(res.data))
            .catch(error => console.error(error));
    };

    useEffect(() => {
        loadEmps();
    }, []);
    const editEmp=(emp)=>
    {
        setId(emp.id);
        setName(emp.name);
        setDesg(emp.desg);
        setSalary(emp.salary); 
        setIsEditing(true);     
    };
    const updateEmployee=(e)=>
    {
        e.preventDefault();
        const updatedEmp={
            id:id,
            name:name,
            desg:desg,
            salary:salary
        };
        updateEmp(id,updatedEmp)
            .then(()=>
            {
                alert("Updated Successfully");
                setIsEditing(false);
                loadEmps();
            })
    }
    const deleteEmployee=(id)=>
    {
        deleteEmp(id)
            .then(()=>
            {
                alert("Deleted Successfully");
                loadEmps();
            })
    }
    return (
        <div>
            <h2>Employee List</h2>
            {/** update form */}
            {isEditing && (
                <form onSubmit={updateEmployee}>
                    <h3>Update Employee</h3>
                    <input type="text" value={name}
                        onChange={(e) => setName(e.target.value)} /><br />
                        <input type="text" value={desg}
                        onChange={(e) => setDesg(e.target.value)} /><br />
                        <input type="number" value={salary}
                        onChange={(e) => setSalary(e.target.value)} /><br />
                    <button type="submit">Update</button>
                </form>
            )}
            <table border="1" cellPadding="5">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Designation</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {emps.map(e => (
                        <tr key={e.id}>
                            <td>{e.id}</td>
                            <td>{e.name}</td>
                            <td>{e.desg}</td>
                            <td>{e.salary}</td>
                            <td>
                                <button onClick={()=>editEmp(e)}>update</button> || 
                                <button onClick={()=>deleteEmployee(e.id)}>delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
}
export default EmpList;